/* Generated snapshot; state/outbox are embedded as authority. */
window.DRAWDOWN = {
  "meta": {
    "schemaVersion": 2,
    "asOf": "2026-12-06T12:06:24.870327+00:00",
    "generatedBy": "scripts/fetch_drawdown.py",
    "refreshCadence": "按需运行；实际定时任务需独立核验",
    "sources": {
      "US": "优先长桥；备用 Yahoo / AkShare 新浪；不补实时价",
      "A": "优先长桥；备用腾讯 / AkShare 新浪；不补实时价"
    },
    "note": "窗口最多2000交易日；不足时明确标注。历史最高价未核验则为null。仅描述回撤深度，不自动判定投资机会。",
    "generationId": "84e66f380b088b1a5414f79c"
  },
  "indices": [
    {
      "code": "QQQ",
      "name": "纳斯达克100",
      "market": "US",
      "ccy": "USD",
      "source": "AkShare(新浪)",
      "asOf": "2026-12-04",
      "price": 654.41,
      "peak": {
        "value": 762.86,
        "date": "2026-10-06",
        "kind": "rolling_2000_sessions",
        "windowLimit": 2000,
        "sampleSessions": 2000,
        "windowStart": "2018-12-20",
        "windowEnd": "2026-12-04",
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
        "expectedSession": "2026-12-04",
        "calendar": "XNYS",
        "settlementDelayMinutes": 20,
        "observedAt": "2026-12-06T12:06:24.870327+00:00",
        "rows": 2000,
        "start": "2018-12-20",
        "end": "2026-12-04",
        "approvedJumps": [],
        "reviewedBars": [],
        "reviewedSplits": [],
        "sourceChangeAccepted": true,
        "previousSource": "Longbridge",
        "baselineRevision": 0.0
      },
      "drawdown": -0.1422,
      "ma200": {
        "value": 685.23,
        "dist": -0.045
      },
      "levels": [
        {
          "d": -0.1,
          "price": 686.57,
          "dist": 0.0491,
          "hit": true
        },
        {
          "d": -0.2,
          "price": 610.29,
          "dist": -0.0674,
          "hit": false
        },
        {
          "d": -0.3,
          "price": 534.0,
          "dist": -0.184,
          "hit": false
        },
        {
          "d": -0.4,
          "price": 457.72,
          "dist": -0.3006,
          "hit": false
        },
        {
          "d": -0.5,
          "price": 381.43,
          "dist": -0.4171,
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
          "dist": 0.0942
        },
        {
          "low": 599.75,
          "high": 626.65,
          "mid": 613.56,
          "days": 65,
          "first": "2025-12-08",
          "last": "2026-11-20",
          "type": "support",
          "dist": -0.0624
        },
        {
          "low": 739.77,
          "high": 747.46,
          "mid": 743.03,
          "days": 15,
          "first": "2026-06-01",
          "last": "2026-10-13",
          "type": "resistance",
          "dist": 0.1354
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
      "asOf": "2026-12-04",
      "price": 728.08,
      "peak": {
        "value": 781.62,
        "date": "2026-10-06",
        "kind": "rolling_2000_sessions",
        "windowLimit": 2000,
        "sampleSessions": 2000,
        "windowStart": "2018-12-20",
        "windowEnd": "2026-12-04",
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
        "expectedSession": "2026-12-04",
        "calendar": "XNYS",
        "settlementDelayMinutes": 20,
        "observedAt": "2026-12-06T12:06:24.870327+00:00",
        "rows": 2000,
        "start": "2018-12-20",
        "end": "2026-12-04",
        "approvedJumps": [],
        "reviewedBars": [],
        "reviewedSplits": [],
        "sourceChangeAccepted": true,
        "previousSource": "Longbridge",
        "baselineRevision": 0.0
      },
      "drawdown": -0.0685,
      "ma200": {
        "value": 734.65,
        "dist": -0.0089
      },
      "levels": [
        {
          "d": -0.1,
          "price": 703.46,
          "dist": -0.0338,
          "hit": false
        },
        {
          "d": -0.2,
          "price": 625.3,
          "dist": -0.1412,
          "hit": false
        },
        {
          "d": -0.3,
          "price": 547.13,
          "dist": -0.2485,
          "hit": false
        },
        {
          "d": -0.4,
          "price": 468.97,
          "dist": -0.3559,
          "hit": false
        },
        {
          "d": -0.5,
          "price": 390.81,
          "dist": -0.4632,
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
          "dist": 0.0356
        },
        {
          "low": 676.33,
          "high": 695.49,
          "mid": 686.84,
          "days": 67,
          "first": "2025-12-08",
          "last": "2026-11-20",
          "type": "support",
          "dist": -0.0566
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
      "asOf": "2026-12-04",
      "price": 507.56,
      "peak": {
        "value": 546.75,
        "date": "2026-08-05",
        "kind": "rolling_2000_sessions",
        "windowLimit": 2000,
        "sampleSessions": 2000,
        "windowStart": "2018-12-20",
        "windowEnd": "2026-12-04",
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
        "expectedSession": "2026-12-04",
        "calendar": "XNYS",
        "settlementDelayMinutes": 20,
        "observedAt": "2026-12-06T12:06:24.870327+00:00",
        "rows": 2000,
        "start": "2018-12-20",
        "end": "2026-12-04",
        "approvedJumps": [],
        "reviewedBars": [],
        "reviewedSplits": [],
        "sourceChangeAccepted": true,
        "previousSource": "Longbridge",
        "baselineRevision": 0.0
      },
      "drawdown": -0.0717,
      "ma200": {
        "value": 507.98,
        "dist": -0.0008
      },
      "levels": [
        {
          "d": -0.1,
          "price": 492.07,
          "dist": -0.0305,
          "hit": false
        },
        {
          "d": -0.2,
          "price": 437.4,
          "dist": -0.1382,
          "hit": false
        },
        {
          "d": -0.3,
          "price": 382.72,
          "dist": -0.246,
          "hit": false
        },
        {
          "d": -0.4,
          "price": 328.05,
          "dist": -0.3537,
          "hit": false
        },
        {
          "d": -0.5,
          "price": 273.38,
          "dist": -0.4614,
          "hit": false
        }
      ],
      "platforms": [
        {
          "low": 484.59,
          "high": 497.01,
          "mid": 491.69,
          "days": 66,
          "first": "2025-12-11",
          "last": "2026-11-23",
          "type": "support",
          "dist": -0.0313
        },
        {
          "low": 515.41,
          "high": 524.49,
          "mid": 519.98,
          "days": 56,
          "first": "2026-06-04",
          "last": "2026-11-16",
          "type": "resistance",
          "dist": 0.0245
        },
        {
          "low": 508.26,
          "high": 509.7,
          "mid": 509.0,
          "days": 8,
          "first": "2026-06-03",
          "last": "2026-12-01",
          "type": "resistance",
          "dist": 0.0028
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
      "asOf": "2026-12-04",
      "price": 275.8,
      "peak": {
        "value": 305.18,
        "date": "2026-08-14",
        "kind": "rolling_2000_sessions",
        "windowLimit": 2000,
        "sampleSessions": 2000,
        "windowStart": "2018-12-20",
        "windowEnd": "2026-12-04",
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
        "expectedSession": "2026-12-04",
        "calendar": "XNYS",
        "settlementDelayMinutes": 20,
        "observedAt": "2026-12-06T12:06:24.870327+00:00",
        "rows": 2000,
        "start": "2018-12-20",
        "end": "2026-12-04",
        "approvedJumps": [],
        "reviewedBars": [],
        "reviewedSplits": [],
        "sourceChangeAccepted": true,
        "previousSource": "Longbridge",
        "baselineRevision": 0.0
      },
      "drawdown": -0.0963,
      "ma200": {
        "value": 279.96,
        "dist": -0.0149
      },
      "levels": [
        {
          "d": -0.1,
          "price": 274.66,
          "dist": -0.0041,
          "hit": false
        },
        {
          "d": -0.2,
          "price": 244.14,
          "dist": -0.1148,
          "hit": false
        },
        {
          "d": -0.3,
          "price": 213.63,
          "dist": -0.2254,
          "hit": false
        },
        {
          "d": -0.4,
          "price": 183.11,
          "dist": -0.3361,
          "hit": false
        },
        {
          "d": -0.5,
          "price": 152.59,
          "dist": -0.4467,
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
          "type": "current",
          "dist": 0.0152
        },
        {
          "low": 289.88,
          "high": 295.77,
          "mid": 292.91,
          "days": 34,
          "first": "2026-05-26",
          "last": "2026-09-09",
          "type": "resistance",
          "dist": 0.062
        },
        {
          "low": 263.19,
          "high": 265.76,
          "mid": 264.45,
          "days": 19,
          "first": "2026-01-14",
          "last": "2026-11-23",
          "type": "support",
          "dist": -0.0412
        },
        {
          "low": 298.9,
          "high": 299.83,
          "mid": 299.3,
          "days": 9,
          "first": "2026-06-25",
          "last": "2026-08-27",
          "type": "resistance",
          "dist": 0.0852
        }
      ],
      "zone": "回撤不足10%",
      "zoneDesc": "仅描述窗口高点回撤深度，不构成加仓或投资机会判断"
    },
    {
      "code": "SH000001",
      "name": "上证指数",
      "market": "A",
      "ccy": "CNY",
      "source": "腾讯证券",
      "asOf": "2026-12-04",
      "price": 3618.69,
      "peak": {
        "value": 4258.86,
        "date": "2026-05-14",
        "kind": "rolling_2000_sessions",
        "windowLimit": 2000,
        "sampleSessions": 2000,
        "windowStart": "2018-09-04",
        "windowEnd": "2026-12-04",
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
        "expectedSession": "2026-12-04",
        "calendar": "XSHG",
        "settlementDelayMinutes": 20,
        "observedAt": "2026-12-06T12:06:24.870327+00:00",
        "rows": 2000,
        "start": "2018-09-04",
        "end": "2026-12-04",
        "approvedJumps": [],
        "reviewedBars": [],
        "reviewedSplits": [],
        "sourceChangeAccepted": true,
        "previousSource": "Longbridge",
        "baselineRevision": 0.0
      },
      "drawdown": -0.1503,
      "ma200": {
        "value": 3933.19,
        "dist": -0.08
      },
      "levels": [
        {
          "d": -0.1,
          "price": 3832.97,
          "dist": 0.0592,
          "hit": true
        },
        {
          "d": -0.2,
          "price": 3407.09,
          "dist": -0.0585,
          "hit": false
        },
        {
          "d": -0.3,
          "price": 2981.2,
          "dist": -0.1762,
          "hit": false
        },
        {
          "d": -0.4,
          "price": 2555.32,
          "dist": -0.2939,
          "hit": false
        },
        {
          "d": -0.5,
          "price": 2129.43,
          "dist": -0.4115,
          "hit": false
        }
      ],
      "platforms": [
        {
          "low": 3864.18,
          "high": 3996.16,
          "mid": 3923.37,
          "days": 91,
          "first": "2025-11-25",
          "last": "2026-09-24",
          "type": "resistance",
          "dist": 0.0842
        },
        {
          "low": 4075.1,
          "high": 4165.29,
          "mid": 4114.47,
          "days": 71,
          "first": "2026-01-06",
          "last": "2026-07-01",
          "type": "resistance",
          "dist": 0.137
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
      "asOf": "2026-12-04",
      "price": 4005.79,
      "peak": {
        "value": 5930.91,
        "date": "2021-02-18",
        "kind": "rolling_2000_sessions",
        "windowLimit": 2000,
        "sampleSessions": 2000,
        "windowStart": "2018-09-04",
        "windowEnd": "2026-12-04",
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
        "expectedSession": "2026-12-04",
        "calendar": "XSHG",
        "settlementDelayMinutes": 20,
        "observedAt": "2026-12-06T12:06:24.870327+00:00",
        "rows": 2000,
        "start": "2018-09-04",
        "end": "2026-12-04",
        "approvedJumps": [],
        "reviewedBars": [],
        "reviewedSplits": [],
        "sourceChangeAccepted": true,
        "previousSource": "Longbridge",
        "baselineRevision": 0.0
      },
      "drawdown": -0.3246,
      "ma200": {
        "value": 4566.42,
        "dist": -0.1228
      },
      "levels": [
        {
          "d": -0.1,
          "price": 5337.82,
          "dist": 0.3325,
          "hit": true
        },
        {
          "d": -0.2,
          "price": 4744.73,
          "dist": 0.1845,
          "hit": true
        },
        {
          "d": -0.3,
          "price": 4151.64,
          "dist": 0.0364,
          "hit": true
        },
        {
          "d": -0.4,
          "price": 3558.55,
          "dist": -0.1116,
          "hit": false
        },
        {
          "d": -0.5,
          "price": 2965.45,
          "dist": -0.2597,
          "hit": false
        }
      ],
      "platforms": [
        {
          "low": 4526.07,
          "high": 4801.81,
          "mid": 4662.37,
          "days": 144,
          "first": "2025-11-28",
          "last": "2026-09-22",
          "type": "resistance",
          "dist": 0.1639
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
      "asOf": "2026-12-04",
      "price": 4810.76,
      "peak": {
        "value": 6375.33,
        "date": "2026-06-22",
        "kind": "rolling_2000_sessions",
        "windowLimit": 2000,
        "sampleSessions": 533,
        "windowStart": "2024-09-23",
        "windowEnd": "2026-12-04",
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
        "expectedSession": "2026-12-04",
        "calendar": "XSHG",
        "settlementDelayMinutes": 20,
        "observedAt": "2026-12-06T12:06:24.870327+00:00",
        "rows": 533,
        "start": "2024-09-23",
        "end": "2026-12-04",
        "approvedJumps": [],
        "reviewedBars": [],
        "reviewedSplits": [],
        "sourceChangeAccepted": true,
        "previousSource": "Longbridge",
        "baselineRevision": 0.0
      },
      "drawdown": -0.2454,
      "ma200": {
        "value": 5660.02,
        "dist": -0.15
      },
      "levels": [
        {
          "d": -0.1,
          "price": 5737.8,
          "dist": 0.1927,
          "hit": true
        },
        {
          "d": -0.2,
          "price": 5100.26,
          "dist": 0.0602,
          "hit": true
        },
        {
          "d": -0.3,
          "price": 4462.73,
          "dist": -0.0723,
          "hit": false
        },
        {
          "d": -0.4,
          "price": 3825.2,
          "dist": -0.2049,
          "hit": false
        },
        {
          "d": -0.5,
          "price": 3187.66,
          "dist": -0.3374,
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
          "dist": 0.2232
        },
        {
          "low": 5461.75,
          "high": 5669.91,
          "mid": 5574.21,
          "days": 60,
          "first": "2025-12-01",
          "last": "2026-09-24",
          "type": "resistance",
          "dist": 0.1587
        },
        {
          "low": 6097.12,
          "high": 6121.09,
          "mid": 6110.3,
          "days": 11,
          "first": "2026-05-15",
          "last": "2026-07-09",
          "type": "resistance",
          "dist": 0.2701
        },
        {
          "low": 4899.62,
          "high": 4921.53,
          "mid": 4908.3,
          "days": 9,
          "first": "2026-10-22",
          "last": "2026-12-03",
          "type": "resistance",
          "dist": 0.0203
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
      "asOf": "2026-12-04",
      "price": 2354.09,
      "peak": {
        "value": 4380.41,
        "date": "2026-06-25",
        "kind": "rolling_2000_sessions",
        "windowLimit": 2000,
        "sampleSessions": 2000,
        "windowStart": "2018-09-04",
        "windowEnd": "2026-12-04",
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
        "expectedSession": "2026-12-04",
        "calendar": "XSHG",
        "settlementDelayMinutes": 20,
        "observedAt": "2026-12-06T12:06:24.870327+00:00",
        "rows": 2000,
        "start": "2018-09-04",
        "end": "2026-12-04",
        "approvedJumps": [
          "2024-09-30",
          "2024-10-08"
        ],
        "reviewedBars": [],
        "reviewedSplits": [],
        "sourceChangeAccepted": true,
        "previousSource": "Longbridge",
        "baselineRevision": 0.0
      },
      "drawdown": -0.4626,
      "ma200": {
        "value": 3370.62,
        "dist": -0.3016
      },
      "levels": [
        {
          "d": -0.1,
          "price": 3942.37,
          "dist": 0.6747,
          "hit": true
        },
        {
          "d": -0.2,
          "price": 3504.33,
          "dist": 0.4886,
          "hit": true
        },
        {
          "d": -0.3,
          "price": 3066.29,
          "dist": 0.3025,
          "hit": true
        },
        {
          "d": -0.4,
          "price": 2628.25,
          "dist": 0.1165,
          "hit": true
        },
        {
          "d": -0.5,
          "price": 2190.2,
          "dist": -0.0696,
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
          "dist": 0.4029
        },
        {
          "low": 3677.15,
          "high": 3705.56,
          "mid": 3686.64,
          "days": 8,
          "first": "2026-04-17",
          "last": "2026-08-18",
          "type": "resistance",
          "dist": 0.5661
        },
        {
          "low": 3804.7,
          "high": 3845.35,
          "mid": 3826.13,
          "days": 8,
          "first": "2026-05-07",
          "last": "2026-07-15",
          "type": "resistance",
          "dist": 0.6253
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
      "asOf": "2026-12-04",
      "price": 1361.08,
      "peak": {
        "value": 2255.25,
        "date": "2026-07-01",
        "kind": "rolling_2000_sessions",
        "windowLimit": 2000,
        "sampleSessions": 1678,
        "windowStart": "2020-01-02",
        "windowEnd": "2026-12-04",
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
        "expectedSession": "2026-12-04",
        "calendar": "XSHG",
        "settlementDelayMinutes": 20,
        "observedAt": "2026-12-06T12:06:24.870327+00:00",
        "rows": 1678,
        "start": "2020-01-02",
        "end": "2026-12-04",
        "approvedJumps": [
          "2024-09-30",
          "2024-10-08",
          "2026-11-27"
        ],
        "reviewedBars": [],
        "reviewedSplits": []
      },
      "drawdown": -0.3965,
      "ma200": {
        "value": 1560.99,
        "dist": -0.1281
      },
      "levels": [
        {
          "d": -0.1,
          "price": 2029.73,
          "dist": 0.4913,
          "hit": true
        },
        {
          "d": -0.2,
          "price": 1804.2,
          "dist": 0.3256,
          "hit": true
        },
        {
          "d": -0.3,
          "price": 1578.67,
          "dist": 0.1599,
          "hit": true
        },
        {
          "d": -0.4,
          "price": 1353.15,
          "dist": -0.0058,
          "hit": false
        },
        {
          "d": -0.5,
          "price": 1127.62,
          "dist": -0.1715,
          "hit": false
        }
      ],
      "platforms": [
        {
          "low": 1279.66,
          "high": 1488.66,
          "mid": 1378.67,
          "days": 107,
          "first": "2025-11-25",
          "last": "2026-12-04",
          "type": "current",
          "dist": 0.0129
        },
        {
          "low": 1640.46,
          "high": 1718.69,
          "mid": 1678.99,
          "days": 33,
          "first": "2026-05-06",
          "last": "2026-09-23",
          "type": "resistance",
          "dist": 0.2336
        },
        {
          "low": 1552.89,
          "high": 1571.07,
          "mid": 1559.6,
          "days": 9,
          "first": "2026-01-23",
          "last": "2026-09-29",
          "type": "resistance",
          "dist": 0.1459
        }
      ],
      "zone": "回撤30–40%",
      "zoneDesc": "仅描述窗口高点回撤深度，不构成加仓或投资机会判断"
    }
  ],
  "pipeline": {
    "state": {
      "QQQ": {
        "maxHit": 0.1,
        "asOf": "2026-12-04"
      },
      "SPY": {
        "maxHit": 0,
        "asOf": "2026-12-04"
      },
      "DIA": {
        "maxHit": 0,
        "asOf": "2026-12-04"
      },
      "IWM": {
        "maxHit": 0,
        "asOf": "2026-12-04"
      },
      "SH000001": {
        "maxHit": 0.1,
        "asOf": "2026-12-04"
      },
      "SH000300": {
        "maxHit": 0.3,
        "asOf": "2026-12-04"
      },
      "SH000510": {
        "maxHit": 0.2,
        "asOf": "2026-12-04"
      },
      "SZ399006": {
        "maxHit": 0.4,
        "asOf": "2026-12-04"
      },
      "SH000688": {
        "maxHit": 0.3,
        "asOf": "2026-12-04"
      }
    },
    "pendingAlerts": [],
    "acknowledgedIds": []
  }
};
