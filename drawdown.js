/* Generated snapshot; state/outbox are embedded as authority. */
window.DRAWDOWN = {
  "meta": {
    "schemaVersion": 2,
    "asOf": "2026-12-13T12:10:28.246971+00:00",
    "generatedBy": "scripts/fetch_drawdown.py",
    "refreshCadence": "按需运行；实际定时任务需独立核验",
    "sources": {
      "US": "优先长桥；备用 Yahoo / AkShare 新浪；不补实时价",
      "A": "优先长桥；备用腾讯 / AkShare 新浪；不补实时价"
    },
    "note": "窗口最多2000交易日；不足时明确标注。历史最高价未核验则为null。仅描述回撤深度，不自动判定投资机会。",
    "generationId": "184ebecbab384112d04945bb"
  },
  "indices": [
    {
      "code": "QQQ",
      "name": "纳斯达克100",
      "market": "US",
      "ccy": "USD",
      "source": "AkShare(新浪)",
      "asOf": "2026-12-11",
      "price": 640.57,
      "peak": {
        "value": 762.86,
        "date": "2026-10-06",
        "kind": "rolling_2000_sessions",
        "windowLimit": 2000,
        "sampleSessions": 2000,
        "windowStart": "2018-12-28",
        "windowEnd": "2026-12-11",
        "fullWindow": true,
        "field": "intradayHigh"
      },
      "historicalATH": {
        "value": null,
        "reason": "未核验上市/发布以来完整同口径日线"
      },
      "priceBasis": "unadjusted",
      "quality": {
        "status": "checked",
        "expectedSession": "2026-12-11",
        "calendar": "XNYS",
        "settlementDelayMinutes": 20,
        "observedAt": "2026-12-13T12:10:28.246971+00:00",
        "rows": 2000,
        "start": "2018-12-28",
        "end": "2026-12-11",
        "approvedJumps": [],
        "reviewedBars": [],
        "reviewedSplits": []
      },
      "drawdown": -0.1603,
      "ma200": {
        "value": 686.11,
        "dist": -0.0664
      },
      "levels": [
        {
          "d": -0.1,
          "price": 686.57,
          "dist": 0.0718,
          "hit": true
        },
        {
          "d": -0.2,
          "price": 610.29,
          "dist": -0.0473,
          "hit": false
        },
        {
          "d": -0.3,
          "price": 534.0,
          "dist": -0.1664,
          "hit": false
        },
        {
          "d": -0.4,
          "price": 457.72,
          "dist": -0.2854,
          "hit": false
        },
        {
          "d": -0.5,
          "price": 381.43,
          "dist": -0.4045,
          "hit": false
        }
      ],
      "platforms": [
        {
          "low": 704.4,
          "high": 731.07,
          "mid": 716.05,
          "days": 81,
          "first": "2026-05-08",
          "last": "2026-10-29",
          "type": "resistance",
          "dist": 0.1178
        },
        {
          "low": 599.75,
          "high": 626.65,
          "mid": 613.0,
          "days": 61,
          "first": "2025-12-15",
          "last": "2026-11-20",
          "type": "support",
          "dist": -0.043
        },
        {
          "low": 739.77,
          "high": 747.46,
          "mid": 743.03,
          "days": 15,
          "first": "2026-06-01",
          "last": "2026-10-13",
          "type": "resistance",
          "dist": 0.16
        }
      ],
      "zone": "回撤10–20%",
      "zoneDesc": "仅描述窗口高点回撤深度，不构成加仓或投资机会判断"
    },
    {
      "code": "SPY",
      "name": "标普500",
      "market": "US",
      "ccy": "USD",
      "source": "AkShare(新浪)",
      "asOf": "2026-12-11",
      "price": 705.29,
      "peak": {
        "value": 781.62,
        "date": "2026-10-06",
        "kind": "rolling_2000_sessions",
        "windowLimit": 2000,
        "sampleSessions": 2000,
        "windowStart": "2018-12-28",
        "windowEnd": "2026-12-11",
        "fullWindow": true,
        "field": "intradayHigh"
      },
      "historicalATH": {
        "value": null,
        "reason": "未核验上市/发布以来完整同口径日线"
      },
      "priceBasis": "unadjusted",
      "quality": {
        "status": "checked",
        "expectedSession": "2026-12-11",
        "calendar": "XNYS",
        "settlementDelayMinutes": 20,
        "observedAt": "2026-12-13T12:10:28.246971+00:00",
        "rows": 2000,
        "start": "2018-12-28",
        "end": "2026-12-11",
        "approvedJumps": [],
        "reviewedBars": [],
        "reviewedSplits": []
      },
      "drawdown": -0.0977,
      "ma200": {
        "value": 735.34,
        "dist": -0.0409
      },
      "levels": [
        {
          "d": -0.1,
          "price": 703.46,
          "dist": -0.0026,
          "hit": false
        },
        {
          "d": -0.2,
          "price": 625.3,
          "dist": -0.1134,
          "hit": false
        },
        {
          "d": -0.3,
          "price": 547.13,
          "dist": -0.2242,
          "hit": false
        },
        {
          "d": -0.4,
          "price": 468.97,
          "dist": -0.3351,
          "hit": false
        },
        {
          "d": -0.5,
          "price": 390.81,
          "dist": -0.4459,
          "hit": false
        }
      ],
      "platforms": [
        {
          "low": 732.44,
          "high": 773.17,
          "mid": 754.01,
          "days": 124,
          "first": "2026-05-06",
          "last": "2026-12-03",
          "type": "resistance",
          "dist": 0.0691
        },
        {
          "low": 676.33,
          "high": 695.49,
          "mid": 686.99,
          "days": 62,
          "first": "2025-12-15",
          "last": "2026-11-20",
          "type": "support",
          "dist": -0.0259
        }
      ],
      "zone": "回撤不足10%",
      "zoneDesc": "仅描述窗口高点回撤深度，不构成加仓或投资机会判断"
    },
    {
      "code": "DIA",
      "name": "道琼斯工业",
      "market": "US",
      "ccy": "USD",
      "source": "AkShare(新浪)",
      "asOf": "2026-12-11",
      "price": 490.21,
      "peak": {
        "value": 546.75,
        "date": "2026-08-05",
        "kind": "rolling_2000_sessions",
        "windowLimit": 2000,
        "sampleSessions": 2000,
        "windowStart": "2018-12-28",
        "windowEnd": "2026-12-11",
        "fullWindow": true,
        "field": "intradayHigh"
      },
      "historicalATH": {
        "value": null,
        "reason": "未核验上市/发布以来完整同口径日线"
      },
      "priceBasis": "unadjusted",
      "quality": {
        "status": "checked",
        "expectedSession": "2026-12-11",
        "calendar": "XNYS",
        "settlementDelayMinutes": 20,
        "observedAt": "2026-12-13T12:10:28.246971+00:00",
        "rows": 2000,
        "start": "2018-12-28",
        "end": "2026-12-11",
        "approvedJumps": [],
        "reviewedBars": [],
        "reviewedSplits": []
      },
      "drawdown": -0.1034,
      "ma200": {
        "value": 508.16,
        "dist": -0.0353
      },
      "levels": [
        {
          "d": -0.1,
          "price": 492.07,
          "dist": 0.0038,
          "hit": true
        },
        {
          "d": -0.2,
          "price": 437.4,
          "dist": -0.1077,
          "hit": false
        },
        {
          "d": -0.3,
          "price": 382.72,
          "dist": -0.2193,
          "hit": false
        },
        {
          "d": -0.4,
          "price": 328.05,
          "dist": -0.3308,
          "hit": false
        },
        {
          "d": -0.5,
          "price": 273.38,
          "dist": -0.4423,
          "hit": false
        }
      ],
      "platforms": [
        {
          "low": 488.01,
          "high": 497.01,
          "mid": 492.9,
          "days": 56,
          "first": "2026-01-05",
          "last": "2026-12-11",
          "type": "current",
          "dist": 0.0055
        },
        {
          "low": 515.41,
          "high": 524.49,
          "mid": 519.98,
          "days": 56,
          "first": "2026-06-04",
          "last": "2026-11-16",
          "type": "resistance",
          "dist": 0.0607
        },
        {
          "low": 506.88,
          "high": 509.7,
          "mid": 508.19,
          "days": 16,
          "first": "2026-05-27",
          "last": "2026-12-09",
          "type": "resistance",
          "dist": 0.0367
        }
      ],
      "zone": "回撤10–20%",
      "zoneDesc": "仅描述窗口高点回撤深度，不构成加仓或投资机会判断"
    },
    {
      "code": "IWM",
      "name": "罗素2000",
      "market": "US",
      "ccy": "USD",
      "source": "AkShare(新浪)",
      "asOf": "2026-12-11",
      "price": 263.25,
      "peak": {
        "value": 305.18,
        "date": "2026-08-14",
        "kind": "rolling_2000_sessions",
        "windowLimit": 2000,
        "sampleSessions": 2000,
        "windowStart": "2018-12-28",
        "windowEnd": "2026-12-11",
        "fullWindow": true,
        "field": "intradayHigh"
      },
      "historicalATH": {
        "value": null,
        "reason": "未核验上市/发布以来完整同口径日线"
      },
      "priceBasis": "unadjusted",
      "quality": {
        "status": "checked",
        "expectedSession": "2026-12-11",
        "calendar": "XNYS",
        "settlementDelayMinutes": 20,
        "observedAt": "2026-12-13T12:10:28.246971+00:00",
        "rows": 2000,
        "start": "2018-12-28",
        "end": "2026-12-11",
        "approvedJumps": [],
        "reviewedBars": [],
        "reviewedSplits": []
      },
      "drawdown": -0.1374,
      "ma200": {
        "value": 280.07,
        "dist": -0.0601
      },
      "levels": [
        {
          "d": -0.1,
          "price": 274.66,
          "dist": 0.0433,
          "hit": true
        },
        {
          "d": -0.2,
          "price": 244.14,
          "dist": -0.0726,
          "hit": false
        },
        {
          "d": -0.3,
          "price": 213.63,
          "dist": -0.1885,
          "hit": false
        },
        {
          "d": -0.4,
          "price": 183.11,
          "dist": -0.3044,
          "hit": false
        },
        {
          "d": -0.5,
          "price": 152.59,
          "dist": -0.4204,
          "hit": false
        }
      ],
      "platforms": [
        {
          "low": 275.08,
          "high": 285.43,
          "mid": 279.98,
          "days": 66,
          "first": "2026-04-17",
          "last": "2026-12-04",
          "type": "resistance",
          "dist": 0.0636
        },
        {
          "low": 289.88,
          "high": 295.77,
          "mid": 292.91,
          "days": 34,
          "first": "2026-05-26",
          "last": "2026-09-09",
          "type": "resistance",
          "dist": 0.1127
        },
        {
          "low": 263.19,
          "high": 265.76,
          "mid": 264.38,
          "days": 21,
          "first": "2026-01-14",
          "last": "2026-12-11",
          "type": "current",
          "dist": 0.0043
        },
        {
          "low": 298.9,
          "high": 299.83,
          "mid": 299.3,
          "days": 9,
          "first": "2026-06-25",
          "last": "2026-08-27",
          "type": "resistance",
          "dist": 0.1369
        }
      ],
      "zone": "回撤10–20%",
      "zoneDesc": "仅描述窗口高点回撤深度，不构成加仓或投资机会判断"
    },
    {
      "code": "SH000001",
      "name": "上证指数",
      "market": "A",
      "ccy": "CNY",
      "source": "腾讯证券",
      "asOf": "2026-12-11",
      "price": 3629.1,
      "peak": {
        "value": 4258.86,
        "date": "2026-05-14",
        "kind": "rolling_2000_sessions",
        "windowLimit": 2000,
        "sampleSessions": 2000,
        "windowStart": "2018-09-11",
        "windowEnd": "2026-12-11",
        "fullWindow": true,
        "field": "intradayHigh"
      },
      "historicalATH": {
        "value": null,
        "reason": "未核验上市/发布以来完整同口径日线"
      },
      "priceBasis": "index",
      "quality": {
        "status": "checked",
        "expectedSession": "2026-12-11",
        "calendar": "XSHG",
        "settlementDelayMinutes": 20,
        "observedAt": "2026-12-13T12:10:28.246971+00:00",
        "rows": 2000,
        "start": "2018-09-11",
        "end": "2026-12-11",
        "approvedJumps": [],
        "reviewedBars": [],
        "reviewedSplits": []
      },
      "drawdown": -0.1479,
      "ma200": {
        "value": 3921.35,
        "dist": -0.0745
      },
      "levels": [
        {
          "d": -0.1,
          "price": 3832.97,
          "dist": 0.0562,
          "hit": true
        },
        {
          "d": -0.2,
          "price": 3407.09,
          "dist": -0.0612,
          "hit": false
        },
        {
          "d": -0.3,
          "price": 2981.2,
          "dist": -0.1785,
          "hit": false
        },
        {
          "d": -0.4,
          "price": 2555.32,
          "dist": -0.2959,
          "hit": false
        },
        {
          "d": -0.5,
          "price": 2129.43,
          "dist": -0.4132,
          "hit": false
        }
      ],
      "platforms": [
        {
          "low": 3875.6,
          "high": 3996.16,
          "mid": 3930.1,
          "days": 80,
          "first": "2025-12-02",
          "last": "2026-09-24",
          "type": "resistance",
          "dist": 0.0829
        },
        {
          "low": 4075.1,
          "high": 4165.29,
          "mid": 4114.47,
          "days": 71,
          "first": "2026-01-06",
          "last": "2026-07-01",
          "type": "resistance",
          "dist": 0.1337
        }
      ],
      "zone": "回撤10–20%",
      "zoneDesc": "仅描述窗口高点回撤深度，不构成加仓或投资机会判断"
    },
    {
      "code": "SH000300",
      "name": "沪深300",
      "market": "A",
      "ccy": "CNY",
      "source": "腾讯证券",
      "asOf": "2026-12-11",
      "price": 3989.75,
      "peak": {
        "value": 5930.91,
        "date": "2021-02-18",
        "kind": "rolling_2000_sessions",
        "windowLimit": 2000,
        "sampleSessions": 2000,
        "windowStart": "2018-09-11",
        "windowEnd": "2026-12-11",
        "fullWindow": true,
        "field": "intradayHigh"
      },
      "historicalATH": {
        "value": null,
        "reason": "未核验上市/发布以来完整同口径日线"
      },
      "priceBasis": "index",
      "quality": {
        "status": "checked",
        "expectedSession": "2026-12-11",
        "calendar": "XSHG",
        "settlementDelayMinutes": 20,
        "observedAt": "2026-12-13T12:10:28.246971+00:00",
        "rows": 2000,
        "start": "2018-09-11",
        "end": "2026-12-11",
        "approvedJumps": [],
        "reviewedBars": [],
        "reviewedSplits": []
      },
      "drawdown": -0.3273,
      "ma200": {
        "value": 4549.12,
        "dist": -0.123
      },
      "levels": [
        {
          "d": -0.1,
          "price": 5337.82,
          "dist": 0.3379,
          "hit": true
        },
        {
          "d": -0.2,
          "price": 4744.73,
          "dist": 0.1892,
          "hit": true
        },
        {
          "d": -0.3,
          "price": 4151.64,
          "dist": 0.0406,
          "hit": true
        },
        {
          "d": -0.4,
          "price": 3558.55,
          "dist": -0.1081,
          "hit": false
        },
        {
          "d": -0.5,
          "price": 2965.45,
          "dist": -0.2567,
          "hit": false
        }
      ],
      "platforms": [
        {
          "low": 4526.07,
          "high": 4801.81,
          "mid": 4663.93,
          "days": 142,
          "first": "2025-12-02",
          "last": "2026-09-22",
          "type": "resistance",
          "dist": 0.169
        }
      ],
      "zone": "回撤30–40%",
      "zoneDesc": "仅描述窗口高点回撤深度，不构成加仓或投资机会判断"
    },
    {
      "code": "SH000510",
      "name": "中证A500",
      "market": "A",
      "ccy": "CNY",
      "source": "腾讯证券",
      "asOf": "2026-12-11",
      "price": 4804.79,
      "peak": {
        "value": 6375.33,
        "date": "2026-06-22",
        "kind": "rolling_2000_sessions",
        "windowLimit": 2000,
        "sampleSessions": 538,
        "windowStart": "2024-09-23",
        "windowEnd": "2026-12-11",
        "fullWindow": false,
        "field": "intradayHigh"
      },
      "historicalATH": {
        "value": null,
        "reason": "未核验上市/发布以来完整同口径日线"
      },
      "priceBasis": "index",
      "quality": {
        "status": "checked",
        "expectedSession": "2026-12-11",
        "calendar": "XSHG",
        "settlementDelayMinutes": 20,
        "observedAt": "2026-12-13T12:10:28.246971+00:00",
        "rows": 538,
        "start": "2024-09-23",
        "end": "2026-12-11",
        "approvedJumps": [],
        "reviewedBars": [],
        "reviewedSplits": []
      },
      "drawdown": -0.2463,
      "ma200": {
        "value": 5633.94,
        "dist": -0.1472
      },
      "levels": [
        {
          "d": -0.1,
          "price": 5737.8,
          "dist": 0.1942,
          "hit": true
        },
        {
          "d": -0.2,
          "price": 5100.26,
          "dist": 0.0615,
          "hit": true
        },
        {
          "d": -0.3,
          "price": 4462.73,
          "dist": -0.0712,
          "hit": false
        },
        {
          "d": -0.4,
          "price": 3825.2,
          "dist": -0.2039,
          "hit": false
        },
        {
          "d": -0.5,
          "price": 3187.66,
          "dist": -0.3366,
          "hit": false
        }
      ],
      "platforms": [
        {
          "low": 5783.05,
          "high": 5984.75,
          "mid": 5884.63,
          "days": 78,
          "first": "2026-01-06",
          "last": "2026-08-18",
          "type": "resistance",
          "dist": 0.2247
        },
        {
          "low": 5461.75,
          "high": 5669.91,
          "mid": 5575.37,
          "days": 59,
          "first": "2025-12-02",
          "last": "2026-09-24",
          "type": "resistance",
          "dist": 0.1604
        },
        {
          "low": 6097.12,
          "high": 6121.09,
          "mid": 6110.3,
          "days": 11,
          "first": "2026-05-15",
          "last": "2026-07-09",
          "type": "resistance",
          "dist": 0.2717
        },
        {
          "low": 4899.62,
          "high": 4921.53,
          "mid": 4908.3,
          "days": 9,
          "first": "2026-10-22",
          "last": "2026-12-03",
          "type": "resistance",
          "dist": 0.0215
        }
      ],
      "zone": "回撤20–30%",
      "zoneDesc": "仅描述窗口高点回撤深度，不构成加仓或投资机会判断"
    },
    {
      "code": "SZ399006",
      "name": "创业板指",
      "market": "A",
      "ccy": "CNY",
      "source": "腾讯证券",
      "asOf": "2026-12-11",
      "price": 2316.96,
      "peak": {
        "value": 4380.41,
        "date": "2026-06-25",
        "kind": "rolling_2000_sessions",
        "windowLimit": 2000,
        "sampleSessions": 2000,
        "windowStart": "2018-09-11",
        "windowEnd": "2026-12-11",
        "fullWindow": true,
        "field": "intradayHigh"
      },
      "historicalATH": {
        "value": null,
        "reason": "未核验上市/发布以来完整同口径日线"
      },
      "priceBasis": "index",
      "quality": {
        "status": "checked",
        "expectedSession": "2026-12-11",
        "calendar": "XSHG",
        "settlementDelayMinutes": 20,
        "observedAt": "2026-12-13T12:10:28.246971+00:00",
        "rows": 2000,
        "start": "2018-09-11",
        "end": "2026-12-11",
        "approvedJumps": [
          "2024-09-30",
          "2024-10-08"
        ],
        "reviewedBars": [],
        "reviewedSplits": []
      },
      "drawdown": -0.4711,
      "ma200": {
        "value": 3346.43,
        "dist": -0.3076
      },
      "levels": [
        {
          "d": -0.1,
          "price": 3942.37,
          "dist": 0.7015,
          "hit": true
        },
        {
          "d": -0.2,
          "price": 3504.33,
          "dist": 0.5125,
          "hit": true
        },
        {
          "d": -0.3,
          "price": 3066.29,
          "dist": 0.3234,
          "hit": true
        },
        {
          "d": -0.4,
          "price": 2628.25,
          "dist": 0.1344,
          "hit": true
        },
        {
          "d": -0.5,
          "price": 2190.2,
          "dist": -0.0547,
          "hit": false
        }
      ],
      "platforms": [
        {
          "low": 3190.27,
          "high": 3399.93,
          "mid": 3302.52,
          "days": 93,
          "first": "2025-12-08",
          "last": "2026-09-24",
          "type": "resistance",
          "dist": 0.4254
        },
        {
          "low": 3677.15,
          "high": 3705.56,
          "mid": 3686.64,
          "days": 8,
          "first": "2026-04-17",
          "last": "2026-08-18",
          "type": "resistance",
          "dist": 0.5912
        },
        {
          "low": 3804.7,
          "high": 3845.35,
          "mid": 3826.13,
          "days": 8,
          "first": "2026-05-07",
          "last": "2026-07-15",
          "type": "resistance",
          "dist": 0.6514
        }
      ],
      "zone": "回撤40–50%",
      "zoneDesc": "仅描述窗口高点回撤深度，不构成加仓或投资机会判断"
    },
    {
      "code": "SH000688",
      "name": "科创50",
      "market": "A",
      "ccy": "CNY",
      "source": "腾讯证券",
      "asOf": "2026-12-11",
      "price": 1347.97,
      "peak": {
        "value": 2255.25,
        "date": "2026-07-01",
        "kind": "rolling_2000_sessions",
        "windowLimit": 2000,
        "sampleSessions": 1683,
        "windowStart": "2020-01-02",
        "windowEnd": "2026-12-11",
        "fullWindow": false,
        "field": "intradayHigh"
      },
      "historicalATH": {
        "value": null,
        "reason": "未核验上市/发布以来完整同口径日线"
      },
      "priceBasis": "index",
      "quality": {
        "status": "checked",
        "expectedSession": "2026-12-11",
        "calendar": "XSHG",
        "settlementDelayMinutes": 20,
        "observedAt": "2026-12-13T12:10:28.246971+00:00",
        "rows": 1683,
        "start": "2020-01-02",
        "end": "2026-12-11",
        "approvedJumps": [
          "2024-09-30",
          "2024-10-08",
          "2026-11-27"
        ],
        "reviewedBars": [],
        "reviewedSplits": []
      },
      "drawdown": -0.4023,
      "ma200": {
        "value": 1558.84,
        "dist": -0.1353
      },
      "levels": [
        {
          "d": -0.1,
          "price": 2029.73,
          "dist": 0.5058,
          "hit": true
        },
        {
          "d": -0.2,
          "price": 1804.2,
          "dist": 0.3385,
          "hit": true
        },
        {
          "d": -0.3,
          "price": 1578.67,
          "dist": 0.1711,
          "hit": true
        },
        {
          "d": -0.4,
          "price": 1353.15,
          "dist": 0.0038,
          "hit": true
        },
        {
          "d": -0.5,
          "price": 1127.62,
          "dist": -0.1635,
          "hit": false
        }
      ],
      "platforms": [
        {
          "low": 1279.66,
          "high": 1488.66,
          "mid": 1380.72,
          "days": 107,
          "first": "2025-12-02",
          "last": "2026-12-11",
          "type": "current",
          "dist": 0.0243
        },
        {
          "low": 1640.46,
          "high": 1718.69,
          "mid": 1678.99,
          "days": 33,
          "first": "2026-05-06",
          "last": "2026-09-23",
          "type": "resistance",
          "dist": 0.2456
        },
        {
          "low": 1552.89,
          "high": 1571.07,
          "mid": 1559.6,
          "days": 9,
          "first": "2026-01-23",
          "last": "2026-09-29",
          "type": "resistance",
          "dist": 0.157
        }
      ],
      "zone": "回撤40–50%",
      "zoneDesc": "仅描述窗口高点回撤深度，不构成加仓或投资机会判断"
    }
  ],
  "pipeline": {
    "state": {
      "QQQ": {
        "maxHit": 0.1,
        "asOf": "2026-12-11"
      },
      "SPY": {
        "maxHit": 0,
        "asOf": "2026-12-11"
      },
      "DIA": {
        "maxHit": 0.1,
        "asOf": "2026-12-11"
      },
      "IWM": {
        "maxHit": 0.1,
        "asOf": "2026-12-11"
      },
      "SH000001": {
        "maxHit": 0.1,
        "asOf": "2026-12-11"
      },
      "SH000300": {
        "maxHit": 0.3,
        "asOf": "2026-12-11"
      },
      "SH000510": {
        "maxHit": 0.2,
        "asOf": "2026-12-11"
      },
      "SZ399006": {
        "maxHit": 0.4,
        "asOf": "2026-12-11"
      },
      "SH000688": {
        "maxHit": 0.4,
        "asOf": "2026-12-11"
      }
    },
    "pendingAlerts": [],
    "acknowledgedIds": []
  }
};
