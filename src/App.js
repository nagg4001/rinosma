"use client"

import { useState, useMemo } from "react"
import { Box, Heading, Select, FormControl, FormLabel, Text, Input, Alert, AlertIcon } from "@chakra-ui/react"
import { ErrorBoundary } from "react-error-boundary"

export const iPhoneData = {
  "iPhone8": {
    "A": {
      "256GB": 10000,
      "128GB": 9000,
      "64GB": 8000
    },
    "B": {
      "256GB": 2800,
      "128GB": 2100,
      "64GB": 1000
    },
    "C": {
      "256GB": 2100,
      "128GB": 1000,
      "64GB": 600
    },
    "D": {
      "256GB": 1100,
      "128GB": 500,
      "64GB": 100
    }
  },
  "iPhone8Plus": {
    "A": {
      "256GB": 14000,
      "128GB": 12000,
      "64GB": 10000
    },
    "B": {
      "256GB": 4000,
      "128GB": 3200,
      "64GB": 2400
    },
    "C": {
      "256GB": 2200,
      "128GB": 1400,
      "64GB": 900
    },
    "D": {
      "256GB": 1200,
      "128GB": 600,
      "64GB": 100
    }
  },
  "iPhoneX": {
    "A": {
      "256GB": 16200,
      "64GB": 14400
    },
    "B": {
      "256GB": 4800,
      "64GB": 3900
    },
    "C": {
      "256GB": 2000,
      "64GB": 1200
    },
    "D": {
      "256GB": 1000,
      "64GB": 700
    }
  },
  "iPhoneXS": {
    "A": {
      "512GB": 17100,
      "256GB": 17100,
      "64GB": 16200
    },
    "B": {
      "512GB": 9700,
      "256GB": 8100,
      "64GB": 5800
    },
    "C": {
      "512GB": 5800,
      "256GB": 4000,
      "64GB": 3000
    },
    "D": {
      "512GB": 2800,
      "256GB": 2000,
      "64GB": 2000
    }
  },
  "iPhoneXSMax": {
    "A": {
      "512GB": 23000,
      "256GB": 21000,
      "64GB": 20000
    },
    "B": {
      "512GB": 14600,
      "256GB": 9800,
      "64GB": 9000
    },
    "C": {
      "512GB": 9100,
      "256GB": 7400,
      "64GB": 6700
    },
    "D": {
      "512GB": 4100,
      "256GB": 2400,
      "64GB": 1700
    }
  },
  "iPhoneXR": {
    "A": {
      "256GB": 16200,
      "128GB": 15300,
      "64GB": 14400
    },
    "B": {
      "256GB": 9300,
      "128GB": 7100,
      "64GB": 5600
    },
    "C": {
      "256GB": 4300,
      "128GB": 3500,
      "64GB": 3100
    },
    "D": {
      "256GB": 2300,
      "128GB": 1500,
      "64GB": 1100
    }
  },
  "iPhone11": {
    "A": {
      "256GB": 25000,
      "128GB": 23000,
      "64GB": 19000
    },
    "B": {
      "256GB": 12000,
      "128GB": 10800,
      "64GB": 6100
    },
    "C": {
      "256GB": 8200,
      "128GB": 7700,
      "64GB": 6000
    },
    "D": {
      "256GB": 2200,
      "128GB": 1700,
      "64GB": 1000
    }
  },
  "iPhone11Pro": {
    "A": {
      "512GB": 28000,
      "256GB": 26000,
      "64GB": 24000
    },
    "B": {
      "512GB": 20600,
      "256GB": 18500,
      "64GB": 12600
    },
    "C": {
      "512GB": 11200,
      "256GB": 8400,
      "64GB": 6600
    },
    "D": {
      "512GB": 9000,
      "256GB": 7000,
      "64GB": 5000
    }
  },
  "iPhone11ProMax": {
    "A": {
      "512GB": 29000,
      "256GB": 27000,
      "64GB": 25000
    },
    "B": {
      "512GB": 21000,
      "256GB": 19700,
      "64GB": 17100
    },
    "C": {
      "512GB": 16200,
      "256GB": 13600,
      "64GB": 12000
    },
    "D": {
      "512GB": 15000,
      "256GB": 10000,
      "64GB": 8000
    }
  },
  "iPhoneSE2": {
    "A": {
      "256GB": 16000,
      "128GB": 15200,
      "64GB": 12800
    },
    "B": {
      "256GB": 8400,
      "128GB": 5600,
      "64GB": 4100
    },
    "C": {
      "256GB": 5800,
      "128GB": 4200,
      "64GB": 2300
    },
    "D": {
      "256GB": 3800,
      "128GB": 2700,
      "64GB": 1300
    }
  },
  "iPhone12mini": {
    "A": {
      "256GB": 29000,
      "128GB": 27000,
      "64GB": 25000
    },
    "B": {
      "256GB": 15500,
      "128GB": 13100,
      "64GB": 11700
    },
    "C": {
      "256GB": 6400,
      "128GB": 4600,
      "64GB": 3000
    },
    "D": {
      "256GB": 4400,
      "128GB": 2600,
      "64GB": 2000
    }
  },
  "iPhone12": {
    "A": {
      "256GB": 28800,
      "128GB": 24800,
      "64GB": 23800
    },
    "B": {
      "256GB": 20800,
      "128GB": 18700,
      "64GB": 13400
    },
    "C": {
      "256GB": 11000,
      "128GB": 9000,
      "64GB": 8200
    },
    "D": {
      "256GB": 5000,
      "128GB": 3000,
      "64GB": 2200
    }
  },
  "iPhone12Pro": {
    "A": {
      "512GB": 39900,
      "256GB": 37000,
      "128GB": 34200
    },
    "B": {
      "512GB": 25800,
      "256GB": 23300,
      "128GB": 21600
    },
    "C": {
      "512GB": 18900,
      "256GB": 16000,
      "128GB": 14400
    },
    "D": {
      "512GB": 9900,
      "256GB": 8000,
      "128GB": 6400
    }
  },
  "iPhone12ProMax": {
    "A": {
      "512GB": 52000,
      "256GB": 48000,
      "128GB": 42000
    },
    "B": {
      "512GB": 39700,
      "256GB": 32500,
      "128GB": 28900
    },
    "C": {
      "512GB": 27500,
      "256GB": 25600,
      "128GB": 23700
    },
    "D": {
      "512GB": 12500,
      "256GB": 10600,
      "128GB": 6700
    }
  },
  "iPhoneSE3": {
    "A": {
      "256GB": 26400,
      "128GB": 20000,
      "64GB": 15700
    },
    "B": {
      "256GB": 23500,
      "128GB": 15700,
      "64GB": 10700
    },
    "C": {
      "256GB": 8000,
      "128GB": 7400,
      "64GB": 5900
    },
    "D": {
      "256GB": 3000,
      "128GB": 2400,
      "64GB": 1900
    }
  },
  "iPhone13mini": {
    "A": {
      "512GB": 47000,
      "256GB": 40000,
      "128GB": 37000
    },
    "B": {
      "512GB": 34800,
      "256GB": 30600,
      "128GB": 23000
    },
    "C": {
      "512GB": 12700,
      "256GB": 10400,
      "128GB": 9000
    },
    "D": {
      "512GB": 2700,
      "256GB": 1900,
      "128GB": 1000
    }
  },
  "iPhone13": {
    "A": {
      "512GB": 43200,
      "256GB": 36000,
      "128GB": 34400
    },
    "B": {
      "512GB": 34900,
      "256GB": 30700,
      "128GB": 27000
    },
    "C": {
      "512GB": 18900,
      "256GB": 18000,
      "128GB": 16200
    },
    "D": {
      "512GB": 10900,
      "256GB": 8000,
      "128GB": 6200
    }
  },
  "iPhone13Pro": {
    "A": {
      "1TB": 63000,
      "512GB": 58000,
      "256GB": 56000,
      "128GB": 51000
    },
    "B": {
      "1TB": 50200,
      "512GB": 43000,
      "256GB": 40400,
      "128GB": 36800
    },
    "C": {
      "1TB": 28800,
      "512GB": 25200,
      "256GB": 23400,
      "128GB": 20700
    },
    "D": {
      "1TB": 18800,
      "512GB": 15200,
      "256GB": 13400,
      "128GB": 10700
    }
  },
  "iPhone13ProMax": {
    "A": {
      "1TB": 74000,
      "512GB": 69000,
      "256GB": 67000,
      "128GB": 63000
    },
    "B": {
      "1TB": 55300,
      "512GB": 50900,
      "256GB": 48300,
      "128GB": 42400
    },
    "C": {
      "1TB": 33300,
      "512GB": 31500,
      "256GB": 30600,
      "128GB": 29700
    },
    "D": {
      "1TB": 20300,
      "512GB": 16500,
      "256GB": 14600,
      "128GB": 13700
    }
  },
  "iPhone14": {
    "A": {
      "512GB": 54100,
      "256GB": 46800,
      "128GB": 36800
    },
    "B": {
      "512GB": 44200,
      "256GB": 39900,
      "128GB": 33500
    },
    "C": {
      "512GB": 21600,
      "256GB": 18700,
      "128GB": 17000
    },
    "D": {
      "512GB": 11600,
      "256GB": 8700,
      "128GB": 7000
    }
  },
  "iPhone14Plus": {
    "A": {
      "512GB": 62000,
      "256GB": 51300,
      "128GB": 47700
    },
    "B": {
      "512GB": 50900,
      "256GB": 46500,
      "128GB": 40700
    },
    "C": {
      "512GB": 33000,
      "256GB": 28800,
      "128GB": 26100
    },
    "D": {
      "512GB": 15000,
      "256GB": 13800,
      "128GB": 11100
    }
  },
  "iPhone14Pro": {
    "A": {
      "1TB": 71100,
      "512GB": 68400,
      "256GB": 63900,
      "128GB": 58500
    },
    "B": {
      "1TB": 65000,
      "512GB": 62300,
      "256GB": 54900,
      "128GB": 50700
    },
    "C": {
      "1TB": 36900,
      "512GB": 35100,
      "256GB": 33300,
      "128GB": 31500
    },
    "D": {
      "1TB": 21900,
      "512GB": 20100,
      "256GB": 18300,
      "128GB": 16500
    }
  },
  "iPhone14ProMax": {
    "A": {
      "1TB": 82800,
      "512GB": 78300,
      "256GB": 73800,
      "128GB": 69300
    },
    "B": {
      "1TB": 74200,
      "512GB": 67400,
      "256GB": 64000,
      "128GB": 59900
    },
    "C": {
      "1TB": 45600,
      "512GB": 43700,
      "256GB": 41800,
      "128GB": 40800
    },
    "D": {
      "1TB": 25600,
      "512GB": 23700,
      "256GB": 21800,
      "128GB": 20800
    }
  },
  "iPhone15": {
    "A": {
      "512GB": 76000,
      "256GB": 63900,
      "128GB": 55800
    },
    "B": {
      "512GB": 64000,
      "256GB": 56500,
      "128GB": 47800
    },
    "C": {
      "512GB": 31500,
      "256GB": 29700,
      "128GB": 27900
    },
    "D": {
      "512GB": 16500,
      "256GB": 14700,
      "128GB": 12900
    }
  },
  "iPhone15Plus": {
    "A": {
      "512GB": 82000,
      "256GB": 72000,
      "128GB": 63900
    },
    "B": {
      "512GB": 66700,
      "256GB": 65100,
      "128GB": 57600
    },
    "C": {
      "512GB": 31300,
      "256GB": 30400,
      "128GB": 29400
    },
    "D": {
      "512GB": 16300,
      "256GB": 15400,
      "128GB": 14400
    }
  },
  "iPhone15Pro": {
    "A": {
      "1TB": 101600,
      "512GB": 94000,
      "256GB": 72000,
      "128GB": 62400
    },
    "B": {
      "1TB": 87700,
      "512GB": 78600,
      "256GB": 67000,
      "128GB": 59500
    },
    "C": {
      "1TB": 48400,
      "512GB": 43700,
      "256GB": 40800,
      "128GB": 38900
    },
    "D": {
      "1TB": 28400,
      "512GB": 23700,
      "256GB": 20800,
      "128GB": 13900
    }
  },
  "iPhone15ProMax": {
    "A": {
      "1TB": 109800,
      "512GB": 101700,
      "256GB": 93600
    },
    "B": {
      "1TB": 95500,
      "512GB": 85300,
      "256GB": 77800
    },
    "C": {
      "1TB": 61200,
      "512GB": 58500,
      "256GB": 54900
    },
    "D": {
      "1TB": 31200,
      "512GB": 28500,
      "256GB": 24900
    }
  },
  "iPhone16": {
    "A": {
      "512GB": 102600,
      "256GB": 99900,
      "128GB": 89100
    },
    "B": {
      "512GB": 76900,
      "256GB": 64700,
      "128GB": 56500
    },
    "C": {
      "512GB": 37600,
      "256GB": 36800,
      "128GB": 36000
    },
    "D": {
      "512GB": 25600,
      "256GB": 23800,
      "128GB": 21000
    }
  },
  "iPhone16Plus": {
    "A": {
      "512GB": 105400,
      "256GB": 91800,
      "128GB": 80100
    },
    "B": {
      "512GB": 81300,
      "256GB": 74700,
      "128GB": 66600
    },
    "C": {
      "512GB": 63000,
      "256GB": 53000,
      "128GB": 51000
    },
    "D": {
      "512GB": 48000,
      "256GB": 38000,
      "128GB": 36000
    }
  },
  "iPhone16Pro": {
    "A": {
      "1TB": 106400,
      "512GB": 99200,
      "256GB": 93500,
      "128GB": 81600
    },
    "B": {
      "1TB": 99500,
      "512GB": 92400,
      "256GB": 86200,
      "128GB": 77600
    },
    "C": {
      "1TB": 65000,
      "512GB": 63000,
      "256GB": 59000,
      "128GB": 56000
    },
    "D": {
      "1TB": 42000,
      "512GB": 38000,
      "256GB": 31000,
      "128GB": 26000
    }
  },
  "iPhone16ProMax": {
    "A": {
      "1TB": 132300,
      "512GB": 123300,
      "256GB": 113400
    },
    "B": {
      "1TB": 117000,
      "512GB": 108600,
      "256GB": 93900
    },
    "C": {
      "1TB": 75000,
      "512GB": 70000,
      "256GB": 65000
    },
    "D": {
      "1TB": 45000,
      "512GB": 40000,
      "256GB": 35000
    }
  },
  "iPhone16e": {
    "A": {
      "512GB": 76000,
      "256GB": 66600,
      "128GB": 62100
    },
    "B": {
      "512GB": 66200,
      "256GB": 61400,
      "128GB": 53100
    },
    "C": {
      "512GB": 50400,
      "256GB": 47700,
      "128GB": 40500
    },
    "D": {
      "512GB": 35400,
      "256GB": 32700,
      "128GB": 25500
    }
  },
  "iPhone17": {
    "A": {
      "512GB": 113400,
      "256GB": 106200
    },
    "B": {
      "512GB": 106700,
      "256GB": 86500
    },
    "C": {
      "512GB": 55800,
      "256GB": 51300
    },
    "D": {
      "512GB": 40500,
      "256GB": 40500
    }
  },
  "iPhone17Pro": {
    "A": {
      "1TB": 166000,
      "512GB": 153000,
      "256GB": 134100
    },
    "B": {
      "1TB": 147500,
      "512GB": 133300,
      "256GB": 111500
    },
    "C": {
      "1TB": 96300,
      "512GB": 79200,
      "256GB": 70200
    },
    "D": {
      "1TB": 45000,
      "512GB": 45000,
      "256GB": 45000
    }
  },
  "iPhone17ProMax": {
    "A": {
      "2TB": 198000,
      "1TB": 171900,
      "512GB": 154800,
      "256GB": 133200
    },
    "B": {
      "2TB": 170600,
      "1TB": 159900,
      "512GB": 145000,
      "256GB": 124000
    },
    "C": {
      "2TB": 135900,
      "1TB": 114300,
      "512GB": 100800,
      "256GB": 87300
    },
    "D": {
      "2TB": 49500,
      "1TB": 49500,
      "512GB": 49500,
      "256GB": 49500
    }
  },
  "iPhoneAir": {
    "A": {
      "1TB": 107100,
      "512GB": 101700,
      "256GB": 89200
    },
    "B": {
      "1TB": 103400,
      "512GB": 93200,
      "256GB": 85700
    },
    "C": {
      "1TB": 53100,
      "512GB": 48600,
      "256GB": 45000
    },
    "D": {
      "1TB": 45000,
      "512GB": 45000,
      "256GB": 40000
    }
  },
  "iPhone17e": {
    "A": {
      "512GB": 86400,
      "256GB": 81900
    },
    "B": {
      "512GB": 77500,
      "256GB": 67400
    },
    "C": {
      "512GB": 52200,
      "256GB": 44100
    },
    "D": {
      "512GB": 22500,
      "256GB": 22500
    }
  }
}

