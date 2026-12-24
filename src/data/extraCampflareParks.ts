import type { Park } from '../types/park';

// Additional verified RV-hookup campgrounds within ~5 hours of Durham, NC
// discovered via Campflare v2 and matched to nearest NOAA 1991–2020 monthly normals.
export const EXTRA_CAMPFLARE_PARKS: Park[] = [
  {
    "id": 601,
    "name": "North Bend Park (Kerr Lake)",
    "state": "VA",
    "region": "Piedmont",
    "drive": 1.1,
    "hookup": "elec",
    "type": "nps",
    "season": [
      4,
      10
    ],
    "price": "$",
    "rvmax": 50,
    "t": [
      [
        51,
        29
      ],
      [
        54,
        31
      ],
      [
        61,
        37
      ],
      [
        72,
        47
      ],
      [
        80,
        57
      ],
      [
        88,
        66
      ],
      [
        92,
        70
      ],
      [
        90,
        69
      ],
      [
        84,
        62
      ],
      [
        74,
        49
      ],
      [
        63,
        39
      ],
      [
        54,
        32
      ]
    ],
    "acts": [
      "hike",
      "swim",
      "fish",
      "boat",
      "bike",
      "beach"
    ],
    "notes": "133 electric RV sites (of 234). Max RV ~50 ft. Large Army Corps campground on John H. Kerr Reservoir with over 200 wooded sites, flush toilets, hot showers, and swim beaches near Boydton, Virginia. Climate: NOAA 1991–2020 (John H Kerr Dam, VA, 2 mi away).",
    "campflareFacilityId": "north-bend-park-563",
    "ridbFacilityId": "233563",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/233563",
    "lat": 36.5883,
    "lng": -78.3258,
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
      20,
      100
    ]
  },
  {
    "id": 602,
    "name": "H. Cooper Black SP",
    "state": "SC",
    "region": "Coastal Plain",
    "drive": 2.4,
    "hookup": "full",
    "type": "state",
    "season": "year",
    "price": "$",
    "rvmax": 91,
    "t": [
      [
        54,
        31
      ],
      [
        58,
        34
      ],
      [
        65,
        40
      ],
      [
        74,
        49
      ],
      [
        81,
        58
      ],
      [
        88,
        67
      ],
      [
        91,
        71
      ],
      [
        89,
        69
      ],
      [
        83,
        63
      ],
      [
        74,
        51
      ],
      [
        65,
        40
      ],
      [
        57,
        34
      ]
    ],
    "acts": [
      "hike",
      "fish",
      "horse"
    ],
    "notes": "29 full-hookup + 9 electric/water sites (of 279). Max RV ~91 ft. A 7,000-acre equestrian and field trial facility in South Carolina's longleaf pine forest offering RV sites with hookups, primitive camping, hot showers, and over 40 miles of trails. Climate: NOAA 1991–2020 (Cheraw, SC, 10 mi away).",
    "campflareFacilityId": "south-carolina-h-cooper-black",
    "bookingUrl": "https://reserve.southcarolinaparks.com/h-cooper-black/camping/",
    "lat": 34.5646,
    "lng": -79.928,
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
      "petsAllowed": true
    },
    "agency": "South Carolina State Parks"
  },
  {
    "id": 603,
    "name": "Flanners Beach (Croatan NF)",
    "state": "NC",
    "region": "Coastal Plain",
    "drive": 2.7,
    "hookup": "elec",
    "type": "nps",
    "season": [
      3,
      11
    ],
    "price": "$",
    "rvmax": 85,
    "t": [
      [
        57,
        36
      ],
      [
        60,
        38
      ],
      [
        66,
        44
      ],
      [
        74,
        52
      ],
      [
        81,
        61
      ],
      [
        87,
        69
      ],
      [
        90,
        73
      ],
      [
        89,
        72
      ],
      [
        84,
        68
      ],
      [
        76,
        56
      ],
      [
        67,
        46
      ],
      [
        60,
        40
      ]
    ],
    "acts": [
      "hike",
      "swim",
      "fish",
      "kayak",
      "beach"
    ],
    "notes": "20 electric RV sites (of 39). Max RV ~85 ft. Riverfront campground in Croatan National Forest on a bluff overlooking the Neuse River, offering 40 sites with electrical hookups available, showers, and a dump station. Climate: NOAA 1991–2020 (Cherry Point Mcas, NC, 7 mi away).",
    "campflareFacilityId": "flanners-beach-campground-718",
    "ridbFacilityId": "234718",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/234718",
    "lat": 34.9817,
    "lng": -76.9486,
    "cell": {
      "verizon": 1,
      "att": 1,
      "tmobile": 1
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
    ]
  },
  {
    "id": 604,
    "name": "Powhatan SP",
    "state": "VA",
    "region": "Piedmont",
    "drive": 2.7,
    "hookup": "elec",
    "type": "state",
    "season": [
      3,
      11
    ],
    "price": "$",
    "rvmax": 84,
    "t": [
      [
        46,
        26
      ],
      [
        50,
        28
      ],
      [
        57,
        33
      ],
      [
        68,
        43
      ],
      [
        75,
        52
      ],
      [
        83,
        61
      ],
      [
        87,
        66
      ],
      [
        86,
        64
      ],
      [
        79,
        58
      ],
      [
        69,
        45
      ],
      [
        58,
        35
      ],
      [
        49,
        29
      ]
    ],
    "acts": [
      "fish",
      "kayak"
    ],
    "notes": "29 electric RV sites (of 32). Max RV ~84 ft. River Bend Campground at Powhatan State Park offers 29 full-hookup sites along the James River in central Virginia, with a modern bathhouse and RV capacity up to 60 feet. Climate: NOAA 1991–2020 (Crozier, VA, 3 mi away).",
    "campflareFacilityId": "powhatan-state-park-river-bend-campground-virginiastateparks-128",
    "bookingUrl": "https://www.reservevaparks.com/Web/#!park/26",
    "lat": 37.6876,
    "lng": -77.9257,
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
    "agency": "Virginia State Parks",
    "priceRange": [
      37,
      80
    ]
  },
  {
    "id": 605,
    "name": "Andrew Jackson SP",
    "state": "SC",
    "region": "Piedmont",
    "drive": 2.8,
    "hookup": "full",
    "type": "state",
    "season": "year",
    "price": "$",
    "rvmax": 38,
    "t": [
      [
        54,
        33
      ],
      [
        58,
        35
      ],
      [
        66,
        42
      ],
      [
        75,
        50
      ],
      [
        81,
        59
      ],
      [
        88,
        67
      ],
      [
        91,
        70
      ],
      [
        89,
        69
      ],
      [
        84,
        63
      ],
      [
        74,
        51
      ],
      [
        64,
        41
      ],
      [
        56,
        35
      ]
    ],
    "acts": [
      "fish",
      "boat"
    ],
    "notes": "3 full-hookup + 21 electric/water sites (of 24). Max RV ~38 ft. Small lakeside campground with 25 sites offering water and electric hookups, hot showers, and a dump station at President Andrew Jackson's birthplace memorial. Climate: NOAA 1991–2020 (Winthrop Univ, SC, 14 mi away).",
    "campflareFacilityId": "south-carolina-andrew-jackson",
    "bookingUrl": "https://reserve.southcarolinaparks.com/andrew-jackson/camping/",
    "lat": 34.8429,
    "lng": -80.81,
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
    "agency": "South Carolina State Parks",
    "priceRange": [
      20,
      40
    ]
  },
  {
    "id": 606,
    "name": "Stony Fork (Jefferson NF)",
    "state": "VA",
    "region": "Mountains",
    "drive": 3.1,
    "hookup": "elec",
    "type": "nps",
    "season": [
      4,
      10
    ],
    "price": "$",
    "rvmax": 100,
    "t": [
      [
        42,
        24
      ],
      [
        46,
        26
      ],
      [
        54,
        31
      ],
      [
        65,
        39
      ],
      [
        73,
        49
      ],
      [
        79,
        57
      ],
      [
        83,
        61
      ],
      [
        82,
        60
      ],
      [
        77,
        53
      ],
      [
        67,
        41
      ],
      [
        56,
        31
      ],
      [
        46,
        27
      ]
    ],
    "acts": [
      "hike",
      "fish"
    ],
    "notes": "34 electric RV sites (of 49). Max RV ~100 ft. Creekside forest campground at the foot of Big Walker Mountain with electric and water hookups, flush toilets, showers, and access to hiking trails in Jefferson National Forest. Climate: NOAA 1991–2020 (Wytheville, VA, 6 mi away).",
    "campflareFacilityId": "stony-fork-campground-575",
    "ridbFacilityId": "234575",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/234575",
    "lat": 37.0097,
    "lng": -81.1817,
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
      "bigRigFriendly": false
    },
    "agency": "USDA Forest Service",
    "priceRange": [
      20,
      30
    ]
  },
  {
    "id": 607,
    "name": "Grindstone (Jefferson NF)",
    "state": "VA",
    "region": "Mountains",
    "drive": 3.3,
    "hookup": "elec",
    "type": "nps",
    "season": [
      5,
      10
    ],
    "price": "$",
    "rvmax": 100,
    "t": [
      [
        44,
        23
      ],
      [
        48,
        25
      ],
      [
        57,
        31
      ],
      [
        68,
        39
      ],
      [
        75,
        49
      ],
      [
        82,
        58
      ],
      [
        84,
        62
      ],
      [
        84,
        61
      ],
      [
        79,
        54
      ],
      [
        69,
        41
      ],
      [
        58,
        31
      ],
      [
        48,
        26
      ]
    ],
    "acts": [
      "hike",
      "fish",
      "kayak",
      "bird",
      "trout"
    ],
    "notes": "43 electric RV sites (of 82). Max RV ~100 ft. A high-elevation campground at 3,800 feet in Fairwood Valley offering access to Mount Rogers Trail, creek play areas, and excellent birding opportunities in Virginia's Mount Rogers National Recreation Area. Climate: NOAA 1991–2020 (Saltville 1 N, VA, 19 mi away).",
    "campflareFacilityId": "grindstone-180",
    "ridbFacilityId": "232180",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/232180",
    "lat": 36.6869,
    "lng": -81.5411,
    "cell": {
      "verizon": 0,
      "att": 0,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": false,
      "showers": false,
      "water": false,
      "petsAllowed": true
    },
    "agency": "USDA Forest Service",
    "priceRange": [
      24,
      36
    ]
  },
  {
    "id": 608,
    "name": "Machicomoco SP",
    "state": "VA",
    "region": "Coast",
    "drive": 3.3,
    "hookup": "elec",
    "type": "state",
    "season": [
      3,
      11
    ],
    "price": "$",
    "rvmax": 60,
    "t": [
      [
        49,
        31
      ],
      [
        52,
        32
      ],
      [
        60,
        39
      ],
      [
        70,
        48
      ],
      [
        77,
        57
      ],
      [
        84,
        65
      ],
      [
        89,
        70
      ],
      [
        87,
        69
      ],
      [
        81,
        63
      ],
      [
        71,
        51
      ],
      [
        61,
        41
      ],
      [
        53,
        34
      ]
    ],
    "acts": [
      "fish",
      "kayak",
      "boat"
    ],
    "notes": "16 electric RV sites (of 32). Max RV ~60 ft. Machicomoco State Park Campground offers 27 campsites along the York River in Gloucester County, Virginia, featuring water/electric hookups, walk-in tent sites, and yurts with a Native American cultural heritage theme. Climate: NOAA 1991–2020 (Williamsburg 2 N, VA, 8 mi away).",
    "campflareFacilityId": "machicomoco-state-park-campground-virginiastateparks-104",
    "bookingUrl": "https://www.reservevaparks.com/Web/#!park/19",
    "lat": 37.3102,
    "lng": -76.5502,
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
    "agency": "Virginia State Parks",
    "priceRange": [
      27,
      90
    ]
  },
  {
    "id": 609,
    "name": "Chester SP",
    "state": "SC",
    "region": "Piedmont",
    "drive": 3.4,
    "hookup": "elec",
    "type": "state",
    "season": "year",
    "price": "$",
    "rvmax": 40,
    "t": [
      [
        54,
        33
      ],
      [
        58,
        35
      ],
      [
        66,
        42
      ],
      [
        75,
        50
      ],
      [
        81,
        59
      ],
      [
        88,
        67
      ],
      [
        91,
        70
      ],
      [
        89,
        69
      ],
      [
        84,
        63
      ],
      [
        74,
        51
      ],
      [
        64,
        41
      ],
      [
        56,
        35
      ]
    ],
    "acts": [
      "hike",
      "fish",
      "boat"
    ],
    "notes": "24 electric RV sites (of 29). Max RV ~40 ft. Chester State Park Campground offers 25 hookup sites and 5 primitive tent sites around a 160-acre lake in the South Carolina Piedmont, with fishing, disc golf, and CCC-era facilities. Climate: NOAA 1991–2020 (Winthrop Univ, SC, 21 mi away).",
    "campflareFacilityId": "south-carolina-chester",
    "bookingUrl": "https://reserve.southcarolinaparks.com/chester/camping/",
    "lat": 34.6831,
    "lng": -81.2465,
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
    "agency": "South Carolina State Parks"
  },
  {
    "id": 610,
    "name": "The Colonies RV Park (Fort Monroe)",
    "state": "VA",
    "region": "Coast",
    "drive": 3.4,
    "hookup": "full",
    "type": "nps",
    "season": "year",
    "price": "$",
    "rvmax": 45,
    "t": [
      [
        50,
        34
      ],
      [
        53,
        35
      ],
      [
        59,
        41
      ],
      [
        70,
        50
      ],
      [
        77,
        60
      ],
      [
        84,
        68
      ],
      [
        89,
        73
      ],
      [
        86,
        72
      ],
      [
        81,
        67
      ],
      [
        72,
        56
      ],
      [
        61,
        45
      ],
      [
        54,
        38
      ]
    ],
    "acts": [
      "swim",
      "beach"
    ],
    "notes": "Electric hookup sites verified. Max RV ~45 ft. Full-service RV and tent campground at historic Fort Monroe National Monument in Hampton, Virginia, featuring a country store, clubhouse, and beach access. Climate: NOAA 1991–2020 (Norfolk Nas, VA, 5 mi away).",
    "campflareFacilityId": "the-colonies-rv-travel-park-country-store-408",
    "ridbFacilityId": "258758",
    "bookingUrl": "https://thecoloniesrvtravelpark.com/",
    "lat": 37.0221,
    "lng": -76.2989,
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
    "agency": "National Park Service",
    "priceRange": [
      30,
      68
    ]
  },
  {
    "id": 611,
    "name": "Belle Isle SP",
    "state": "VA",
    "region": "Coast",
    "drive": 3.7,
    "hookup": "elec",
    "type": "state",
    "season": [
      3,
      11
    ],
    "price": "$",
    "rvmax": 100,
    "t": [
      [
        49,
        31
      ],
      [
        52,
        32
      ],
      [
        60,
        39
      ],
      [
        70,
        48
      ],
      [
        77,
        57
      ],
      [
        84,
        65
      ],
      [
        89,
        70
      ],
      [
        87,
        69
      ],
      [
        81,
        63
      ],
      [
        71,
        51
      ],
      [
        61,
        41
      ],
      [
        53,
        34
      ]
    ],
    "acts": [
      "hike",
      "fish",
      "kayak"
    ],
    "notes": "28 electric RV sites (of 32). Max RV ~100 ft. Scenic waterfront campground on the Rappahannock River featuring 28 full-service sites with electric and water hookups, plus primitive hike-in/paddle-in camping at Brewer's Point. Climate: NOAA 1991–2020 (Williamsburg 2 N, VA, 34 mi away).",
    "campflareFacilityId": "belle-isle-state-park-campground-virginiastateparks",
    "bookingUrl": "https://www.reservevaparks.com/Web/#!park/2",
    "lat": 37.7831,
    "lng": -76.6047,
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
      16,
      37
    ]
  },
  {
    "id": 612,
    "name": "Carolina Hemlocks (Pisgah NF)",
    "state": "NC",
    "region": "Mountains",
    "drive": 3.9,
    "hookup": "lim",
    "type": "nps",
    "season": [
      5,
      10
    ],
    "price": "$",
    "rvmax": 35,
    "t": [
      [
        45,
        23
      ],
      [
        49,
        26
      ],
      [
        56,
        32
      ],
      [
        65,
        40
      ],
      [
        71,
        48
      ],
      [
        76,
        56
      ],
      [
        79,
        59
      ],
      [
        78,
        58
      ],
      [
        73,
        52
      ],
      [
        65,
        41
      ],
      [
        56,
        31
      ],
      [
        48,
        26
      ]
    ],
    "acts": [
      "hike",
      "swim",
      "fish",
      "kayak",
      "trout"
    ],
    "notes": "⚠️ Limited electric (only 3 electric sites of 39 total); check status before travel. Max RV ~35 ft. Shaded riverside campground in Pisgah National Forest along the South Toe River, offering swimming, tubing, fishing, and hiking at 2,900 feet elevation. Climate: NOAA 1991–2020 (Celo 2 S, NC, 2 mi away).",
    "campflareFacilityId": "carolina-hemlocks-rec-area-954",
    "ridbFacilityId": "233954",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/233954",
    "lat": 35.8044,
    "lng": -82.2044,
    "cell": {
      "verizon": 0,
      "att": 0,
      "tmobile": 0
    },
    "amenities": {
      "showers": true,
      "flushToilets": true,
      "water": true,
      "bigRigFriendly": false
    },
    "agency": "USDA Forest Service",
    "priceRange": [
      28,
      70
    ]
  },
  {
    "id": 613,
    "name": "Guyandotte (R.D. Bailey Lake)",
    "state": "WV",
    "region": "Mountains",
    "drive": 4,
    "hookup": "elec",
    "type": "nps",
    "season": [
      4,
      10
    ],
    "price": "$",
    "rvmax": 40,
    "t": [
      [
        43,
        24
      ],
      [
        47,
        25
      ],
      [
        56,
        32
      ],
      [
        68,
        42
      ],
      [
        75,
        51
      ],
      [
        81,
        60
      ],
      [
        84,
        64
      ],
      [
        83,
        63
      ],
      [
        78,
        56
      ],
      [
        67,
        44
      ],
      [
        56,
        32
      ],
      [
        46,
        28
      ]
    ],
    "acts": [
      "fish",
      "kayak",
      "boat"
    ],
    "notes": "88 electric RV sites (of 88). Max RV ~40 ft. Army Corps of Engineers campground on R.D. Bailey Lake featuring 94 paved sites with 50-amp electric service, flush toilets, hot showers, and shoreline fishing on the scenic Guyandotte River. Climate: NOAA 1991–2020 (Rd Bailey Lake, WV, 6 mi away).",
    "campflareFacilityId": "guyandotte-campground-835",
    "ridbFacilityId": "10235835",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/10235835",
    "lat": 37.5865,
    "lng": -81.72,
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
      26,
      40
    ]
  },
  {
    "id": 614,
    "name": "Holly River SP",
    "state": "WV",
    "region": "Mountains",
    "drive": 4.2,
    "hookup": "elec",
    "type": "state",
    "season": [
      4,
      11
    ],
    "price": "$",
    "rvmax": 70,
    "t": [
      [
        39,
        19
      ],
      [
        43,
        21
      ],
      [
        51,
        27
      ],
      [
        63,
        36
      ],
      [
        71,
        45
      ],
      [
        77,
        53
      ],
      [
        80,
        58
      ],
      [
        79,
        57
      ],
      [
        74,
        50
      ],
      [
        64,
        38
      ],
      [
        53,
        29
      ],
      [
        43,
        24
      ]
    ],
    "acts": [
      "hike",
      "swim",
      "fish",
      "kayak",
      "boat",
      "horse"
    ],
    "notes": "88 electric RV sites (of 88). Max RV ~70 ft. With 8,101 acres of dense forest, Holly River is West Virginia’s second largest state park. Located in a narrow valley in the Mountain Lakes region, the park is surrounded by heavily forested mountains, some reaching more than 2,800 feet in height. The dense forests of Holly River provide guests with a natural setting where they can find peaceful solitude. Recreational opportunities in this park include camping, hiking, swimming and tennis. Amenities include picnic shelters, the Holly River Restaurant and corrals for campers with horses. Holly River State Park is known for a wide range of flora, including wildflowers and ferns. Climate: NOAA 1991–2020 (Hacker Valley, WV, 3 mi away).",
    "campflareFacilityId": "holly-river-state-park",
    "bookingUrl": "https://book.wvstateparks.com/Ecomm/Listings/SupplierDetail/7816932/en-US/?supplierid=11067533",
    "lat": 38.666,
    "lng": -80.371,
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
      "pullThrough": true,
      "bigRigFriendly": true
    },
    "agency": "West Virginia State Parks"
  },
  {
    "id": 615,
    "name": "Bakers Run (Sutton Lake)",
    "state": "WV",
    "region": "Mountains",
    "drive": 4.3,
    "hookup": "elec",
    "type": "nps",
    "season": [
      4,
      10
    ],
    "price": "$",
    "rvmax": 50,
    "t": [
      [
        43,
        23
      ],
      [
        46,
        25
      ],
      [
        55,
        31
      ],
      [
        68,
        40
      ],
      [
        76,
        50
      ],
      [
        84,
        59
      ],
      [
        87,
        64
      ],
      [
        86,
        63
      ],
      [
        81,
        56
      ],
      [
        70,
        44
      ],
      [
        57,
        33
      ],
      [
        47,
        28
      ]
    ],
    "acts": [
      "fish",
      "kayak",
      "boat",
      "bird"
    ],
    "notes": "32 electric RV sites (of 75). Max RV ~50 ft. Army Corps campground on Sutton Lake with 77 sites, offering full hookups, electric, and primitive options amid the Elk River Wildlife Management Area in West Virginia. Climate: NOAA 1991–2020 (Sutton Lake, WV, 8 mi away).",
    "campflareFacilityId": "bakers-run-campground-583",
    "ridbFacilityId": "10122583",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/10122583",
    "lat": 38.6148,
    "lng": -80.5671,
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
      34
    ]
  },
  {
    "id": 616,
    "name": "Lower Twin (Flannagan Reservoir)",
    "state": "VA",
    "region": "Mountains",
    "drive": 4.4,
    "hookup": "elec",
    "type": "nps",
    "season": [
      4,
      10
    ],
    "price": "$",
    "rvmax": 40,
    "t": [
      [
        43,
        23
      ],
      [
        47,
        26
      ],
      [
        56,
        32
      ],
      [
        67,
        41
      ],
      [
        73,
        50
      ],
      [
        80,
        58
      ],
      [
        82,
        62
      ],
      [
        82,
        62
      ],
      [
        77,
        55
      ],
      [
        66,
        43
      ],
      [
        56,
        33
      ],
      [
        46,
        27
      ]
    ],
    "acts": [
      "hike",
      "fish",
      "boat",
      "trout"
    ],
    "notes": "25 electric RV sites (of 33). Max RV ~40 ft. Lakeside campground at John W. Flannagan Dam & Reservoir in Virginia's Cumberland Mountains offering 32 electric sites with full bath houses and boat launch access. Climate: NOAA 1991–2020 (Breaks Interstate Park, VA, 6 mi away).",
    "campflareFacilityId": "lower-twin-campground-va-954",
    "ridbFacilityId": "251954",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/251954",
    "lat": 37.2352,
    "lng": -82.3788,
    "cell": {
      "verizon": 0.9,
      "att": 0,
      "tmobile": 0
    },
    "amenities": {
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true
    },
    "agency": "US Army Corps of Engineers",
    "priceRange": [
      24,
      24
    ]
  },
  {
    "id": 617,
    "name": "Cranesnest (Flannagan Reservoir)",
    "state": "VA",
    "region": "Mountains",
    "drive": 4.4,
    "hookup": "elec",
    "type": "nps",
    "season": [
      4,
      10
    ],
    "price": "$",
    "rvmax": 50,
    "t": [
      [
        43,
        23
      ],
      [
        47,
        26
      ],
      [
        56,
        32
      ],
      [
        67,
        41
      ],
      [
        73,
        50
      ],
      [
        80,
        58
      ],
      [
        82,
        62
      ],
      [
        82,
        62
      ],
      [
        77,
        55
      ],
      [
        66,
        43
      ],
      [
        56,
        33
      ],
      [
        46,
        27
      ]
    ],
    "acts": [
      "hike",
      "fish",
      "boat",
      "horse"
    ],
    "notes": "15 electric RV sites (of 30). Max RV ~50 ft. Lakeside campground at John W. Flannagan Dam and Reservoir in Virginia's Cumberland Mountains, offering electric hookups, bath houses, and boat launch access. Climate: NOAA 1991–2020 (Breaks Interstate Park, VA, 12 mi away).",
    "campflareFacilityId": "cranesnest-campground-va-947",
    "ridbFacilityId": "251947",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/251947",
    "lat": 37.1497,
    "lng": -82.4101,
    "cell": {
      "verizon": 0.9,
      "att": 0,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "petsAllowed": true,
      "bigRigFriendly": false
    },
    "agency": "US Army Corps of Engineers",
    "priceRange": [
      24,
      24
    ]
  },
  {
    "id": 618,
    "name": "Lake Greenwood SP",
    "state": "SC",
    "region": "Piedmont",
    "drive": 4.5,
    "hookup": "full",
    "type": "state",
    "season": "year",
    "price": "$",
    "rvmax": 60,
    "t": [
      [
        54,
        30
      ],
      [
        57,
        32
      ],
      [
        66,
        38
      ],
      [
        74,
        47
      ],
      [
        81,
        57
      ],
      [
        87,
        65
      ],
      [
        91,
        69
      ],
      [
        89,
        68
      ],
      [
        84,
        62
      ],
      [
        74,
        49
      ],
      [
        64,
        38
      ],
      [
        56,
        32
      ]
    ],
    "acts": [
      "fish",
      "boat"
    ],
    "notes": "33 full-hookup + 91 electric/water sites (of 124). Max RV ~60 ft. Lake Greenwood State Park features 125 paved campsites with water and electric hookups along nearly a mile of shoreline on the 11,400-acre Lake Greenwood in South Carolina's Piedmont region. Climate: NOAA 1991–2020 (Lake Greenwood, SC, 3 mi away).",
    "campflareFacilityId": "south-carolina-lake-greenwood",
    "bookingUrl": "https://reserve.southcarolinaparks.com/lake-greenwood/camping/",
    "lat": 34.195,
    "lng": -81.9491,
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
      25,
      45
    ]
  },
  {
    "id": 619,
    "name": "Pound River (Flannagan Reservoir)",
    "state": "VA",
    "region": "Mountains",
    "drive": 4.5,
    "hookup": "elec",
    "type": "nps",
    "season": [
      4,
      10
    ],
    "price": "$",
    "rvmax": 40,
    "t": [
      [
        43,
        23
      ],
      [
        47,
        26
      ],
      [
        56,
        32
      ],
      [
        67,
        41
      ],
      [
        73,
        50
      ],
      [
        80,
        58
      ],
      [
        82,
        62
      ],
      [
        82,
        62
      ],
      [
        77,
        55
      ],
      [
        66,
        43
      ],
      [
        56,
        33
      ],
      [
        46,
        27
      ]
    ],
    "acts": [
      "hike",
      "fish",
      "kayak",
      "boat",
      "horse"
    ],
    "notes": "21 electric RV sites (of 26). Max RV ~40 ft. Lakeside campground on the John W. Flannagan Reservoir in Virginia's Cumberland Mountains with 27 sites, electric hookups, bathhouses with showers, and boat ramp access. Climate: NOAA 1991–2020 (Breaks Interstate Park, VA, 10 mi away).",
    "campflareFacilityId": "pound-river-campground-va-949",
    "ridbFacilityId": "251949",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/251949",
    "lat": 37.1941,
    "lng": -82.4417,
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
    "agency": "US Army Corps of Engineers",
    "priceRange": [
      26,
      26
    ]
  },
  {
    "id": 620,
    "name": "Davidson River (Pisgah NF)",
    "state": "NC",
    "region": "Mountains",
    "drive": 4.6,
    "hookup": "elec",
    "type": "nps",
    "season": "year",
    "price": "$",
    "rvmax": 67,
    "t": [
      [
        49,
        25
      ],
      [
        53,
        27
      ],
      [
        60,
        33
      ],
      [
        69,
        41
      ],
      [
        75,
        50
      ],
      [
        81,
        58
      ],
      [
        83,
        62
      ],
      [
        82,
        62
      ],
      [
        77,
        55
      ],
      [
        69,
        43
      ],
      [
        59,
        32
      ],
      [
        51,
        28
      ]
    ],
    "acts": [
      "hike",
      "swim",
      "fish",
      "kayak",
      "trout"
    ],
    "notes": "30 electric RV sites (of 133). Max RV ~67 ft. Shaded riverside campground in Pisgah National Forest near Brevard, NC, featuring 161 sites across 8 loops with flush toilets, hot showers, and access to hiking trails and trout fishing on the Davidson River. Climate: NOAA 1991–2020 (Brevard, NC, 4 mi away).",
    "campflareFacilityId": "davidson-river-993",
    "ridbFacilityId": "231993",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/231993",
    "lat": 35.2808,
    "lng": -82.7225,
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
    "agency": "USDA Forest Service",
    "priceRange": [
      44,
      70
    ]
  },
  {
    "id": 621,
    "name": "Chief Logan SP",
    "state": "WV",
    "region": "Mountains",
    "drive": 4.6,
    "hookup": "full",
    "type": "state",
    "season": [
      4,
      11
    ],
    "price": "$",
    "rvmax": 35,
    "t": [
      [
        43,
        24
      ],
      [
        47,
        25
      ],
      [
        56,
        32
      ],
      [
        68,
        42
      ],
      [
        75,
        51
      ],
      [
        81,
        60
      ],
      [
        84,
        64
      ],
      [
        83,
        63
      ],
      [
        78,
        56
      ],
      [
        67,
        44
      ],
      [
        56,
        32
      ],
      [
        46,
        28
      ]
    ],
    "acts": [
      "hike"
    ],
    "notes": "25 full-hookup (W/E/S) RV sites. Max RV ~35 ft. Chief Logan State Park is a 4,000-acre recreational area with lodging, conference facilities, campgrounds, hiking trails and a variety of outdoor activities and attractions. Located four miles north of Logan in the heart of West Virginia’s southern coalfields, Chief Logan State Park is one of the most visited facilities in the West Virginia State Parks system. It is known for its annual “Christmas in the Park” drive-thru holiday light display. Climate: NOAA 1991–2020 (Rd Bailey Lake, WV, 23 mi away).",
    "campflareFacilityId": "chief-logan-state-park",
    "bookingUrl": "https://book.wvstateparks.com/Ecomm/Listings/SupplierDetail/7816932/en-US/?supplierid=11067485",
    "lat": 37.8973,
    "lng": -82.0013,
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
      "pullThrough": true
    },
    "agency": "West Virginia State Parks"
  },
  {
    "id": 622,
    "name": "Audra SP",
    "state": "WV",
    "region": "Mountains",
    "drive": 4.6,
    "hookup": "elec",
    "type": "state",
    "season": [
      4,
      10
    ],
    "price": "$",
    "rvmax": 55,
    "t": [
      [
        40,
        20
      ],
      [
        43,
        21
      ],
      [
        52,
        28
      ],
      [
        64,
        36
      ],
      [
        72,
        46
      ],
      [
        79,
        55
      ],
      [
        82,
        60
      ],
      [
        82,
        58
      ],
      [
        76,
        51
      ],
      [
        65,
        39
      ],
      [
        54,
        30
      ],
      [
        45,
        24
      ]
    ],
    "acts": [
      "hike",
      "fish",
      "kayak"
    ],
    "notes": "28 electric RV sites (of 64). Max RV ~55 ft. Audra State Park is a heavily wooded area bisected by the Middle Fork River located in southwestern Barbour County and a portion of Upshur County. Each year, visitors are drawn to the natural beauty of the Middle Fork and its surroundings, which offers opportunities for hiking, camping and family picnics. This park is an ideal destination for families who enjoy the outdoors. The clear, clean water of the Middle Fork River and the rock overhang of the Alum Cave offer picture-perfect backdrops. Climate: NOAA 1991–2020 (Belington, WV, 7 mi away).",
    "campflareFacilityId": "audra-state-park",
    "bookingUrl": "https://book.wvstateparks.com/Ecomm/Listings/SupplierDetail/7816932/en-US/?supplierid=7975381",
    "lat": 39.0349,
    "lng": -80.0604,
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
    "agency": "West Virginia State Parks"
  },
  {
    "id": 623,
    "name": "Riffle Run (Burnsville Lake)",
    "state": "WV",
    "region": "Mountains",
    "drive": 4.6,
    "hookup": "elec",
    "type": "nps",
    "season": [
      4,
      10
    ],
    "price": "$",
    "rvmax": 45,
    "t": [
      [
        43,
        23
      ],
      [
        46,
        25
      ],
      [
        55,
        31
      ],
      [
        68,
        40
      ],
      [
        76,
        50
      ],
      [
        84,
        59
      ],
      [
        87,
        64
      ],
      [
        86,
        63
      ],
      [
        81,
        56
      ],
      [
        70,
        44
      ],
      [
        57,
        33
      ],
      [
        47,
        28
      ]
    ],
    "acts": [
      "hike",
      "fish",
      "boat",
      "bird"
    ],
    "notes": "54 electric RV sites (of 60). Max RV ~45 ft. Army Corps campground on Burnsville Lake with 54 full-hookup sites and 6 primitive sites, offering shower facilities, a dump station, and access to over 100 miles of trails. Climate: NOAA 1991–2020 (Sutton Lake, WV, 13 mi away).",
    "campflareFacilityId": "riffle-run-campground-906",
    "ridbFacilityId": "10234906",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/10234906",
    "lat": 38.8412,
    "lng": -80.6113,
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
      28,
      46
    ]
  },
  {
    "id": 624,
    "name": "Colleton SP",
    "state": "SC",
    "region": "Piedmont",
    "drive": 4.7,
    "hookup": "full",
    "type": "state",
    "season": "year",
    "price": "$",
    "rvmax": 65,
    "t": [
      [
        58,
        35
      ],
      [
        62,
        38
      ],
      [
        69,
        44
      ],
      [
        76,
        50
      ],
      [
        83,
        60
      ],
      [
        87,
        68
      ],
      [
        91,
        71
      ],
      [
        89,
        70
      ],
      [
        84,
        65
      ],
      [
        76,
        53
      ],
      [
        68,
        42
      ],
      [
        61,
        38
      ]
    ],
    "acts": [
      "hike",
      "fish",
      "kayak"
    ],
    "notes": "25 full-hookup (W/E/S) RV sites. Max RV ~65 ft. Lowcountry campground along the Edisto River featuring 25 full-hookup sites, hot showers, Wi-Fi, and access to one of the longest free-flowing blackwater rivers in North America. Climate: NOAA 1991–2020 (Walterboro 1 SW, SC, 13 mi away).",
    "campflareFacilityId": "south-carolina-colleton",
    "bookingUrl": "https://reserve.southcarolinaparks.com/colleton/camping/",
    "lat": 33.0625,
    "lng": -80.6164,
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
      25,
      45
    ]
  },
  {
    "id": 625,
    "name": "Givhans Ferry SP",
    "state": "SC",
    "region": "Coastal Plain",
    "drive": 4.7,
    "hookup": "full",
    "type": "state",
    "season": "year",
    "price": "$",
    "rvmax": 48,
    "t": [
      [
        58,
        35
      ],
      [
        62,
        38
      ],
      [
        69,
        44
      ],
      [
        76,
        50
      ],
      [
        83,
        60
      ],
      [
        87,
        68
      ],
      [
        91,
        71
      ],
      [
        89,
        70
      ],
      [
        84,
        65
      ],
      [
        76,
        53
      ],
      [
        68,
        42
      ],
      [
        61,
        38
      ]
    ],
    "acts": [
      "hike",
      "fish",
      "kayak"
    ],
    "notes": "25 full-hookup (W/E/S) RV sites. Max RV ~48 ft. Shaded riverside campground on the Edisto River offering full-hookup RV sites and hike-in tent sites, with kayaking, tubing, and nature trails in South Carolina's Lowcountry. Climate: NOAA 1991–2020 (Walterboro 1 SW, SC, 20 mi away).",
    "campflareFacilityId": "south-carolina-givhans-ferry",
    "bookingUrl": "https://reserve.southcarolinaparks.com/givhans-ferry/camping/",
    "lat": 33.0283,
    "lng": -80.3844,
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
    "agency": "South Carolina State Parks"
  },
  {
    "id": 626,
    "name": "Aiken SP",
    "state": "SC",
    "region": "Piedmont",
    "drive": 4.7,
    "hookup": "full",
    "type": "state",
    "season": "year",
    "price": "$",
    "rvmax": 55,
    "t": [
      [
        57,
        34
      ],
      [
        62,
        36
      ],
      [
        68,
        41
      ],
      [
        76,
        49
      ],
      [
        82,
        57
      ],
      [
        88,
        66
      ],
      [
        91,
        69
      ],
      [
        89,
        69
      ],
      [
        84,
        63
      ],
      [
        76,
        52
      ],
      [
        65,
        42
      ],
      [
        59,
        35
      ]
    ],
    "acts": [
      "hike",
      "fish",
      "kayak",
      "boat"
    ],
    "notes": "6 full-hookup + 19 electric/water sites (of 28). Max RV ~55 ft. Shaded campground along the South Fork Edisto River offering 25 sites with electric/water hookups, hot showers, and access to fishing lakes and canoe trails within a 1,067-acre CCC-era state park. Climate: NOAA 1991–2020 (Wagener 1 SW, SC, 9 mi away).",
    "campflareFacilityId": "aiken-south-carolina-campground",
    "bookingUrl": "https://reserve.southcarolinaparks.com/aiken/camping/",
    "lat": 33.5508,
    "lng": -81.4906,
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
      "bigRigFriendly": false
    },
    "agency": "South Carolina State Parks",
    "priceRange": [
      28,
      32
    ]
  },
  {
    "id": 627,
    "name": "Barnwell SP",
    "state": "SC",
    "region": "Piedmont",
    "drive": 4.8,
    "hookup": "full",
    "type": "state",
    "season": "year",
    "price": "$",
    "rvmax": 38,
    "t": [
      [
        57,
        34
      ],
      [
        62,
        36
      ],
      [
        68,
        41
      ],
      [
        76,
        49
      ],
      [
        82,
        57
      ],
      [
        88,
        66
      ],
      [
        91,
        69
      ],
      [
        89,
        69
      ],
      [
        84,
        63
      ],
      [
        76,
        52
      ],
      [
        65,
        42
      ],
      [
        59,
        35
      ]
    ],
    "acts": [
      "fish",
      "boat"
    ],
    "notes": "7 full-hookup + 17 electric/water sites (of 24). Max RV ~38 ft. Barnwell State Park offers 25 campsites with water and electric hookups near three fishing lakes, set within a historic Civilian Conservation Corps-built park in rural South Carolina. Climate: NOAA 1991–2020 (Wagener 1 SW, SC, 22 mi away).",
    "campflareFacilityId": "south-carolina-barnwell",
    "bookingUrl": "https://reserve.southcarolinaparks.com/barnwell/camping/",
    "lat": 33.3292,
    "lng": -81.302,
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
    "agency": "South Carolina State Parks",
    "priceRange": [
      17,
      103
    ]
  },
  {
    "id": 628,
    "name": "Cedar Creek SP",
    "state": "WV",
    "region": "Mountains",
    "drive": 4.8,
    "hookup": "elec",
    "type": "state",
    "season": [
      4,
      10
    ],
    "price": "$",
    "rvmax": 93,
    "t": [
      [
        43,
        23
      ],
      [
        46,
        25
      ],
      [
        55,
        31
      ],
      [
        68,
        40
      ],
      [
        76,
        50
      ],
      [
        84,
        59
      ],
      [
        87,
        64
      ],
      [
        86,
        63
      ],
      [
        81,
        56
      ],
      [
        70,
        44
      ],
      [
        57,
        33
      ],
      [
        47,
        28
      ]
    ],
    "acts": [
      "hike",
      "fish",
      "trout"
    ],
    "notes": "66 electric RV sites (of 66). Max RV ~93 ft. Set on 2,588 wooded acres near Glenville in West Virginia’s central region, Cedar Creek State Park’s rolling hills and wide valleys provide and ideal backdrop for a variety of recreational activities from hiking to fishing. Park highlights include a furnished one-room schoolhouse and a fully restored log cabin, which serves as the campground check-in station. Climate: NOAA 1991–2020 (Sutton Lake, WV, 18 mi away).",
    "campflareFacilityId": "cedar-creek-state-park",
    "bookingUrl": "https://book.wvstateparks.com/Ecomm/Listings/SupplierDetail/7816932/en-US/?supplierid=11067474",
    "lat": 38.8769,
    "lng": -80.8715,
    "cell": {
      "verizon": 0,
      "att": 0,
      "tmobile": 0
    },
    "amenities": {
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "pullThrough": true
    },
    "agency": "West Virginia State Parks"
  },
  {
    "id": 629,
    "name": "Keowee-Toxaway SP",
    "state": "SC",
    "region": "Mountains",
    "drive": 5,
    "hookup": "full",
    "type": "state",
    "season": "year",
    "price": "$",
    "rvmax": 40,
    "t": [
      [
        53,
        30
      ],
      [
        56,
        33
      ],
      [
        64,
        39
      ],
      [
        73,
        47
      ],
      [
        80,
        57
      ],
      [
        86,
        65
      ],
      [
        90,
        69
      ],
      [
        88,
        68
      ],
      [
        83,
        62
      ],
      [
        73,
        49
      ],
      [
        63,
        38
      ],
      [
        55,
        33
      ]
    ],
    "acts": [
      "hike",
      "fish",
      "kayak",
      "boat"
    ],
    "notes": "3 full-hookup + 7 electric/water sites (of 24). Max RV ~40 ft. Scenic lakeside campground in the Blue Ridge foothills with RV and tent sites, hot showers, and easy access to Lake Keowee for paddling and backcountry camping. Climate: NOAA 1991–2020 (Pickens, SC, 10 mi away).",
    "campflareFacilityId": "south-carolina-keowee-toxaway",
    "bookingUrl": "https://reserve.southcarolinaparks.com/keowee-toxaway/camping/",
    "lat": 34.9323,
    "lng": -82.8863,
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
    "agency": "South Carolina State Parks",
    "priceRange": [
      7,
      26
    ]
  },
  {
    "id": 630,
    "name": "Tygart Lake SP",
    "state": "WV",
    "region": "Mountains",
    "drive": 5,
    "hookup": "elec",
    "type": "state",
    "season": [
      4,
      10
    ],
    "price": "$",
    "rvmax": 30,
    "t": [
      [
        39,
        21
      ],
      [
        42,
        23
      ],
      [
        52,
        29
      ],
      [
        64,
        39
      ],
      [
        72,
        49
      ],
      [
        78,
        57
      ],
      [
        81,
        61
      ],
      [
        80,
        60
      ],
      [
        76,
        53
      ],
      [
        65,
        42
      ],
      [
        53,
        32
      ],
      [
        43,
        26
      ]
    ],
    "acts": [
      "hike",
      "swim",
      "fish",
      "kayak",
      "boat",
      "beach"
    ],
    "notes": "10 electric RV sites (of 35). Max RV ~30 ft. Located in the foothills of the Allegheny Mountains in scenic north central West Virginia, Tygart Lake provides guests with some of the most breathtaking views across the state. This park is a cozy, quiet destination for couples and families. It’s also a perfect destination for group conferences and retreats. Located four miles south of Grafton, Tygart Lake State Park is known for its 10-mile long, 1,750-acre lake, which offers watersports like boating, water skiing, scuba diving, swimming, kayaking, canoeing and fishing. Climate: NOAA 1991–2020 (Tygart Dam, WV, 1 mi away).",
    "campflareFacilityId": "tygart-lake-state-park",
    "bookingUrl": "https://book.wvstateparks.com/Ecomm/Listings/SupplierDetail/7816932/en-US/?supplierid=7989238",
    "lat": 39.3046,
    "lng": -80.0226,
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
    "agency": "West Virginia State Parks"
  },
  {
    "id": 631,
    "name": "Crosswinds Campground (Jordan Lake)",
    "state": "NC",
    "region": "Piedmont",
    "drive": 0.4,
    "hookup": "elec",
    "type": "nps",
    "season": "year",
    "price": "$",
    "rvmax": 0,
    "t": [
      [
        52,
        30
      ],
      [
        55,
        31
      ],
      [
        63,
        38
      ],
      [
        73,
        47
      ],
      [
        80,
        58
      ],
      [
        86,
        65
      ],
      [
        90,
        71
      ],
      [
        88,
        69
      ],
      [
        83,
        62
      ],
      [
        73,
        50
      ],
      [
        62,
        38
      ],
      [
        55,
        32
      ]
    ],
    "acts": [
      "swim",
      "fish",
      "boat",
      "beach"
    ],
    "notes": "Year-round lakefront campground at Jordan Lake State Recreation Area offering 182 sites with water views, a campers-only boat ramp, and swim beach access near Raleigh. Climate: NOAA 1991–2020 (Chatham WTP, NC, 1 mi away).",
    "campflareFacilityId": "crosswinds-campgrounds-182",
    "ridbFacilityId": "248182",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/248182",
    "lat": 35.7414,
    "lng": -78.9945,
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
      30,
      40
    ]
  },
  {
    "id": 632,
    "name": "Gorges State Park",
    "state": "NC",
    "region": "Mountains",
    "drive": 5,
    "hookup": "full",
    "type": "state",
    "season": "year",
    "price": "$",
    "rvmax": 50,
    "t": [
      [
        46,
        28
      ],
      [
        50,
        30
      ],
      [
        57,
        35
      ],
      [
        67,
        42
      ],
      [
        73,
        51
      ],
      [
        76,
        60
      ],
      [
        79,
        63
      ],
      [
        77,
        62
      ],
      [
        73,
        56
      ],
      [
        65,
        45
      ],
      [
        57,
        36
      ],
      [
        49,
        31
      ]
    ],
    "acts": [
      "hike",
      "waterfall"
    ],
    "notes": "41 campsites listed. Max RV ~50 ft. A 13-acre family campground in the Blue Ridge Escarpment featuring tent sites, RV sites with full hookups, and camper cabins near 26 waterfalls and the Foothills Trail. Climate: NOAA 1991–2020 (Lake Toxaway 2 SW, NC, 1 mi away).",
    "campflareFacilityId": "gorges-state-park-865",
    "bookingUrl": "https://www.reserveamerica.com/explore/gorges-state-park/NC/552865/overview",
    "lat": 35.1133,
    "lng": -82.9563,
    "cell": {
      "verizon": 0,
      "att": 0,
      "tmobile": 0
    },
    "amenities": {
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "pullThrough": false
    },
    "agency": "North Carolina State Parks",
    "priceRange": [
      27,
      178
    ]
  },
  {
    "id": 633,
    "name": "North Mills River (Pisgah NF)",
    "state": "NC",
    "region": "Mountains",
    "drive": 4.5,
    "hookup": "full",
    "type": "nps",
    "season": [
      4,
      10
    ],
    "price": "$",
    "rvmax": 35,
    "t": [
      [
        48,
        27
      ],
      [
        51,
        29
      ],
      [
        58,
        35
      ],
      [
        67,
        42
      ],
      [
        74,
        51
      ],
      [
        80,
        59
      ],
      [
        83,
        63
      ],
      [
        82,
        62
      ],
      [
        77,
        56
      ],
      [
        68,
        44
      ],
      [
        58,
        34
      ],
      [
        50,
        30
      ]
    ],
    "acts": [
      "hike",
      "fish"
    ],
    "notes": "1 electric RV sites (of 25). Max RV ~35 ft. Rustic mountain campground in Pisgah National Forest at 2,200 ft elevation, offering riverfront sites with flush toilets, hot showers, and access to hiking, fishing, and the Blue Ridge Parkway near Asheville. Climate: NOAA 1991–2020 (Asheville 13 S, NC, 5 mi away).",
    "campflareFacilityId": "north-mills-river-380",
    "ridbFacilityId": "232380",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/232380",
    "lat": 35.4072,
    "lng": -82.6458,
    "cell": {
      "verizon": 0,
      "att": 0,
      "tmobile": 0
    },
    "amenities": {
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "pullThrough": false
    },
    "agency": "USDA Forest Service",
    "priceRange": [
      31,
      40
    ]
  },
  {
    "id": 634,
    "name": "Canebrake Horse Camp (Uwharrie NF)",
    "state": "NC",
    "region": "Piedmont",
    "drive": 1.6,
    "hookup": "elec",
    "type": "nps",
    "season": [
      4,
      11
    ],
    "price": "$",
    "rvmax": 0,
    "t": [
      [
        51,
        31
      ],
      [
        55,
        33
      ],
      [
        63,
        40
      ],
      [
        72,
        48
      ],
      [
        79,
        57
      ],
      [
        86,
        66
      ],
      [
        89,
        69
      ],
      [
        87,
        68
      ],
      [
        81,
        62
      ],
      [
        73,
        50
      ],
      [
        62,
        40
      ],
      [
        54,
        34
      ]
    ],
    "acts": [
      "fish",
      "horse"
    ],
    "notes": "28 electric RV sites (of 28). Equestrian-focused campground in Uwharrie National Forest with 28 electric sites, hot showers, flush toilets, and direct access to 40 miles of horse trails near Badin Lake. Climate: NOAA 1991–2020 (Albemarle, NC, 9 mi away).",
    "campflareFacilityId": "canebrake-horse-camp-913",
    "ridbFacilityId": "233913",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/233913",
    "lat": 35.4394,
    "lng": -80.0486,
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
      "pullThrough": false
    },
    "agency": "USDA Forest Service",
    "priceRange": [
      54,
      54
    ]
  },
  {
    "id": 635,
    "name": "Natural Tunnel SP (Cove View & Lovers Leap)",
    "state": "VA",
    "region": "Mountains",
    "drive": 4.6,
    "hookup": "elec",
    "type": "state",
    "season": [
      3,
      12
    ],
    "price": "$",
    "rvmax": 45,
    "t": [
      [
        44,
        24
      ],
      [
        48,
        26
      ],
      [
        57,
        33
      ],
      [
        67,
        41
      ],
      [
        75,
        51
      ],
      [
        81,
        59
      ],
      [
        84,
        63
      ],
      [
        83,
        62
      ],
      [
        79,
        56
      ],
      [
        69,
        43
      ],
      [
        57,
        32
      ],
      [
        48,
        27
      ]
    ],
    "acts": [],
    "notes": "34 electric RV sites (of 38). Max RV ~45 ft. Two campground loops at Natural Tunnel State Park offering electric and water hookups, hot showers, and access to the 850-foot natural tunnel that William Jennings Bryan called the Eighth Wonder of the World. Climate: NOAA 1991–2020 (Big Stone Gap, VA, 11 mi away).",
    "campflareFacilityId": "cove-view-and-lovers-leap-campground-virginiastateparks-109",
    "bookingUrl": "https://www.reservevaparks.com/Web/#!park/22",
    "lat": 36.7033,
    "lng": -82.7381,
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
    "agency": "Virginia State Parks",
    "priceRange": [
      37,
      80
    ]
  },
  {
    "id": 636,
    "name": "Douthat SP (White Oak)",
    "state": "VA",
    "region": "Mountains",
    "drive": 3,
    "hookup": "elec",
    "type": "state",
    "season": [
      3,
      11
    ],
    "price": "$",
    "rvmax": 40,
    "t": [
      [
        40,
        22
      ],
      [
        44,
        23
      ],
      [
        52,
        30
      ],
      [
        64,
        39
      ],
      [
        72,
        48
      ],
      [
        79,
        56
      ],
      [
        82,
        60
      ],
      [
        80,
        59
      ],
      [
        74,
        53
      ],
      [
        64,
        41
      ],
      [
        53,
        31
      ],
      [
        43,
        25
      ]
    ],
    "acts": [
      "fish"
    ],
    "notes": "31 electric RV sites (of 31). Max RV ~40 ft. Shaded campground with 31 electric/water RV and tent sites at Douthat State Park, featuring a bathhouse with showers and access to a 50-acre lake in the Alleghany Highlands. Climate: NOAA 1991–2020 (Hot Springs, VA, 7 mi away).",
    "campflareFacilityId": "white-oak-campground-virginiastateparks",
    "bookingUrl": "https://www.reservevaparks.com/Web/#!park/7",
    "lat": 37.8972,
    "lng": -79.804,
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
      "pullThrough": true,
      "bigRigFriendly": true
    },
    "agency": "Virginia State Parks",
    "priceRange": [
      37,
      37
    ]
  },
  {
    "id": 637,
    "name": "Douthat SP (Lakeside)",
    "state": "VA",
    "region": "Mountains",
    "drive": 3,
    "hookup": "elec",
    "type": "state",
    "season": [
      3,
      11
    ],
    "price": "$",
    "rvmax": 50,
    "t": [
      [
        40,
        22
      ],
      [
        44,
        23
      ],
      [
        52,
        30
      ],
      [
        64,
        39
      ],
      [
        72,
        48
      ],
      [
        79,
        56
      ],
      [
        82,
        60
      ],
      [
        80,
        59
      ],
      [
        74,
        53
      ],
      [
        64,
        41
      ],
      [
        53,
        31
      ],
      [
        43,
        25
      ]
    ],
    "acts": [
      "fish",
      "trout"
    ],
    "notes": "18 electric RV sites (of 18). Max RV ~50 ft. Lakefront campground at Douthat State Park with 19 electric/water sites on a 50-acre trout-stocked lake in the Allegheny Mountains of Virginia. Climate: NOAA 1991–2020 (Hot Springs, VA, 7 mi away).",
    "campflareFacilityId": "lakeside-campground-virginiastateparks",
    "bookingUrl": "https://www.reservevaparks.com/Web/#!park/7",
    "lat": 37.9089,
    "lng": -79.7982,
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
      "pullThrough": true,
      "bigRigFriendly": true
    },
    "agency": "Virginia State Parks",
    "priceRange": [
      43,
      43
    ]
  },
  {
    "id": 638,
    "name": "Douthat SP (Horse Campground)",
    "state": "VA",
    "region": "Mountains",
    "drive": 3,
    "hookup": "elec",
    "type": "state",
    "season": [
      3,
      11
    ],
    "price": "$",
    "rvmax": 100,
    "t": [
      [
        40,
        22
      ],
      [
        44,
        23
      ],
      [
        52,
        30
      ],
      [
        64,
        39
      ],
      [
        72,
        48
      ],
      [
        79,
        56
      ],
      [
        82,
        60
      ],
      [
        80,
        59
      ],
      [
        74,
        53
      ],
      [
        64,
        41
      ],
      [
        53,
        31
      ],
      [
        43,
        25
      ]
    ],
    "acts": [
      "hike",
      "horse"
    ],
    "notes": "14 electric RV sites (of 28). Max RV ~100 ft. Equestrian campground at Douthat State Park with 14 electric/water sites, covered horse stalls, and direct access to 6 miles of bridle trails connecting to the Alleghany Highlands Multi-use Trail. Climate: NOAA 1991–2020 (Hot Springs, VA, 6 mi away).",
    "campflareFacilityId": "douthat-state-park-horse-campground-virginiastateparks-159",
    "bookingUrl": "https://www.reservevaparks.com/Web/#!park/7",
    "lat": 37.9156,
    "lng": -79.797,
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
      "pullThrough": true,
      "bigRigFriendly": true
    },
    "agency": "Virginia State Parks",
    "priceRange": [
      11,
      37
    ]
  },
  {
    "id": 639,
    "name": "Holliday Lake SP (Redbud)",
    "state": "VA",
    "region": "Foothills",
    "drive": 2.1,
    "hookup": "elec",
    "type": "state",
    "season": [
      3,
      11
    ],
    "price": "$",
    "rvmax": 30,
    "t": [
      [
        45,
        27
      ],
      [
        49,
        29
      ],
      [
        57,
        35
      ],
      [
        68,
        44
      ],
      [
        75,
        53
      ],
      [
        82,
        63
      ],
      [
        86,
        67
      ],
      [
        84,
        65
      ],
      [
        78,
        59
      ],
      [
        68,
        47
      ],
      [
        57,
        36
      ],
      [
        48,
        30
      ]
    ],
    "acts": [
      "fish"
    ],
    "notes": "29 electric RV sites (of 30). Max RV ~30 ft. Redbud Campground offers 29 wooded sites with electric and water hookups at Holliday Lake State Park, situated near Appomattox Court House National Historical Park in central Virginia. Climate: NOAA 1991–2020 (Appomattox, VA, 11 mi away).",
    "campflareFacilityId": "redbud-campground-virginiastateparks",
    "bookingUrl": "https://www.reservevaparks.com/Web/#!park/13",
    "lat": 37.3989,
    "lng": -78.6417,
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
      "pullThrough": true,
      "bigRigFriendly": false
    },
    "agency": "Virginia State Parks",
    "priceRange": [
      37,
      98
    ]
  },
  {
    "id": 640,
    "name": "James River SP (Red Oak)",
    "state": "VA",
    "region": "Foothills",
    "drive": 2.4,
    "hookup": "full",
    "type": "state",
    "season": [
      3,
      11
    ],
    "price": "$",
    "rvmax": 100,
    "t": [
      [
        45,
        27
      ],
      [
        49,
        29
      ],
      [
        57,
        35
      ],
      [
        68,
        44
      ],
      [
        75,
        53
      ],
      [
        82,
        63
      ],
      [
        86,
        67
      ],
      [
        84,
        65
      ],
      [
        78,
        59
      ],
      [
        68,
        47
      ],
      [
        57,
        36
      ],
      [
        48,
        30
      ]
    ],
    "acts": [
      "fish"
    ],
    "notes": "31 electric RV sites (of 32). Max RV ~100 ft. Developed 30-site campground with water and electric hookups at James River State Park, featuring a full-service bathhouse with hot showers and coin laundry. Climate: NOAA 1991–2020 (Appomattox, VA, 21 mi away).",
    "campflareFacilityId": "red-oak-campground-virginiastateparks",
    "bookingUrl": "https://www.reservevaparks.com/Web/#!park/15",
    "lat": 37.6257,
    "lng": -78.8141,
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
      "bigRigFriendly": false
    },
    "agency": "Virginia State Parks",
    "priceRange": [
      37,
      98
    ]
  },
  {
    "id": 641,
    "name": "James River SP (Horseshoe)",
    "state": "VA",
    "region": "Foothills",
    "drive": 2.4,
    "hookup": "elec",
    "type": "state",
    "season": [
      3,
      11
    ],
    "price": "$",
    "rvmax": 40,
    "t": [
      [
        45,
        27
      ],
      [
        49,
        29
      ],
      [
        57,
        35
      ],
      [
        68,
        44
      ],
      [
        75,
        53
      ],
      [
        82,
        63
      ],
      [
        86,
        67
      ],
      [
        84,
        65
      ],
      [
        78,
        59
      ],
      [
        68,
        47
      ],
      [
        57,
        36
      ],
      [
        48,
        30
      ]
    ],
    "acts": [
      "fish",
      "horse"
    ],
    "notes": "10 electric RV sites (of 30). Max RV ~40 ft. Equestrian campground at James River State Park with pull-through sites, electric/water hookups, 20 covered horse stalls, and a full-service bathhouse in Virginia's Blue Ridge foothills. Climate: NOAA 1991–2020 (Appomattox, VA, 21 mi away).",
    "campflareFacilityId": "horseshoe-campground-including-horse-stalls-virginiastateparks-162",
    "bookingUrl": "https://www.reservevaparks.com/Web/#!park/15",
    "lat": 37.6224,
    "lng": -78.8059,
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
    "agency": "Virginia State Parks",
    "priceRange": [
      11,
      37
    ]
  },
  {
    "id": 642,
    "name": "Bear Creek Lake SP (Chestnut)",
    "state": "VA",
    "region": "Piedmont",
    "drive": 2.4,
    "hookup": "full",
    "type": "state",
    "season": [
      3,
      11
    ],
    "price": "$",
    "rvmax": 35,
    "t": [
      [
        49,
        22
      ],
      [
        53,
        24
      ],
      [
        61,
        30
      ],
      [
        73,
        40
      ],
      [
        80,
        50
      ],
      [
        88,
        59
      ],
      [
        92,
        63
      ],
      [
        90,
        62
      ],
      [
        84,
        54
      ],
      [
        73,
        41
      ],
      [
        62,
        31
      ],
      [
        52,
        25
      ]
    ],
    "acts": [
      "fish"
    ],
    "notes": "11 electric RV sites (of 11). Max RV ~35 ft. Tent and popup camping loop in Bear Creek Lake State Park with water and electric hookups, modern ADA-compliant bathhouse, and fire rings at every site within Virginia's Cumberland State Forest. Climate: NOAA 1991–2020 (Bremo Bluff, VA, 12 mi away).",
    "campflareFacilityId": "bear-creek-lake-state-park-chestnut-campground-virginiastateparks",
    "bookingUrl": "https://www.reservevaparks.com/Web/#!park/1",
    "lat": 37.5322,
    "lng": -78.2703,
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
      "pullThrough": false,
      "bigRigFriendly": false
    },
    "agency": "Virginia State Parks",
    "priceRange": [
      37,
      43
    ]
  },
  {
    "id": 643,
    "name": "Bear Creek Lake SP (Black Oak)",
    "state": "VA",
    "region": "Piedmont",
    "drive": 2.4,
    "hookup": "elec",
    "type": "state",
    "season": [
      3,
      11
    ],
    "price": "$",
    "rvmax": 35,
    "t": [
      [
        49,
        22
      ],
      [
        53,
        24
      ],
      [
        61,
        30
      ],
      [
        73,
        40
      ],
      [
        80,
        50
      ],
      [
        88,
        59
      ],
      [
        92,
        63
      ],
      [
        90,
        62
      ],
      [
        84,
        54
      ],
      [
        73,
        41
      ],
      [
        62,
        31
      ],
      [
        52,
        25
      ]
    ],
    "acts": [
      "fish"
    ],
    "notes": "16 electric RV sites (of 16). Max RV ~35 ft. A 16-site campground at Bear Creek Lake State Park featuring water and electric hookups, fire rings at every site, and proximity to a 40-acre lake in Virginia's Cumberland State Forest. Climate: NOAA 1991–2020 (Bremo Bluff, VA, 12 mi away).",
    "campflareFacilityId": "bear-creek-lake-state-park-black-oak-campground-virginiastateparks",
    "bookingUrl": "https://www.reservevaparks.com/Web/#!park/1",
    "lat": 37.532,
    "lng": -78.272,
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
    "agency": "Virginia State Parks",
    "priceRange": [
      37,
      37
    ]
  },
  {
    "id": 644,
    "name": "Hungry Mother SP (Creekside)",
    "state": "VA",
    "region": "Mountains",
    "drive": 3.3,
    "hookup": "elec",
    "type": "state",
    "season": [
      3,
      11
    ],
    "price": "$",
    "rvmax": 30,
    "t": [
      [
        44,
        23
      ],
      [
        48,
        25
      ],
      [
        57,
        31
      ],
      [
        68,
        39
      ],
      [
        75,
        49
      ],
      [
        82,
        58
      ],
      [
        84,
        62
      ],
      [
        84,
        61
      ],
      [
        79,
        54
      ],
      [
        69,
        41
      ],
      [
        58,
        31
      ],
      [
        48,
        26
      ]
    ],
    "acts": [],
    "notes": "19 electric RV sites (of 19). Max RV ~30 ft. Creekside Campground at Hungry Mother State Park offers 19 wooded sites with electric and water hookups along Hungry Mother Creek in Virginia's Blue Ridge Mountains. Climate: NOAA 1991–2020 (Saltville 1 N, VA, 14 mi away).",
    "campflareFacilityId": "creekside-campground-virginiastateparks",
    "bookingUrl": "https://www.reservevaparks.com/Web/#!park/14",
    "lat": 36.8899,
    "lng": -81.5199,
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
    "agency": "Virginia State Parks",
    "priceRange": [
      37,
      37
    ]
  },
  {
    "id": 645,
    "name": "Occoneechee SP (Equestrian)",
    "state": "VA",
    "region": "Piedmont",
    "drive": 1,
    "hookup": "elec",
    "type": "state",
    "season": "year",
    "price": "$",
    "rvmax": 100,
    "t": [
      [
        50,
        28
      ],
      [
        54,
        30
      ],
      [
        62,
        37
      ],
      [
        72,
        46
      ],
      [
        78,
        56
      ],
      [
        86,
        64
      ],
      [
        90,
        69
      ],
      [
        88,
        67
      ],
      [
        82,
        62
      ],
      [
        73,
        48
      ],
      [
        63,
        38
      ],
      [
        53,
        32
      ]
    ],
    "acts": [
      "fish",
      "horse"
    ],
    "notes": "11 electric RV sites (of 11). Max RV ~100 ft. Year-round equestrian campground on Virginia's largest lake with 11 pull-through electric sites and 11 covered horse stalls, offering direct access to 22 miles of multi-use trails. Climate: NOAA 1991–2020 (Clarksville, VA, 2 mi away).",
    "campflareFacilityId": "occoneechee-state-park-equestrian-campground-virginiastateparks-118",
    "bookingUrl": "https://www.reservevaparks.com/Web/#!park/24",
    "lat": 36.6188,
    "lng": -78.5068,
    "cell": {
      "verizon": 0.95,
      "att": 0.95,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": false,
      "water": true,
      "petsAllowed": true,
      "pullThrough": true,
      "bigRigFriendly": true
    },
    "agency": "Virginia State Parks",
    "priceRange": [
      21,
      21
    ]
  },
  {
    "id": 646,
    "name": "Staunton River SP (Horse Campground)",
    "state": "VA",
    "region": "Foothills",
    "drive": 1.1,
    "hookup": "elec",
    "type": "state",
    "season": [
      3,
      11
    ],
    "price": "$",
    "rvmax": 55,
    "t": [
      [
        50,
        28
      ],
      [
        54,
        30
      ],
      [
        62,
        37
      ],
      [
        72,
        46
      ],
      [
        78,
        56
      ],
      [
        86,
        64
      ],
      [
        90,
        69
      ],
      [
        88,
        67
      ],
      [
        82,
        62
      ],
      [
        73,
        48
      ],
      [
        63,
        38
      ],
      [
        53,
        32
      ]
    ],
    "acts": [
      "fish",
      "horse"
    ],
    "notes": "13 electric RV sites (of 13). Max RV ~55 ft. Equestrian campground at Staunton River State Park featuring 13 sites with electric and water hookups, 20 covered horse stalls, and access to 18 miles of multi-use trails along the Dan and Staunton rivers. Climate: NOAA 1991–2020 (Clarksville, VA, 10 mi away).",
    "campflareFacilityId": "staunton-river-state-park-horse-campground-virginiastateparks-142",
    "bookingUrl": "https://www.reservevaparks.com/Web/#!park/33",
    "lat": 36.7101,
    "lng": -78.6967,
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
      37,
      37
    ]
  },
  {
    "id": 647,
    "name": "Fairy Stone SP (Horse Campground)",
    "state": "VA",
    "region": "Mountains",
    "drive": 1.8,
    "hookup": "elec",
    "type": "state",
    "season": [
      3,
      11
    ],
    "price": "$",
    "rvmax": 48,
    "t": [
      [
        48,
        26
      ],
      [
        52,
        28
      ],
      [
        59,
        34
      ],
      [
        70,
        43
      ],
      [
        77,
        53
      ],
      [
        85,
        61
      ],
      [
        87,
        66
      ],
      [
        86,
        64
      ],
      [
        81,
        57
      ],
      [
        71,
        46
      ],
      [
        61,
        35
      ],
      [
        51,
        30
      ]
    ],
    "acts": [
      "horse"
    ],
    "notes": "10 electric RV sites (of 20). Max RV ~48 ft. Equestrian campground at Fairy Stone State Park with 10 pull-through electric/water sites, covered stalls, and access to 10 miles of horse trails in Virginia's Blue Ridge foothills. Climate: NOAA 1991–2020 (Philpott Dam 2, VA, 5 mi away).",
    "campflareFacilityId": "fairy-stone-state-park-horse-campground-virginiastateparks-160",
    "bookingUrl": "https://www.reservevaparks.com/Web/#!park/8",
    "lat": 36.7833,
    "lng": -80.1258,
    "cell": {
      "verizon": 0.95,
      "att": 0.95,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": false,
      "showers": true,
      "water": true,
      "petsAllowed": true,
      "pullThrough": true,
      "bigRigFriendly": true
    },
    "agency": "Virginia State Parks",
    "priceRange": [
      11,
      27
    ]
  },
  {
    "id": 648,
    "name": "Grayson Highlands SP (Chestnut Hollow Horse)",
    "state": "VA",
    "region": "Mountains",
    "drive": 3.2,
    "hookup": "elec",
    "type": "state",
    "season": [
      4,
      10
    ],
    "price": "$",
    "rvmax": 55,
    "t": [
      [
        44,
        23
      ],
      [
        48,
        25
      ],
      [
        57,
        31
      ],
      [
        68,
        39
      ],
      [
        75,
        49
      ],
      [
        82,
        58
      ],
      [
        84,
        62
      ],
      [
        84,
        61
      ],
      [
        79,
        54
      ],
      [
        69,
        41
      ],
      [
        58,
        31
      ],
      [
        48,
        26
      ]
    ],
    "acts": [
      "horse"
    ],
    "notes": "24 electric RV sites (of 24). Max RV ~55 ft. Equestrian campground at Grayson Highlands State Park offering 24 campsites with electric and water hookups, horse stalls, and access to Virginia's highest mountain trails. Climate: NOAA 1991–2020 (Saltville 1 N, VA, 23 mi away).",
    "campflareFacilityId": "grayson-highlands-state-park-chestnut-hollow-horse-campground-virginiastateparks",
    "bookingUrl": "https://www.reservevaparks.com/Web/#!park/11",
    "lat": 36.6279,
    "lng": -81.5167,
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
      "pullThrough": false
    },
    "agency": "Virginia State Parks",
    "priceRange": [
      37,
      37
    ]
  },
  {
    "id": 649,
    "name": "Prince William Forest RV Campground",
    "state": "VA",
    "region": "Piedmont",
    "drive": 4.2,
    "hookup": "full",
    "type": "nps",
    "season": [
      3,
      11
    ],
    "price": "$",
    "rvmax": 35,
    "t": [
      [
        45,
        28
      ],
      [
        48,
        30
      ],
      [
        56,
        37
      ],
      [
        68,
        47
      ],
      [
        76,
        57
      ],
      [
        84,
        66
      ],
      [
        88,
        71
      ],
      [
        86,
        69
      ],
      [
        80,
        62
      ],
      [
        69,
        50
      ],
      [
        58,
        39
      ],
      [
        49,
        32
      ]
    ],
    "acts": [
      "swim"
    ],
    "notes": "Max RV ~35 ft. Concessionaire-operated RV campground in Prince William Forest Park with full hookups, pool, and laundry. Virginia's closest RV camping to Washington, D.C. Climate: NOAA 1991–2020 (Quantico Mcas, VA, 8 mi away).",
    "campflareFacilityId": "prince-william-forest-rv-campground-169",
    "ridbFacilityId": "259169",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/259169",
    "lat": 38.6039,
    "lng": -77.3509,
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
      "pullThrough": true,
      "bigRigFriendly": false
    },
    "agency": "National Park Service",
    "priceRange": [
      47,
      76
    ]
  },
  {
    "id": 650,
    "name": "Bark Camp (Jefferson NF)",
    "state": "VA",
    "region": "Mountains",
    "drive": 4.4,
    "hookup": "elec",
    "type": "nps",
    "season": [
      4,
      10
    ],
    "price": "$",
    "rvmax": 0,
    "t": [
      [
        44,
        24
      ],
      [
        48,
        26
      ],
      [
        57,
        33
      ],
      [
        67,
        41
      ],
      [
        75,
        51
      ],
      [
        81,
        59
      ],
      [
        84,
        63
      ],
      [
        83,
        62
      ],
      [
        79,
        56
      ],
      [
        69,
        43
      ],
      [
        57,
        32
      ],
      [
        48,
        27
      ]
    ],
    "acts": [
      "fish",
      "trout"
    ],
    "notes": "1 campsites listed. Seasonal lakeside campground in Jefferson National Forest beside a 45-acre trout-stocked lake with electric hookups, flush toilets, and hot showers. Climate: NOAA 1991–2020 (Big Stone Gap, VA, 15 mi away).",
    "campflareFacilityId": "bark-camp-445",
    "ridbFacilityId": "10158445",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/10158445",
    "lat": 36.8667,
    "lng": -82.5242,
    "cell": {
      "verizon": 0,
      "att": 0.9,
      "tmobile": 0
    },
    "amenities": {
      "showers": true,
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "pullThrough": false
    },
    "agency": "USDA Forest Service",
    "priceRange": [
      20,
      45
    ]
  },
  {
    "id": 651,
    "name": "Cane Patch (Jefferson NF)",
    "state": "VA",
    "region": "Mountains",
    "drive": 4.7,
    "hookup": "elec",
    "type": "nps",
    "season": [
      4,
      10
    ],
    "price": "$",
    "rvmax": 0,
    "t": [
      [
        44,
        24
      ],
      [
        48,
        26
      ],
      [
        57,
        33
      ],
      [
        67,
        41
      ],
      [
        75,
        51
      ],
      [
        81,
        59
      ],
      [
        84,
        63
      ],
      [
        83,
        62
      ],
      [
        79,
        56
      ],
      [
        69,
        43
      ],
      [
        57,
        32
      ],
      [
        48,
        27
      ]
    ],
    "acts": [],
    "notes": "1 campsites listed. A 35-site first-come, first-served campground in Jefferson National Forest near Phillips Creek, featuring flush toilets, potable water, and 7 electric hookup sites. Climate: NOAA 1991–2020 (Big Stone Gap, VA, 18 mi away).",
    "campflareFacilityId": "cane-patch-465",
    "ridbFacilityId": "10158465",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/10158465",
    "lat": 37.1019,
    "lng": -82.6789,
    "cell": {
      "verizon": 0,
      "att": 0.9,
      "tmobile": 0
    },
    "amenities": {
      "flushToilets": true,
      "water": true,
      "petsAllowed": true,
      "pullThrough": false
    },
    "agency": "USDA Forest Service",
    "priceRange": [
      12,
      17
    ]
  },
  {
    "id": 652,
    "name": "Cave Springs (Jefferson NF)",
    "state": "VA",
    "region": "Mountains",
    "drive": 4.9,
    "hookup": "elec",
    "type": "nps",
    "season": [
      4,
      10
    ],
    "price": "$",
    "rvmax": 0,
    "t": [
      [
        44,
        24
      ],
      [
        48,
        26
      ],
      [
        57,
        33
      ],
      [
        67,
        41
      ],
      [
        75,
        51
      ],
      [
        81,
        59
      ],
      [
        84,
        63
      ],
      [
        83,
        62
      ],
      [
        79,
        56
      ],
      [
        69,
        43
      ],
      [
        57,
        32
      ],
      [
        48,
        27
      ]
    ],
    "acts": [],
    "notes": "1 campsites listed. A small first-come, first-served Forest Service campground in the Olinger Gap farming valley with flush toilets, hot showers, electric hookups, and direct access to Stone Mountain Wilderness. Climate: NOAA 1991–2020 (Big Stone Gap, VA, 8 mi away).",
    "campflareFacilityId": "cave-springs-va-470",
    "ridbFacilityId": "10158470",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/10158470",
    "lat": 36.7994,
    "lng": -82.9256,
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
      "pullThrough": false
    },
    "agency": "USDA Forest Service",
    "priceRange": [
      12,
      17
    ]
  },
  {
    "id": 653,
    "name": "Camp Creek SP (Mash Fork)",
    "state": "WV",
    "region": "Mountains",
    "drive": 3.4,
    "hookup": "full",
    "type": "state",
    "season": [
      4,
      10
    ],
    "price": "$",
    "rvmax": 60,
    "t": [
      [
        43,
        22
      ],
      [
        46,
        24
      ],
      [
        53,
        30
      ],
      [
        66,
        40
      ],
      [
        73,
        48
      ],
      [
        78,
        56
      ],
      [
        82,
        60
      ],
      [
        81,
        58
      ],
      [
        75,
        52
      ],
      [
        65,
        40
      ],
      [
        57,
        31
      ],
      [
        45,
        27
      ]
    ],
    "acts": [
      "hike",
      "fish",
      "bike",
      "waterfall",
      "horse",
      "trout"
    ],
    "notes": "25 campsites listed. Max RV ~60 ft. Camp Creek State Park and Forest is known for beautiful waterfalls and great camping. With nearly 6,000 acres of lush forest, 35 miles of trails and seven miles of seasonally stocked trout streams, there is something for every hiker, biker, horseback rider… Climate: NOAA 1991–2020 (Athens, WV, 8 mi away).",
    "campflareFacilityId": "camp-creek-state-park-and-forest-mash-fork-campground",
    "bookingUrl": "https://book.wvstateparks.com/Ecomm/Listings/SupplierDetail/7816932/en-US/?supplierid=11067416",
    "lat": 37.5012,
    "lng": -81.1379,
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
    "agency": "West Virginia State Parks"
  },
  {
    "id": 654,
    "name": "Watoga SP (Beaver Creek)",
    "state": "WV",
    "region": "Mountains",
    "drive": 3.5,
    "hookup": "elec",
    "type": "state",
    "season": [
      4,
      10
    ],
    "price": "$",
    "rvmax": 50,
    "t": [
      [
        40,
        22
      ],
      [
        44,
        23
      ],
      [
        52,
        30
      ],
      [
        64,
        39
      ],
      [
        72,
        48
      ],
      [
        79,
        56
      ],
      [
        82,
        60
      ],
      [
        80,
        59
      ],
      [
        74,
        53
      ],
      [
        64,
        41
      ],
      [
        53,
        31
      ],
      [
        43,
        25
      ]
    ],
    "acts": [
      "hike",
      "fish",
      "boat"
    ],
    "notes": "38 campsites listed. Max RV ~50 ft. Located in the mountains of Pocahontas County, just 14 miles south of Marlinton, Watoga State Park is West Virginia’s largest state park. With 10,100 acres of land, Watoga is filled with many recreational activities. There’s hiking, fishing, boating and vac… Climate: NOAA 1991–2020 (Hot Springs, VA, 20 mi away).",
    "campflareFacilityId": "watoga-state-park-beaver-creek-campground",
    "bookingUrl": "https://book.wvstateparks.com/Ecomm/Listings/SupplierDetail/7816932/en-US/?supplierid=11068656",
    "lat": 38.1588,
    "lng": -80.1397,
    "cell": {
      "verizon": 0,
      "att": 0,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "petsAllowed": true,
      "pullThrough": false
    },
    "agency": "West Virginia State Parks"
  },
  {
    "id": 655,
    "name": "Summersville Lake SP (Deer Run)",
    "state": "WV",
    "region": "Mountains",
    "drive": 4,
    "hookup": "full",
    "type": "state",
    "season": [
      4,
      10
    ],
    "price": "$",
    "rvmax": 0,
    "t": [
      [
        41,
        21
      ],
      [
        44,
        23
      ],
      [
        52,
        29
      ],
      [
        65,
        38
      ],
      [
        72,
        48
      ],
      [
        78,
        57
      ],
      [
        81,
        61
      ],
      [
        80,
        59
      ],
      [
        76,
        53
      ],
      [
        65,
        41
      ],
      [
        54,
        32
      ],
      [
        45,
        26
      ]
    ],
    "acts": [
      "hike",
      "fish",
      "boat",
      "bike"
    ],
    "notes": "9 campsites listed. Summersville Lake State Park in Nicholas County is West Virginia's newest state park. Encompassing 177 acres, it overlooks the north shore of the beautiful Summersville Lake, the largest in WV. The lake offers over 60 miles of shoreline, making it a boating… Climate: NOAA 1991–2020 (Summersville Lake, WV, 3 mi away).",
    "campflareFacilityId": "summersville-lake-state-park-deer-run-campground",
    "bookingUrl": "https://book.wvstateparks.com/Ecomm/Listings/SupplierDetail/7816932/en-US/?supplierid=14350566",
    "lat": 38.245,
    "lng": -80.8555,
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
    "agency": "West Virginia State Parks"
  },
  {
    "id": 656,
    "name": "Summersville Lake SP (Overlook)",
    "state": "WV",
    "region": "Mountains",
    "drive": 4,
    "hookup": "full",
    "type": "state",
    "season": [
      4,
      10
    ],
    "price": "$",
    "rvmax": 0,
    "t": [
      [
        41,
        21
      ],
      [
        44,
        23
      ],
      [
        52,
        29
      ],
      [
        65,
        38
      ],
      [
        72,
        48
      ],
      [
        78,
        57
      ],
      [
        81,
        61
      ],
      [
        80,
        59
      ],
      [
        76,
        53
      ],
      [
        65,
        41
      ],
      [
        54,
        32
      ],
      [
        45,
        26
      ]
    ],
    "acts": [
      "hike",
      "fish",
      "boat",
      "bike"
    ],
    "notes": "38 campsites listed. Summersville Lake State Park in Nicholas County is West Virginia's newest state park. Encompassing 177 acres, it overlooks the north shore of the beautiful Summersville Lake, the largest in WV. The lake offers over 60 miles of shoreline, making it a boating… Climate: NOAA 1991–2020 (Summersville Lake, WV, 3 mi away).",
    "campflareFacilityId": "summersville-lake-state-park-overlook-campground",
    "bookingUrl": "https://book.wvstateparks.com/Ecomm/Listings/SupplierDetail/7816932/en-US/?supplierid=14350566",
    "lat": 38.2452,
    "lng": -80.854,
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
      "pullThrough": false
    },
    "agency": "West Virginia State Parks"
  },
  {
    "id": 657,
    "name": "Lake Sherwood (Monongahela NF)",
    "state": "WV",
    "region": "Mountains",
    "drive": 3.2,
    "hookup": "elec",
    "type": "nps",
    "season": [
      4,
      10
    ],
    "price": "$",
    "rvmax": 55,
    "t": [
      [
        40,
        22
      ],
      [
        44,
        23
      ],
      [
        52,
        30
      ],
      [
        64,
        39
      ],
      [
        72,
        48
      ],
      [
        79,
        56
      ],
      [
        82,
        60
      ],
      [
        80,
        59
      ],
      [
        74,
        53
      ],
      [
        64,
        41
      ],
      [
        53,
        31
      ],
      [
        43,
        25
      ]
    ],
    "acts": [
      "hike",
      "swim",
      "fish"
    ],
    "notes": "2 electric RV sites (of 107). Max RV ~55 ft. Family-friendly lakeside campground with 104 sites along the largest lake in Monongahela National Forest, offering swimming beaches, flush toilets, hot showers, and 18 miles of hiking trails. Climate: NOAA 1991–2020 (Hot Springs, VA, 10 mi away).",
    "campflareFacilityId": "lake-sherwood-009",
    "ridbFacilityId": "232009",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/232009",
    "lat": 38.0067,
    "lng": -80.0106,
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
      "pullThrough": false,
      "bigRigFriendly": false
    },
    "agency": "USDA Forest Service",
    "priceRange": [
      20,
      100
    ]
  },
  {
    "id": 658,
    "name": "Lake Sherwood (West Shore Loop)",
    "state": "WV",
    "region": "Mountains",
    "drive": 3.2,
    "hookup": "elec",
    "type": "nps",
    "season": [
      4,
      10
    ],
    "price": "$",
    "rvmax": 0,
    "t": [
      [
        40,
        22
      ],
      [
        44,
        23
      ],
      [
        52,
        30
      ],
      [
        64,
        39
      ],
      [
        72,
        48
      ],
      [
        79,
        56
      ],
      [
        82,
        60
      ],
      [
        80,
        59
      ],
      [
        74,
        53
      ],
      [
        64,
        41
      ],
      [
        53,
        31
      ],
      [
        43,
        25
      ]
    ],
    "acts": [
      "fish"
    ],
    "notes": "West Shore Loop is the first campground to open each season at Lake Sherwood, the largest lake in Monongahela National Forest, offering standard and double sites along the water's edge. Climate: NOAA 1991–2020 (Hot Springs, VA, 10 mi away).",
    "campflareFacilityId": "west-shore-loop-campground-647",
    "lat": 38.0066,
    "lng": -80.0117,
    "cell": {
      "verizon": 0,
      "att": 0,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": true,
      "flushToilets": true,
      "water": true
    },
    "agency": "USDA Forest Service",
    "priceRange": [
      18,
      40
    ],
    "ridbFacilityId": "232009",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/232009"
  },
  {
    "id": 659,
    "name": "Rock Creek (Cherokee NF)",
    "state": "TN",
    "region": "Mountains",
    "drive": 4.1,
    "hookup": "elec",
    "type": "nps",
    "season": [
      4,
      10
    ],
    "price": "$",
    "rvmax": 0,
    "t": [
      [
        47,
        25
      ],
      [
        51,
        27
      ],
      [
        59,
        33
      ],
      [
        68,
        41
      ],
      [
        76,
        50
      ],
      [
        83,
        58
      ],
      [
        85,
        62
      ],
      [
        85,
        61
      ],
      [
        80,
        55
      ],
      [
        70,
        43
      ],
      [
        59,
        33
      ],
      [
        50,
        28
      ]
    ],
    "acts": [
      "swim"
    ],
    "notes": "A developed campground in Cherokee National Forest with electric hookups, flush toilets, showers, and a CCC-era creek-fed swimming pool at 2,300 feet elevation near Erwin, Tennessee. Climate: NOAA 1991–2020 (Erwin 1 W, TN, 4 mi away).",
    "campflareFacilityId": "rock-creek-campground-532",
    "lat": 36.1379,
    "lng": -82.3506,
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
      "pullThrough": false
    },
    "agency": "USDA Forest Service",
    "priceRange": [
      12,
      40
    ],
    "ridbFacilityId": "267551",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/267551"
  },
  {
    "id": 660,
    "name": "Point Lookout SP",
    "state": "MD",
    "region": "Coast",
    "drive": 4.2,
    "hookup": "full",
    "type": "state",
    "season": [
      4,
      10
    ],
    "price": "$",
    "rvmax": 40,
    "t": [
      [
        46,
        30
      ],
      [
        48,
        31
      ],
      [
        56,
        37
      ],
      [
        67,
        47
      ],
      [
        75,
        57
      ],
      [
        85,
        66
      ],
      [
        87,
        71
      ],
      [
        85,
        68
      ],
      [
        79,
        62
      ],
      [
        69,
        51
      ],
      [
        59,
        41
      ],
      [
        50,
        33
      ]
    ],
    "acts": [
      "swim",
      "fish",
      "beach"
    ],
    "notes": "20 electric RV sites (of 72). Max RV ~40 ft. Waterfront campground at the tip of southern Maryland where the Potomac River meets the Chesapeake Bay, offering wooded sites with electric and full-hookup options, beach access, and Civil War history. Climate: NOAA 1991–2020 (St Inigoes Webster Nolf, MD, 8 mi away).",
    "campflareFacilityId": "point-lookout-mysp",
    "bookingUrl": "https://parkreservations.maryland.gov/camping/point-lookout-state-park/r/campgroundDetails.do?contractCode=MD&parkId=380123",
    "lat": 38.062,
    "lng": -76.3337,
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
      "pullThrough": false
    },
    "agency": "Maryland State Parks",
    "priceRange": [
      22,
      55
    ]
  },
  {
    "id": 661,
    "name": "Janes Island SP",
    "state": "MD",
    "region": "Coast",
    "drive": 4.6,
    "hookup": "elec",
    "type": "state",
    "season": [
      4,
      10
    ],
    "price": "$",
    "rvmax": 50,
    "t": [
      [
        46,
        30
      ],
      [
        49,
        31
      ],
      [
        55,
        37
      ],
      [
        64,
        46
      ],
      [
        73,
        56
      ],
      [
        81,
        65
      ],
      [
        86,
        70
      ],
      [
        84,
        69
      ],
      [
        79,
        63
      ],
      [
        69,
        51
      ],
      [
        59,
        41
      ],
      [
        51,
        34
      ]
    ],
    "acts": [
      "kayak",
      "boat",
      "beach"
    ],
    "notes": "111 campsites listed. Max RV ~50 ft. Chesapeake Bay coastal campground on Maryland's Eastern Shore with electric and non-electric sites, mini cabins, marina access, and over 30 miles of paddling trails through pristine saltmarsh. Climate: NOAA 1991–2020 (Wallops Island Flight Fac, VA, 21 mi away).",
    "campflareFacilityId": "janes-island-mysp",
    "bookingUrl": "https://parkreservations.maryland.gov/camping/janes-island-state-park/r/campgroundDetails.do?contractCode=MD&parkId=380116",
    "lat": 38.0099,
    "lng": -75.8462,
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
      "pullThrough": false,
      "bigRigFriendly": true
    },
    "agency": "Maryland State Parks",
    "priceRange": [
      14,
      58
    ]
  },
  {
    "id": 662,
    "name": "Cedarville SF",
    "state": "MD",
    "region": "Coastal Plain",
    "drive": 4.6,
    "hookup": "elec",
    "type": "state",
    "season": [
      4,
      10
    ],
    "price": "$",
    "rvmax": 30,
    "t": [
      [
        44,
        25
      ],
      [
        48,
        26
      ],
      [
        56,
        33
      ],
      [
        67,
        43
      ],
      [
        74,
        52
      ],
      [
        82,
        61
      ],
      [
        85,
        66
      ],
      [
        83,
        64
      ],
      [
        77,
        58
      ],
      [
        66,
        46
      ],
      [
        57,
        36
      ],
      [
        48,
        29
      ]
    ],
    "acts": [],
    "notes": "42 campsites listed. Max RV ~30 ft. Family campground in southern Maryland's 3,700-acre Cedarville State Forest offering tent and RV sites with electric hookups, bathhouses, and access to 19+ miles of trails. Climate: NOAA 1991–2020 (Mechanicsville 5 NE, MD, 12 mi away).",
    "campflareFacilityId": "cedarville-mysp",
    "bookingUrl": "https://parkreservations.maryland.gov/camping/cedarville-state-forest/r/campgroundDetails.do?contractCode=MD&parkId=380104",
    "lat": 38.6491,
    "lng": -76.8142,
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
      "pullThrough": false,
      "bigRigFriendly": false
    },
    "agency": "Maryland State Parks",
    "priceRange": [
      20,
      27
    ]
  },
  {
    "id": 663,
    "name": "Milburn Landing (Pocomoke River SP)",
    "state": "MD",
    "region": "Coast",
    "drive": 5,
    "hookup": "elec",
    "type": "state",
    "season": [
      4,
      10
    ],
    "price": "$",
    "rvmax": 40,
    "t": [
      [
        46,
        30
      ],
      [
        49,
        31
      ],
      [
        55,
        37
      ],
      [
        64,
        46
      ],
      [
        73,
        56
      ],
      [
        81,
        65
      ],
      [
        86,
        70
      ],
      [
        84,
        69
      ],
      [
        79,
        63
      ],
      [
        69,
        51
      ],
      [
        59,
        41
      ],
      [
        51,
        34
      ]
    ],
    "acts": [
      "fish",
      "kayak",
      "boat"
    ],
    "notes": "216 campsites listed. Max RV ~40 ft. Wooded campground along the Pocomoke River featuring 34 sites with optional electric hookups, flush toilets, hot showers, a boat ramp, and direct access to the Mattaponi Ponds and river paddling. Climate: NOAA 1991–2020 (Wallops Island Flight Fac, VA, 13 mi away).",
    "campflareFacilityId": "milburn-mysp",
    "bookingUrl": "https://parkreservations.maryland.gov/camping/pocomoke-river-state-park/r/campgroundDetails.do?contractCode=MD&parkId=380121",
    "lat": 38.1332,
    "lng": -75.4982,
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
      "pullThrough": false,
      "bigRigFriendly": false
    },
    "agency": "Maryland State Parks",
    "priceRange": [
      20,
      72
    ]
  },
  {
    "id": 664,
    "name": "Smallwood SP",
    "state": "MD",
    "region": "Coastal Plain",
    "drive": 4.2,
    "hookup": "elec",
    "type": "state",
    "season": [
      4,
      10
    ],
    "price": "$",
    "rvmax": 30,
    "t": [
      [
        45,
        28
      ],
      [
        48,
        30
      ],
      [
        56,
        37
      ],
      [
        68,
        47
      ],
      [
        76,
        57
      ],
      [
        84,
        66
      ],
      [
        88,
        71
      ],
      [
        86,
        69
      ],
      [
        80,
        62
      ],
      [
        69,
        50
      ],
      [
        58,
        39
      ],
      [
        49,
        32
      ]
    ],
    "acts": [
      "hike",
      "boat"
    ],
    "notes": "18 electric RV sites (of 29). Max RV ~30 ft. Family campground with 18 electric sites in a hardwood forest near Mattawoman Creek, featuring modern bathhouses with hot showers, a dump station, and access to hiking trails and marina facilities. Climate: NOAA 1991–2020 (Quantico Mcas, VA, 7 mi away).",
    "campflareFacilityId": "smallwood-family-mysp",
    "bookingUrl": "https://parkreservations.maryland.gov/camping/smallwood-state-park/r/campgroundDetails.do?contractCode=MD&parkId=380131",
    "lat": 38.5552,
    "lng": -77.1876,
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
      "pullThrough": false,
      "bigRigFriendly": false
    },
    "agency": "Maryland State Parks",
    "priceRange": [
      28,
      29
    ]
  },
  {
    "id": 665,
    "name": "Long Point Cabins RV (Summersville Lake)",
    "state": "WV",
    "region": "Mountains",
    "drive": 4,
    "hookup": "full",
    "type": "private",
    "season": "year",
    "price": "$$",
    "rvmax": 50,
    "t": [
      [
        41,
        21
      ],
      [
        44,
        23
      ],
      [
        52,
        29
      ],
      [
        65,
        38
      ],
      [
        72,
        48
      ],
      [
        78,
        57
      ],
      [
        81,
        61
      ],
      [
        80,
        59
      ],
      [
        76,
        53
      ],
      [
        65,
        41
      ],
      [
        54,
        32
      ],
      [
        45,
        26
      ]
    ],
    "acts": [
      "hike",
      "swim",
      "fish",
      "kayak",
      "boat",
      "bike",
      "beach"
    ],
    "notes": "20 full-hookup RV sites (30/50A, water, sewer, WiFi, no bathhouse on site). Max RV ~50 ft. Private year-round RV park near Summersville Lake and New River Gorge NP. Reservations via longpointcabinsrv.com. Climate: NOAA 1991–2020 (Summersville Lake, WV, 1 mi away).",
    "campflareFacilityId": "long-point-campground-536",
    "bookingUrl": "https://longpointcabinsrv.com/",
    "lat": 38.2361,
    "lng": -80.8759,
    "cell": {
      "verizon": 0.95,
      "att": 0.95,
      "tmobile": 0
    },
    "amenities": {
      "dumpStation": true,
      "showers": false,
      "flushToilets": false,
      "water": true,
      "petsAllowed": true,
      "bigRigFriendly": true
    },
    "agency": "Private",
    "priceRange": [
      70,
      70
    ]
  }
];
