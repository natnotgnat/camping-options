import type { Park } from '../types/park';

// Verified state parks & state recreation areas with electric or full RV hookups
// within ~5 hours of Durham, NC across NC, VA, SC, TN, WV, and GA.
// Climate normals matched to nearest NOAA 1991–2020 station.
export const EXTRA_STATE_PARKS: Park[] = [
  {
    "id": 401,
    "name": "Kerr Lake SRA",
    "state": "NC",
    "region": "Piedmont",
    "drive": 0.8,
    "hookup": "elec",
    "type": "state",
    "season": "year",
    "price": "$",
    "rvmax": 70,
    "t": [
      [
        50,
        30
      ],
      [
        54,
        32
      ],
      [
        62,
        39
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
        85,
        65
      ],
      [
        89,
        69
      ],
      [
        87,
        67
      ],
      [
        81,
        61
      ],
      [
        71,
        50
      ],
      [
        61,
        39
      ],
      [
        53,
        33
      ]
    ],
    "acts": [
      "fish",
      "boat",
      "swim",
      "kayak",
      "hike",
      "bird"
    ],
    "notes": "Water + 30/50A electric hookups across multiple lakeside loops (Nutbush Bridge, Satterwhite Point, Henderson Point, Hibernia, Bullocksville). Rigs to 50–70 ft. 50,000-acre reservoir on the NC/VA border; premier striped bass and largemouth fishing. Climate: NOAA 1991–2020 (Henderson 4 NNE, NC, 6 mi away).",
    "bookingUrl": "https://www.ncparks.gov/state-parks/kerr-lake-state-recreation-area",
    "lat": 36.4478,
    "lng": -78.372
  },
  {
    "id": 402,
    "name": "Lake Norman SP",
    "state": "NC",
    "region": "Piedmont",
    "drive": 2.3,
    "hookup": "full",
    "type": "state",
    "season": "year",
    "price": "$",
    "rvmax": 67,
    "t": [
      [
        49,
        26
      ],
      [
        53,
        28
      ],
      [
        61,
        35
      ],
      [
        70,
        44
      ],
      [
        77,
        54
      ],
      [
        84,
        63
      ],
      [
        87,
        67
      ],
      [
        86,
        65
      ],
      [
        80,
        59
      ],
      [
        71,
        46
      ],
      [
        60,
        34
      ],
      [
        52,
        29
      ]
    ],
    "acts": [
      "hike",
      "bike",
      "swim",
      "fish",
      "boat",
      "kayak"
    ],
    "notes": "Full hookups (W/E/S, 30/50A) on sites 34–44 (sites 1–32 are non-electric), max RV ~67 ft. Over 30 miles of popular mountain bike and hiking trails, swim beach, and boat ramp on NC's largest man-made lake. Climate: NOAA 1991–2020 (Statesville 2 NNE, NC, 11 mi away).",
    "bookingUrl": "https://www.ncparks.gov/state-parks/lake-norman-state-park",
    "lat": 35.6652,
    "lng": -80.9421
  },
  {
    "id": 403,
    "name": "Twin Lakes SP",
    "state": "VA",
    "region": "Piedmont",
    "drive": 1.7,
    "hookup": "elec",
    "type": "state",
    "season": [
      3,
      12
    ],
    "price": "$",
    "rvmax": 60,
    "t": [
      [
        48,
        28
      ],
      [
        51,
        29
      ],
      [
        59,
        36
      ],
      [
        70,
        46
      ],
      [
        76,
        54
      ],
      [
        84,
        63
      ],
      [
        89,
        68
      ],
      [
        86,
        66
      ],
      [
        80,
        59
      ],
      [
        69,
        47
      ],
      [
        59,
        37
      ],
      [
        50,
        31
      ]
    ],
    "acts": [
      "swim",
      "fish",
      "boat",
      "kayak",
      "hike"
    ],
    "notes": "Water + electric hookups accommodating RVs up to 60 ft. Two quiet lakes (Prince Edward & Goodwin) with sandy swimming beach, boat rentals, fishing, and peaceful wooded sites. Season: March–December. Climate: NOAA 1991–2020 (Greenbay 3 NE, VA, 1 mi away).",
    "bookingUrl": "https://www.dcr.virginia.gov/state-parks/twin-lakes",
    "lat": 37.1748,
    "lng": -78.2732
  },
  {
    "id": 404,
    "name": "Holliday Lake SP",
    "state": "VA",
    "region": "Piedmont",
    "drive": 1.9,
    "hookup": "elec",
    "type": "state",
    "season": [
      3,
      12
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
      "swim",
      "fish",
      "kayak",
      "boat",
      "hike"
    ],
    "notes": "Water + electric hookups for rigs up to 40 ft, surrounded by Appomattox-Buckingham State Forest. 150-acre lake with swimming beach, electric-motor boating, and access to the 6.5-mile Lakeshore Trail. Season: March–December. Climate: NOAA 1991–2020 (Appomattox, VA, 11 mi away).",
    "bookingUrl": "https://www.dcr.virginia.gov/state-parks/holliday-lake",
    "lat": 37.3959,
    "lng": -78.6403
  },
  {
    "id": 405,
    "name": "Bear Creek Lake SP",
    "state": "VA",
    "region": "Piedmont",
    "drive": 2.2,
    "hookup": "full",
    "type": "state",
    "season": [
      3,
      12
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
      "swim",
      "fish",
      "kayak",
      "boat",
      "hike",
      "bike",
      "horse"
    ],
    "notes": "Select full-hookup (W/E/S) and water/electric sites up to 35 ft inside Cumberland State Forest. Swimming beach, boat launch, archery range, and multi-use trails linking to Cumberland Forest. Season: March–December. Climate: NOAA 1991–2020 (Bremo Bluff, VA, 12 mi away).",
    "bookingUrl": "https://www.dcr.virginia.gov/state-parks/bear-creek-lake",
    "lat": 37.5319,
    "lng": -78.2732
  },
  {
    "id": 406,
    "name": "James River SP",
    "state": "VA",
    "region": "Foothills",
    "drive": 2.2,
    "hookup": "elec",
    "type": "state",
    "season": [
      3,
      12
    ],
    "price": "$",
    "rvmax": 40,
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
        60,
        34
      ],
      [
        70,
        43
      ],
      [
        77,
        52
      ],
      [
        84,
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
        80,
        57
      ],
      [
        71,
        45
      ],
      [
        61,
        35
      ],
      [
        51,
        29
      ]
    ],
    "acts": [
      "kayak",
      "fish",
      "hike",
      "bike",
      "horse"
    ],
    "notes": "Water + electric sites (main Red Oak/Horseshoe & equestrian campground) for RVs up to 40 ft. 3 miles of James River frontage for canoeing, kayaking, and smallmouth bass fishing; panoramic Tye River overlook. Season: March–December. Climate: NOAA 1991–2020 (Tye Rvr 1 SE, VA, 7 mi away).",
    "bookingUrl": "https://www.dcr.virginia.gov/state-parks/james-river",
    "lat": 37.6235,
    "lng": -78.8076
  },
  {
    "id": 407,
    "name": "Claytor Lake SP",
    "state": "VA",
    "region": "Mountains",
    "drive": 2.4,
    "hookup": "elec",
    "type": "state",
    "season": [
      3,
      12
    ],
    "price": "$",
    "rvmax": 40,
    "t": [
      [
        43,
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
        40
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
        76,
        53
      ],
      [
        66,
        41
      ],
      [
        55,
        32
      ],
      [
        46,
        26
      ]
    ],
    "acts": [
      "boat",
      "swim",
      "fish",
      "kayak",
      "hike",
      "bike"
    ],
    "notes": "Water + electric hookup loops for RVs up to 40 ft along 4,500-acre Claytor Lake in the New River Valley. Full-service marina, sandy swimming beach, strong walleye/striper/bass fishing, and cooler mountain nights. Season: March–December. Climate: NOAA 1991–2020 (Pulaski 2 E, VA, 9 mi away).",
    "bookingUrl": "https://www.dcr.virginia.gov/state-parks/claytor-lake",
    "lat": 37.0574,
    "lng": -80.6274
  },
  {
    "id": 408,
    "name": "Chippokes SP",
    "state": "VA",
    "region": "Coastal Plain",
    "drive": 2.8,
    "hookup": "elec",
    "type": "state",
    "season": [
      3,
      12
    ],
    "price": "$",
    "rvmax": 50,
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
      "bike",
      "fish",
      "swim",
      "horse",
      "bird"
    ],
    "notes": "Water + electric hookups accommodating rigs up to 50 ft. One of the oldest continuously farmed plantations in the US (since 1619) across the James River from Jamestown; fossil-rich river beach and shaded trails. Season: March–December. Climate: NOAA 1991–2020 (Williamsburg 2 N, VA, 11 mi away).",
    "bookingUrl": "https://www.dcr.virginia.gov/state-parks/chippokes",
    "lat": 37.1405,
    "lng": -76.7236
  },
  {
    "id": 409,
    "name": "Lake Anna SP",
    "state": "VA",
    "region": "Piedmont",
    "drive": 3.1,
    "hookup": "elec",
    "type": "state",
    "season": [
      3,
      12
    ],
    "price": "$",
    "rvmax": 60,
    "t": [
      [
        45,
        25
      ],
      [
        49,
        27
      ],
      [
        58,
        33
      ],
      [
        70,
        42
      ],
      [
        76,
        52
      ],
      [
        83,
        61
      ],
      [
        87,
        65
      ],
      [
        85,
        64
      ],
      [
        79,
        56
      ],
      [
        69,
        44
      ],
      [
        57,
        34
      ],
      [
        48,
        28
      ]
    ],
    "acts": [
      "swim",
      "fish",
      "boat",
      "kayak",
      "hike",
      "bike"
    ],
    "notes": "Water + electric campsites fitting RVs up to 60 ft with dump station. Popular warm-water lake for boating, largemouth bass fishing, sandy beach, and 15+ miles of shaded trails. Season: March–December. Climate: NOAA 1991–2020 (Louisa, VA, 11 mi away).",
    "bookingUrl": "https://www.dcr.virginia.gov/state-parks/lake-anna",
    "lat": 38.1183,
    "lng": -77.8199
  },
  {
    "id": 410,
    "name": "Grayson Highlands SP",
    "state": "VA",
    "region": "Mountains",
    "drive": 3,
    "hookup": "elec",
    "type": "state",
    "season": [
      3,
      12
    ],
    "price": "$",
    "rvmax": 50,
    "t": [
      [
        43,
        22
      ],
      [
        47,
        24
      ],
      [
        54,
        29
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
        78,
        53
      ],
      [
        81,
        58
      ],
      [
        80,
        57
      ],
      [
        75,
        50
      ],
      [
        66,
        39
      ],
      [
        55,
        29
      ],
      [
        47,
        25
      ]
    ],
    "acts": [
      "hike",
      "horse",
      "waterfall",
      "trout",
      "bird"
    ],
    "notes": "Water + electric sites (standard up to 40 ft, equestrian/select to 50–60 ft) at high Blue Ridge elevation near Mt. Rogers. Famous for wild Highland ponies, alpine balds, Appalachian Trail access, and cool summers. Season: March–December. Climate: NOAA 1991–2020 (Jefferson 2 E, NC, 15 mi away).",
    "bookingUrl": "https://www.dcr.virginia.gov/state-parks/grayson-highlands",
    "lat": 36.6283,
    "lng": -81.4969
  },
  {
    "id": 411,
    "name": "Hungry Mother SP",
    "state": "VA",
    "region": "Mountains",
    "drive": 3.1,
    "hookup": "full",
    "type": "state",
    "season": "year",
    "price": "$",
    "rvmax": 50,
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
      "swim",
      "fish",
      "kayak",
      "boat",
      "hike",
      "bike"
    ],
    "notes": "Water + electric sites plus full hookups (W/E/S) at Camp Burson; rigs 35–60 ft depending on loop. Select full-service sites stay open year-round. 108-acre mountain lake with sandy beach and Molly's Knob hike. Climate: NOAA 1991–2020 (Saltville 1 N, VA, 13 mi away).",
    "bookingUrl": "https://www.dcr.virginia.gov/state-parks/hungry-mother",
    "lat": 36.8826,
    "lng": -81.5339
  },
  {
    "id": 412,
    "name": "Westmoreland SP",
    "state": "VA",
    "region": "Coast",
    "drive": 3.7,
    "hookup": "elec",
    "type": "state",
    "season": [
      3,
      12
    ],
    "price": "$",
    "rvmax": 40,
    "t": [
      [
        47,
        29
      ],
      [
        50,
        30
      ],
      [
        59,
        37
      ],
      [
        70,
        46
      ],
      [
        77,
        55
      ],
      [
        84,
        64
      ],
      [
        88,
        68
      ],
      [
        86,
        66
      ],
      [
        80,
        60
      ],
      [
        70,
        49
      ],
      [
        60,
        39
      ],
      [
        50,
        32
      ]
    ],
    "acts": [
      "hike",
      "fish",
      "kayak",
      "boat",
      "bird",
      "beach"
    ],
    "notes": "Water + electric campsites up to 40 ft on Virginia's Northern Neck overlooking the Potomac River. Known for Fossil Beach shark-tooth hunting, towering Horsehead Cliffs, and bald eagle sightings. Season: March–December. Climate: NOAA 1991–2020 (Warsaw 2 NW, VA, 13 mi away).",
    "bookingUrl": "https://www.dcr.virginia.gov/state-parks/westmoreland",
    "lat": 38.1558,
    "lng": -76.8716
  },
  {
    "id": 413,
    "name": "Douthat SP",
    "state": "VA",
    "region": "Mountains",
    "drive": 2.8,
    "hookup": "elec",
    "type": "state",
    "season": "year",
    "price": "$",
    "rvmax": 45,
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
      "bike",
      "swim",
      "fish",
      "trout",
      "kayak",
      "horse"
    ],
    "notes": "Water + electric hookups across Lakeside and Whispering Pines loops (select loops open year-round); rigs to 40–50 ft. Historic CCC mountain park with stocked trout stream, 50-acre lake, beach, and premier Allegheny MTB trails. Climate: NOAA 1991–2020 (Hot Springs, VA, 7 mi away).",
    "bookingUrl": "https://www.dcr.virginia.gov/state-parks/douthat",
    "lat": 37.8961,
    "lng": -79.8093
  },
  {
    "id": 414,
    "name": "Kiptopeke SP",
    "state": "VA",
    "region": "Coast",
    "drive": 3.6,
    "hookup": "full",
    "type": "state",
    "season": [
      3,
      12
    ],
    "price": "$",
    "rvmax": 40,
    "t": [
      [
        47,
        32
      ],
      [
        49,
        33
      ],
      [
        55,
        39
      ],
      [
        65,
        48
      ],
      [
        72,
        58
      ],
      [
        81,
        66
      ],
      [
        85,
        71
      ],
      [
        83,
        69
      ],
      [
        78,
        64
      ],
      [
        69,
        53
      ],
      [
        59,
        43
      ],
      [
        51,
        36
      ]
    ],
    "acts": [
      "beach",
      "swim",
      "fish",
      "kayak",
      "bike",
      "bird"
    ],
    "notes": "Full hookups (W/E/S) on select sites plus water/electric loops up to 40 ft on Virginia's Eastern Shore. Chesapeake Bay swimming beach, concrete-ship breakwater, lighted fishing pier, and top Atlantic flyway birding. Season: March–December. Climate: NOAA 1991–2020 (Cape Charles 5 ENE, VA, 9 mi away).",
    "bookingUrl": "https://www.dcr.virginia.gov/state-parks/kiptopeke",
    "lat": 37.1699,
    "lng": -75.9793
  },
  {
    "id": 415,
    "name": "Shenandoah River SP",
    "state": "VA",
    "region": "Mountains",
    "drive": 3.9,
    "hookup": "elec",
    "type": "state",
    "season": "year",
    "price": "$",
    "rvmax": 60,
    "t": [
      [
        43,
        24
      ],
      [
        47,
        26
      ],
      [
        54,
        33
      ],
      [
        67,
        43
      ],
      [
        74,
        51
      ],
      [
        82,
        60
      ],
      [
        87,
        64
      ],
      [
        85,
        62
      ],
      [
        78,
        56
      ],
      [
        67,
        45
      ],
      [
        56,
        35
      ],
      [
        47,
        28
      ]
    ],
    "acts": [
      "kayak",
      "fish",
      "hike",
      "bike",
      "horse",
      "bird"
    ],
    "notes": "Modern water + electric campground accommodating large RVs up to 60 ft, open year-round. Over 5 miles of South Fork Shenandoah River shoreline with Massanutten mountain backdrop; great tubing, paddling, and Bluebell trails. Climate: NOAA 1991–2020 (Front Royal, VA, 8 mi away).",
    "bookingUrl": "https://www.dcr.virginia.gov/state-parks/shenandoah-river",
    "lat": 38.8548,
    "lng": -78.3066
  },
  {
    "id": 416,
    "name": "Little Pee Dee SP",
    "state": "SC",
    "region": "Coastal Plain",
    "drive": 2.3,
    "hookup": "elec",
    "type": "state",
    "season": "year",
    "price": "$",
    "rvmax": 40,
    "t": [
      [
        56,
        32
      ],
      [
        60,
        34
      ],
      [
        68,
        40
      ],
      [
        76,
        48
      ],
      [
        83,
        57
      ],
      [
        89,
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
        85,
        63
      ],
      [
        76,
        51
      ],
      [
        67,
        40
      ],
      [
        59,
        35
      ]
    ],
    "acts": [
      "fish",
      "kayak",
      "boat",
      "hike",
      "bird"
    ],
    "notes": "Water + 30/50A electric hookups with dump station, open year-round. Peaceful cypress-lined Lake Norton and Little Pee Dee blackwater river for paddling and bream/bass fishing—closest SC park after Cheraw. Climate: NOAA 1991–2020 (Dillon, SC, 7 mi away).",
    "bookingUrl": "https://southcarolinaparks.com/little-pee-dee",
    "lat": 34.3299,
    "lng": -79.2835
  },
  {
    "id": 417,
    "name": "Lee SP",
    "state": "SC",
    "region": "Coastal Plain",
    "drive": 2.8,
    "hookup": "elec",
    "type": "state",
    "season": "year",
    "price": "$",
    "rvmax": 40,
    "t": [
      [
        55,
        33
      ],
      [
        59,
        35
      ],
      [
        67,
        41
      ],
      [
        75,
        49
      ],
      [
        82,
        59
      ],
      [
        88,
        67
      ],
      [
        92,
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
        76,
        51
      ],
      [
        66,
        40
      ],
      [
        59,
        35
      ]
    ],
    "acts": [
      "fish",
      "kayak",
      "hike",
      "horse",
      "bird"
    ],
    "notes": "Water + electric hookups (main & equestrian campgrounds), open year-round. Sits along the scenic Lynches River floodplain with artesian flowing wells, boardwalk swamp trails, and river paddling. Climate: NOAA 1991–2020 (Bishopville 1 ENE, SC, 2 mi away).",
    "bookingUrl": "https://southcarolinaparks.com/lee",
    "lat": 34.2047,
    "lng": -80.1956
  },
  {
    "id": 418,
    "name": "Kings Mountain SP",
    "state": "SC",
    "region": "Piedmont",
    "drive": 2.9,
    "hookup": "elec",
    "type": "state",
    "season": "year",
    "price": "$",
    "rvmax": 40,
    "t": [
      [
        51,
        27
      ],
      [
        55,
        29
      ],
      [
        63,
        35
      ],
      [
        72,
        43
      ],
      [
        78,
        53
      ],
      [
        84,
        62
      ],
      [
        88,
        66
      ],
      [
        86,
        65
      ],
      [
        81,
        58
      ],
      [
        72,
        46
      ],
      [
        62,
        34
      ],
      [
        54,
        29
      ]
    ],
    "acts": [
      "hike",
      "fish",
      "kayak",
      "horse",
      "bird"
    ],
    "notes": "Shaded water + electric campsites (plus equestrian loop), open year-round. Next door to Kings Mountain National Military Park with 16 miles of connecting trails, two fishing lakes, and a living-history 1800s Piedmont farm. Climate: NOAA 1991–2020 (Ninety Nine Is, SC, 11 mi away).",
    "bookingUrl": "https://southcarolinaparks.com/kings-mountain",
    "lat": 35.1305,
    "lng": -81.3454
  },
  {
    "id": 419,
    "name": "Sesquicentennial SP",
    "state": "SC",
    "region": "Coastal Plain",
    "drive": 3.4,
    "hookup": "elec",
    "type": "state",
    "season": "year",
    "price": "$",
    "rvmax": 40,
    "t": [
      [
        56,
        33
      ],
      [
        60,
        36
      ],
      [
        67,
        42
      ],
      [
        76,
        51
      ],
      [
        83,
        59
      ],
      [
        89,
        67
      ],
      [
        93,
        71
      ],
      [
        91,
        70
      ],
      [
        85,
        64
      ],
      [
        76,
        53
      ],
      [
        66,
        42
      ],
      [
        59,
        37
      ]
    ],
    "acts": [
      "hike",
      "bike",
      "kayak",
      "fish",
      "bird"
    ],
    "notes": "Water + 30/50A electric sites in Columbia's Sandhills pine forest, open year-round. 30-acre lake for kayak/canoe rentals and fishing, 6-mile mountain bike loop, and splash pad. Summers run hot; great fall–spring base. Climate: NOAA 1991–2020 (Sandhill Rsch - Elgin, SC, 4 mi away).",
    "bookingUrl": "https://southcarolinaparks.com/sesquicentennial",
    "lat": 34.088,
    "lng": -80.9042
  },
  {
    "id": 420,
    "name": "Poinsett SP",
    "state": "SC",
    "region": "Coastal Plain",
    "drive": 3.5,
    "hookup": "elec",
    "type": "state",
    "season": "year",
    "price": "$",
    "rvmax": 40,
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
        43
      ],
      [
        77,
        51
      ],
      [
        83,
        60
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
        90,
        70
      ],
      [
        86,
        64
      ],
      [
        77,
        53
      ],
      [
        68,
        43
      ],
      [
        61,
        37
      ]
    ],
    "acts": [
      "hike",
      "bike",
      "kayak",
      "fish",
      "bird"
    ],
    "notes": "Water + electric hookups in the High Hills of Santee, open year-round. Unique ecological crossroads blending Piedmont hills with cypress swamps, coquina-stone CCC structures, and 20+ miles of hiking/MTB trails connecting to Palmetto Trail. Climate: NOAA 1991–2020 (Wedgefield, SC, 6 mi away).",
    "bookingUrl": "https://southcarolinaparks.com/poinsett",
    "lat": 33.8078,
    "lng": -80.5386
  },
  {
    "id": 421,
    "name": "Croft SP",
    "state": "SC",
    "region": "Foothills",
    "drive": 3.6,
    "hookup": "elec",
    "type": "state",
    "season": "year",
    "price": "$",
    "rvmax": 40,
    "t": [
      [
        54,
        32
      ],
      [
        59,
        34
      ],
      [
        66,
        40
      ],
      [
        75,
        47
      ],
      [
        81,
        56
      ],
      [
        87,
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
        74,
        49
      ],
      [
        64,
        38
      ],
      [
        56,
        34
      ]
    ],
    "acts": [
      "hike",
      "bike",
      "horse",
      "fish",
      "kayak",
      "boat"
    ],
    "notes": "Water + electric campsites (main & horse camp) on 7,000+ wooded acres near Spartanburg, open year-round. Over 20 miles of hiking, MTB, and equestrian trails plus Lake Craig fishing and paddling. Climate: NOAA 1991–2020 (Spartanburg 3 SSE, SC, 5 mi away).",
    "bookingUrl": "https://southcarolinaparks.com/croft",
    "lat": 34.8632,
    "lng": -81.8405
  },
  {
    "id": 422,
    "name": "Santee SP",
    "state": "SC",
    "region": "Coastal Plain",
    "drive": 3.8,
    "hookup": "elec",
    "type": "state",
    "season": "year",
    "price": "$",
    "rvmax": 40,
    "t": [
      [
        58,
        35
      ],
      [
        62,
        36
      ],
      [
        69,
        42
      ],
      [
        76,
        50
      ],
      [
        83,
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
        90,
        70
      ],
      [
        85,
        65
      ],
      [
        77,
        53
      ],
      [
        67,
        42
      ],
      [
        60,
        37
      ]
    ],
    "acts": [
      "fish",
      "boat",
      "kayak",
      "hike",
      "bike",
      "bird"
    ],
    "notes": "Water + electric campsites across Cypress View and Lakeshore loops on 110,000-acre Lake Marion, open year-round. Famous for giant catfish, crappie, and bass fishing amid flooded cypress groves. Best Oct–May. Climate: NOAA 1991–2020 (Holly Hill 1 SW, SC, 15 mi away).",
    "bookingUrl": "https://southcarolinaparks.com/santee",
    "lat": 33.5188,
    "lng": -80.4884
  },
  {
    "id": 423,
    "name": "Paris Mountain SP",
    "state": "SC",
    "region": "Foothills",
    "drive": 4.1,
    "hookup": "elec",
    "type": "state",
    "season": "year",
    "price": "$",
    "rvmax": 40,
    "t": [
      [
        54,
        35
      ],
      [
        58,
        38
      ],
      [
        65,
        44
      ],
      [
        75,
        52
      ],
      [
        81,
        61
      ],
      [
        88,
        68
      ],
      [
        91,
        72
      ],
      [
        89,
        71
      ],
      [
        84,
        65
      ],
      [
        74,
        54
      ],
      [
        64,
        44
      ],
      [
        56,
        37
      ]
    ],
    "acts": [
      "hike",
      "bike",
      "swim",
      "kayak",
      "fish"
    ],
    "notes": "Water + electric sites minutes from downtown Greenville, open year-round. Monadnock forest with 15+ miles of hilly hiking and MTB trails, Lake Placid swimming area, and kayak/pedalboat rentals. Climate: NOAA 1991–2020 (Greenville Dwtn AP, SC, 7 mi away).",
    "bookingUrl": "https://southcarolinaparks.com/paris-mountain",
    "lat": 34.9435,
    "lng": -82.3937
  },
  {
    "id": 424,
    "name": "Dreher Island SP",
    "state": "SC",
    "region": "Piedmont",
    "drive": 3.8,
    "hookup": "elec",
    "type": "state",
    "season": "year",
    "price": "$",
    "rvmax": 40,
    "t": [
      [
        55,
        35
      ],
      [
        59,
        38
      ],
      [
        66,
        44
      ],
      [
        75,
        52
      ],
      [
        82,
        61
      ],
      [
        88,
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
        64
      ],
      [
        75,
        53
      ],
      [
        64,
        43
      ],
      [
        57,
        38
      ]
    ],
    "acts": [
      "fish",
      "boat",
      "swim",
      "kayak",
      "hike",
      "bird"
    ],
    "notes": "Water + electric sites spanning three islands on 50,000-acre Lake Murray, open year-round. Waterfront campsites, multiple boat ramps, summer purple-martin roosts, and top largemouth/striper fishing. Climate: NOAA 1991–2020 (Little Mtn, SC, 8 mi away).",
    "bookingUrl": "https://southcarolinaparks.com/dreher-island",
    "lat": 34.0852,
    "lng": -81.4079
  },
  {
    "id": 425,
    "name": "Table Rock SP",
    "state": "SC",
    "region": "Mountains",
    "drive": 4.4,
    "hookup": "elec",
    "type": "state",
    "season": "year",
    "price": "$",
    "rvmax": 45,
    "t": [
      [
        52,
        28
      ],
      [
        55,
        30
      ],
      [
        63,
        36
      ],
      [
        72,
        44
      ],
      [
        79,
        54
      ],
      [
        85,
        63
      ],
      [
        88,
        66
      ],
      [
        87,
        66
      ],
      [
        81,
        60
      ],
      [
        73,
        47
      ],
      [
        62,
        37
      ],
      [
        54,
        31
      ]
    ],
    "acts": [
      "hike",
      "swim",
      "fish",
      "kayak",
      "waterfall"
    ],
    "notes": "Water + electric sites (up to 45 ft on select pads) at the foot of the Blue Ridge Escarpment, open year-round. Challenging hike up Table Rock granite dome, Pinnacle Mountain, waterfalls, and mountain swimming lake. Climate: NOAA 1991–2020 (Table Rock, SC, 2 mi away).",
    "bookingUrl": "https://southcarolinaparks.com/table-rock",
    "lat": 35.0368,
    "lng": -82.7106
  },
  {
    "id": 426,
    "name": "Devils Fork SP",
    "state": "SC",
    "region": "Mountains",
    "drive": 4.7,
    "hookup": "elec",
    "type": "state",
    "season": "year",
    "price": "$",
    "rvmax": 40,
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
        58,
        32
      ],
      [
        66,
        39
      ],
      [
        72,
        47
      ],
      [
        78,
        56
      ],
      [
        80,
        59
      ],
      [
        80,
        59
      ],
      [
        75,
        53
      ],
      [
        67,
        41
      ],
      [
        59,
        32
      ],
      [
        50,
        28
      ]
    ],
    "acts": [
      "boat",
      "kayak",
      "swim",
      "fish",
      "hike",
      "waterfall",
      "trout"
    ],
    "notes": "Water + electric sites on crystal-clear Lake Jocassee (check site lengths—some loops have tighter mountain grades), open year-round. Premier paddling/boating to boat-in waterfalls, scuba diving, and trophy lake trout. Climate: NOAA 1991–2020 (Jocassee 8 WNW, SC, 7 mi away).",
    "bookingUrl": "https://southcarolinaparks.com/devils-fork",
    "lat": 34.9521,
    "lng": -82.9464
  },
  {
    "id": 427,
    "name": "Roan Mountain SP",
    "state": "TN",
    "region": "Mountains",
    "drive": 3.5,
    "hookup": "elec",
    "type": "state",
    "season": "year",
    "price": "$",
    "rvmax": 40,
    "t": [
      [
        44,
        22
      ],
      [
        48,
        25
      ],
      [
        55,
        31
      ],
      [
        65,
        38
      ],
      [
        71,
        47
      ],
      [
        77,
        55
      ],
      [
        80,
        59
      ],
      [
        78,
        58
      ],
      [
        74,
        51
      ],
      [
        67,
        40
      ],
      [
        56,
        30
      ],
      [
        48,
        26
      ]
    ],
    "acts": [
      "hike",
      "trout",
      "fish",
      "bike",
      "waterfall",
      "bird"
    ],
    "notes": "Water + 30A electric hookups on 87 RV sites along the Doe River at ~3,000 ft elevation; dump station on site. Open year-round (some loops winterized in deep winter). Gateway to Roan Highlands rhododendron balds and Appalachian Trail. Climate: NOAA 1991–2020 (Roan Mtn 3 SW, TN, 1 mi away).",
    "bookingUrl": "https://tnstateparks.com/parks/roan-mountain",
    "lat": 36.1704,
    "lng": -82.1006
  },
  {
    "id": 428,
    "name": "Warriors' Path SP",
    "state": "TN",
    "region": "Mountains",
    "drive": 4,
    "hookup": "full",
    "type": "state",
    "season": "year",
    "price": "$",
    "rvmax": 50,
    "t": [
      [
        46,
        27
      ],
      [
        51,
        30
      ],
      [
        60,
        36
      ],
      [
        71,
        45
      ],
      [
        78,
        54
      ],
      [
        84,
        62
      ],
      [
        87,
        66
      ],
      [
        86,
        65
      ],
      [
        81,
        58
      ],
      [
        71,
        46
      ],
      [
        59,
        36
      ],
      [
        50,
        30
      ]
    ],
    "acts": [
      "hike",
      "bike",
      "fish",
      "boat",
      "kayak",
      "horse"
    ],
    "notes": "Water + 30/50A electric sites in Main Campground plus deluxe full-hookup (W/E/S) pull-throughs at Moody Bluff; open year-round. Located on Fort Patrick Henry Lake with nationally acclaimed mountain biking and Boundless Playground. Climate: NOAA 1991–2020 (Kingsport, TN, 3 mi away).",
    "bookingUrl": "https://tnstateparks.com/parks/warriors-path",
    "lat": 36.4914,
    "lng": -82.4838
  },
  {
    "id": 429,
    "name": "Panther Creek SP",
    "state": "TN",
    "region": "Mountains",
    "drive": 5,
    "hookup": "elec",
    "type": "state",
    "season": "year",
    "price": "$",
    "rvmax": 45,
    "t": [
      [
        46,
        29
      ],
      [
        50,
        32
      ],
      [
        59,
        40
      ],
      [
        69,
        48
      ],
      [
        76,
        56
      ],
      [
        83,
        64
      ],
      [
        86,
        68
      ],
      [
        85,
        67
      ],
      [
        80,
        61
      ],
      [
        70,
        50
      ],
      [
        58,
        39
      ],
      [
        49,
        33
      ]
    ],
    "acts": [
      "hike",
      "bike",
      "fish",
      "boat",
      "kayak",
      "horse",
      "bird"
    ],
    "notes": "Heavily wooded water + 30/50A electric RV sites on Cherokee Reservoir, open year-round. Over 30 miles of hiking, MTB, and horse trails plus sweeping Cumberland Mountain overlook views and lake fishing. Climate: NOAA 1991–2020 (Morristown WFO, TN, 3 mi away).",
    "bookingUrl": "https://tnstateparks.com/parks/panther-creek",
    "lat": 36.213,
    "lng": -83.407
  },
  {
    "id": 430,
    "name": "Camp Creek SP",
    "state": "WV",
    "region": "Mountains",
    "drive": 3.2,
    "hookup": "elec",
    "type": "state",
    "season": [
      4,
      10
    ],
    "price": "$",
    "rvmax": 35,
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
      "waterfall",
      "trout",
      "fish",
      "bike",
      "horse"
    ],
    "notes": "Electric hookup sites at Mash Fork Campground inside 5,300-acre forest, seasonal (spring–fall). Features Campbell Falls and Mash Fork Falls right in the park plus stocked trout streams and cool southern WV woods. Climate: NOAA 1991–2020 (Athens, WV, 8 mi away).",
    "bookingUrl": "https://wvstateparks.com/park/camp-creek-state-park/",
    "lat": 37.5053,
    "lng": -81.1331
  },
  {
    "id": 431,
    "name": "Pipestem Resort SP",
    "state": "WV",
    "region": "Mountains",
    "drive": 3.1,
    "hookup": "full",
    "type": "state",
    "season": "year",
    "price": "$",
    "rvmax": 45,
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
      "bike",
      "fish",
      "kayak",
      "horse",
      "swim"
    ],
    "notes": "82 sites with water/electric and full hookups (W/E/S) open year-round (weather permitting). Iconic Bluestone Gorge resort park with aerial tramway, splash park, ziplining, golf, and 20+ miles of trails. Climate: NOAA 1991–2020 (Athens, WV, 8 mi away).",
    "bookingUrl": "https://wvstateparks.com/park/pipestem-resort-state-park/",
    "lat": 37.5342,
    "lng": -80.9983
  },
  {
    "id": 432,
    "name": "Moncove Lake SP",
    "state": "WV",
    "region": "Mountains",
    "drive": 2.7,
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
        42,
        22
      ],
      [
        47,
        24
      ],
      [
        55,
        30
      ],
      [
        66,
        39
      ],
      [
        74,
        48
      ],
      [
        81,
        57
      ],
      [
        84,
        61
      ],
      [
        83,
        59
      ],
      [
        78,
        52
      ],
      [
        68,
        40
      ],
      [
        56,
        31
      ],
      [
        46,
        25
      ]
    ],
    "acts": [
      "fish",
      "boat",
      "kayak",
      "swim",
      "hike"
    ],
    "notes": "Electric + water sites up to 40 ft overlooking quiet 144-acre Moncove Lake, open April–October. Great warm-water bass/catfish/trout fishing, swimming pool, and low-key Allegheny mountain setting. Climate: NOAA 1991–2020 (Union 3 SSE, WV, 11 mi away).",
    "bookingUrl": "https://wvstateparks.com/park/moncove-lake-state-park/",
    "lat": 37.6197,
    "lng": -80.3533
  },
  {
    "id": 433,
    "name": "Bluestone SP",
    "state": "WV",
    "region": "Mountains",
    "drive": 3.1,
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
        42,
        25
      ],
      [
        47,
        27
      ],
      [
        56,
        33
      ],
      [
        68,
        42
      ],
      [
        76,
        51
      ],
      [
        83,
        60
      ],
      [
        85,
        64
      ],
      [
        84,
        64
      ],
      [
        79,
        57
      ],
      [
        68,
        45
      ],
      [
        56,
        35
      ],
      [
        45,
        29
      ]
    ],
    "acts": [
      "boat",
      "fish",
      "kayak",
      "swim",
      "hike"
    ],
    "notes": "Electric + water sites along Bluestone Lake and New River confluence, seasonal (spring–fall). Prime boating, waterskiing, and bass/catfish fishing near New River Gorge National Park. Climate: NOAA 1991–2020 (Bluestone Lake, WV, 3 mi away).",
    "bookingUrl": "https://wvstateparks.com/park/bluestone-state-park/",
    "lat": 37.6178,
    "lng": -80.9386
  },
  {
    "id": 434,
    "name": "Little Beaver SP",
    "state": "WV",
    "region": "Mountains",
    "drive": 3.4,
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
        41,
        24
      ],
      [
        44,
        27
      ],
      [
        53,
        33
      ],
      [
        64,
        43
      ],
      [
        72,
        51
      ],
      [
        78,
        59
      ],
      [
        81,
        62
      ],
      [
        80,
        61
      ],
      [
        74,
        55
      ],
      [
        64,
        44
      ],
      [
        53,
        35
      ],
      [
        44,
        28
      ]
    ],
    "acts": [
      "hike",
      "bike",
      "fish",
      "kayak",
      "boat"
    ],
    "notes": "Modern campground with water + electric hookups up to 40 ft near Beckley and New River Gorge, seasonal (spring–fall). 18-acre fishing lake, kayak rentals, and 20+ miles of scenic woodland trails. Climate: NOAA 1991–2020 (Beckley Raleigh Co AP, WV, 3 mi away).",
    "bookingUrl": "https://wvstateparks.com/park/little-beaver-state-park/",
    "lat": 37.7558,
    "lng": -81.0806
  },
  {
    "id": 435,
    "name": "Twin Falls Resort SP",
    "state": "WV",
    "region": "Mountains",
    "drive": 3.6,
    "hookup": "elec",
    "type": "state",
    "season": "year",
    "price": "$",
    "rvmax": 40,
    "t": [
      [
        41,
        25
      ],
      [
        46,
        27
      ],
      [
        55,
        32
      ],
      [
        67,
        41
      ],
      [
        74,
        51
      ],
      [
        81,
        60
      ],
      [
        83,
        65
      ],
      [
        82,
        64
      ],
      [
        77,
        57
      ],
      [
        66,
        44
      ],
      [
        55,
        33
      ],
      [
        44,
        28
      ]
    ],
    "acts": [
      "hike",
      "waterfall",
      "bike",
      "swim"
    ],
    "notes": "50-site campground with electric hookups open year-round (first-come in off-season). Known for twin rushing waterfalls on Marsh Fork, 25 miles of trails, golf, and peaceful Appalachian hollows. Climate: NOAA 1991–2020 (Pineville, WV, 5 mi away).",
    "bookingUrl": "https://wvstateparks.com/park/twin-falls-resort-state-park/",
    "lat": 37.6236,
    "lng": -81.4592
  },
  {
    "id": 436,
    "name": "Babcock SP",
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
    "rvmax": 35,
    "t": [
      [
        41,
        23
      ],
      [
        44,
        25
      ],
      [
        52,
        31
      ],
      [
        64,
        41
      ],
      [
        72,
        50
      ],
      [
        79,
        58
      ],
      [
        81,
        61
      ],
      [
        81,
        60
      ],
      [
        75,
        54
      ],
      [
        65,
        42
      ],
      [
        54,
        33
      ],
      [
        45,
        27
      ]
    ],
    "acts": [
      "hike",
      "waterfall",
      "trout",
      "fish",
      "bike"
    ],
    "notes": "Wooded electric-hookup campsites near the New River Gorge, seasonal (spring–fall). Home to the iconic Glade Creek Grist Mill, cascading mountain trout stream, and 20 miles of ridge trails. Climate: NOAA 1991–2020 (Oak Hill, WV, 11 mi away).",
    "bookingUrl": "https://wvstateparks.com/park/babcock-state-park/",
    "lat": 37.9883,
    "lng": -80.9439
  },
  {
    "id": 437,
    "name": "Watoga SP",
    "state": "WV",
    "region": "Mountains",
    "drive": 3.2,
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
        38,
        19
      ],
      [
        42,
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
        72,
        45
      ],
      [
        79,
        54
      ],
      [
        82,
        59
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
        64,
        39
      ],
      [
        52,
        28
      ],
      [
        42,
        23
      ]
    ],
    "acts": [
      "hike",
      "bike",
      "fish",
      "kayak",
      "swim",
      "trout"
    ],
    "notes": "West Virginia's largest state park (10,100 acres) with electric hookups at Riverside & Beaver Creek loops, seasonal (spring–fall). Designated International Dark Sky Park adjacent to the Greenbrier River Rail Trail. Climate: NOAA 1991–2020 (Buckeye, WV, 6 mi away).",
    "bookingUrl": "https://wvstateparks.com/park/watoga-state-park/",
    "lat": 38.1036,
    "lng": -80.1497
  },
  {
    "id": 438,
    "name": "Tugaloo SP",
    "state": "GA",
    "region": "Foothills",
    "drive": 5,
    "hookup": "elec",
    "type": "state",
    "season": "year",
    "price": "$",
    "rvmax": 45,
    "t": [
      [
        52,
        33
      ],
      [
        56,
        35
      ],
      [
        64,
        42
      ],
      [
        72,
        49
      ],
      [
        79,
        59
      ],
      [
        86,
        66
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
        82,
        64
      ],
      [
        72,
        52
      ],
      [
        62,
        41
      ],
      [
        55,
        36
      ]
    ],
    "acts": [
      "boat",
      "fish",
      "swim",
      "kayak",
      "hike",
      "bike"
    ],
    "notes": "Water + electric sites on a wooded peninsula jutting into 55,000-acre Lake Hartwell, open year-round. Sandy swimming beach, 6-lane boat ramp, and strong largemouth/hybrid bass fishing. Climate: NOAA 1991–2020 (Hartwell, GA, 13 mi away).",
    "bookingUrl": "https://gastateparks.org/Tugaloo",
    "lat": 34.4948,
    "lng": -83.0679
  },
  {
    "id": 439,
    "name": "Hart SP",
    "state": "GA",
    "region": "Foothills",
    "drive": 5,
    "hookup": "elec",
    "type": "state",
    "season": "year",
    "price": "$",
    "rvmax": 40,
    "t": [
      [
        52,
        33
      ],
      [
        56,
        35
      ],
      [
        64,
        42
      ],
      [
        72,
        49
      ],
      [
        79,
        59
      ],
      [
        86,
        66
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
        82,
        64
      ],
      [
        72,
        52
      ],
      [
        62,
        41
      ],
      [
        55,
        36
      ]
    ],
    "acts": [
      "boat",
      "fish",
      "swim",
      "kayak",
      "hike",
      "bike"
    ],
    "notes": "Lakeside water + electric campsites right on Lake Hartwell, open year-round. Quiet waterfront loops, fishing dock, swimming beach, and 10+ miles of wooded lakeside trails. Climate: NOAA 1991–2020 (Hartwell, GA, 2 mi away).",
    "bookingUrl": "https://gastateparks.org/Hart",
    "lat": 34.3779,
    "lng": -82.9124
  },
  {
    "id": 440,
    "name": "Richard B. Russell SP",
    "state": "GA",
    "region": "Piedmont",
    "drive": 4.9,
    "hookup": "elec",
    "type": "state",
    "season": "year",
    "price": "$",
    "rvmax": 35,
    "t": [
      [
        53,
        30
      ],
      [
        57,
        32
      ],
      [
        65,
        38
      ],
      [
        73,
        46
      ],
      [
        80,
        56
      ],
      [
        86,
        65
      ],
      [
        89,
        68
      ],
      [
        88,
        67
      ],
      [
        83,
        61
      ],
      [
        73,
        48
      ],
      [
        63,
        37
      ],
      [
        55,
        32
      ]
    ],
    "acts": [
      "boat",
      "fish",
      "swim",
      "kayak",
      "hike",
      "bike"
    ],
    "notes": "Water + electric sites (up to 35 ft) along 26,500-acre Lake Richard B. Russell, open year-round. Undeveloped shoreline great for quiet fishing, sandy beach, disc golf, and Arrowhead Pointe golf. Climate: NOAA 1991–2020 (Elberton 2 N, GA, 7 mi away).",
    "bookingUrl": "https://gastateparks.org/RichardBRussell",
    "lat": 34.1668,
    "lng": -82.7457
  },
  {
    "id": 441,
    "name": "Elijah Clark SP",
    "state": "GA",
    "region": "Piedmont",
    "drive": 4.9,
    "hookup": "elec",
    "type": "state",
    "season": "year",
    "price": "$",
    "rvmax": 40,
    "t": [
      [
        56,
        33
      ],
      [
        59,
        34
      ],
      [
        67,
        40
      ],
      [
        75,
        48
      ],
      [
        83,
        57
      ],
      [
        89,
        66
      ],
      [
        92,
        70
      ],
      [
        91,
        69
      ],
      [
        86,
        63
      ],
      [
        76,
        51
      ],
      [
        65,
        40
      ],
      [
        57,
        35
      ]
    ],
    "acts": [
      "boat",
      "fish",
      "swim",
      "kayak",
      "hike",
      "bike"
    ],
    "notes": "Lakeside water + electric campsites up to 40 ft on 71,000-acre Clarks Hill (Strom Thurmond) Lake, open year-round. One of GA's best fishing and boating parks with sandy beach and lakeside pads. Climate: NOAA 1991–2020 (Mccormick, SC, 8 mi away).",
    "bookingUrl": "https://gastateparks.org/ElijahClark",
    "lat": 33.854,
    "lng": -82.4035
  }
];