const models = Object.keys(iPhoneData)
const ranks = ["A", "B", "C", "D"]

// 減額オプション
const deductionOptions = {
  frameScratch: [
    { label: "傷なし", value: 0 },
    {
      label: "小傷あり（2〜３箇所）",
      value: {
        iPhone8: 550,
        iPhone8Plus: 550,
        iPhoneX: 550,
        iPhoneXS: 550,
        iPhoneXSMax: 550,
        iPhoneXR: 550,
        iPhone11: 880,
        iPhone11Pro: 880,
        iPhone11ProMax: 880,
        iPhoneSE2: 550,
        iPhone12mini: 880,
        iPhone12: 880,
        iPhone12Pro: 880,
        iPhone12ProMax: 880,
        iPhoneSE3: 880,
        iPhone13mini: 1100,
        iPhone13: 1100,
        iPhone13Pro: 1100,
        iPhone13ProMax: 1100,
        iPhone14: 1320,
        iPhone14Plus: 1320,
        iPhone14Pro: 1320,
        iPhone14ProMax: 1320,
        iPhone15: 1320,
        iPhone15Plus: 1320,
        iPhone15Pro: 1320,
        iPhone15ProMax: 1320,
        iPhone16: 1320,
        iPhone16Plus: 1320,
        iPhone16Pro: 1320,
        iPhone16ProMax: 1320,
        iPhone16e: 1320,
        iPhone17: 1320,
        iPhone17Pro: 1320,
        iPhone17ProMax: 1320,
        iPhoneAir: 1320,
        iPhone17e: 1320,
      },
    },
    {
      label: "目立つ傷あり（4〜５箇所）",
      value: {
        iPhone8: 880,
        iPhone8Plus: 880,
        iPhoneX: 880,
        iPhoneXS: 1100,
        iPhoneXSMax: 1100,
        iPhoneXR: 1100,
        iPhone11: 1320,
        iPhone11Pro: 1320,
        iPhone11ProMax: 1320,
        iPhoneSE2: 880,
        iPhone12mini: 1320,
        iPhone12: 1320,
        iPhone12Pro: 1650,
        iPhone12ProMax: 1650,
        iPhoneSE3: 1320,
        iPhone13mini: 1650,
        iPhone13: 1650,
        iPhone13Pro: 1980,
        iPhone13ProMax: 1980,
        iPhone14: 2200,
        iPhone14Plus: 2200,
        iPhone14Pro: 2200,
        iPhone14ProMax: 2200,
        iPhone15: 2200,
        iPhone15Plus: 2200,
        iPhone15Pro: 2200,
        iPhone15ProMax: 2200,
        iPhone16: 2200,
        iPhone16Plus: 2200,
        iPhone16Pro: 2200,
        iPhone16ProMax: 2200,
        iPhone16e: 2200,
        iPhone17: 2200,
        iPhone17Pro: 2200,
        iPhone17ProMax: 2200,
        iPhoneAir: 2200,
        iPhone17e: 2200,
      },
    },
    {
      label: "傷多数あり",
      value: {
        iPhone8: 1100,
        iPhone8Plus: 1100,
        iPhoneX: 1100,
        iPhoneXS: 1650,
        iPhoneXSMax: 1650,
        iPhoneXR: 1650,
        iPhone11: 1980,
        iPhone11Pro: 2200,
        iPhone11ProMax: 2200,
        iPhoneSE2: 1100,
        iPhone12mini: 2200,
        iPhone12: 2200,
        iPhone12Pro: 2200,
        iPhone12ProMax: 2200,
        iPhoneSE3: 1980,
        iPhone13mini: 2750,
        iPhone13: 2750,
        iPhone13Pro: 3300,
        iPhone13ProMax: 3300,
        iPhone14: 3300,
        iPhone14Plus: 3300,
        iPhone14Pro: 4400,
        iPhone14ProMax: 4400,
        iPhone15: 3300,
        iPhone15Plus: 3300,
        iPhone15Pro: 4400,
        iPhone15ProMax: 4400,
        iPhone16: 3300,
        iPhone16Plus: 3300,
        iPhone16Pro: 4400,
        iPhone16ProMax: 4400,
        iPhone16e: 3300,
        iPhone17: 3300,
        iPhone17Pro: 4400,
        iPhone17ProMax: 4400,
        iPhoneAir: 3300,
        iPhone17e: 3300,
      },
    },
  ],
  screenScratch: [
    { label: "傷なし", value: 0 },
    {
      label: "角度を変えると若干傷あり",
      value: {
        iPhone8: 330,
        iPhone8Plus: 330,
        iPhoneX: 880,
        iPhoneXS: 880,
        iPhoneXSMax: 1100,
        iPhoneXR: 660,
        iPhone11: 660,
        iPhone11Pro: 880,
        iPhone11ProMax: 1100,
        iPhoneSE2: 550,
        iPhone12mini: 1100,
        iPhone12: 1100,
        iPhone12Pro: 1320,
        iPhone12ProMax: 1320,
        iPhoneSE3: 660,
        iPhone13mini: 1320,
        iPhone13: 1320,
        iPhone13Pro: 1650,
        iPhone13ProMax: 1650,
        iPhone14: 1320,
        iPhone14Plus: 1320,
        iPhone14Pro: 2200,
        iPhone14ProMax: 2200,
        iPhone15: 2200,
        iPhone15Plus: 2200,
        iPhone15Pro: 2200,
        iPhone15ProMax: 2200,
        iPhone16: 2200,
        iPhone16Plus: 2200,
        iPhone16Pro: 2200,
        iPhone16ProMax: 2200,
        iPhone16e: 2200,
        iPhone17: 2200,
        iPhone17Pro: 2200,
        iPhone17ProMax: 2200,
        iPhoneAir: 2200,
        iPhone17e: 2200,
      },
    },
    {
      label: "画面のやや目立つ傷あり（1〜3箇所）",
      value: {
        iPhone8: 550,
        iPhone8Plus: 550,
        iPhoneX: 1100,
        iPhoneXS: 1100,
        iPhoneXSMax: 1650,
        iPhoneXR: 880,
        iPhone11: 1100,
        iPhone11Pro: 1320,
        iPhone11ProMax: 1650,
        iPhoneSE2: 660,
        iPhone12mini: 1650,
        iPhone12: 1980,
        iPhone12Pro: 2200,
        iPhone12ProMax: 2200,
        iPhoneSE3: 880,
        iPhone13mini: 2200,
        iPhone13: 2200,
        iPhone13Pro: 2750,
        iPhone13ProMax: 2750,
        iPhone14: 2200,
        iPhone14Plus: 2200,
        iPhone14Pro: 2750,
        iPhone14ProMax: 2750,
        iPhone15: 4400,
        iPhone15Plus: 4400,
        iPhone15Pro: 5500,
        iPhone15ProMax: 5500,
        iPhone16: 4400,
        iPhone16Plus: 4400,
        iPhone16Pro: 5500,
        iPhone16ProMax: 5500,
        iPhone16e: 4400,
        iPhone17: 4400,
        iPhone17Pro: 5500,
        iPhone17ProMax: 5500,
        iPhoneAir: 4400,
        iPhone17e: 4400,
      },
    },
    {
      label: "画面の目立つ傷あり（4〜5箇所）",
      value: {
        iPhone8: 660,
        iPhone8Plus: 660,
        iPhoneX: 1650,
        iPhoneXS: 1650,
        iPhoneXSMax: 2200,
        iPhoneXR: 1320,
        iPhone11: 1320,
        iPhone11Pro: 1760,
        iPhone11ProMax: 3520,
        iPhoneSE2: 880,
        iPhone12mini: 3080,
        iPhone12: 3300,
        iPhone12Pro: 3520,
        iPhone12ProMax: 3520,
        iPhoneSE3: 1320,
        iPhone13mini: 3520,
        iPhone13: 3520,
        iPhone13Pro: 6600,
        iPhone13ProMax: 6600,
        iPhone14: 3520,
        iPhone14Plus: 3520,
        iPhone14Pro: 7700,
        iPhone14ProMax: 7700,
        iPhone15: 8800,
        iPhone15Plus: 8800,
        iPhone15Pro: 9900,
        iPhone15ProMax: 9900,
        iPhone16: 8800,
        iPhone16Plus: 8800,
        iPhone16Pro: 9900,
        iPhone16ProMax: 9900,
        iPhone16e: 8800,
        iPhone17: 8800,
        iPhone17Pro: 9900,
        iPhone17ProMax: 9900,
        iPhoneAir: 8800,
        iPhone17e: 8800,
      },
    },
    {
      label: "画面に多数の傷あり",
      value: {
        iPhone8: 1320,
        iPhone8Plus: 1320,
        iPhoneX: 3300,
        iPhoneXS: 3300,
        iPhoneXSMax: 4400,
        iPhoneXR: 2640,
        iPhone11: 2640,
        iPhone11Pro: 3520,
        iPhone11ProMax: 4400,
        iPhoneSE2: 1320,
        iPhone12mini: 4400,
        iPhone12: 5500,
        iPhone12Pro: 6600,
        iPhone12ProMax: 7700,
        iPhoneSE3: 2640,
        iPhone13mini: 6600,
        iPhone13: 6600,
        iPhone13Pro: 9900,
        iPhone13ProMax: 9900,
        iPhone14: 6600,
        iPhone14Plus: 6600,
        iPhone14Pro: 11000,
        iPhone14ProMax: 11000,
        iPhone15: 13200,
        iPhone15Plus: 13200,
        iPhone15Pro: 14300,
        iPhone15ProMax: 14300,
        iPhone16: 13200,
        iPhone16Plus: 13200,
        iPhone16Pro: 14300,
        iPhone16ProMax: 14300,
        iPhone16e: 13200,
        iPhone17: 13200,
        iPhone17Pro: 14300,
        iPhone17ProMax: 14300,
        iPhoneAir: 13200,
        iPhone17e: 13200,
      },
    },
  ],
  networkLimitation: [
    { label: "ネットワーク利用制限⚪︎", value: 0 },
    {
      label: "ネットワーク利用制限△",
      value: {
        iPhone8: 1000,
        iPhone8Plus: 1000,
        iPhoneX: 1000,
        iPhoneXS: 2000,
        iPhoneXSMax: 2000,
        iPhoneXR: 2000,
        iPhone11: 2000,
        iPhone11Pro: 3000,
        iPhone11ProMax: 3000,
        iPhoneSE2: 1000,
        iPhone12mini: 3000,
        iPhone12: 3000,
        iPhone12Pro: 3000,
        iPhone12ProMax: 3000,
        iPhoneSE3: 3000,
        iPhone13mini: 3000,
        iPhone13: 3000,
        iPhone13Pro: 4000,
        iPhone13ProMax: 4000,
        iPhone14: 4000,
        iPhone14Plus: 4000,
        iPhone14Pro: 4000,
        iPhone14ProMax: 4000,
        iPhone15: 5000,
        iPhone15Plus: 5000,
        iPhone15Pro: 5000,
        iPhone15ProMax: 5000,
        iPhone16: 5000,
        iPhone16Plus: 5000,
        iPhone16Pro: 5000,
        iPhone16ProMax: 5000,
        iPhone16e: 5000,
        iPhone17: 5000,
        iPhone17Pro: 5000,
        iPhone17ProMax: 5000,
        iPhoneAir: 5000,
        iPhone17e: 5000,
      },
    },
  ],
  cameraStain: [
    { label: "シミなし", value: 0 },
    {
      label: "シミあり（1〜2箇所）",
      value: {
        iPhone8: 550,
        iPhone8Plus: 550,
        iPhoneX: 550,
        iPhoneXS: 550,
        iPhoneXSMax: 550,
        iPhoneXR: 550,
        iPhone11: 880,
        iPhone11Pro: 880,
        iPhone11ProMax: 880,
        iPhoneSE2: 550,
        iPhone12mini: 1100,
        iPhone12: 1100,
        iPhone12Pro: 1100,
        iPhone12ProMax: 1100,
        iPhoneSE3: 880,
        iPhone13mini: 1100,
        iPhone13: 1100,
        iPhone13Pro: 1650,
        iPhone13ProMax: 1650,
        iPhone14: 1650,
        iPhone14Plus: 1650,
        iPhone14Pro: 1650,
        iPhone14ProMax: 1650,
        iPhone15: 2200,
        iPhone15Plus: 2200,
        iPhone15Pro: 2200,
        iPhone15ProMax: 2200,
        iPhone16: 2200,
        iPhone16Plus: 2200,
        iPhone16Pro: 2200,
        iPhone16ProMax: 2200,
        iPhone16e: 2200,
        iPhone17: 2200,
        iPhone17Pro: 2200,
        iPhone17ProMax: 2200,
        iPhoneAir: 2200,
        iPhone17e: 2200,
      },
    },
    {
      label: "シミあり（3〜5箇所）",
      value: {
        iPhone8: 880,
        iPhone8Plus: 880,
        iPhoneX: 880,
        iPhoneXS: 880,
        iPhoneXSMax: 1100,
        iPhoneXR: 1100,
        iPhone11: 1320,
        iPhone11Pro: 1320,
        iPhone11ProMax: 1320,
        iPhoneSE2: 880,
        iPhone12mini: 1650,
        iPhone12: 1650,
        iPhone12Pro: 1650,
        iPhone12ProMax: 1650,
        iPhoneSE3: 1320,
        iPhone13mini: 1650,
        iPhone13: 1650,
        iPhone13Pro: 1980,
        iPhone13ProMax: 1980,
        iPhone14: 2200,
        iPhone14Plus: 2200,
        iPhone14Pro: 2200,
        iPhone14ProMax: 2200,
        iPhone15: 4400,
        iPhone15Plus: 4400,
        iPhone15Pro: 4400,
        iPhone15ProMax: 4400,
        iPhone16: 4400,
        iPhone16Plus: 4400,
        iPhone16Pro: 4400,
        iPhone16ProMax: 4400,
        iPhone16e: 4400,
        iPhone17: 4400,
        iPhone17Pro: 4400,
        iPhone17ProMax: 4400,
        iPhoneAir: 4400,
        iPhone17e: 4400,
      },
    },
    {
      label: "シミあり（5箇所以上）",
      value: {
        iPhone8: 1100,
        iPhone8Plus: 1100,
        iPhoneX: 1100,
        iPhoneXS: 1650,
        iPhoneXSMax: 1650,
        iPhoneXR: 1650,
        iPhone11: 1980,
        iPhone11Pro: 2200,
        iPhone11ProMax: 2200,
        iPhoneSE2: 1100,
        iPhone12mini: 2200,
        iPhone12: 2200,
        iPhone12Pro: 2200,
        iPhone12ProMax: 2200,
        iPhoneSE3: 1980,
        iPhone13mini: 2750,
        iPhone13: 2750,
        iPhone13Pro: 3300,
        iPhone13ProMax: 3300,
        iPhone14: 3300,
        iPhone14Plus: 3300,
        iPhone14Pro: 5500,
        iPhone14ProMax: 5500,
        iPhone15: 6600,
        iPhone15Plus: 6600,
        iPhone15Pro: 8800,
        iPhone15ProMax: 8800,
        iPhone16: 6600,
        iPhone16Plus: 6600,
        iPhone16Pro: 8800,
        iPhone16ProMax: 8800,
        iPhone16e: 6600,
        iPhone17: 6600,
        iPhone17Pro: 8800,
        iPhone17ProMax: 8800,
        iPhoneAir: 6600,
        iPhone17e: 6600,
      },
    },
  ],
  malfunction: [
    { label: "故障なし", value: 0 },
    {
      label: "カメラ",
      value: {
        iPhone8: 880,
        iPhone8Plus: 880,
        iPhoneX: 1650,
        iPhoneXS: 1650,
        iPhoneXSMax: 2200,
        iPhoneXR: 1650,
        iPhone11: 2200,
        iPhone11Pro: 3300,
        iPhone11ProMax: 3300,
        iPhoneSE2: 1650,
        iPhone12mini: 3300,
        iPhone12: 3300,
        iPhone12Pro: 4400,
        iPhone12ProMax: 4400,
        iPhoneSE3: 3300,
        iPhone13mini: 4400,
        iPhone13: 4400,
        iPhone13Pro: 8800,
        iPhone13ProMax: 8800,
        iPhone14: 8800,
        iPhone14Plus: 8800,
        iPhone14Pro: 13200,
        iPhone14ProMax: 13200,
        iPhone15: 11000,
        iPhone15Plus: 11000,
        iPhone15Pro: 16500,
        iPhone15ProMax: 16500,
        iPhone16: 11000,
        iPhone16Plus: 11000,
        iPhone16Pro: 16500,
        iPhone16ProMax: 16500,
        iPhone16e: 11000,
        iPhone17: 11000,
        iPhone17Pro: 16500,
        iPhone17ProMax: 16500,
        iPhoneAir: 11000,
        iPhone17e: 11000,
      },
    },
    {
      label: "ホームボタン",
      value: {
        iPhone8: 1100,
        iPhone8Plus: 1100,
        iPhoneSE2: 2200,
        iPhoneSE3: 4400,
      },
    },
    {
      label: "FaceID",
      value: {
        iPhoneX: 1650,
        iPhoneXS: 2200,
        iPhoneXSMax: 2200,
        iPhoneXR: 2200,
        iPhone11: 3300,
        iPhone11Pro: 4400,
        iPhone11ProMax: 4400,
        iPhone12mini: 5500,
        iPhone12: 5500,
        iPhone12Pro: 6600,
        iPhone12ProMax: 6600,
        iPhone13mini: 16500,
        iPhone13: 16500,
        iPhone13Pro: 22000,
        iPhone13ProMax: 22000,
        iPhone14: 22000,
        iPhone14Plus: 22000,
        iPhone14Pro: 33000,
        iPhone14ProMax: 33000,
        iPhone15: 33000,
        iPhone15Plus: 33000,
        iPhone15Pro: 33000,
        iPhone15ProMax: 33000,
        iPhone16: 33000,
        iPhone16Plus: 33000,
        iPhone16Pro: 33000,
        iPhone16ProMax: 33000,
        iPhone16e: 33000,
        iPhone17: 33000,
        iPhone17Pro: 33000,
        iPhone17ProMax: 33000,
        iPhoneAir: 33000,
        iPhone17e: 33000,
      },
    },
  ],
  truetone: [
    { label: "あり", value: 0 },
    {
      label: "なし",
      value: {
        iPhone8: 1100,
        iPhone8Plus: 1100,
        iPhoneX: 1100,
        iPhoneXS: 1100,
        iPhoneXSMax: 1100,
        iPhoneXR: 1100,
        iPhone11: 1650,
        iPhone11Pro: 1650,
        iPhone11ProMax: 1650,
        iPhoneSE2: 1100,
        iPhone12mini: 2200,
        iPhone12: 2200,
        iPhone12Pro: 2200,
        iPhone12ProMax: 2200,
        iPhoneSE3: 1650,
        iPhone13mini: 3300,
        iPhone13: 3300,
        iPhone13Pro: 3300,
        iPhone13ProMax: 3300,
        iPhone14: 4400,
        iPhone14Plus: 4400,
        iPhone14Pro: 4400,
        iPhone14ProMax: 4400,
        iPhone15: 5500,
        iPhone15Plus: 5500,
        iPhone15Pro: 5500,
        iPhone15ProMax: 5500,
        iPhone16: 5500,
        iPhone16Plus: 5500,
        iPhone16Pro: 5500,
        iPhone16ProMax: 5500,
        iPhone16e: 5500,
        iPhone17: 5500,
        iPhone17Pro: 5500,
        iPhone17ProMax: 5500,
        iPhoneAir: 5500,
        iPhone17e: 5500,
      },
    },
  ],
}

