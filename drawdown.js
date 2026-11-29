/* Generated snapshot; state/outbox are embedded as authority. */
window.DRAWDOWN = {
  "meta": {
    "schemaVersion": 2,
    "asOf": "2026-11-29T12:48:30.480125+00:00",
    "generatedBy": "scripts/fetch_drawdown.py",
    "refreshCadence": "按需运行；实际定时任务需独立核验",
    "sources": {
      "US": "优先长桥；备用 Yahoo / AkShare 新浪；不补实时价",
      "A": "优先长桥；备用腾讯 / AkShare 新浪；不补实时价"
    },
    "note": "窗口最多2000交易日；不足时明确标注。历史最高价未核验则为null。仅描述回撤深度，不自动判定投资机会。",
    "generationId": "01bcb1a13efa613987176b0a"
  },
  "indices": [
    {
      "code": "QQQ",
      "name": "纳斯达克100",
      "market": "US",
      "ccy": "USD",
      "source": "Longbridge",
      "asOf": "2026-11-27",
      "price": 650.99,
      "peak": {
        "value": 762.86,
        "date": "2026-10-06",
        "kind": "rolling_2000_sessions",
        "windowLimit": 2000,
        "sampleSessions": 2000,
        "windowStart": "2018-12-13",
        "windowEnd": "2026-11-27",
        "fullWindow": true,
        "field": "intradayHigh"
      },
      "historicalATH": {
        "value": null,
        "reason": "未核验上市/发布以来完整同口径日线"
      },
      "priceBasis": "qfq",
      "quality": {
        "status": "checked",
        "expectedSession": "2026-11-27",
        "calendar": "XNYS",
        "settlementDelayMinutes": 20,
        "observedAt": "2026-11-29T12:48:30.480125+00:00",
        "rows": 2000,
        "start": "2018-12-13",
        "end": "2026-11-27",
        "approvedJumps": [],
        "reviewedSplits": []
      },
      "drawdown": -0.1466,
      "ma200": {
        "value": 683.69,
        "dist": -0.0478
      },
      "levels": [
        {
          "d": -0.1,
          "price": 686.57,
          "dist": 0.0547,
          "hit": true
        },
        {
          "d": -0.2,
          "price": 610.29,
          "dist": -0.0625,
          "hit": false
        },
        {
          "d": -0.3,
          "price": 534.0,
          "dist": -0.1797,
          "hit": false
        },
        {
          "d": -0.4,
          "price": 457.72,
          "dist": -0.2969,
          "hit": false
        },
        {
          "d": -0.5,
          "price": 381.43,
          "dist": -0.4141,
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
          "dist": 0.0999
        },
        {
          "low": 599.75,
          "high": 626.65,
          "mid": 614.18,
          "days": 70,
          "first": "2025-12-01",
          "last": "2026-11-20",
          "type": "support",
          "dist": -0.0565
        },
        {
          "low": 739.77,
          "high": 747.46,
          "mid": 743.03,
          "days": 15,
          "first": "2026-06-01",
          "last": "2026-10-13",
          "type": "resistance",
          "dist": 0.1414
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
      "asOf": "2026-11-27",
      "price": 728.68,
      "peak": {
        "value": 781.62,
        "date": "2026-10-06",
        "kind": "rolling_2000_sessions",
        "windowLimit": 2000,
        "sampleSessions": 2000,
        "windowStart": "2018-12-13",
        "windowEnd": "2026-11-27",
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
        "expectedSession": "2026-11-27",
        "calendar": "XNYS",
        "settlementDelayMinutes": 20,
        "observedAt": "2026-11-29T12:48:30.480125+00:00",
        "rows": 2000,
        "start": "2018-12-13",
        "end": "2026-11-27",
        "approvedJumps": [],
        "reviewedSplits": [],
        "sourceChangeAccepted": true,
        "previousSource": "Yahoo Finance",
        "baselineRevision": 0.0
      },
      "drawdown": -0.0677,
      "ma200": {
        "value": 733.34,
        "dist": -0.0064
      },
      "levels": [
        {
          "d": -0.1,
          "price": 703.46,
          "dist": -0.0346,
          "hit": false
        },
        {
          "d": -0.2,
          "price": 625.3,
          "dist": -0.1419,
          "hit": false
        },
        {
          "d": -0.3,
          "price": 547.13,
          "dist": -0.2491,
          "hit": false
        },
        {
          "d": -0.4,
          "price": 468.97,
          "dist": -0.3564,
          "hit": false
        },
        {
          "d": -0.5,
          "price": 390.81,
          "dist": -0.4637,
          "hit": false
        }
      ],
      "platforms": [
        {
          "low": 732.44,
          "high": 773.17,
          "mid": 754.56,
          "days": 120,
          "first": "2026-05-06",
          "last": "2026-11-17",
          "type": "resistance",
          "dist": 0.0355
        },
        {
          "low": 676.33,
          "high": 695.49,
          "mid": 686.58,
          "days": 72,
          "first": "2025-12-01",
          "last": "2026-11-20",
          "type": "support",
          "dist": -0.0578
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
      "asOf": "2026-11-27",
      "price": 507.75,
      "peak": {
        "value": 546.75,
        "date": "2026-08-05",
        "kind": "rolling_2000_sessions",
        "windowLimit": 2000,
        "sampleSessions": 2000,
        "windowStart": "2018-12-13",
        "windowEnd": "2026-11-27",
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
        "expectedSession": "2026-11-27",
        "calendar": "XNYS",
        "settlementDelayMinutes": 20,
        "observedAt": "2026-11-29T12:48:30.480125+00:00",
        "rows": 2000,
        "start": "2018-12-13",
        "end": "2026-11-27",
        "approvedJumps": [],
        "reviewedSplits": [],
        "sourceChangeAccepted": true,
        "previousSource": "Yahoo Finance",
        "baselineRevision": 0.0
      },
      "drawdown": -0.0713,
      "ma200": {
        "value": 507.63,
        "dist": 0.0002
      },
      "levels": [
        {
          "d": -0.1,
          "price": 492.07,
          "dist": -0.0309,
          "hit": false
        },
        {
          "d": -0.2,
          "price": 437.4,
          "dist": -0.1386,
          "hit": false
        },
        {
          "d": -0.3,
          "price": 382.72,
          "dist": -0.2462,
          "hit": false
        },
        {
          "d": -0.4,
          "price": 328.05,
          "dist": -0.3539,
          "hit": false
        },
        {
          "d": -0.5,
          "price": 273.38,
          "dist": -0.4616,
          "hit": false
        }
      ],
      "platforms": [
        {
          "low": 515.41,
          "high": 528.03,
          "mid": 521.22,
          "days": 69,
          "first": "2026-06-04",
          "last": "2026-11-16",
          "type": "resistance",
          "dist": 0.0265
        },
        {
          "low": 484.59,
          "high": 497.01,
          "mid": 491.69,
          "days": 66,
          "first": "2025-12-11",
          "last": "2026-11-23",
          "type": "support",
          "dist": -0.0316
        },
        {
          "low": 479.07,
          "high": 480.57,
          "mid": 479.74,
          "days": 9,
          "first": "2025-12-03",
          "last": "2026-04-10",
          "type": "support",
          "dist": -0.0552
        }
      ],
      "zone": "回撤不足10%",
      "zoneDesc": "仅描述窗口高点回撤深度，不构成加仓或投资机会判断"
    },
    {
      "code": "IWM",
      "name": "罗素2000",
      "market": "US",
      "ccy": "USD",
      "source": "AkShare(新浪)",
      "asOf": "2026-11-27",
      "price": 273.62,
      "peak": {
        "value": 305.18,
        "date": "2026-08-14",
        "kind": "rolling_2000_sessions",
        "windowLimit": 2000,
        "sampleSessions": 2000,
        "windowStart": "2018-12-13",
        "windowEnd": "2026-11-27",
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
        "expectedSession": "2026-11-27",
        "calendar": "XNYS",
        "settlementDelayMinutes": 20,
        "observedAt": "2026-11-29T12:48:30.480125+00:00",
        "rows": 2000,
        "start": "2018-12-13",
        "end": "2026-11-27",
        "approvedJumps": [],
        "reviewedSplits": [],
        "sourceChangeAccepted": true,
        "previousSource": "Yahoo Finance",
        "baselineRevision": 0.0
      },
      "drawdown": -0.1034,
      "ma200": {
        "value": 279.63,
        "dist": -0.0215
      },
      "levels": [
        {
          "d": -0.1,
          "price": 274.66,
          "dist": 0.0038,
          "hit": true
        },
        {
          "d": -0.2,
          "price": 244.14,
          "dist": -0.1077,
          "hit": false
        },
        {
          "d": -0.3,
          "price": 213.63,
          "dist": -0.2192,
          "hit": false
        },
        {
          "d": -0.4,
          "price": 183.11,
          "dist": -0.3308,
          "hit": false
        },
        {
          "d": -0.5,
          "price": 152.59,
          "dist": -0.4423,
          "hit": false
        }
      ],
      "platforms": [
        {
          "low": 276.48,
          "high": 285.43,
          "mid": 280.71,
          "days": 56,
          "first": "2026-04-20",
          "last": "2026-11-13",
          "type": "resistance",
          "dist": 0.0259
        },
        {
          "low": 289.88,
          "high": 295.77,
          "mid": 292.91,
          "days": 34,
          "first": "2026-05-26",
          "last": "2026-09-09",
          "type": "resistance",
          "dist": 0.0705
        },
        {
          "low": 248.78,
          "high": 253.85,
          "mid": 251.38,
          "days": 28,
          "first": "2025-12-03",
          "last": "2026-04-07",
          "type": "support",
          "dist": -0.0813
        },
        {
          "low": 263.19,
          "high": 265.76,
          "mid": 264.45,
          "days": 19,
          "first": "2026-01-14",
          "last": "2026-11-23",
          "type": "support",
          "dist": -0.0335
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
      "source": "Longbridge",
      "asOf": "2026-11-27",
      "price": 3606.49,
      "peak": {
        "value": 4258.86,
        "date": "2026-05-14",
        "kind": "rolling_2000_sessions",
        "windowLimit": 2000,
        "sampleSessions": 2000,
        "windowStart": "2018-08-28",
        "windowEnd": "2026-11-27",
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
        "expectedSession": "2026-11-27",
        "calendar": "XSHG",
        "settlementDelayMinutes": 20,
        "observedAt": "2026-11-29T12:48:30.480125+00:00",
        "rows": 2000,
        "start": "2018-08-28",
        "end": "2026-11-27",
        "approvedJumps": [],
        "reviewedSplits": []
      },
      "drawdown": -0.1532,
      "ma200": {
        "value": 3944.1,
        "dist": -0.0856
      },
      "levels": [
        {
          "d": -0.1,
          "price": 3832.97,
          "dist": 0.0628,
          "hit": true
        },
        {
          "d": -0.2,
          "price": 3407.09,
          "dist": -0.0553,
          "hit": false
        },
        {
          "d": -0.3,
          "price": 2981.2,
          "dist": -0.1734,
          "hit": false
        },
        {
          "d": -0.4,
          "price": 2555.32,
          "dist": -0.2915,
          "hit": false
        },
        {
          "d": -0.5,
          "price": 2129.43,
          "dist": -0.4096,
          "hit": false
        }
      ],
      "platforms": [
        {
          "low": 3864.18,
          "high": 3996.16,
          "mid": 3923.88,
          "days": 94,
          "first": "2025-11-18",
          "last": "2026-09-24",
          "type": "resistance",
          "dist": 0.088
        },
        {
          "low": 4075.1,
          "high": 4165.29,
          "mid": 4114.47,
          "days": 71,
          "first": "2026-01-06",
          "last": "2026-07-01",
          "type": "resistance",
          "dist": 0.1409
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
      "source": "Longbridge",
      "asOf": "2026-11-27",
      "price": 4063.06,
      "peak": {
        "value": 5930.91,
        "date": "2021-02-18",
        "kind": "rolling_2000_sessions",
        "windowLimit": 2000,
        "sampleSessions": 2000,
        "windowStart": "2018-08-28",
        "windowEnd": "2026-11-27",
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
        "expectedSession": "2026-11-27",
        "calendar": "XSHG",
        "settlementDelayMinutes": 20,
        "observedAt": "2026-11-29T12:48:30.480125+00:00",
        "rows": 2000,
        "start": "2018-08-28",
        "end": "2026-11-27",
        "approvedJumps": [],
        "reviewedSplits": []
      },
      "drawdown": -0.3149,
      "ma200": {
        "value": 4581.86,
        "dist": -0.1132
      },
      "levels": [
        {
          "d": -0.1,
          "price": 5337.82,
          "dist": 0.3137,
          "hit": true
        },
        {
          "d": -0.2,
          "price": 4744.73,
          "dist": 0.1678,
          "hit": true
        },
        {
          "d": -0.3,
          "price": 4151.64,
          "dist": 0.0218,
          "hit": true
        },
        {
          "d": -0.4,
          "price": 3558.55,
          "dist": -0.1242,
          "hit": false
        },
        {
          "d": -0.5,
          "price": 2965.45,
          "dist": -0.2701,
          "hit": false
        }
      ],
      "platforms": [
        {
          "low": 4526.07,
          "high": 4801.81,
          "mid": 4660.57,
          "days": 147,
          "first": "2025-11-18",
          "last": "2026-09-22",
          "type": "resistance",
          "dist": 0.1471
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
      "source": "Longbridge",
      "asOf": "2026-11-27",
      "price": 4853.29,
      "peak": {
        "value": 6375.34,
        "date": "2026-06-22",
        "kind": "rolling_2000_sessions",
        "windowLimit": 2000,
        "sampleSessions": 528,
        "windowStart": "2024-09-23",
        "windowEnd": "2026-11-27",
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
        "expectedSession": "2026-11-27",
        "calendar": "XSHG",
        "settlementDelayMinutes": 20,
        "observedAt": "2026-11-29T12:48:30.480125+00:00",
        "rows": 528,
        "start": "2024-09-23",
        "end": "2026-11-27",
        "approvedJumps": [],
        "reviewedSplits": []
      },
      "drawdown": -0.2387,
      "ma200": {
        "value": 5684.38,
        "dist": -0.1462
      },
      "levels": [
        {
          "d": -0.1,
          "price": 5737.81,
          "dist": 0.1823,
          "hit": true
        },
        {
          "d": -0.2,
          "price": 5100.27,
          "dist": 0.0509,
          "hit": true
        },
        {
          "d": -0.3,
          "price": 4462.74,
          "dist": -0.0805,
          "hit": false
        },
        {
          "d": -0.4,
          "price": 3825.2,
          "dist": -0.2118,
          "hit": false
        },
        {
          "d": -0.5,
          "price": 3187.67,
          "dist": -0.3432,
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
          "dist": 0.2125
        },
        {
          "low": 5461.75,
          "high": 5669.92,
          "mid": 5570.43,
          "days": 63,
          "first": "2025-11-18",
          "last": "2026-09-24",
          "type": "resistance",
          "dist": 0.1478
        },
        {
          "low": 6097.12,
          "high": 6121.09,
          "mid": 6110.3,
          "days": 11,
          "first": "2026-05-15",
          "last": "2026-07-09",
          "type": "resistance",
          "dist": 0.259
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
      "source": "Longbridge",
      "asOf": "2026-11-27",
      "price": 2443.96,
      "peak": {
        "value": 4380.41,
        "date": "2026-06-25",
        "kind": "rolling_2000_sessions",
        "windowLimit": 2000,
        "sampleSessions": 2000,
        "windowStart": "2018-08-28",
        "windowEnd": "2026-11-27",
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
        "expectedSession": "2026-11-27",
        "calendar": "XSHG",
        "settlementDelayMinutes": 20,
        "observedAt": "2026-11-29T12:48:30.480125+00:00",
        "rows": 2000,
        "start": "2018-08-28",
        "end": "2026-11-27",
        "approvedJumps": [
          "2024-09-30",
          "2024-10-08"
        ],
        "reviewedSplits": []
      },
      "drawdown": -0.4421,
      "ma200": {
        "value": 3391.8,
        "dist": -0.2795
      },
      "levels": [
        {
          "d": -0.1,
          "price": 3942.37,
          "dist": 0.6131,
          "hit": true
        },
        {
          "d": -0.2,
          "price": 3504.33,
          "dist": 0.4339,
          "hit": true
        },
        {
          "d": -0.3,
          "price": 3066.29,
          "dist": 0.2546,
          "hit": true
        },
        {
          "d": -0.4,
          "price": 2628.25,
          "dist": 0.0754,
          "hit": true
        },
        {
          "d": -0.5,
          "price": 2190.2,
          "dist": -0.1038,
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
          "dist": 0.3513
        },
        {
          "low": 3677.15,
          "high": 3705.56,
          "mid": 3686.64,
          "days": 8,
          "first": "2026-04-17",
          "last": "2026-08-18",
          "type": "resistance",
          "dist": 0.5085
        },
        {
          "low": 3804.7,
          "high": 3845.35,
          "mid": 3826.13,
          "days": 8,
          "first": "2026-05-07",
          "last": "2026-07-15",
          "type": "resistance",
          "dist": 0.5655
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
      "asOf": "2026-11-27",
      "price": 1346.25,
      "peak": {
        "value": 2255.25,
        "date": "2026-07-01",
        "kind": "rolling_2000_sessions",
        "windowLimit": 2000,
        "sampleSessions": 1673,
        "windowStart": "2020-01-02",
        "windowEnd": "2026-11-27",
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
        "expectedSession": "2026-11-27",
        "calendar": "XSHG",
        "settlementDelayMinutes": 20,
        "observedAt": "2026-11-29T12:48:30.480125+00:00",
        "rows": 1673,
        "start": "2020-01-02",
        "end": "2026-11-27",
        "approvedJumps": [
          "2024-09-30",
          "2024-10-08",
          "2026-11-27"
        ],
        "reviewedSplits": []
      },
      "drawdown": -0.4031,
      "ma200": {
        "value": 1563.27,
        "dist": -0.1388
      },
      "levels": [
        {
          "d": -0.1,
          "price": 2029.73,
          "dist": 0.5077,
          "hit": true
        },
        {
          "d": -0.2,
          "price": 1804.2,
          "dist": 0.3402,
          "hit": true
        },
        {
          "d": -0.3,
          "price": 1578.67,
          "dist": 0.1726,
          "hit": true
        },
        {
          "d": -0.4,
          "price": 1353.15,
          "dist": 0.0051,
          "hit": true
        },
        {
          "d": -0.5,
          "price": 1127.62,
          "dist": -0.1624,
          "hit": false
        }
      ],
      "platforms": [
        {
          "low": 1279.66,
          "high": 1359.87,
          "mid": 1325.05,
          "days": 57,
          "first": "2025-11-18",
          "last": "2026-11-27",
          "type": "current",
          "dist": -0.0157
        },
        {
          "low": 1405.07,
          "high": 1488.66,
          "mid": 1449.16,
          "days": 38,
          "first": "2026-01-06",
          "last": "2026-10-13",
          "type": "resistance",
          "dist": 0.0764
        },
        {
          "low": 1640.46,
          "high": 1718.69,
          "mid": 1678.99,
          "days": 33,
          "first": "2026-05-06",
          "last": "2026-09-23",
          "type": "resistance",
          "dist": 0.2472
        },
        {
          "low": 1552.89,
          "high": 1571.07,
          "mid": 1559.6,
          "days": 9,
          "first": "2026-01-23",
          "last": "2026-09-29",
          "type": "resistance",
          "dist": 0.1585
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
        "asOf": "2026-11-27"
      },
      "SPY": {
        "maxHit": 0,
        "asOf": "2026-11-27"
      },
      "DIA": {
        "maxHit": 0,
        "asOf": "2026-11-27"
      },
      "IWM": {
        "maxHit": 0.1,
        "asOf": "2026-11-27"
      },
      "SH000001": {
        "maxHit": 0.1,
        "asOf": "2026-11-27"
      },
      "SH000300": {
        "maxHit": 0.3,
        "asOf": "2026-11-27"
      },
      "SH000510": {
        "maxHit": 0.2,
        "asOf": "2026-11-27"
      },
      "SZ399006": {
        "maxHit": 0.4,
        "asOf": "2026-11-27"
      },
      "SH000688": {
        "maxHit": 0.4,
        "asOf": "2026-11-27"
      }
    },
    "pendingAlerts": [],
    "acknowledgedIds": []
  }
};
