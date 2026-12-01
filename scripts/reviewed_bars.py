"""复核配置只接受有两家独立行情源支撑的单根历史修复。OHLC 顺序为 O/C/H/L。"""
import datetime as dt
import json
from pathlib import Path

from market_quality import consistent_ohlc, positive_ohlc

FILE = Path(__file__).with_suffix(".json")


def load_reviewed_bars(path=FILE):
    payload = json.loads(Path(path).read_text(encoding="utf-8"))
    if payload.get("schemaVersion") != 1 or not isinstance(payload.get("entries"), list):
        raise ValueError("invalid reviewed bars schema")
    by_series, ids = {}, set()
    for entry in payload["entries"]:
        fields = ("id", "symbol", "source", "basis", "date", "reviewedAt", "reviewedBy", "reason")
        if not all(isinstance(entry.get(key), str) and entry[key].strip() for key in fields):
            raise ValueError("missing reviewed bar audit fields")
        day = dt.date.fromisoformat(entry["date"])
        reviewed = dt.date.fromisoformat(entry["reviewedAt"])
        original, replacement = entry["original"], entry["replacement"]
        if (day.isoformat() != entry["date"] or reviewed.isoformat() != entry["reviewedAt"] or
                reviewed <= day or entry["basis"] not in ("qfq", "unadjusted", "index") or
                not positive_ohlc(original) or consistent_ohlc(original) or
                not positive_ohlc(replacement) or not consistent_ohlc(replacement) or
                replacement[1] != original[1]):
            raise ValueError(f"invalid reviewed bar: {entry['id']}")
        evidence = {}
        for observation in entry["observations"]:
            source = observation["source"]
            if not source.strip() or not observation["reference"].strip() or source in evidence:
                raise ValueError(f"invalid OHLC evidence: {entry['id']}")
            evidence[source] = observation["ohlc"]
        if evidence.get(entry["source"]) != original or sum(
                observed == replacement for source, observed in evidence.items() if source != entry["source"]) < 2:
            raise ValueError(f"missing independent OHLC corroboration: {entry['id']}")
        series = by_series.setdefault((entry["symbol"], entry["source"], entry["basis"]), {})
        if entry["date"] in series or entry["id"] in ids:
            raise ValueError(f"duplicate reviewed bar: {entry['id']}")
        series[entry["date"]] = entry
        ids.add(entry["id"])
    return by_series