function ErrorFallback({ error, resetErrorBoundary }) {
  return (
    <Alert status="error">
      <AlertIcon />
      <Box>
        <Text>エラーが発生しました:</Text>
        <Text>{error.message}</Text>
        <Box mt={2}>
          <button onClick={resetErrorBoundary}>再試行</button>
        </Box>
      </Box>
    </Alert>
  )
}

export default function App() {
  const [selectedModel, setSelectedModel] = useState(models[0])
  const [selectedRank, setSelectedRank] = useState(ranks[0])
  const [selectedCapacity, setSelectedCapacity] = useState(Object.keys(iPhoneData[models[0]][ranks[0]])[0])
  const [customAppraisalAmount, setCustomAppraisalAmount] = useState("")
  const [deductions, setDeductions] = useState({
    フレームの傷: 0,
    画面の傷: 0,
    ネットワーク利用制限: 0,
    カメラのシミ: 0,
    故障箇所: 0,
    Truetone: 0,
  })

  const { appraisalPrice, taxExclusivePrice, consumptionTax } = useMemo(() => {
    const basePrice =
      customAppraisalAmount !== ""
        ? Number(customAppraisalAmount)
        : iPhoneData[selectedModel][selectedRank][selectedCapacity]
    const totalDeduction = Object.values(deductions).reduce((sum, value) => sum + value, 0)
    const appraisalPrice = Math.max(0, basePrice - totalDeduction)
    const taxExclusivePrice = Math.floor(appraisalPrice / 1.1)
    const consumptionTax = appraisalPrice - taxExclusivePrice
    return { appraisalPrice, taxExclusivePrice, consumptionTax }
  }, [selectedModel, selectedRank, selectedCapacity, deductions, customAppraisalAmount])

  const handleDeductionChange = (key, value) => {
    setDeductions((prev) => ({ ...prev, [key]: Number(value) }))
  }

  const handleAppraisalAmountChange = (e) => {
    const value = e.target.value
    if (value === "" || /^\d+$/.test(value)) {
      setCustomAppraisalAmount(value)
    }
  }

  const renderSelect = (label, options, deductionKey) => (
    <FormControl key={deductionKey}>
      <FormLabel>{label}</FormLabel>
      <Select
        placeholder="選択してください"
        onChange={(e) => {
          const selectedOption = options.find((option) => option.label === e.target.value) || options[0]
          const deductionValue =
            typeof selectedOption.value === "object" ? selectedOption.value[selectedModel] || 0 : selectedOption.value
          handleDeductionChange(deductionKey, deductionValue)
        }}
      >
        {options.map((option) => (
          <option key={option.label} value={option.label}>
            {option.label}
          </option>
        ))}
      </Select>
      <Input
        type="number"
        value={deductions[deductionKey]}
        onChange={(e) => handleDeductionChange(deductionKey, e.target.value)}
      />
    </FormControl>
  )

  return (
    <ErrorBoundary FallbackComponent={ErrorFallback}>
      <Box maxW="2xl" mx="auto" p={6} borderWidth="1px" borderRadius="md" boxShadow="md">
        <Heading as="h2" size="xl" textAlign="center" mb={4}>
          iPhone査定アプリ
        </Heading>
        <Box display="grid" gridTemplateColumns="repeat(2, 1fr)" gap={4}>
          <FormControl>
            <FormLabel>iPhoneモデル</FormLabel>
            <Select
              onChange={(e) => {
                setSelectedModel(e.target.value)
                setSelectedCapacity(Object.keys(iPhoneData[e.target.value][selectedRank])[0])
                setCustomAppraisalAmount("")
              }}
            >
              {models.map((model) => (
                <option key={model} value={model}>
                  {model}
                </option>
              ))}
            </Select>
          </FormControl>
          <FormControl>
            <FormLabel>ランク</FormLabel>
            <Select
              onChange={(e) => {
                setSelectedRank(e.target.value)
                setCustomAppraisalAmount("")
              }}
            >
              {ranks.map((rank) => (
                <option key={rank} value={rank}>
                  {rank}
                </option>
              ))}
            </Select>
          </FormControl>
          <FormControl>
            <FormLabel>容量</FormLabel>
            <Select
              onChange={(e) => {
                setSelectedCapacity(e.target.value)
                setCustomAppraisalAmount("")
              }}
            >
              {Object.keys(iPhoneData[selectedModel][selectedRank]).map((capacity) => (
                <option key={capacity} value={capacity}>
                  {capacity}
                </option>
              ))}
            </Select>
          </FormControl>
          <FormControl>
            <FormLabel>【変更がある場合のみ記載】端末買取金額</FormLabel>
            <Input
              type="text"
              placeholder="査定額"
              value={customAppraisalAmount}
              onChange={handleAppraisalAmountChange}
            />
          </FormControl>
        </Box>
        <Box mt={4}>
          {renderSelect("フレームの傷", deductionOptions.frameScratch, "フレームの傷")}
          {renderSelect("画面の傷", deductionOptions.screenScratch, "画面の傷")}
          {renderSelect("ネットワーク利用制限", deductionOptions.networkLimitation, "ネットワーク利用制限")}
          {renderSelect("カメラのシミ", deductionOptions.cameraStain, "カメラのシミ")}
          {renderSelect("故障箇所", deductionOptions.malfunction, "故障箇所")}
          {renderSelect("Truetone", deductionOptions.truetone, "Truetone")}
        </Box>
        <Box mt={6} textAlign="center">
          <Text fontSize="2xl" fontWeight="bold" color="green.500">
            端末買取金額: ¥{appraisalPrice.toLocaleString()}（税込）
          </Text>
          <Text fontSize="lg" mt={2}>
            ＊内訳＊
          </Text>
          <Text>税別金額: ¥{taxExclusivePrice.toLocaleString()}</Text>
          <Text>消費税（10%）: ¥{consumptionTax.toLocaleString()}</Text>
        </Box>
      </Box>
    </ErrorBoundary>
  )
}
