/* Generated snapshot; state/outbox are embedded as authority. */
window.DRAWDOWN = {
  "meta": {
    "schemaVersion": 2,
    "asOf": "2026-12-26T05:03:16.386206+00:00",
    "generatedBy": "scripts/fetch_drawdown.py",
    "refreshCadence": "按需运行；实际定时任务需独立核验",
    "sources": {
      "US": "沿用各宽基上期来源；不切源、不补实时价",
      "A": "沿用各宽基上期来源；不切源、不补实时价"
    },
    "note": "窗口最多2000交易日；不足时明确标注。历史最高价未核验则为null。仅描述回撤深度，不自动判定投资机会。",
    "generationId": "bcaf192d4d344ff9a523f45c"
  },
  "indices": [
    {
      "code": "QQQ",
      "name": "纳斯达克100",
      "market": "US",
      "ccy": "USD",
      "source": "AkShare(新浪)",
      "asOf": "2026-12-24",
      "price": 680.84,
      "peak": {
        "value": 762.86,
        "date": "2026-10-06",
        "kind": "rolling_2000_sessions",
        "windowLimit": 2000,
        "sampleSessions": 2000,
        "windowStart": "2019-01-11",
        "windowEnd": "2026-12-24",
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
        "expectedSession": "2026-12-24",
        "calendar": "XNYS",
        "settlementDelayMinutes": 20,
        "observedAt": "2026-12-26T05:03:16.386206+00:00",
        "rows": 2000,
        "start": "2019-01-11",
        "end": "2026-12-24",
        "approvedJumps": [],
        "reviewedBars": [],
        "reviewedSplits": []
      },
      "drawdown": -0.1075,
      "ma200": {
        "value": 688.55,
        "dist": -0.0112
      },
      "levels": [
        {
          "d": -0.1,
          "price": 686.57,
          "dist": 0.0084,
          "hit": true
        },
        {
          "d": -0.2,
          "price": 610.29,
          "dist": -0.1036,
          "hit": false
        },
        {
          "d": -0.3,
          "price": 534.0,
          "dist": -0.2157,
          "hit": false
        },
        {
          "d": -0.4,
          "price": 457.72,
          "dist": -0.3277,
          "hit": false
        },
        {
          "d": -0.5,
          "price": 381.43,
          "dist": -0.4398,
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
          "dist": 0.0517
        },
        {
          "low": 599.75,
          "high": 626.65,
          "mid": 612.86,
          "days": 53,
          "first": "2025-12-29",
          "last": "2026-12-15",
          "type": "support",
          "dist": -0.0998
        },
        {
          "low": 739.77,
          "high": 747.46,
          "mid": 743.03,
          "days": 15,
          "first": "2026-06-01",
          "last": "2026-10-13",
          "type": "resistance",
          "dist": 0.0913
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
      "asOf": "2026-12-24",
      "price": 740.23,
      "peak": {
        "value": 781.62,
        "date": "2026-10-06",
        "kind": "rolling_2000_sessions",
        "windowLimit": 2000,
        "sampleSessions": 2000,
        "windowStart": "2019-01-11",
        "windowEnd": "2026-12-24",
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
        "expectedSession": "2026-12-24",
        "calendar": "XNYS",
        "settlementDelayMinutes": 20,
        "observedAt": "2026-12-26T05:03:16.386206+00:00",
        "rows": 2000,
        "start": "2019-01-11",
        "end": "2026-12-24",
        "approvedJumps": [],
        "reviewedBars": [],
        "reviewedSplits": []
      },
      "drawdown": -0.053,
      "ma200": {
        "value": 737.04,
        "dist": 0.0043
      },
      "levels": [
        {
          "d": -0.1,
          "price": 703.46,
          "dist": -0.0497,
          "hit": false
        },
        {
          "d": -0.2,
          "price": 625.3,
          "dist": -0.1553,
          "hit": false
        },
        {
          "d": -0.3,
          "price": 547.13,
          "dist": -0.2609,
          "hit": false
        },
        {
          "d": -0.4,
          "price": 468.97,
          "dist": -0.3665,
          "hit": false
        },
        {
          "d": -0.5,
          "price": 390.81,
          "dist": -0.472,
          "hit": false
        }
      ],
      "platforms": [
        {
          "low": 732.44,
          "high": 773.17,
          "mid": 753.75,
          "days": 126,
          "first": "2026-05-06",
          "last": "2026-12-24",
          "type": "current",
          "dist": 0.0183
        },
        {
          "low": 679.46,
          "high": 696.15,
          "mid": 688.64,
          "days": 51,
          "first": "2025-12-29",
          "last": "2026-12-16",
          "type": "support",
          "dist": -0.0697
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
      "asOf": "2026-12-24",
      "price": 504.53,
      "peak": {
        "value": 546.75,
        "date": "2026-08-05",
        "kind": "rolling_2000_sessions",
        "windowLimit": 2000,
        "sampleSessions": 2000,
        "windowStart": "2019-01-11",
        "windowEnd": "2026-12-24",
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
        "expectedSession": "2026-12-24",
        "calendar": "XNYS",
        "settlementDelayMinutes": 20,
        "observedAt": "2026-12-26T05:03:16.386206+00:00",
        "rows": 2000,
        "start": "2019-01-11",
        "end": "2026-12-24",
        "approvedJumps": [],
        "reviewedBars": [],
        "reviewedSplits": []
      },
      "drawdown": -0.0772,
      "ma200": {
        "value": 508.61,
        "dist": -0.008
      },
      "levels": [
        {
          "d": -0.1,
          "price": 492.07,
          "dist": -0.0247,
          "hit": false
        },
        {
          "d": -0.2,
          "price": 437.4,
          "dist": -0.1331,
          "hit": false
        },
        {
          "d": -0.3,
          "price": 382.72,
          "dist": -0.2414,
          "hit": false
        },
        {
          "d": -0.4,
          "price": 328.05,
          "dist": -0.3498,
          "hit": false
        },
        {
          "d": -0.5,
          "price": 273.38,
          "dist": -0.4581,
          "hit": false
        }
      ],
      "platforms": [
        {
          "low": 488.01,
          "high": 497.01,
          "mid": 492.9,
          "days": 58,
          "first": "2026-01-05",
          "last": "2026-12-18",
          "type": "support",
          "dist": -0.0231
        },
        {
          "low": 515.41,
          "high": 524.49,
          "mid": 519.98,
          "days": 56,
          "first": "2026-06-04",
          "last": "2026-11-16",
          "type": "resistance",
          "dist": 0.0306
        },
        {
          "low": 506.88,
          "high": 509.7,
          "mid": 508.19,
          "days": 16,
          "first": "2026-05-27",
          "last": "2026-12-09",
          "type": "resistance",
          "dist": 0.0073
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
      "asOf": "2026-12-24",
      "price": 268.15,
      "peak": {
        "value": 305.18,
        "date": "2026-08-14",
        "kind": "rolling_2000_sessions",
        "windowLimit": 2000,
        "sampleSessions": 2000,
        "windowStart": "2019-01-11",
        "windowEnd": "2026-12-24",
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
        "expectedSession": "2026-12-24",
        "calendar": "XNYS",
        "settlementDelayMinutes": 20,
        "observedAt": "2026-12-26T05:03:16.386206+00:00",
        "rows": 2000,
        "start": "2019-01-11",
        "end": "2026-12-24",
        "approvedJumps": [],
        "reviewedBars": [],
        "reviewedSplits": []
      },
      "drawdown": -0.1213,
      "ma200": {
        "value": 280.38,
        "dist": -0.0436
      },
      "levels": [
        {
          "d": -0.1,
          "price": 274.66,
          "dist": 0.0243,
          "hit": true
        },
        {
          "d": -0.2,
          "price": 244.14,
          "dist": -0.0895,
          "hit": false
        },
        {
          "d": -0.3,
          "price": 213.63,
          "dist": -0.2033,
          "hit": false
        },
        {
          "d": -0.4,
          "price": 183.11,
          "dist": -0.3171,
          "hit": false
        },
        {
          "d": -0.5,
          "price": 152.59,
          "dist": -0.431,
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
          "dist": 0.0441
        },
        {
          "low": 289.88,
          "high": 295.77,
          "mid": 292.91,
          "days": 34,
          "first": "2026-05-26",
          "last": "2026-09-09",
          "type": "resistance",
          "dist": 0.0923
        },
        {
          "low": 263.19,
          "high": 265.76,
          "mid": 264.45,
          "days": 23,
          "first": "2026-01-14",
          "last": "2026-12-22",
          "type": "support",
          "dist": -0.0138
        },
        {
          "low": 298.9,
          "high": 299.83,
          "mid": 299.3,
          "days": 9,
          "first": "2026-06-25",
          "last": "2026-08-27",
          "type": "resistance",
          "dist": 0.1162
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
      "asOf": "2026-12-25",
      "price": 3557.74,
      "peak": {
        "value": 4258.86,
        "date": "2026-05-14",
        "kind": "rolling_2000_sessions",
        "windowLimit": 2000,
        "sampleSessions": 2000,
        "windowStart": "2018-09-26",
        "windowEnd": "2026-12-25",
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
        "expectedSession": "2026-12-25",
        "calendar": "XSHG",
        "settlementDelayMinutes": 20,
        "observedAt": "2026-12-26T05:03:16.386206+00:00",
        "rows": 2000,
        "start": "2018-09-26",
        "end": "2026-12-25",
        "approvedJumps": [],
        "reviewedBars": [],
        "reviewedSplits": []
      },
      "drawdown": -0.1646,
      "ma200": {
        "value": 3895.24,
        "dist": -0.0866
      },
      "levels": [
        {
          "d": -0.1,
          "price": 3832.97,
          "dist": 0.0774,
          "hit": true
        },
        {
          "d": -0.2,
          "price": 3407.09,
          "dist": -0.0423,
          "hit": false
        },
        {
          "d": -0.3,
          "price": 2981.2,
          "dist": -0.1621,
          "hit": false
        },
        {
          "d": -0.4,
          "price": 2555.32,
          "dist": -0.2818,
          "hit": false
        },
        {
          "d": -0.5,
          "price": 2129.43,
          "dist": -0.4015,
          "hit": false
        }
      ],
      "platforms": [
        {
          "low": 4075.1,
          "high": 4165.29,
          "mid": 4114.47,
          "days": 71,
          "first": "2026-01-06",
          "last": "2026-07-01",
          "type": "resistance",
          "dist": 0.1565
        },
        {
          "low": 3923.29,
          "high": 3996.16,
          "mid": 3958.65,
          "days": 44,
          "first": "2025-12-24",
          "last": "2026-09-23",
          "type": "resistance",
          "dist": 0.1127
        },
        {
          "low": 3875.6,
          "high": 3890.16,
          "mid": 3883.11,
          "days": 14,
          "first": "2025-12-18",
          "last": "2026-09-24",
          "type": "resistance",
          "dist": 0.0915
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
      "asOf": "2026-12-25",
      "price": 3902.84,
      "peak": {
        "value": 5930.91,
        "date": "2021-02-18",
        "kind": "rolling_2000_sessions",
        "windowLimit": 2000,
        "sampleSessions": 2000,
        "windowStart": "2018-09-26",
        "windowEnd": "2026-12-25",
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
        "expectedSession": "2026-12-25",
        "calendar": "XSHG",
        "settlementDelayMinutes": 20,
        "observedAt": "2026-12-26T05:03:16.386206+00:00",
        "rows": 2000,
        "start": "2018-09-26",
        "end": "2026-12-25",
        "approvedJumps": [],
        "reviewedBars": [],
        "reviewedSplits": []
      },
      "drawdown": -0.3419,
      "ma200": {
        "value": 4513.01,
        "dist": -0.1352
      },
      "levels": [
        {
          "d": -0.1,
          "price": 5337.82,
          "dist": 0.3677,
          "hit": true
        },
        {
          "d": -0.2,
          "price": 4744.73,
          "dist": 0.2157,
          "hit": true
        },
        {
          "d": -0.3,
          "price": 4151.64,
          "dist": 0.0637,
          "hit": true
        },
        {
          "d": -0.4,
          "price": 3558.55,
          "dist": -0.0882,
          "hit": false
        },
        {
          "d": -0.5,
          "price": 2965.45,
          "dist": -0.2402,
          "hit": false
        }
      ],
      "platforms": [
        {
          "low": 4526.07,
          "high": 4801.81,
          "mid": 4670.95,
          "days": 132,
          "first": "2025-12-17",
          "last": "2026-09-22",
          "type": "resistance",
          "dist": 0.1968
        },
        {
          "low": 3976.46,
          "high": 4013.84,
          "mid": 3992.59,
          "days": 17,
          "first": "2026-10-30",
          "last": "2026-12-21",
          "type": "resistance",
          "dist": 0.023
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
      "asOf": "2026-12-25",
      "price": 4686.13,
      "peak": {
        "value": 6375.33,
        "date": "2026-06-22",
        "kind": "rolling_2000_sessions",
        "windowLimit": 2000,
        "sampleSessions": 548,
        "windowStart": "2024-09-23",
        "windowEnd": "2026-12-25",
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
        "expectedSession": "2026-12-25",
        "calendar": "XSHG",
        "settlementDelayMinutes": 20,
        "observedAt": "2026-12-26T05:03:16.386206+00:00",
        "rows": 548,
        "start": "2024-09-23",
        "end": "2026-12-25",
        "approvedJumps": [],
        "reviewedBars": [],
        "reviewedSplits": []
      },
      "drawdown": -0.265,
      "ma200": {
        "value": 5577.84,
        "dist": -0.1599
      },
      "levels": [
        {
          "d": -0.1,
          "price": 5737.8,
          "dist": 0.2244,
          "hit": true
        },
        {
          "d": -0.2,
          "price": 5100.26,
          "dist": 0.0884,
          "hit": true
        },
        {
          "d": -0.3,
          "price": 4462.73,
          "dist": -0.0477,
          "hit": false
        },
        {
          "d": -0.4,
          "price": 3825.2,
          "dist": -0.1837,
          "hit": false
        },
        {
          "d": -0.5,
          "price": 3187.66,
          "dist": -0.3198,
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
          "dist": 0.2558
        },
        {
          "low": 5571.45,
          "high": 5669.91,
          "mid": 5622.66,
          "days": 33,
          "first": "2025-12-22",
          "last": "2026-09-23",
          "type": "resistance",
          "dist": 0.1999
        },
        {
          "low": 4793.31,
          "high": 4823.28,
          "mid": 4813.25,
          "days": 11,
          "first": "2026-10-30",
          "last": "2026-12-21",
          "type": "resistance",
          "dist": 0.0271
        },
        {
          "low": 6097.12,
          "high": 6121.09,
          "mid": 6110.3,
          "days": 11,
          "first": "2026-05-15",
          "last": "2026-07-09",
          "type": "resistance",
          "dist": 0.3039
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
      "asOf": "2026-12-25",
      "price": 2189.33,
      "peak": {
        "value": 4380.41,
        "date": "2026-06-25",
        "kind": "rolling_2000_sessions",
        "windowLimit": 2000,
        "sampleSessions": 2000,
        "windowStart": "2018-09-26",
        "windowEnd": "2026-12-25",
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
        "expectedSession": "2026-12-25",
        "calendar": "XSHG",
        "settlementDelayMinutes": 20,
        "observedAt": "2026-12-26T05:03:16.386206+00:00",
        "rows": 2000,
        "start": "2018-09-26",
        "end": "2026-12-25",
        "approvedJumps": [
          "2024-09-30",
          "2024-10-08"
        ],
        "reviewedBars": [],
        "reviewedSplits": []
      },
      "drawdown": -0.5002,
      "ma200": {
        "value": 3297.5,
        "dist": -0.3361
      },
      "levels": [
        {
          "d": -0.1,
          "price": 3942.37,
          "dist": 0.8007,
          "hit": true
        },
        {
          "d": -0.2,
          "price": 3504.33,
          "dist": 0.6006,
          "hit": true
        },
        {
          "d": -0.3,
          "price": 3066.29,
          "dist": 0.4006,
          "hit": true
        },
        {
          "d": -0.4,
          "price": 2628.25,
          "dist": 0.2005,
          "hit": true
        },
        {
          "d": -0.5,
          "price": 2190.2,
          "dist": 0.0004,
          "hit": true
        }
      ],
      "platforms": [
        {
          "low": 3191.98,
          "high": 3399.93,
          "mid": 3307.09,
          "days": 89,
          "first": "2025-12-22",
          "last": "2026-09-24",
          "type": "resistance",
          "dist": 0.5105
        },
        {
          "low": 2278.99,
          "high": 2354.09,
          "mid": 2312.68,
          "days": 16,
          "first": "2026-11-16",
          "last": "2026-12-22",
          "type": "resistance",
          "dist": 0.0563
        },
        {
          "low": 3677.15,
          "high": 3705.56,
          "mid": 3686.64,
          "days": 8,
          "first": "2026-04-17",
          "last": "2026-08-18",
          "type": "resistance",
          "dist": 0.6839
        },
        {
          "low": 3804.7,
          "high": 3845.35,
          "mid": 3826.13,
          "days": 8,
          "first": "2026-05-07",
          "last": "2026-07-15",
          "type": "resistance",
          "dist": 0.7476
        }
      ],
      "zone": "回撤50%以上",
      "zoneDesc": "仅描述窗口高点回撤深度，不构成加仓或投资机会判断"
    },
    {
      "code": "SH000688",
      "name": "科创50",
      "market": "A",
      "ccy": "CNY",
      "source": "腾讯证券",
      "asOf": "2026-12-25",
      "price": 1234.62,
      "peak": {
        "value": 2255.25,
        "date": "2026-07-01",
        "kind": "rolling_2000_sessions",
        "windowLimit": 2000,
        "sampleSessions": 1693,
        "windowStart": "2020-01-02",
        "windowEnd": "2026-12-25",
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
        "expectedSession": "2026-12-25",
        "calendar": "XSHG",
        "settlementDelayMinutes": 20,
        "observedAt": "2026-12-26T05:03:16.386206+00:00",
        "rows": 1693,
        "start": "2020-01-02",
        "end": "2026-12-25",
        "approvedJumps": [
          "2024-09-30",
          "2024-10-08",
          "2026-11-27"
        ],
        "reviewedBars": [],
        "reviewedSplits": []
      },
      "drawdown": -0.4526,
      "ma200": {
        "value": 1551.62,
        "dist": -0.2043
      },
      "levels": [
        {
          "d": -0.1,
          "price": 2029.73,
          "dist": 0.644,
          "hit": true
        },
        {
          "d": -0.2,
          "price": 1804.2,
          "dist": 0.4613,
          "hit": true
        },
        {
          "d": -0.3,
          "price": 1578.67,
          "dist": 0.2787,
          "hit": true
        },
        {
          "d": -0.4,
          "price": 1353.15,
          "dist": 0.096,
          "hit": true
        },
        {
          "d": -0.5,
          "price": 1127.62,
          "dist": -0.0867,
          "hit": false
        }
      ],
      "platforms": [
        {
          "low": 1256.96,
          "high": 1488.66,
          "mid": 1373.68,
          "days": 112,
          "first": "2025-12-16",
          "last": "2026-12-24",
          "type": "resistance",
          "dist": 0.1126
        },
        {
          "low": 1640.46,
          "high": 1718.69,
          "mid": 1678.99,
          "days": 33,
          "first": "2026-05-06",
          "last": "2026-09-23",
          "type": "resistance",
          "dist": 0.3599
        },
        {
          "low": 1552.89,
          "high": 1571.07,
          "mid": 1559.6,
          "days": 9,
          "first": "2026-01-23",
          "last": "2026-09-29",
          "type": "resistance",
          "dist": 0.2632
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
        "asOf": "2026-12-24"
      },
      "SPY": {
        "maxHit": 0,
        "asOf": "2026-12-24"
      },
      "DIA": {
        "maxHit": 0,
        "asOf": "2026-12-24"
      },
      "IWM": {
        "maxHit": 0.1,
        "asOf": "2026-12-24"
      },
      "SH000001": {
        "maxHit": 0.1,
        "asOf": "2026-12-25"
      },
      "SH000300": {
        "maxHit": 0.3,
        "asOf": "2026-12-25"
      },
      "SH000510": {
        "maxHit": 0.2,
        "asOf": "2026-12-25"
      },
      "SZ399006": {
        "maxHit": 0.5,
        "asOf": "2026-12-25"
      },
      "SH000688": {
        "maxHit": 0.4,
        "asOf": "2026-12-25"
      }
    },
    "pendingAlerts": [],
    "acknowledgedIds": []
  }
};
