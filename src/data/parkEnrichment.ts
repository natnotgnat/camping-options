import type { Park } from '../types/park';

// Verified Campflare v2 enrichment fields (campflareFacilityId, coordinates, cell coverage,
// campground amenities, agency, nightly price range, verified RV upgrades, and direct reservation URLs).
export const PARK_ENRICHMENT: Record<number, Partial<Park>> = {
  "1": {
    "campflareFacilityId": "new-river-state-park-859",
    "lat": 36.4678,
    "lng": -81.3403,
    "bookingUrl": "https://www.reserveamerica.com/explore/new-river-state-park/NC/552859/overview",
    "cell": {
      "verizon": 0.95,
      "att": 0.95,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "bigRigFriendly": true
    },
    "agency": "North Carolina State Parks",
    "priceRange": [
      17,
      195
    ]
  },
  "2": {
    "campflareFacilityId": "stone-mountain-state-park-862",
    "lat": 36.3873,
    "lng": -81.0273,
    "bookingUrl": "https://www.reserveamerica.com/explore/stone-mountain-state-park/NC/552862/overview",
    "cell": {
      "verizon": 0,
      "att": 0,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true
    },
    "agency": "North Carolina State Parks",
    "priceRange": [
      17,
      105
    ],
    "rvmax": 95
  },
  "4": {
    "campflareFacilityId": "hanging-rock-state-park-854",
    "lat": 36.4119,
    "lng": -80.2541,
    "bookingUrl": "https://www.reserveamerica.com/explore/hanging-rock-state-park/NC/552854/overview",
    "cell": {
      "verizon": 0.9,
      "att": 0,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": false,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "bigRigFriendly": true
    },
    "agency": "North Carolina State Parks",
    "priceRange": [
      27,
      110
    ],
    "rvmax": 60
  },
  "5": {
    "campflareFacilityId": "south-mountains-state-park-861",
    "lat": 35.5964,
    "lng": -81.6,
    "bookingUrl": "https://www.reserveamerica.com/explore/south-mountains-state-park/NC/552861/overview",
    "cell": {
      "verizon": 0,
      "att": 0,
      "tmobile": 0
    },
    "amenities": {
      "showers": true,
      "water": true,
      "petsAllowed": true,
      "pullThrough": true
    },
    "agency": "North Carolina State Parks",
    "priceRange": [
      12,
      105
    ],
    "rvmax": 83
  },
  "7": {
    "campflareFacilityId": "morrow-mountain-state-park-856",
    "lat": 35.3737,
    "lng": -80.0735,
    "bookingUrl": "https://www.reserveamerica.com/explore/morrow-mountain-state-park/NC/552856/overview",
    "cell": {
      "verizon": 0,
      "att": 0,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": false,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "pullThrough": true,
      "bigRigFriendly": true
    },
    "agency": "North Carolina State Parks",
    "priceRange": [
      17,
      107
    ],
    "rvmax": 55
  },
  "9": {
    "campflareFacilityId": "jordan-lake-state-rec-area-903",
    "lat": 35.7369,
    "lng": -79.0169,
    "bookingUrl": "https://www.reserveamerica.com/explore/jordan-lake-state-rec-area/NC/552903/overview",
    "cell": {
      "verizon": 1,
      "att": 1,
      "tmobile": 1
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "pullThrough": true
    },
    "agency": "North Carolina State Parks"
  },
  "10": {
    "campflareFacilityId": "falls-lake-state-recreation-area-902",
    "lat": 36.0117,
    "lng": -78.6888,
    "bookingUrl": "https://www.reserveamerica.com/explore/falls-lake-state-recreation-area/NC/552902/overview",
    "cell": {
      "verizon": 1,
      "att": 1,
      "tmobile": 1
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "pullThrough": true
    },
    "agency": "North Carolina State Parks",
    "priceRange": [
      27,
      195
    ]
  },
  "11": {
    "campflareFacilityId": "raven-rock-state-park-835",
    "lat": 35.4551,
    "lng": -78.9096,
    "bookingUrl": "https://www.reserveamerica.com/explore/raven-rock-state-park/NC/552835/overview",
    "cell": {
      "verizon": 0.9,
      "att": 0,
      "tmobile": 0
    },
    "amenities": {
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "bigRigFriendly": false
    },
    "agency": "North Carolina State Parks",
    "priceRange": [
      17,
      80
    ],
    "rvmax": 67
  },
  "12": {
    "campflareFacilityId": "medoc-mountain-state-park-834",
    "lat": 36.2639,
    "lng": -77.8883,
    "bookingUrl": "https://www.reserveamerica.com/explore/medoc-mountain-state-park/NC/552834/overview",
    "cell": {
      "verizon": 0.95,
      "att": 0.95,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "pullThrough": true,
      "bigRigFriendly": true
    },
    "agency": "North Carolina State Parks",
    "priceRange": [
      17,
      95
    ],
    "rvmax": 80
  },
  "13": {
    "campflareFacilityId": "jones-lake-state-park-832",
    "lat": 34.6827,
    "lng": -78.5954,
    "bookingUrl": "https://www.reserveamerica.com/explore/jones-lake-state-park/NC/552832/overview",
    "cell": {
      "verizon": 0.95,
      "att": 0.95,
      "tmobile": 0
    },
    "amenities": {
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "pullThrough": true
    },
    "agency": "North Carolina State Parks",
    "priceRange": [
      27,
      105
    ]
  },
  "14": {
    "campflareFacilityId": "cliffs-of-the-neuse-state-park-807",
    "lat": 35.2354,
    "lng": -77.8932,
    "bookingUrl": "https://www.reserveamerica.com/explore/cliffs-of-the-neuse-state-park/NC/552807/overview",
    "cell": {
      "verizon": 0.95,
      "att": 0.95,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true
    },
    "agency": "North Carolina State Parks",
    "priceRange": [
      27,
      105
    ]
  },
  "15": {
    "campflareFacilityId": "merchants-millpond-state-park-813",
    "lat": 36.4371,
    "lng": -76.7016,
    "bookingUrl": "https://www.reserveamerica.com/explore/merchants-millpond-state-park/NC/552813/overview",
    "cell": {
      "verizon": 0.95,
      "att": 0,
      "tmobile": 0.95
    },
    "amenities": {
      "dumpStation": false,
      "showers": false,
      "water": false,
      "petsAllowed": true,
      "bigRigFriendly": false
    },
    "agency": "North Carolina State Parks",
    "priceRange": [
      17,
      175
    ],
    "rvmax": 63
  },
  "16": {
    "campflareFacilityId": "pettigrew-state-park-814",
    "lat": 35.7919,
    "lng": -76.4094,
    "bookingUrl": "https://www.reserveamerica.com/explore/pettigrew-state-park/NC/552814/overview",
    "cell": {
      "verizon": 1,
      "att": 1,
      "tmobile": 1
    },
    "amenities": {
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "pullThrough": true,
      "bigRigFriendly": false
    },
    "agency": "North Carolina State Parks",
    "priceRange": [
      27,
      55
    ],
    "rvmax": 76
  },
  "17": {
    "campflareFacilityId": "goose-creek-state-park-810",
    "lat": 35.4819,
    "lng": -76.9014,
    "bookingUrl": "https://www.reserveamerica.com/explore/goose-creek-state-park/NC/552810/overview",
    "cell": {
      "verizon": 1,
      "att": 1,
      "tmobile": 1
    },
    "amenities": {
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true
    },
    "agency": "North Carolina State Parks",
    "priceRange": [
      17,
      175
    ]
  },
  "18": {
    "campflareFacilityId": "carolina-beach-state-park-806",
    "lat": 34.0471,
    "lng": -77.9072,
    "bookingUrl": "https://www.reserveamerica.com/explore/carolina-beach-state-park/NC/552806/overview",
    "cell": {
      "verizon": 1,
      "att": 1,
      "tmobile": 1
    },
    "amenities": {
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "pullThrough": true,
      "bigRigFriendly": true
    },
    "agency": "North Carolina State Parks",
    "priceRange": [
      27,
      175
    ],
    "rvmax": 95
  },
  "19": {
    "campflareFacilityId": "hammocks-beach-state-park-811",
    "lat": 34.676,
    "lng": -77.1496,
    "bookingUrl": "https://www.reserveamerica.com/explore/hammocks-beach-state-park/NC/552811/overview",
    "cell": {
      "verizon": 1,
      "att": 1,
      "tmobile": 1
    },
    "amenities": {
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true
    },
    "agency": "North Carolina State Parks",
    "priceRange": [
      17,
      195
    ]
  },
  "20": {
    "campflareFacilityId": "lake-waccamaw-state-park-833",
    "lat": 34.279,
    "lng": -78.4655,
    "bookingUrl": "https://www.reserveamerica.com/explore/lake-waccamaw-state-park/NC/552833/overview",
    "cell": {
      "verizon": 0.95,
      "att": 0.95,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": false,
      "showers": false,
      "water": false,
      "petsAllowed": true,
      "bigRigFriendly": false
    },
    "agency": "North Carolina State Parks",
    "priceRange": [
      17,
      175
    ]
  },
  "21": {
    "campflareFacilityId": "occoneechee-state-park-campground-virginiastateparks-116",
    "lat": 36.6266,
    "lng": -78.5317,
    "bookingUrl": "https://www.reservevaparks.com/Web/#!park/24",
    "cell": {
      "verizon": 1,
      "att": 1,
      "tmobile": 1
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "pullThrough": true,
      "bigRigFriendly": false
    },
    "agency": "Virginia State Parks",
    "priceRange": [
      27,
      98
    ]
  },
  "22": {
    "campflareFacilityId": "staunton-river-campground-virginiastateparks-145",
    "lat": 36.7023,
    "lng": -78.6664,
    "bookingUrl": "https://www.reservevaparks.com/Web/#!park/33",
    "cell": {
      "verizon": 0.95,
      "att": 0.95,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "water": true,
      "petsAllowed": true
    },
    "agency": "Virginia State Parks",
    "priceRange": [
      27,
      98
    ]
  },
  "23": {
    "campflareFacilityId": "fairy-stone-state-park-electric-water-campground-virginiastateparks",
    "lat": 36.7939,
    "lng": -80.1091,
    "bookingUrl": "https://www.reservevaparks.com/Web/#!park/8",
    "cell": {
      "verizon": 0.9,
      "att": 0,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "water": true,
      "petsAllowed": true
    },
    "agency": "Virginia State Parks",
    "priceRange": [
      37,
      37
    ]
  },
  "24": {
    "campflareFacilityId": "smith-mountain-lake-state-park-campgrounds-virginiastateparks-137",
    "lat": 37.0834,
    "lng": -79.5955,
    "bookingUrl": "https://www.reservevaparks.com/Web/#!park/30",
    "cell": {
      "verizon": 0.95,
      "att": 0.95,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "pullThrough": true,
      "bigRigFriendly": true
    },
    "agency": "Virginia State Parks",
    "priceRange": [
      15,
      159
    ],
    "rvmax": 70
  },
  "25": {
    "campflareFacilityId": "pocahontas-campground-virginiastateparks-123",
    "lat": 37.3806,
    "lng": -77.576,
    "bookingUrl": "https://www.reservevaparks.com/Web/#!park/25",
    "cell": {
      "verizon": 0.95,
      "att": 0,
      "tmobile": 0.95
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "pullThrough": true,
      "bigRigFriendly": true
    },
    "agency": "Virginia State Parks",
    "priceRange": [
      37,
      91
    ],
    "rvmax": 80
  },
  "26": {
    "campflareFacilityId": "first-landing-state-park-campground-virginiastateparks",
    "lat": 36.9216,
    "lng": -76.0484,
    "bookingUrl": "https://www.reservevaparks.com/Web/#!park/10",
    "cell": {
      "verizon": 1,
      "att": 1,
      "tmobile": 1
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "water": true,
      "petsAllowed": true
    },
    "agency": "Virginia State Parks",
    "priceRange": [
      32,
      43
    ]
  },
  "27": {
    "campflareFacilityId": "south-carolina-cheraw",
    "lat": 34.639,
    "lng": -79.8921,
    "bookingUrl": "https://reserve.southcarolinaparks.com/cheraw/camping/",
    "cell": {
      "verizon": 1,
      "att": 1,
      "tmobile": 1
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "pullThrough": true,
      "bigRigFriendly": true
    },
    "agency": "South Carolina State Parks",
    "priceRange": [
      17,
      31
    ]
  },
  "28": {
    "campflareFacilityId": "south-carolina-lake-wateree",
    "lat": 34.4327,
    "lng": -80.8689,
    "bookingUrl": "https://reserve.southcarolinaparks.com/lake-wateree/camping/",
    "cell": {
      "verizon": 0.95,
      "att": 0.95,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "pullThrough": true,
      "bigRigFriendly": true
    },
    "agency": "South Carolina State Parks",
    "rvmax": 60
  },
  "29": {
    "campflareFacilityId": "south-carolina-myrtle-beach",
    "lat": 33.652,
    "lng": -78.9296,
    "bookingUrl": "https://reserve.southcarolinaparks.com/myrtle-beach/camping/",
    "cell": {
      "verizon": 1,
      "att": 1,
      "tmobile": 1
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "pullThrough": true,
      "bigRigFriendly": true
    },
    "agency": "South Carolina State Parks",
    "priceRange": [
      35,
      85
    ],
    "rvmax": 70
  },
  "30": {
    "campflareFacilityId": "south-carolina-huntington-beach",
    "lat": 33.5071,
    "lng": -79.0639,
    "bookingUrl": "https://reserve.southcarolinaparks.com/huntington-beach/camping/",
    "cell": {
      "verizon": 1,
      "att": 1,
      "tmobile": 1
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "bigRigFriendly": true
    },
    "agency": "South Carolina State Parks",
    "priceRange": [
      35,
      85
    ],
    "rvmax": 80
  },
  "101": {
    "bookingUrl": "https://linvillefalls.com/"
  },
  "102": {
    "bookingUrl": "https://www.downbytherivercampground.com/"
  },
  "103": {
    "bookingUrl": "https://raccoonholler.com/"
  },
  "104": {
    "bookingUrl": "https://www.facebook.com/rivercountrycampgroundandrvpark"
  },
  "105": {
    "bookingUrl": "http://heltoncreekcampground.com/"
  },
  "106": {
    "bookingUrl": "https://www.bluebearmountain.com/"
  },
  "107": {
    "bookingUrl": "https://www.grandfatherrv.com/"
  },
  "108": {
    "bookingUrl": "https://www.buckhillrvcampground.com/"
  },
  "201": {
    "bookingUrl": "https://asheborojellystone.com/"
  },
  "202": {
    "bookingUrl": "https://www.taborcityjellystone.com/"
  },
  "203": {
    "bookingUrl": "https://www.sunoutdoors.com/virginia/jellystone-park-natural-bridge"
  },
  "301": {
    "bookingUrl": "https://winnersrvpark.com/"
  },
  "302": {
    "bookingUrl": "https://emeraldislervresort.com/"
  },
  "303": {
    "bookingUrl": "https://theinletrv.com/"
  },
  "304": {
    "bookingUrl": "https://theinletrv.com/"
  },
  "305": {
    "bookingUrl": "https://beaufortwaterwayrvpark.com/"
  },
  "306": {
    "bookingUrl": "https://myrtlebeachtravelpark.com/"
  },
  "310": {
    "campflareFacilityId": "oregon-inlet-campground-431",
    "cell": {
      "verizon": 1,
      "att": 1,
      "tmobile": 1
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "bigRigFriendly": false
    },
    "agency": "National Park Service",
    "priceRange": [
      28,
      70
    ],
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/251431"
  },
  "311": {
    "bookingUrl": "https://roanokeislandoutdoors.com/the-refuge/"
  },
  "312": {
    "bookingUrl": "http://www.kittyhawkrv.com/"
  },
  "313": {
    "bookingUrl": "https://www.obxcampground.com/"
  },
  "315": {
    "bookingUrl": "https://hbrv.net/"
  },
  "316": {
    "bookingUrl": "https://www.campspot.com/book/oak-island-campground"
  },
  "317": {
    "bookingUrl": "https://www.roverpass.com/c/brunswick-beaches-camping-resort-sunset-beach-nc/"
  },
  "401": {
    "campflareFacilityId": "kerr-lake-state-recreation-area-904",
    "cell": {
      "verizon": 0.95,
      "att": 0.95,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "pullThrough": true,
      "bigRigFriendly": true
    },
    "agency": "North Carolina State Parks",
    "priceRange": [
      27,
      195
    ],
    "bookingUrl": "https://www.reserveamerica.com/explore/kerr-lake-state-recreation-area/NC/552904/overview"
  },
  "402": {
    "campflareFacilityId": "lake-norman-state-park-853",
    "cell": {
      "verizon": 1,
      "att": 1,
      "tmobile": 1
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true
    },
    "agency": "North Carolina State Parks",
    "priceRange": [
      27,
      195
    ],
    "rvmax": 71,
    "bookingUrl": "https://www.reserveamerica.com/explore/lake-norman-state-park/NC/552853/overview"
  },
  "403": {
    "campflareFacilityId": "twin-lakes-campground-virginiastateparks-149",
    "cell": {
      "verizon": 1,
      "att": 1,
      "tmobile": 1
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "water": true,
      "petsAllowed": true
    },
    "agency": "Virginia State Parks",
    "lat": 37.1767,
    "lng": -78.2795,
    "priceRange": [
      37,
      37
    ],
    "bookingUrl": "https://www.reservevaparks.com/Web/#!park/34"
  },
  "404": {
    "campflareFacilityId": "laurel-ridge-campground-virginiastateparks",
    "cell": {
      "verizon": 0,
      "att": 0,
      "tmobile": 0
    },
    "agency": "Virginia State Parks",
    "priceRange": [
      37,
      107
    ],
    "lat": 37.4004,
    "lng": -78.643,
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "water": true,
      "petsAllowed": true
    },
    "bookingUrl": "https://www.reservevaparks.com/Web/#!park/13"
  },
  "405": {
    "campflareFacilityId": "bear-creek-lake-state-park-acorn-campground-virginiastateparks",
    "cell": {
      "verizon": 0.95,
      "att": 0.95,
      "tmobile": 0
    },
    "amenities": {
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "pullThrough": true,
      "bigRigFriendly": false
    },
    "agency": "Virginia State Parks",
    "priceRange": [
      32,
      37
    ],
    "bookingUrl": "https://www.reservevaparks.com/Web/#!park/1"
  },
  "406": {
    "campflareFacilityId": "branch-pond-campground-virginiastateparks",
    "cell": {
      "verizon": 0.9,
      "att": 0,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "petsAllowed": true
    },
    "agency": "Virginia State Parks",
    "priceRange": [
      16,
      16
    ],
    "rvmax": 100,
    "lat": 37.6325,
    "lng": -78.797,
    "bookingUrl": "https://www.reservevaparks.com/Web/#!park/15"
  },
  "407": {
    "campflareFacilityId": "claytor-lake-state-park-campgrounds-virginiastateparks",
    "cell": {
      "verizon": 0.95,
      "att": 0.95,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "water": true,
      "petsAllowed": true
    },
    "agency": "Virginia State Parks",
    "lat": 37.0604,
    "lng": -80.6254,
    "priceRange": [
      27,
      98
    ],
    "bookingUrl": "https://www.reservevaparks.com/Web/#!park/6"
  },
  "408": {
    "campflareFacilityId": "chippokes-state-park-campground-virginiastateparks",
    "cell": {
      "verizon": 0.9,
      "att": 0,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "water": true,
      "petsAllowed": true
    },
    "agency": "Virginia State Parks",
    "priceRange": [
      37,
      80
    ],
    "lat": 37.1415,
    "lng": -76.7409,
    "bookingUrl": "https://www.reservevaparks.com/Web/#!park/5"
  },
  "409": {
    "campflareFacilityId": "lake-anna-campground-virginiastateparks-101",
    "cell": {
      "verizon": 0.95,
      "att": 0.95,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "water": true,
      "petsAllowed": true
    },
    "agency": "Virginia State Parks",
    "priceRange": [
      32,
      80
    ],
    "lat": 38.109,
    "lng": -77.8265,
    "bookingUrl": "https://www.reservevaparks.com/Web/#!park/17"
  },
  "410": {
    "campflareFacilityId": "grayson-highlands-state-park-hickory-ridge-campground-virginiastateparks",
    "cell": {
      "verizon": 0.9,
      "att": 0,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "water": true,
      "petsAllowed": true
    },
    "agency": "Virginia State Parks",
    "priceRange": [
      27,
      98
    ],
    "rvmax": 85,
    "lat": 36.6394,
    "lng": -81.4849,
    "bookingUrl": "https://www.reservevaparks.com/Web/#!park/11"
  },
  "411": {
    "campflareFacilityId": "burson-electric-water-virginiastateparks",
    "cell": {
      "verizon": 1,
      "att": 1,
      "tmobile": 1
    },
    "agency": "Virginia State Parks",
    "priceRange": [
      37,
      41
    ],
    "lat": 36.8689,
    "lng": -81.5254,
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "water": true,
      "petsAllowed": true
    },
    "bookingUrl": "https://www.reservevaparks.com/Web/#!park/14"
  },
  "412": {
    "campflareFacilityId": "westmoreland-state-park-campground-virginiastateparks-151",
    "cell": {
      "verizon": 0.95,
      "att": 0.95,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "water": true,
      "petsAllowed": true
    },
    "agency": "Virginia State Parks",
    "priceRange": [
      27,
      134
    ],
    "lat": 38.1653,
    "lng": -76.8667,
    "bookingUrl": "https://www.reservevaparks.com/Web/#!park/35"
  },
  "413": {
    "campflareFacilityId": "whispering-pines-campground-virginiastateparks",
    "cell": {
      "verizon": 0,
      "att": 0.9,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "water": true,
      "petsAllowed": true
    },
    "agency": "Virginia State Parks",
    "priceRange": [
      37,
      37
    ],
    "lat": 37.8559,
    "lng": -79.8116,
    "bookingUrl": "https://www.reservevaparks.com/Web/#!park/7"
  },
  "414": {
    "campflareFacilityId": "kiptopeke-state-park-campground-virginiastateparks",
    "cell": {
      "verizon": 1,
      "att": 1,
      "tmobile": 1
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "water": true,
      "petsAllowed": true
    },
    "agency": "Virginia State Parks",
    "priceRange": [
      32,
      43
    ],
    "lat": 37.1708,
    "lng": -75.9837,
    "bookingUrl": "https://www.reservevaparks.com/Web/#!park/16"
  },
  "415": {
    "campflareFacilityId": "shenandoah-river-state-park-campground-virginiastateparks-132",
    "cell": {
      "verizon": 0,
      "att": 0.95,
      "tmobile": 0.95
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "bigRigFriendly": true
    },
    "agency": "Virginia State Parks",
    "priceRange": [
      43,
      80
    ],
    "bookingUrl": "https://www.reservevaparks.com/Web/#!park/28"
  },
  "416": {
    "campflareFacilityId": "south-carolina-little-pee-dee",
    "cell": {
      "verizon": 0.95,
      "att": 0.95,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "pullThrough": true
    },
    "agency": "South Carolina State Parks",
    "rvmax": 58,
    "hookup": "full",
    "bookingUrl": "https://reserve.southcarolinaparks.com/little-pee-dee/camping/"
  },
  "417": {
    "campflareFacilityId": "south-carolina-lee",
    "cell": {
      "verizon": 0.95,
      "att": 0,
      "tmobile": 0.95
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "pullThrough": true,
      "bigRigFriendly": false
    },
    "agency": "South Carolina State Parks",
    "priceRange": [
      20,
      39
    ],
    "rvmax": 60,
    "hookup": "full",
    "bookingUrl": "https://reserve.southcarolinaparks.com/lee/camping/"
  },
  "418": {
    "campflareFacilityId": "south-carolina-kings-mountain",
    "cell": {
      "verizon": 1,
      "att": 1,
      "tmobile": 1
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "pullThrough": true,
      "bigRigFriendly": true
    },
    "agency": "South Carolina State Parks",
    "rvmax": 60,
    "bookingUrl": "https://reserve.southcarolinaparks.com/kings-mountain/camping/"
  },
  "419": {
    "campflareFacilityId": "south-carolina-sesquicentennial",
    "cell": {
      "verizon": 1,
      "att": 1,
      "tmobile": 1
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "pullThrough": true
    },
    "agency": "South Carolina State Parks",
    "rvmax": 55,
    "hookup": "full",
    "bookingUrl": "https://reserve.southcarolinaparks.com/sesquicentennial/camping/"
  },
  "420": {
    "campflareFacilityId": "south-carolina-poinsett",
    "cell": {
      "verizon": 0.95,
      "att": 0.95,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "pullThrough": true,
      "bigRigFriendly": true
    },
    "agency": "South Carolina State Parks",
    "rvmax": 60,
    "bookingUrl": "https://reserve.southcarolinaparks.com/poinsett/camping/"
  },
  "421": {
    "campflareFacilityId": "south-carolina-croft",
    "cell": {
      "verizon": 0.9,
      "att": 0,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "pullThrough": true,
      "bigRigFriendly": true
    },
    "agency": "South Carolina State Parks",
    "priceRange": [
      14,
      24
    ],
    "rvmax": 50,
    "bookingUrl": "https://reserve.southcarolinaparks.com/croft/camping/"
  },
  "422": {
    "campflareFacilityId": "south-carolina-santee",
    "cell": {
      "verizon": 0.95,
      "att": 0.95,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "pullThrough": true,
      "bigRigFriendly": true
    },
    "agency": "South Carolina State Parks",
    "priceRange": [
      20,
      45
    ],
    "rvmax": 60,
    "bookingUrl": "https://reserve.southcarolinaparks.com/santee/camping/"
  },
  "423": {
    "campflareFacilityId": "south-carolina-park-mountain",
    "cell": {
      "verizon": 0.95,
      "att": 0.95,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "bigRigFriendly": true
    },
    "agency": "South Carolina State Parks",
    "priceRange": [
      30,
      40
    ],
    "bookingUrl": "https://reserve.southcarolinaparks.com/paris-mountain/camping"
  },
  "424": {
    "campflareFacilityId": "south-carolina-dreher-island",
    "cell": {
      "verizon": 1,
      "att": 1,
      "tmobile": 1
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "pullThrough": true,
      "bigRigFriendly": true
    },
    "agency": "South Carolina State Parks",
    "priceRange": [
      16,
      26
    ],
    "rvmax": 65,
    "hookup": "full",
    "bookingUrl": "https://reserve.southcarolinaparks.com/dreher-island/camping/"
  },
  "425": {
    "campflareFacilityId": "south-carolina-table-rock",
    "cell": {
      "verizon": 0.95,
      "att": 0.95,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "pullThrough": true,
      "bigRigFriendly": true
    },
    "agency": "South Carolina State Parks",
    "priceRange": [
      16,
      234
    ],
    "bookingUrl": "https://reserve.southcarolinaparks.com/table-rock/camping/"
  },
  "426": {
    "campflareFacilityId": "south-carolina-devils-fork",
    "cell": {
      "verizon": 0.95,
      "att": 0.95,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "pullThrough": true,
      "bigRigFriendly": true
    },
    "agency": "South Carolina State Parks",
    "priceRange": [
      31,
      40
    ],
    "rvmax": 80,
    "bookingUrl": "https://reserve.southcarolinaparks.com/devils-fork/camping/"
  },
  "427": {
    "campflareFacilityId": "tennessee-roan-mountain",
    "cell": {
      "verizon": 0,
      "att": 0,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "bigRigFriendly": true
    },
    "agency": "Tennessee State Parks",
    "priceRange": [
      14,
      54
    ],
    "rvmax": 89,
    "bookingUrl": "https://reserve.tnstateparks.com/roan-mountain/camping/"
  },
  "428": {
    "campflareFacilityId": "tennessee-warriors-path",
    "cell": {
      "verizon": 1,
      "att": 1,
      "tmobile": 1
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "pullThrough": true,
      "bigRigFriendly": true
    },
    "agency": "Tennessee State Parks",
    "priceRange": [
      20,
      35
    ],
    "rvmax": 77,
    "bookingUrl": "https://reserve.tnstateparks.com/warriors-path/camping/"
  },
  "429": {
    "campflareFacilityId": "tennessee-panther-creek",
    "cell": {
      "verizon": 1,
      "att": 1,
      "tmobile": 1
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "bigRigFriendly": true
    },
    "agency": "Tennessee State Parks",
    "priceRange": [
      24,
      31
    ],
    "rvmax": 66,
    "hookup": "full",
    "bookingUrl": "https://reserve.tnstateparks.com/panther-creek/camping/"
  },
  "430": {
    "campflareFacilityId": "camp-creek-state-park-and-forest-double-c-campground",
    "cell": {
      "verizon": 0.9,
      "att": 0,
      "tmobile": 0
    },
    "amenities": {
      "showers": false,
      "water": false,
      "petsAllowed": true,
      "bigRigFriendly": false
    },
    "agency": "West Virginia State Parks",
    "priceRange": [
      27,
      27
    ],
    "bookingUrl": "https://book.wvstateparks.com/Ecomm/Listings/SupplierDetail/7816932/en-US/?supplierid=13067289"
  },
  "431": {
    "campflareFacilityId": "pipestem-resort-state-park",
    "cell": {
      "verizon": 1,
      "att": 1,
      "tmobile": 1
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "pullThrough": true,
      "bigRigFriendly": false
    },
    "agency": "West Virginia State Parks",
    "rvmax": 50,
    "bookingUrl": "https://book.wvstateparks.com/Ecomm/Listings/SupplierDetail/7816932/en-US/?supplierid=11067676"
  },
  "432": {
    "campflareFacilityId": "moncove-lake-state-park",
    "cell": {
      "verizon": 0,
      "att": 0,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "pullThrough": true
    },
    "agency": "West Virginia State Parks",
    "bookingUrl": "https://book.wvstateparks.com/Ecomm/Listings/SupplierDetail/7816932/en-US/?supplierid=10976261"
  },
  "433": {
    "campflareFacilityId": "bluestone-state-park-meador-campground",
    "cell": {
      "verizon": 0,
      "att": 0,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "water": true,
      "petsAllowed": true
    },
    "agency": "West Virginia State Parks",
    "lat": 37.611,
    "lng": -80.9362,
    "bookingUrl": "https://book.wvstateparks.com/Ecomm/Listings/SupplierDetail/7816932/en-US/?supplierid=7988784"
  },
  "434": {
    "campflareFacilityId": "little-beaver-state-park",
    "cell": {
      "verizon": 0.95,
      "att": 0.95,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "pullThrough": true
    },
    "agency": "West Virginia State Parks",
    "rvmax": 70,
    "bookingUrl": "https://book.wvstateparks.com/Ecomm/Listings/SupplierDetail/7816932/en-US/?supplierid=7989180"
  },
  "435": {
    "campflareFacilityId": "twin-falls-resort-state-park",
    "cell": {
      "verizon": 0,
      "att": 0.9,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true
    },
    "agency": "West Virginia State Parks",
    "rvmax": 70,
    "bookingUrl": "https://book.wvstateparks.com/Ecomm/Listings/SupplierDetail/7816932/en-US/?supplierid=7989230"
  },
  "436": {
    "campflareFacilityId": "babcock-state-park",
    "cell": {
      "verizon": 0,
      "att": 0.9,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "pullThrough": true
    },
    "agency": "West Virginia State Parks",
    "rvmax": 42,
    "bookingUrl": "https://book.wvstateparks.com/Ecomm/Listings/SupplierDetail/7816932/en-US/?supplierid=7975480"
  },
  "437": {
    "campflareFacilityId": "watoga-state-park-riverside-campground",
    "cell": {
      "verizon": 0,
      "att": 0,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "pullThrough": true
    },
    "agency": "West Virginia State Parks",
    "priceRange": [
      24,
      30
    ],
    "rvmax": 70,
    "bookingUrl": "https://book.wvstateparks.com/Ecomm/Listings/SupplierDetail/7816932/en-US/?supplierid=11068656"
  },
  "438": {
    "campflareFacilityId": "tugaloo-state-park-198",
    "cell": {
      "verizon": 1,
      "att": 1,
      "tmobile": 1
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "pullThrough": true
    },
    "agency": "Georgia State Parks",
    "priceRange": [
      27,
      230
    ],
    "rvmax": 50,
    "hookup": "full",
    "bookingUrl": "https://www.reserveamerica.com/explore/tugaloo-state-park/GA/530198/overview"
  },
  "439": {
    "bookingUrl": "https://gastateparks.reserveamerica.com/camping/hart-state-park/r/campgroundDetails.do?contractCode=GA&parkId=530157"
  },
  "440": {
    "campflareFacilityId": "richard-b-russell-state-park-188",
    "cell": {
      "verizon": 0.95,
      "att": 0.95,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "pullThrough": true,
      "bigRigFriendly": false
    },
    "agency": "Georgia State Parks",
    "priceRange": [
      34,
      225
    ],
    "bookingUrl": "https://www.reserveamerica.com/explore/richard-b-russell-state-park/GA/530188/overview"
  },
  "441": {
    "campflareFacilityId": "elijah-clark-state-park-151",
    "cell": {
      "verizon": 0.9,
      "att": 0,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "pullThrough": true
    },
    "agency": "Georgia State Parks",
    "priceRange": [
      20,
      250
    ],
    "rvmax": 50,
    "hookup": "full",
    "bookingUrl": "https://www.reserveamerica.com/explore/elijah-clark-state-park/GA/530151/overview"
  },
  "501": {
    "campflareFacilityId": "arrowhead-campground-910",
    "cell": {
      "verizon": 0.9,
      "att": 0,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true
    },
    "agency": "USDA Forest Service",
    "priceRange": [
      20,
      54
    ],
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/233910"
  },
  "502": {
    "campflareFacilityId": "bandits-roost-421",
    "cell": {
      "verizon": 1,
      "att": 1,
      "tmobile": 1
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "bigRigFriendly": true
    },
    "agency": "US Army Corps of Engineers",
    "priceRange": [
      20,
      85
    ],
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/233421"
  },
  "503": {
    "campflareFacilityId": "cedar-point-campground-312",
    "cell": {
      "verizon": 1,
      "att": 1,
      "tmobile": 1
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "bigRigFriendly": true
    },
    "agency": "USDA Forest Service",
    "priceRange": [
      54,
      54
    ],
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/233312"
  },
  "504": {
    "campflareFacilityId": "fort-hamby-park-253",
    "cell": {
      "verizon": 1,
      "att": 1,
      "tmobile": 1
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "bigRigFriendly": true
    },
    "agency": "US Army Corps of Engineers",
    "priceRange": [
      30,
      50
    ],
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/234253"
  },
  "505": {
    "campflareFacilityId": "warrior-creek-665",
    "cell": {
      "verizon": 0.9,
      "att": 0,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "bigRigFriendly": true
    },
    "agency": "US Army Corps of Engineers",
    "priceRange": [
      22,
      85
    ],
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/233665"
  },
  "506": {
    "campflareFacilityId": "black-mountain-campground-780",
    "cell": {
      "verizon": 0,
      "att": 0,
      "tmobile": 0
    },
    "amenities": {
      "showers": true,
      "flushToilets": true,
      "water": true
    },
    "agency": "USDA Forest Service",
    "priceRange": [
      28,
      35
    ],
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/273780"
  },
  "507": {
    "campflareFacilityId": "lake-powhatan-995",
    "cell": {
      "verizon": 0.9,
      "att": 0,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "bigRigFriendly": false
    },
    "agency": "USDA Forest Service",
    "priceRange": [
      35,
      70
    ],
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/231995"
  },
  "508": {
    "campflareFacilityId": "longwood-park-545",
    "cell": {
      "verizon": 0.95,
      "att": 0.95,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "bigRigFriendly": false
    },
    "agency": "US Army Corps of Engineers",
    "priceRange": [
      48,
      68
    ],
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/233545"
  },
  "509": {
    "campflareFacilityId": "buffalo-park-442",
    "cell": {
      "verizon": 0.95,
      "att": 0.95,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "bigRigFriendly": false
    },
    "agency": "US Army Corps of Engineers",
    "priceRange": [
      24,
      68
    ],
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/233442"
  },
  "510": {
    "campflareFacilityId": "rudds-creek-rec-ar--610",
    "cell": {
      "verizon": 1,
      "att": 1,
      "tmobile": 1
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "bigRigFriendly": false
    },
    "agency": "US Army Corps of Engineers",
    "priceRange": [
      34,
      48
    ],
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/233610"
  },
  "511": {
    "campflareFacilityId": "goose-point-687",
    "cell": {
      "verizon": 0.9,
      "att": 0,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "bigRigFriendly": false
    },
    "agency": "US Army Corps of Engineers",
    "priceRange": [
      26,
      34
    ],
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/233687"
  },
  "512": {
    "campflareFacilityId": "horseshoe-point-515",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/233515",
    "cell": {
      "verizon": 0.9,
      "att": 0,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "bigRigFriendly": false
    },
    "agency": "US Army Corps of Engineers",
    "priceRange": [
      34,
      34
    ],
    "rvmax": 38
  },
  "513": {
    "campflareFacilityId": "salthouse-branch-616",
    "cell": {
      "verizon": 0.95,
      "att": 0.95,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "bigRigFriendly": true
    },
    "agency": "US Army Corps of Engineers",
    "priceRange": [
      26,
      52
    ]
  },
  "514": {
    "campflareFacilityId": "sherando-lake-recreation-area-family-camping-688",
    "cell": {
      "verizon": 0.95,
      "att": 0.95,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "bigRigFriendly": false
    },
    "agency": "USDA Forest Service",
    "priceRange": [
      25,
      32
    ],
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/234688"
  },
  "515": {
    "campflareFacilityId": "bolar-mountain-recreation-area-557",
    "cell": {
      "verizon": 0,
      "att": 0,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": false,
      "water": true,
      "petsAllowed": true
    },
    "agency": "USDA Forest Service",
    "priceRange": [
      16,
      85
    ],
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/234557"
  },
  "516": {
    "campflareFacilityId": "raccoon-branch-campground-574",
    "cell": {
      "verizon": 0,
      "att": 0,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": false,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true
    },
    "agency": "USDA Forest Service",
    "priceRange": [
      20,
      27
    ],
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/234574"
  },
  "517": {
    "campflareFacilityId": "buck-hall-recreation-area-128",
    "cell": {
      "verizon": 1,
      "att": 1,
      "tmobile": 1
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true
    },
    "agency": "USDA Forest Service",
    "priceRange": [
      20,
      28
    ],
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/234128"
  },
  "518": {
    "campflareFacilityId": "oconee-point-655",
    "cell": {
      "verizon": 0.95,
      "att": 0.95,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true
    },
    "agency": "US Army Corps of Engineers",
    "priceRange": [
      38,
      38
    ],
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/232655"
  },
  "519": {
    "campflareFacilityId": "twin-lakes-sc-727",
    "cell": {
      "verizon": 1,
      "att": 1,
      "tmobile": 1
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "bigRigFriendly": true
    },
    "agency": "US Army Corps of Engineers",
    "priceRange": [
      36,
      76
    ],
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/232727"
  },
  "520": {
    "campflareFacilityId": "coneross-park-555",
    "cell": {
      "verizon": 1,
      "att": 1,
      "tmobile": 1
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "bigRigFriendly": true
    },
    "agency": "US Army Corps of Engineers",
    "priceRange": [
      26,
      76
    ],
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/232555"
  },
  "521": {
    "campflareFacilityId": "hawe-creek-596",
    "cell": {
      "verizon": 0,
      "att": 0.9,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "bigRigFriendly": false
    },
    "agency": "US Army Corps of Engineers",
    "priceRange": [
      32,
      32
    ],
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/232596"
  },
  "522": {
    "campflareFacilityId": "modoc-645",
    "cell": {
      "verizon": 1,
      "att": 1,
      "tmobile": 1
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "bigRigFriendly": true
    },
    "agency": "US Army Corps of Engineers",
    "priceRange": [
      22,
      26
    ],
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/232645"
  },
  "523": {
    "campflareFacilityId": "springfield-711",
    "cell": {
      "verizon": 0.9,
      "att": 0,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "bigRigFriendly": false
    },
    "agency": "US Army Corps of Engineers",
    "priceRange": [
      38,
      44
    ],
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/232711"
  },
  "524": {
    "campflareFacilityId": "rock-creek-recreation-area-cherokee-national-forest-tn-551",
    "cell": {
      "verizon": 0.95,
      "att": 0.95,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": false,
      "petsAllowed": true
    },
    "agency": "USDA Forest Service",
    "priceRange": [
      20,
      50
    ],
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/267551"
  },
  "525": {
    "campflareFacilityId": "blue-bend-rec-area-008",
    "cell": {
      "verizon": 0,
      "att": 0,
      "tmobile": 0
    },
    "amenities": {
      "showers": true,
      "flushToilets": true,
      "water": false
    },
    "agency": "USDA Forest Service",
    "priceRange": [
      20,
      50
    ],
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/232008"
  },
  "526": {
    "campflareFacilityId": "battle-run-422",
    "cell": {
      "verizon": 0.95,
      "att": 0.95,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": false,
      "bigRigFriendly": true
    },
    "agency": "US Army Corps of Engineers",
    "priceRange": [
      24,
      40
    ],
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/233422"
  },
  "527": {
    "campflareFacilityId": "seneca-shadows-095",
    "cell": {
      "verizon": 0,
      "att": 0,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "bigRigFriendly": false
    },
    "agency": "USDA Forest Service",
    "priceRange": [
      17,
      65
    ],
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/232095"
  },
  "528": {
    "campflareFacilityId": "trout-pond-recreation-area-162",
    "cell": {
      "verizon": 0,
      "att": 0,
      "tmobile": 0
    },
    "amenities": {
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true
    },
    "agency": "USDA Forest Service",
    "priceRange": [
      25,
      47
    ],
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/232162"
  },
  "529": {
    "campflareFacilityId": "gerald-freeman-campground-678",
    "cell": {
      "verizon": 0,
      "att": 0,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "bigRigFriendly": true
    },
    "agency": "US Army Corps of Engineers",
    "priceRange": [
      28,
      46
    ],
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/233678"
  },
  "530": {
    "campflareFacilityId": "stuart-recreation-area-007",
    "cell": {
      "verizon": 0,
      "att": 0.9,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true
    },
    "agency": "USDA Forest Service",
    "priceRange": [
      33,
      130
    ],
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/232007"
  },
  "531": {
    "campflareFacilityId": "bulltown-camp-443",
    "cell": {
      "verizon": 0,
      "att": 0,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "bigRigFriendly": true
    },
    "agency": "US Army Corps of Engineers",
    "priceRange": [
      34,
      34
    ],
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/233443"
  },
  "532": {
    "campflareFacilityId": "horseshoe-recreation-area-006",
    "cell": {
      "verizon": 0,
      "att": 0,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": false,
      "showers": false,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "bigRigFriendly": true
    },
    "agency": "USDA Forest Service",
    "priceRange": [
      20,
      125
    ],
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/232006"
  },
  "533": {
    "campflareFacilityId": "east-fork-wv-493",
    "cell": {
      "verizon": 0,
      "att": 0,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true
    },
    "agency": "US Army Corps of Engineers",
    "priceRange": [
      35,
      35
    ],
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/233493"
  },
  "534": {
    "campflareFacilityId": "robert-w-craig-604",
    "cell": {
      "verizon": 1,
      "att": 1,
      "tmobile": 1
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true
    },
    "agency": "US Army Corps of Engineers",
    "priceRange": [
      22,
      60
    ],
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/233604"
  },
  "535": {
    "campflareFacilityId": "watsadler-735",
    "cell": {
      "verizon": 0.95,
      "att": 0.95,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "bigRigFriendly": true
    },
    "agency": "US Army Corps of Engineers",
    "priceRange": [
      38,
      38
    ],
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/232735"
  },
  "536": {
    "campflareFacilityId": "willis-knob-horse-camp-374",
    "cell": {
      "verizon": 0,
      "att": 0,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": false,
      "showers": false,
      "water": false,
      "bigRigFriendly": false
    },
    "agency": "USDA Forest Service",
    "priceRange": [
      20,
      30
    ],
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/234374"
  }
};
