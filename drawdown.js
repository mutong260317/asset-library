/* Generated snapshot; state/outbox are embedded as authority. */
window.DRAWDOWN = {
  "meta": {
    "schemaVersion": 2,
    "asOf": "2026-12-01T11:39:19.911520+00:00",
    "generatedBy": "scripts/fetch_drawdown.py",
    "refreshCadence": "按需运行；实际定时任务需独立核验",
    "sources": {
      "US": "优先长桥；备用 Yahoo / AkShare 新浪；不补实时价",
      "A": "优先长桥；备用腾讯 / AkShare 新浪；不补实时价"
    },
    "note": "窗口最多2000交易日；不足时明确标注。历史最高价未核验则为null。仅描述回撤深度，不自动判定投资机会。",
    "generationId": "9498a37f72d1c16655f107e0"
  },
  "indices": [
    {
      "code": "QQQ",
      "name": "纳斯达克100",
      "market": "US",
      "ccy": "USD",
      "source": "Longbridge",
      "asOf": "2026-11-30",
      "price": 658.15,
      "peak": {
        "value": 762.86,
        "date": "2026-10-06",
        "kind": "rolling_2000_sessions",
        "windowLimit": 2000,
        "sampleSessions": 2000,
        "windowStart": "2018-12-14",
        "windowEnd": "2026-11-30",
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
        "expectedSession": "2026-11-30",
        "calendar": "XNYS",
        "settlementDelayMinutes": 20,
        "observedAt": "2026-12-01T11:39:19.911520+00:00",
        "rows": 2000,
        "start": "2018-12-14",
        "end": "2026-11-30",
        "approvedJumps": [],
        "reviewedBars": [],
        "reviewedSplits": []
      },
      "drawdown": -0.1373,
      "ma200": {
        "value": 683.98,
        "dist": -0.0378
      },
      "levels": [
        {
          "d": -0.1,
          "price": 686.57,
          "dist": 0.0432,
          "hit": true
        },
        {
          "d": -0.2,
          "price": 610.29,
          "dist": -0.0727,
          "hit": false
        },
        {
          "d": -0.3,
          "price": 534.0,
          "dist": -0.1886,
          "hit": false
        },
        {
          "d": -0.4,
          "price": 457.72,
          "dist": -0.3045,
          "hit": false
        },
        {
          "d": -0.5,
          "price": 381.43,
          "dist": -0.4205,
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
          "dist": 0.088
        },
        {
          "low": 599.75,
          "high": 626.65,
          "mid": 614.13,
          "days": 69,
          "first": "2025-12-02",
          "last": "2026-11-20",
          "type": "support",
          "dist": -0.0669
        },
        {
          "low": 739.77,
          "high": 747.46,
          "mid": 743.03,
          "days": 15,
          "first": "2026-06-01",
          "last": "2026-10-13",
          "type": "resistance",
          "dist": 0.129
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
      "source": "Longbridge",
      "asOf": "2026-11-30",
      "price": 732.92,
      "peak": {
        "value": 781.62,
        "date": "2026-10-06",
        "kind": "rolling_2000_sessions",
        "windowLimit": 2000,
        "sampleSessions": 2000,
        "windowStart": "2018-12-14",
        "windowEnd": "2026-11-30",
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
        "expectedSession": "2026-11-30",
        "calendar": "XNYS",
        "settlementDelayMinutes": 20,
        "observedAt": "2026-12-01T11:39:19.911520+00:00",
        "rows": 2000,
        "start": "2018-12-14",
        "end": "2026-11-30",
        "approvedJumps": [],
        "reviewedBars": [
          {
            "id": "SPY-US-longbridge-2020-11-18",
            "date": "2020-11-18",
            "original": [
              360.91,
              356.28,
              356.87,
              355.51
            ],
            "replacement": [
              360.91,
              356.28,
              361.5,
              356.24
            ]
          }
        ],
        "reviewedSplits": [],
        "sourceChangeAccepted": true,
        "previousSource": "AkShare(新浪)",
        "baselineRevision": 0.0004940440248119016
      },
      "drawdown": -0.0623,
      "ma200": {
        "value": 733.6,
        "dist": -0.0009
      },
      "levels": [
        {
          "d": -0.1,
          "price": 703.46,
          "dist": -0.0402,
          "hit": false
        },
        {
          "d": -0.2,
          "price": 625.3,
          "dist": -0.1468,
          "hit": false
        },
        {
          "d": -0.3,
          "price": 547.13,
          "dist": -0.2535,
          "hit": false
        },
        {
          "d": -0.4,
          "price": 468.97,
          "dist": -0.3601,
          "hit": false
        },
        {
          "d": -0.5,
          "price": 390.81,
          "dist": -0.4668,
          "hit": false
        }
      ],
      "platforms": [
        {
          "low": 732.44,
          "high": 773.17,
          "mid": 754.39,
          "days": 121,
          "first": "2026-05-06",
          "last": "2026-11-30",
          "type": "current",
          "dist": 0.0293
        },
        {
          "low": 676.33,
          "high": 695.49,
          "mid": 686.67,
          "days": 71,
          "first": "2025-12-02",
          "last": "2026-11-20",
          "type": "support",
          "dist": -0.0631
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
      "source": "Longbridge",
      "asOf": "2026-11-30",
      "price": 507.43,
      "peak": {
        "value": 546.75,
        "date": "2026-08-05",
        "kind": "rolling_2000_sessions",
        "windowLimit": 2000,
        "sampleSessions": 2000,
        "windowStart": "2018-12-14",
        "windowEnd": "2026-11-30",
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
        "expectedSession": "2026-11-30",
        "calendar": "XNYS",
        "settlementDelayMinutes": 20,
        "observedAt": "2026-12-01T11:39:19.911520+00:00",
        "rows": 2000,
        "start": "2018-12-14",
        "end": "2026-11-30",
        "approvedJumps": [],
        "reviewedBars": [
          {
            "id": "DIA-US-longbridge-2020-11-18",
            "date": "2020-11-18",
            "original": [
              299.2,
              294.76,
              295.221,
              294.45
            ],
            "replacement": [
              299.2,
              294.76,
              299.75,
              294.76
            ]
          }
        ],
        "reviewedSplits": [],
        "sourceChangeAccepted": true,
        "previousSource": "AkShare(新浪)",
        "baselineRevision": 0.0002954209748892156
      },
      "drawdown": -0.0719,
      "ma200": {
        "value": 507.69,
        "dist": -0.0005
      },
      "levels": [
        {
          "d": -0.1,
          "price": 492.07,
          "dist": -0.0303,
          "hit": false
        },
        {
          "d": -0.2,
          "price": 437.4,
          "dist": -0.138,
          "hit": false
        },
        {
          "d": -0.3,
          "price": 382.72,
          "dist": -0.2458,
          "hit": false
        },
        {
          "d": -0.4,
          "price": 328.05,
          "dist": -0.3535,
          "hit": false
        },
        {
          "d": -0.5,
          "price": 273.38,
          "dist": -0.4612,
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
          "dist": -0.031
        },
        {
          "low": 515.41,
          "high": 524.49,
          "mid": 519.98,
          "days": 56,
          "first": "2026-06-04",
          "last": "2026-11-16",
          "type": "resistance",
          "dist": 0.0247
        },
        {
          "low": 479.07,
          "high": 480.57,
          "mid": 479.74,
          "days": 9,
          "first": "2025-12-03",
          "last": "2026-04-10",
          "type": "support",
          "dist": -0.0546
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
      "source": "Longbridge",
      "asOf": "2026-11-30",
      "price": 273.6,
      "peak": {
        "value": 305.18,
        "date": "2026-08-14",
        "kind": "rolling_2000_sessions",
        "windowLimit": 2000,
        "sampleSessions": 2000,
        "windowStart": "2018-12-14",
        "windowEnd": "2026-11-30",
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
        "expectedSession": "2026-11-30",
        "calendar": "XNYS",
        "settlementDelayMinutes": 20,
        "observedAt": "2026-12-01T11:39:19.911520+00:00",
        "rows": 2000,
        "start": "2018-12-14",
        "end": "2026-11-30",
        "approvedJumps": [],
        "reviewedBars": [
          {
            "id": "IWM-US-longbridge-2020-11-18",
            "date": "2020-11-18",
            "original": [
              178.94,
              175.96,
              176.14,
              175.4
            ],
            "replacement": [
              178.94,
              175.96,
              179.72,
              175.86
            ]
          },
          {
            "id": "IWM-US-longbridge-2021-05-05",
            "date": "2021-05-05",
            "original": [
              224.28,
              222.4,
              224.16,
              221.44
            ],
            "replacement": [
              224.28,
              222.4,
              224.54,
              221.36
            ]
          },
          {
            "id": "IWM-US-longbridge-2023-06-05",
            "date": "2023-06-05",
            "original": [
              181.26,
              179.58,
              180.82,
              178.44
            ],
            "replacement": [
              181.26,
              179.58,
              181.26,
              178.44
            ]
          }
        ],
        "reviewedSplits": [],
        "sourceChangeAccepted": true,
        "previousSource": "AkShare(新浪)",
        "baselineRevision": 0.0006212996126013781
      },
      "drawdown": -0.1035,
      "ma200": {
        "value": 279.7,
        "dist": -0.0218
      },
      "levels": [
        {
          "d": -0.1,
          "price": 274.66,
          "dist": 0.0039,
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
          "dist": -0.3307,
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
          "dist": 0.026
        },
        {
          "low": 289.88,
          "high": 295.77,
          "mid": 292.91,
          "days": 34,
          "first": "2026-05-26",
          "last": "2026-09-09",
          "type": "resistance",
          "dist": 0.0706
        },
        {
          "low": 263.19,
          "high": 265.76,
          "mid": 264.45,
          "days": 19,
          "first": "2026-01-14",
          "last": "2026-11-23",
          "type": "support",
          "dist": -0.0334
        },
        {
          "low": 298.9,
          "high": 299.83,
          "mid": 299.3,
          "days": 9,
          "first": "2026-06-25",
          "last": "2026-08-27",
          "type": "resistance",
          "dist": 0.0939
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
      "asOf": "2026-12-01",
      "price": 3653.22,
      "peak": {
        "value": 4258.86,
        "date": "2026-05-14",
        "kind": "rolling_2000_sessions",
        "windowLimit": 2000,
        "sampleSessions": 2000,
        "windowStart": "2018-08-30",
        "windowEnd": "2026-12-01",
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
        "expectedSession": "2026-12-01",
        "calendar": "XSHG",
        "settlementDelayMinutes": 20,
        "observedAt": "2026-12-01T11:39:19.911520+00:00",
        "rows": 2000,
        "start": "2018-08-30",
        "end": "2026-12-01",
        "approvedJumps": [],
        "reviewedBars": [],
        "reviewedSplits": []
      },
      "drawdown": -0.1422,
      "ma200": {
        "value": 3939.36,
        "dist": -0.0726
      },
      "levels": [
        {
          "d": -0.1,
          "price": 3832.97,
          "dist": 0.0492,
          "hit": true
        },
        {
          "d": -0.2,
          "price": 3407.09,
          "dist": -0.0674,
          "hit": false
        },
        {
          "d": -0.3,
          "price": 2981.2,
          "dist": -0.184,
          "hit": false
        },
        {
          "d": -0.4,
          "price": 2555.32,
          "dist": -0.3005,
          "hit": false
        },
        {
          "d": -0.5,
          "price": 2129.43,
          "dist": -0.4171,
          "hit": false
        }
      ],
      "platforms": [
        {
          "low": 3864.18,
          "high": 3996.16,
          "mid": 3923.46,
          "days": 92,
          "first": "2025-11-20",
          "last": "2026-09-24",
          "type": "resistance",
          "dist": 0.074
        },
        {
          "low": 4075.1,
          "high": 4165.29,
          "mid": 4114.47,
          "days": 71,
          "first": "2026-01-06",
          "last": "2026-07-01",
          "type": "resistance",
          "dist": 0.1263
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
      "asOf": "2026-12-01",
      "price": 4082.27,
      "peak": {
        "value": 5930.91,
        "date": "2021-02-18",
        "kind": "rolling_2000_sessions",
        "windowLimit": 2000,
        "sampleSessions": 2000,
        "windowStart": "2018-08-30",
        "windowEnd": "2026-12-01",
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
        "expectedSession": "2026-12-01",
        "calendar": "XSHG",
        "settlementDelayMinutes": 20,
        "observedAt": "2026-12-01T11:39:19.911520+00:00",
        "rows": 2000,
        "start": "2018-08-30",
        "end": "2026-12-01",
        "approvedJumps": [],
        "reviewedBars": [],
        "reviewedSplits": []
      },
      "drawdown": -0.3117,
      "ma200": {
        "value": 4575.54,
        "dist": -0.1078
      },
      "levels": [
        {
          "d": -0.1,
          "price": 5337.82,
          "dist": 0.3076,
          "hit": true
        },
        {
          "d": -0.2,
          "price": 4744.73,
          "dist": 0.1623,
          "hit": true
        },
        {
          "d": -0.3,
          "price": 4151.64,
          "dist": 0.017,
          "hit": true
        },
        {
          "d": -0.4,
          "price": 3558.55,
          "dist": -0.1283,
          "hit": false
        },
        {
          "d": -0.5,
          "price": 2965.45,
          "dist": -0.2736,
          "hit": false
        }
      ],
      "platforms": [
        {
          "low": 4526.07,
          "high": 4801.81,
          "mid": 4661.7,
          "days": 145,
          "first": "2025-11-20",
          "last": "2026-09-22",
          "type": "resistance",
          "dist": 0.1419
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
      "asOf": "2026-12-01",
      "price": 4905.02,
      "peak": {
        "value": 6375.34,
        "date": "2026-06-22",
        "kind": "rolling_2000_sessions",
        "windowLimit": 2000,
        "sampleSessions": 530,
        "windowStart": "2024-09-23",
        "windowEnd": "2026-12-01",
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
        "expectedSession": "2026-12-01",
        "calendar": "XSHG",
        "settlementDelayMinutes": 20,
        "observedAt": "2026-12-01T11:39:19.911520+00:00",
        "rows": 530,
        "start": "2024-09-23",
        "end": "2026-12-01",
        "approvedJumps": [],
        "reviewedBars": [],
        "reviewedSplits": []
      },
      "drawdown": -0.2306,
      "ma200": {
        "value": 5674.31,
        "dist": -0.1356
      },
      "levels": [
        {
          "d": -0.1,
          "price": 5737.81,
          "dist": 0.1698,
          "hit": true
        },
        {
          "d": -0.2,
          "price": 5100.27,
          "dist": 0.0398,
          "hit": true
        },
        {
          "d": -0.3,
          "price": 4462.74,
          "dist": -0.0902,
          "hit": false
        },
        {
          "d": -0.4,
          "price": 3825.2,
          "dist": -0.2201,
          "hit": false
        },
        {
          "d": -0.5,
          "price": 3187.67,
          "dist": -0.3501,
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
          "dist": 0.1997
        },
        {
          "low": 5461.75,
          "high": 5669.92,
          "mid": 5572.59,
          "days": 61,
          "first": "2025-11-20",
          "last": "2026-09-24",
          "type": "resistance",
          "dist": 0.1361
        },
        {
          "low": 6097.12,
          "high": 6121.09,
          "mid": 6110.3,
          "days": 11,
          "first": "2026-05-15",
          "last": "2026-07-09",
          "type": "resistance",
          "dist": 0.2457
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
      "asOf": "2026-12-01",
      "price": 2469.09,
      "peak": {
        "value": 4380.41,
        "date": "2026-06-25",
        "kind": "rolling_2000_sessions",
        "windowLimit": 2000,
        "sampleSessions": 2000,
        "windowStart": "2018-08-30",
        "windowEnd": "2026-12-01",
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
        "expectedSession": "2026-12-01",
        "calendar": "XSHG",
        "settlementDelayMinutes": 20,
        "observedAt": "2026-12-01T11:39:19.911520+00:00",
        "rows": 2000,
        "start": "2018-08-30",
        "end": "2026-12-01",
        "approvedJumps": [
          "2024-09-30",
          "2024-10-08"
        ],
        "reviewedBars": [],
        "reviewedSplits": []
      },
      "drawdown": -0.4363,
      "ma200": {
        "value": 3383.61,
        "dist": -0.2703
      },
      "levels": [
        {
          "d": -0.1,
          "price": 3942.37,
          "dist": 0.5967,
          "hit": true
        },
        {
          "d": -0.2,
          "price": 3504.33,
          "dist": 0.4193,
          "hit": true
        },
        {
          "d": -0.3,
          "price": 3066.29,
          "dist": 0.2419,
          "hit": true
        },
        {
          "d": -0.4,
          "price": 2628.25,
          "dist": 0.0645,
          "hit": true
        },
        {
          "d": -0.5,
          "price": 2190.2,
          "dist": -0.113,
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
          "dist": 0.3375
        },
        {
          "low": 3677.15,
          "high": 3705.56,
          "mid": 3686.64,
          "days": 8,
          "first": "2026-04-17",
          "last": "2026-08-18",
          "type": "resistance",
          "dist": 0.4931
        },
        {
          "low": 3804.7,
          "high": 3845.35,
          "mid": 3826.13,
          "days": 8,
          "first": "2026-05-07",
          "last": "2026-07-15",
          "type": "resistance",
          "dist": 0.5496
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
      "asOf": "2026-12-01",
      "price": 1371.68,
      "peak": {
        "value": 2255.25,
        "date": "2026-07-01",
        "kind": "rolling_2000_sessions",
        "windowLimit": 2000,
        "sampleSessions": 1675,
        "windowStart": "2020-01-02",
        "windowEnd": "2026-12-01",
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
        "expectedSession": "2026-12-01",
        "calendar": "XSHG",
        "settlementDelayMinutes": 20,
        "observedAt": "2026-12-01T11:39:19.911520+00:00",
        "rows": 1675,
        "start": "2020-01-02",
        "end": "2026-12-01",
        "approvedJumps": [
          "2024-09-30",
          "2024-10-08",
          "2026-11-27"
        ],
        "reviewedBars": [],
        "reviewedSplits": []
      },
      "drawdown": -0.3918,
      "ma200": {
        "value": 1562.16,
        "dist": -0.1219
      },
      "levels": [
        {
          "d": -0.1,
          "price": 2029.73,
          "dist": 0.4797,
          "hit": true
        },
        {
          "d": -0.2,
          "price": 1804.2,
          "dist": 0.3153,
          "hit": true
        },
        {
          "d": -0.3,
          "price": 1578.67,
          "dist": 0.1509,
          "hit": true
        },
        {
          "d": -0.4,
          "price": 1353.15,
          "dist": -0.0135,
          "hit": false
        },
        {
          "d": -0.5,
          "price": 1127.62,
          "dist": -0.1779,
          "hit": false
        }
      ],
      "platforms": [
        {
          "low": 1279.66,
          "high": 1488.66,
          "mid": 1376.51,
          "days": 107,
          "first": "2025-11-20",
          "last": "2026-12-01",
          "type": "current",
          "dist": 0.0035
        },
        {
          "low": 1640.46,
          "high": 1718.69,
          "mid": 1678.99,
          "days": 33,
          "first": "2026-05-06",
          "last": "2026-09-23",
          "type": "resistance",
          "dist": 0.224
        },
        {
          "low": 1552.89,
          "high": 1571.07,
          "mid": 1559.6,
          "days": 9,
          "first": "2026-01-23",
          "last": "2026-09-29",
          "type": "resistance",
          "dist": 0.137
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
        "asOf": "2026-11-30"
      },
      "SPY": {
        "maxHit": 0,
        "asOf": "2026-11-30"
      },
      "DIA": {
        "maxHit": 0,
        "asOf": "2026-11-30"
      },
      "IWM": {
        "maxHit": 0.1,
        "asOf": "2026-11-30"
      },
      "SH000001": {
        "maxHit": 0.1,
        "asOf": "2026-12-01"
      },
      "SH000300": {
        "maxHit": 0.3,
        "asOf": "2026-12-01"
      },
      "SH000510": {
        "maxHit": 0.2,
        "asOf": "2026-12-01"
      },
      "SZ399006": {
        "maxHit": 0.4,
        "asOf": "2026-12-01"
      },
      "SH000688": {
        "maxHit": 0.3,
        "asOf": "2026-12-01"
      }
    },
    "pendingAlerts": [],
    "acknowledgedIds": []
  }
};
