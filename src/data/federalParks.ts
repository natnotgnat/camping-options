import type { Park } from '../types/park';

// Verified federal campgrounds (USACE, National Forest, NPS) with electric or full hookups
// within ~5 hours of Durham, NC. Climate normals matched to nearest NOAA 1991–2020 station.
export const FEDERAL_PARKS: Park[] = [
  {
    "id": 501,
    "name": "Arrowhead (Badin Lake)",
    "state": "NC",
    "region": "Piedmont",
    "drive": 1.6,
    "hookup": "elec",
    "type": "nps",
    "season": "year",
    "price": "$",
    "rvmax": 45,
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
      "hike",
      "swim",
      "fish",
      "boat",
      "bike",
      "horse"
    ],
    "notes": "Electric hookups on 33 of 49 inspected sites. Max RV ~45 ft. Arrowhead Campground lies in the Badin Lake · Area, a hub for outdoor activities in central North Carolina's Uwharrie National Forest. The variety of sites in the campground offer a comfortable stay for both RV and tent campers. The facility is open. Climate: NOAA 1991–2020 (Albemarle, NC, 8 mi away).",
    "ridbFacilityId": "233910",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/233910",
    "lat": 35.4392,
    "lng": -80.0706
  },
  {
    "id": 502,
    "name": "Bandits Roost (W. Kerr Scott)",
    "state": "NC",
    "region": "Foothills",
    "drive": 2.7,
    "hookup": "elec",
    "type": "nps",
    "season": "year",
    "price": "$",
    "rvmax": 99,
    "t": [
      [
        49,
        27
      ],
      [
        53,
        29
      ],
      [
        61,
        36
      ],
      [
        71,
        44
      ],
      [
        78,
        54
      ],
      [
        85,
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
        59
      ],
      [
        72,
        46
      ],
      [
        61,
        36
      ],
      [
        52,
        30
      ]
    ],
    "acts": [
      "hike",
      "swim",
      "fish",
      "kayak",
      "boat",
      "bike"
    ],
    "notes": "Electric hookups on 85 of 103 inspected sites (some with water). Max RV ~115 ft. Bandits Roost Campground is located on the south side of W. Kerr Scott Reservoir in western North Carolina. Constructed in the beautiful Yadkin River Valley, the lake offers extensive opportunities for outdoor recreational activities. · The 1,475-acre. Climate: NOAA 1991–2020 (W Kerr Scott Resv, NC, 1 mi away).",
    "ridbFacilityId": "233421",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/233421",
    "lat": 36.122,
    "lng": -81.2507
  },
  {
    "id": 503,
    "name": "Cedar Point Campground",
    "state": "NC",
    "region": "Coast",
    "drive": 2.8,
    "hookup": "elec",
    "type": "nps",
    "season": "year",
    "price": "$",
    "rvmax": 75,
    "t": [
      [
        54,
        34
      ],
      [
        57,
        36
      ],
      [
        63,
        41
      ],
      [
        71,
        50
      ],
      [
        78,
        59
      ],
      [
        84,
        67
      ],
      [
        87,
        71
      ],
      [
        87,
        70
      ],
      [
        82,
        65
      ],
      [
        74,
        54
      ],
      [
        65,
        43
      ],
      [
        59,
        37
      ]
    ],
    "acts": [
      "swim",
      "beach"
    ],
    "notes": "Electric hookups on 37 of 40 inspected sites. Max RV ~75 ft. Cedar Point Campground and · Area is located in eastern North Carolina at the junction of the White Oak River and the Bogue Sound, immediately adjacent to the Swansboro Inlet. It is within 1 mile of full service shopping, and within 2 miles of NC's Crystal. Climate: NOAA 1991–2020 (Newport/Morehead City Wfo, NC, 13 mi away).",
    "ridbFacilityId": "233312",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/233312",
    "lat": 34.6931,
    "lng": -77.0822
  },
  {
    "id": 504,
    "name": "Fort Hamby Park (W. Kerr Scott)",
    "state": "NC",
    "region": "Foothills",
    "drive": 2.8,
    "hookup": "elec",
    "type": "nps",
    "season": "year",
    "price": "$",
    "rvmax": 90,
    "t": [
      [
        49,
        27
      ],
      [
        53,
        29
      ],
      [
        61,
        36
      ],
      [
        71,
        44
      ],
      [
        78,
        54
      ],
      [
        85,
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
        59
      ],
      [
        72,
        46
      ],
      [
        61,
        36
      ],
      [
        52,
        30
      ]
    ],
    "acts": [
      "hike",
      "swim",
      "fish",
      "kayak",
      "boat",
      "bike"
    ],
    "notes": "Electric hookups on 32 of 36 inspected sites (some with water). Max RV ~90 ft. Fort Hamby Park is located on the north side of W. Kerr Scott Reservoir in western North Carolina. Constructed in the beautiful Yadkin River Valley, the lake offers extensive opportunities for outdoor recreational activities. · The 1,475-acre reservoir offers. Climate: NOAA 1991–2020 (W Kerr Scott Resv, NC, 2 mi away).",
    "ridbFacilityId": "234253",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/234253",
    "lat": 36.1299,
    "lng": -81.2721
  },
  {
    "id": 505,
    "name": "Warrior Creek (W. Kerr Scott)",
    "state": "NC",
    "region": "Foothills",
    "drive": 2.8,
    "hookup": "elec",
    "type": "nps",
    "season": "year",
    "price": "$",
    "rvmax": 99,
    "t": [
      [
        49,
        27
      ],
      [
        53,
        29
      ],
      [
        61,
        36
      ],
      [
        71,
        44
      ],
      [
        78,
        54
      ],
      [
        85,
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
        59
      ],
      [
        72,
        46
      ],
      [
        61,
        36
      ],
      [
        52,
        30
      ]
    ],
    "acts": [
      "hike",
      "swim",
      "fish",
      "kayak",
      "boat"
    ],
    "notes": "Electric hookups on 61 of 63 inspected sites (some with water). Max RV ~120 ft. Warrior Creek is located on the south side of W. Kerr Scott Reservoir in western North Carolina. Constructed in the beautiful Yadkin River Valley, the lake offers extensive opportunities for outdoor recreational activities. · The 1,475-acre reservoir offers. Climate: NOAA 1991–2020 (W Kerr Scott Resv, NC, 4 mi away).",
    "ridbFacilityId": "233665",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/233665",
    "lat": 36.1008,
    "lng": -81.2856
  },
  {
    "id": 506,
    "name": "Black Mountain Campground",
    "state": "NC",
    "region": "Mountains",
    "drive": 3.9,
    "hookup": "elec",
    "type": "nps",
    "season": "year",
    "price": "$",
    "rvmax": 0,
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
      "fish",
      "trout"
    ],
    "notes": "Electric hookups on 3 of 41 inspected sites. Black Mountain Campground sits in the shadow of Mt. Mitchell, the highest peak in the eastern U.S. and borders the South Toe River. Black Mountain is a mecca for the outdoor enthusiast. · With the South Toe River located adjacent to the campground, visitors. Climate: NOAA 1991–2020 (Celo 2 S, NC, 6 mi away).",
    "ridbFacilityId": "273780",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/273780",
    "lat": 35.7527,
    "lng": -82.2211
  },
  {
    "id": 507,
    "name": "Lake Powhatan (Pisgah NF)",
    "state": "NC",
    "region": "Mountains",
    "drive": 4.4,
    "hookup": "full",
    "type": "nps",
    "season": "year",
    "price": "$",
    "rvmax": 50,
    "t": [
      [
        48,
        25
      ],
      [
        51,
        28
      ],
      [
        59,
        34
      ],
      [
        68,
        41
      ],
      [
        75,
        49
      ],
      [
        80,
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
        54
      ],
      [
        68,
        42
      ],
      [
        58,
        33
      ],
      [
        50,
        28
      ]
    ],
    "acts": [],
    "notes": "Full hookups (17 W/E/S, 21 electric of 84 sites). Max RV ~50 ft. Glamping sites are now available at Lake Powhatan! Experience nature and outdoor recreation without sacrificing the comforts and luxuries of home. Choose one of 12 custom designed, fully furnished canvas platform tents in the heart of the national forest for. Climate: NOAA 1991–2020 (Asheville 8 SSW, NC, 1 mi away).",
    "ridbFacilityId": "231995",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/231995",
    "lat": 35.4817,
    "lng": -82.63
  },
  {
    "id": 508,
    "name": "Longwood Park (Kerr Lake)",
    "state": "VA",
    "region": "Piedmont",
    "drive": 0.9,
    "hookup": "elec",
    "type": "nps",
    "season": "year",
    "price": "$",
    "rvmax": 99,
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
    "acts": [],
    "notes": "Electric hookups on 33 of 66 inspected sites (some with water). Max RV ~99 ft. Longwood Park is located on John H. Kerr Reservoir, a 50,000-acre lake that extends 39 miles up the wooded, cove-studded shoreline of the Roanoke River in Virginia and North Carolina. Kerr Reservoir, also known as Buggs Island Lake, was created with the. Climate: NOAA 1991–2020 (Clarksville, VA, 3 mi away).",
    "ridbFacilityId": "233545",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/233545",
    "lat": 36.5772,
    "lng": -78.5514
  },
  {
    "id": 509,
    "name": "Buffalo Park (Kerr Lake)",
    "state": "VA",
    "region": "Piedmont",
    "drive": 1,
    "hookup": "elec",
    "type": "nps",
    "season": "year",
    "price": "$",
    "rvmax": 40,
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
    "acts": [],
    "notes": "Electric hookups on 11 of 22 inspected sites (some with water). Max RV ~40 ft. Buffalo Park is a small day use and campground park, located on John H. Kerr Reservoir. The campground is open May 1 - September 30. The Day Use Park is open year-around. Kerr, also known as Buggs Island Lake, is a 50,000-acre lake that extends 39 miles up. Climate: NOAA 1991–2020 (Clarksville, VA, 5 mi away).",
    "ridbFacilityId": "233442",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/233442",
    "lat": 36.6619,
    "lng": -78.6314
  },
  {
    "id": 510,
    "name": "Rudds Creek Rec Area (Kerr Lake)",
    "state": "VA",
    "region": "Piedmont",
    "drive": 1.1,
    "hookup": "elec",
    "type": "nps",
    "season": "year",
    "price": "$",
    "rvmax": 45,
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
    "acts": [],
    "notes": "Electric hookups on 72 of 99 inspected sites (some with water). Max RV ~45 ft. Rudds Creek Park is located on John H. Kerr Reservoir, a 50,000-acre lake that extends 39 miles up the wooded, cove-studded shoreline of the Roanoke River in Virginia and North Carolina. Rudd's Creek Campground is open April 1 - October 31. The Day Use Park. Climate: NOAA 1991–2020 (Clarksville, VA, 7 mi away).",
    "ridbFacilityId": "233610",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/233610",
    "lat": 36.6553,
    "lng": -78.4403
  },
  {
    "id": 511,
    "name": "Goose Point (Philpott Lake)",
    "state": "VA",
    "region": "Mountains",
    "drive": 1.8,
    "hookup": "elec",
    "type": "nps",
    "season": "year",
    "price": "$",
    "rvmax": 82,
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
      "hike",
      "swim",
      "fish",
      "boat",
      "bike",
      "horse"
    ],
    "notes": "Electric hookups on 52 of 63 inspected sites (some with water). Max RV ~82 ft. Goose Point Campground is nestled on the shores of Philpott Lake in the rugged foothills of Virginia's Blue Ridge Mountains. The clear water and natural shoreline make Philpott Lake a unique place for visitors. Philpott Lake Virtual Tour. Climate: NOAA 1991–2020 (Philpott DAM 2, VA, 3 mi away).",
    "ridbFacilityId": "233687",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/233687",
    "lat": 36.8039,
    "lng": -80.0572
  },
  {
    "id": 512,
    "name": "Horseshoe Point (Philpott Lake)",
    "state": "VA",
    "region": "Mountains",
    "drive": 1.8,
    "hookup": "elec",
    "type": "nps",
    "season": "year",
    "price": "$",
    "rvmax": 38,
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
      "hike",
      "swim",
      "fish",
      "boat",
      "horse"
    ],
    "notes": "Electric hookups on 15 of 49 inspected sites (some with water). Max RV ~38 ft. Horseshoe Point Campground is nestled on the shores of Philpott Lake in the rugged foothills of Virgina's Blue Ridge Mountains. The park is located in a rural and sparsely populated part of Franklin County near the small community of Henry. Philpott Lake's. Climate: NOAA 1991–2020 (Philpott DAM 2, VA, 4 mi away).",
    "ridbFacilityId": "233515",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/233515",
    "lat": 36.8331,
    "lng": -80.0633
  },
  {
    "id": 513,
    "name": "Salthouse Branch (Philpott Lake)",
    "state": "VA",
    "region": "Mountains",
    "drive": 1.8,
    "hookup": "elec",
    "type": "nps",
    "season": "year",
    "price": "$",
    "rvmax": 99,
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
      "hike",
      "swim",
      "fish",
      "boat",
      "horse"
    ],
    "notes": "Electric hookups on 43 of 111 inspected sites (some with water). Max RV ~110 ft. Salthouse Branch Campground is nestled on the shores of Philpott Lake in the rugged foothills of Virginia's Blue Ridge Mountains. The park is located in a rural and sparsely populated part of Franklin County near the small community of Henry. Philpott Lake's. Climate: NOAA 1991–2020 (Philpott DAM 2, VA, 3 mi away).",
    "ridbFacilityId": "233616",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/233616",
    "lat": 36.8136,
    "lng": -80.04
  },
  {
    "id": 514,
    "name": "Sherando Lake Rec Area",
    "state": "VA",
    "region": "Foothills",
    "drive": 2.8,
    "hookup": "elec",
    "type": "nps",
    "season": "year",
    "price": "$",
    "rvmax": 40,
    "t": [
      [
        41,
        20
      ],
      [
        45,
        20
      ],
      [
        52,
        25
      ],
      [
        64,
        36
      ],
      [
        71,
        46
      ],
      [
        80,
        56
      ],
      [
        83,
        60
      ],
      [
        81,
        58
      ],
      [
        75,
        51
      ],
      [
        65,
        39
      ],
      [
        53,
        29
      ],
      [
        45,
        24
      ]
    ],
    "acts": [
      "hike",
      "swim",
      "fish",
      "boat",
      "beach"
    ],
    "notes": "Electric hookups on 31 of 65 inspected sites. Max RV ~40 ft. Sherando Lake · Area's Family Campground provides an ideal camping destination. It is situated in the Blue Ridge Mountains and is known locally as the jewel of the Blue Ridge Mountains, where visitors enjoy hiking, picnicking in the shade, fishing in the. Climate: NOAA 1991–2020 (Montebello Fish Cultural Stn, VA, 8 mi away).",
    "ridbFacilityId": "234688",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/234688",
    "lat": 37.9198,
    "lng": -79.0101
  },
  {
    "id": 515,
    "name": "Bolar Mountain (Lake Moomaw)",
    "state": "VA",
    "region": "Mountains",
    "drive": 3.1,
    "hookup": "full",
    "type": "nps",
    "season": "year",
    "price": "$",
    "rvmax": 50,
    "t": [
      [
        41,
        23
      ],
      [
        45,
        24
      ],
      [
        53,
        31
      ],
      [
        65,
        40
      ],
      [
        72,
        49
      ],
      [
        79,
        58
      ],
      [
        82,
        62
      ],
      [
        81,
        61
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
        32
      ],
      [
        44,
        26
      ]
    ],
    "acts": [
      "hike",
      "swim",
      "fish",
      "kayak",
      "boat",
      "beach",
      "trout"
    ],
    "notes": "Full hookups (2 W/E/S, 34 electric of 125 sites). Max RV ~50 ft. Bolar Mountain · Area is a great destination for visitors looking for a fun getaway on Lake Moomaw. The area provides plenty of outdoor activities, including boating, fishing, camping and hiking. There is little to no cell service, so be ready to disconnect!. Climate: NOAA 1991–2020 (Gathright DAM, VA, 3 mi away).",
    "ridbFacilityId": "234557",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/234557",
    "lat": 37.9836,
    "lng": -79.9669
  },
  {
    "id": 516,
    "name": "Raccoon Branch Campground",
    "state": "VA",
    "region": "Mountains",
    "drive": 3.1,
    "hookup": "elec",
    "type": "nps",
    "season": "year",
    "price": "$",
    "rvmax": 60,
    "t": [
      [
        41,
        22
      ],
      [
        45,
        25
      ],
      [
        52,
        31
      ],
      [
        62,
        41
      ],
      [
        69,
        52
      ],
      [
        76,
        59
      ],
      [
        79,
        63
      ],
      [
        77,
        61
      ],
      [
        72,
        55
      ],
      [
        63,
        44
      ],
      [
        54,
        35
      ],
      [
        46,
        27
      ]
    ],
    "acts": [
      "hike"
    ],
    "notes": "Electric hookups on 17 of 20 inspected sites (some with water). Max RV ~60 ft. Raccoon Branch Campground, nestled at the base of Dickey Knob, offers scenic mountain views, hiking trail access from campsites and cool mountain streams. Campers can access Dickey Creek and the Raccoon Branch from the campground. The most notable time to. Climate: NOAA 1991–2020 (Elk Creek 4ssw, VA, 14 mi away).",
    "ridbFacilityId": "234574",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/234574",
    "lat": 36.7475,
    "lng": -81.4247
  },
  {
    "id": 517,
    "name": "Buck Hall Rec Area",
    "state": "SC",
    "region": "Coast",
    "drive": 4.3,
    "hookup": "elec",
    "type": "nps",
    "season": "year",
    "price": "$",
    "rvmax": 40,
    "t": [
      [
        60,
        36
      ],
      [
        62,
        38
      ],
      [
        68,
        45
      ],
      [
        77,
        52
      ],
      [
        83,
        62
      ],
      [
        88,
        69
      ],
      [
        91,
        73
      ],
      [
        89,
        72
      ],
      [
        86,
        67
      ],
      [
        78,
        56
      ],
      [
        70,
        46
      ],
      [
        62,
        40
      ]
    ],
    "acts": [
      "fish",
      "boat",
      "beach",
      "bird",
      "trout"
    ],
    "notes": "Electric hookups on 14 of 20 inspected sites. Max RV ~40 ft. Buck Hall · Area offers a premier location to enjoy the outdoors. It is situated along the Intracoastal Waterway and provides great access to Cape Romain National Wildlife Refuge, 65,000 acres of marsh, tidal creeks and beaches; and Bulls Bay, the coast's. Climate: NOAA 1991–2020 (Mcclellanville, SC, 6 mi away).",
    "ridbFacilityId": "234128",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/234128",
    "lat": 33.0375,
    "lng": -79.5628
  },
  {
    "id": 518,
    "name": "Oconee Point (Lake Hartwell)",
    "state": "SC",
    "region": "Foothills",
    "drive": 5,
    "hookup": "full",
    "type": "nps",
    "season": "year",
    "price": "$",
    "rvmax": 50,
    "t": [
      [
        53,
        33
      ],
      [
        57,
        35
      ],
      [
        65,
        41
      ],
      [
        73,
        48
      ],
      [
        81,
        57
      ],
      [
        88,
        65
      ],
      [
        91,
        69
      ],
      [
        90,
        68
      ],
      [
        84,
        62
      ],
      [
        74,
        50
      ],
      [
        64,
        40
      ],
      [
        56,
        34
      ]
    ],
    "acts": [
      "swim",
      "fish",
      "boat",
      "beach"
    ],
    "notes": "Full hookups (3 W/E/S, 70 electric of 70 sites). Max RV ~50 ft. Oconee Point Campground consists of 70 acres of gently sloping area with a relatively dense cover of pines and mixed hardwoods. . The site presently offers camping and boat-launching facilities including 1 gatehouse/entrance, 2 park attendant campsites, 70. Climate: NOAA 1991–2020 (Clemson Univ, SC, 5 mi away).",
    "ridbFacilityId": "232655",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/232655",
    "lat": 34.6017,
    "lng": -82.8708
  },
  {
    "id": 519,
    "name": "Twin Lakes (Lake Hartwell)",
    "state": "SC",
    "region": "Foothills",
    "drive": 5,
    "hookup": "full",
    "type": "nps",
    "season": "year",
    "price": "$",
    "rvmax": 62,
    "t": [
      [
        52,
        34
      ],
      [
        56,
        36
      ],
      [
        64,
        43
      ],
      [
        72,
        50
      ],
      [
        79,
        59
      ],
      [
        85,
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
        42
      ],
      [
        54,
        36
      ]
    ],
    "acts": [
      "swim",
      "boat",
      "beach"
    ],
    "notes": "Full hookups (4 W/E/S, 100 electric of 100 sites). Max RV ~62 ft. Twin Lakes · Area is a 152-acre site consisting of a dense overstory of pines and mixed hardwoods. The site presently offers camping and a separate day use and boat launching area. Day use and camping facilities are separated to prevent user conflicts. The. Climate: NOAA 1991–2020 (Clemson Oconee Co AP, SC, 3 mi away).",
    "ridbFacilityId": "232727",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/232727",
    "lat": 34.6281,
    "lng": -82.8656
  },
  {
    "id": 520,
    "name": "Coneross Park (Lake Hartwell)",
    "state": "SC",
    "region": "Foothills",
    "drive": 5.1,
    "hookup": "full",
    "type": "nps",
    "season": "year",
    "price": "$",
    "rvmax": 60,
    "t": [
      [
        52,
        34
      ],
      [
        56,
        36
      ],
      [
        64,
        43
      ],
      [
        72,
        50
      ],
      [
        79,
        59
      ],
      [
        85,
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
        42
      ],
      [
        54,
        36
      ]
    ],
    "acts": [
      "swim",
      "fish",
      "boat"
    ],
    "notes": "Full hookups (2 W/E/S, 94 electric of 106 sites). Max RV ~60 ft. Coneross Campground is a moderately sloping, heavily wooded 136 acre site of mixed hardwoods and pines. The site presently offers camping and boat launching facilities to include: 1 gatehouse/entrance, 2 park attendant campsites, 106 public use campsites (94. Climate: NOAA 1991–2020 (Clemson Oconee Co AP, SC, 6 mi away).",
    "ridbFacilityId": "232555",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/232555",
    "lat": 34.5911,
    "lng": -82.8972
  },
  {
    "id": 521,
    "name": "Hawe Creek (Strom Thurmond Lake)",
    "state": "SC",
    "region": "Piedmont",
    "drive": 5.1,
    "hookup": "elec",
    "type": "nps",
    "season": "year",
    "price": "$",
    "rvmax": 45,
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
      "hike",
      "swim",
      "fish",
      "kayak",
      "boat",
      "bike",
      "bird"
    ],
    "notes": "Electric hookups on 32 of 34 inspected sites (some with water). Max RV ~45 ft. Hawe Creek Campground is located on J. Strom Thurmond Lake, one mile from the Dorn Sportfishing Facility, one of the largest in the southeast. Camping at Hawe Creek is ripe with many different opportunities for relaxation, skill-building, family bonding, and. Climate: NOAA 1991–2020 (Mccormick, SC, 6 mi away).",
    "ridbFacilityId": "232596",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/232596",
    "lat": 33.8361,
    "lng": -82.3386
  },
  {
    "id": 522,
    "name": "Modoc (Strom Thurmond Lake)",
    "state": "SC",
    "region": "Piedmont",
    "drive": 5.1,
    "hookup": "elec",
    "type": "nps",
    "season": "year",
    "price": "$",
    "rvmax": 48,
    "t": [
      [
        55,
        36
      ],
      [
        59,
        38
      ],
      [
        67,
        44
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
        89,
        68
      ],
      [
        92,
        72
      ],
      [
        91,
        71
      ],
      [
        86,
        65
      ],
      [
        76,
        55
      ],
      [
        66,
        44
      ],
      [
        58,
        38
      ]
    ],
    "acts": [
      "hike",
      "swim",
      "fish",
      "kayak",
      "boat",
      "bike",
      "bird"
    ],
    "notes": "Electric hookups on 66 of 70 inspected sites (some with water). Max RV ~48 ft. Modoc Campground is located on J. Strom Thurmond Lake, only five miles away from the Lake Thurmond Visitor Center and Dam. Camping at Modoc is ripe with many different opportunities for relaxation, skill-building, family bonding, and nature appreciation. The. Climate: NOAA 1991–2020 (Clarks Hill 1 W, SC, 4 mi away).",
    "ridbFacilityId": "232645",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/232645",
    "lat": 33.7192,
    "lng": -82.2242
  },
  {
    "id": 523,
    "name": "Springfield (Lake Hartwell)",
    "state": "SC",
    "region": "Foothills",
    "drive": 5.1,
    "hookup": "full",
    "type": "nps",
    "season": "year",
    "price": "$",
    "rvmax": 60,
    "t": [
      [
        53,
        33
      ],
      [
        57,
        36
      ],
      [
        65,
        42
      ],
      [
        73,
        49
      ],
      [
        81,
        58
      ],
      [
        87,
        67
      ],
      [
        90,
        70
      ],
      [
        89,
        70
      ],
      [
        83,
        63
      ],
      [
        73,
        51
      ],
      [
        63,
        41
      ],
      [
        55,
        36
      ]
    ],
    "acts": [
      "swim",
      "fish",
      "boat",
      "beach"
    ],
    "notes": "Full hookups (4 W/E/S, 79 electric of 79 sites). Max RV ~60 ft. Springfield Campground is one of Hartwell’s most popular camping destinations consisting of 60 acres of primarily Virginia pine and some mixed hardwoods. The area presently offers 1 gatehouse/entrance, 2 park attendant campsites, 79 public campsites with full. Climate: NOAA 1991–2020 (Anderson Co AP, SC, 7 mi away).",
    "ridbFacilityId": "232711",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/232711",
    "lat": 34.4464,
    "lng": -82.8217
  },
  {
    "id": 524,
    "name": "Rock Creek Rec Area",
    "state": "TN",
    "region": "Mountains",
    "drive": 4,
    "hookup": "elec",
    "type": "nps",
    "season": "year",
    "price": "$",
    "rvmax": 50,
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
    "acts": [],
    "notes": "Electric hookups on 31 of 34 inspected sites. Max RV ~50 ft. Rock Creek · Area is named for the small creek that runs alongside this recreation site. The facilities, creek-fed concrete pond and bathhouse were originally built by the Civilian Conservation Corps in the early 1930s. It is located just outside the town of. Climate: NOAA 1991–2020 (Erwin 1 W, TN, 4 mi away).",
    "ridbFacilityId": "267551",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/267551",
    "lat": 36.1377,
    "lng": -82.3476
  },
  {
    "id": 525,
    "name": "Blue Bend Rec Area",
    "state": "WV",
    "region": "Mountains",
    "drive": 3.2,
    "hookup": "elec",
    "type": "nps",
    "season": "year",
    "price": "$",
    "rvmax": 60,
    "t": [
      [
        39,
        20
      ],
      [
        43,
        22
      ],
      [
        52,
        28
      ],
      [
        64,
        38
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
        81,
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
        53,
        29
      ],
      [
        42,
        24
      ]
    ],
    "acts": [
      "hike",
      "swim",
      "fish",
      "trout"
    ],
    "notes": "Electric hookups on 3 of 23 inspected sites. Max RV ~60 ft. Blue Bend · Area is a quaint wooded area filled with plenty of hiking, picnicking and camping opportunities. Constructed in the 1930s by the Civilian Conservation Corps, the rustic wood tables and shelters appeal to many day and overnight visitors. The. Climate: NOAA 1991–2020 (Lewisburg 3 N, WV, 8 mi away).",
    "ridbFacilityId": "232008",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/232008",
    "lat": 37.9203,
    "lng": -80.2711
  },
  {
    "id": 526,
    "name": "Battle Run (Summersville Lake)",
    "state": "WV",
    "region": "Mountains",
    "drive": 3.9,
    "hookup": "elec",
    "type": "nps",
    "season": "year",
    "price": "$",
    "rvmax": 90,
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
      "boat",
      "bike",
      "trout"
    ],
    "notes": "Electric hookups on 110 of 117 inspected sites. Max RV ~90 ft. Battle Run Campground is conveniently located just south of Summersville, West Virginia, on the shores of the largest lake in the state. Superb water quality and sheer sandstone cliffs make Summersville Lake a popular destination for outdoor enthusiasts. ·. Climate: NOAA 1991–2020 (Summersville Lake, WV, 1 mi away).",
    "ridbFacilityId": "233422",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/233422",
    "lat": 38.2217,
    "lng": -80.9097
  },
  {
    "id": 527,
    "name": "Seneca Shadows (Seneca Rocks)",
    "state": "WV",
    "region": "Mountains",
    "drive": 4.1,
    "hookup": "elec",
    "type": "nps",
    "season": "year",
    "price": "$",
    "rvmax": 90,
    "t": [
      [
        43,
        22
      ],
      [
        47,
        23
      ],
      [
        55,
        30
      ],
      [
        67,
        38
      ],
      [
        74,
        48
      ],
      [
        81,
        55
      ],
      [
        84,
        59
      ],
      [
        83,
        58
      ],
      [
        77,
        51
      ],
      [
        68,
        41
      ],
      [
        56,
        32
      ],
      [
        46,
        25
      ]
    ],
    "acts": [
      "hike",
      "fish"
    ],
    "notes": "Electric hookups on 13 of 81 inspected sites. Max RV ~90 ft. The Seneca Shadows Campground overlooks Seneca Rocks and is surrounded by mountains on both the east and west. Hiking and nature study at Seneca Rocks are just a couple of the popular activities in the area. The North Fork South Branch Potomac River is. Climate: NOAA 1991–2020 (Franklin 2 NE, WV, 11 mi away).",
    "ridbFacilityId": "232095",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/232095",
    "lat": 38.8222,
    "lng": -79.3872
  },
  {
    "id": 528,
    "name": "Trout Pond Rec Area",
    "state": "WV",
    "region": "Mountains",
    "drive": 4.2,
    "hookup": "elec",
    "type": "nps",
    "season": "year",
    "price": "$",
    "rvmax": 99,
    "t": [
      [
        41,
        19
      ],
      [
        44,
        20
      ],
      [
        51,
        26
      ],
      [
        64,
        37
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
        84,
        58
      ],
      [
        82,
        57
      ],
      [
        76,
        50
      ],
      [
        65,
        39
      ],
      [
        55,
        30
      ],
      [
        45,
        23
      ]
    ],
    "acts": [
      "hike",
      "swim",
      "fish",
      "boat",
      "beach",
      "trout"
    ],
    "notes": "Electric hookups on 11 of 52 inspected sites. Max RV ~99 ft. Trout Pond · Area boasts two bodies of water, Rock Cliff Lake and Trout Pond. Relax on a sandy mountain beach or fish for stocked trout while relaxing along the cool waters of Rock Cliff Lake. Trout Pond, home to native Brook trout, is the only natural lake. Climate: NOAA 1991–2020 (Lost Rvr, WV, 3 mi away).",
    "ridbFacilityId": "232162",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/232162",
    "lat": 38.9528,
    "lng": -78.7347
  },
  {
    "id": 529,
    "name": "Gerald Freeman (Sutton Lake)",
    "state": "WV",
    "region": "Mountains",
    "drive": 4.3,
    "hookup": "full",
    "type": "nps",
    "season": "year",
    "price": "$",
    "rvmax": 75,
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
      "swim",
      "fish",
      "boat",
      "bike",
      "bird",
      "trout"
    ],
    "notes": "Full hookups (34 W/E/S, 109 electric of 156 sites). Max RV ~75 ft. Gerald Freeman Camp is nestled in the headwaters of Sutton Lake in central West Virginia, 70 miles north of Charleston. The area provides a wide variety of recreational activities, including boating, swimming, fishing and hiking. · Anglers find plentiful. Climate: NOAA 1991–2020 (Sutton Lake, WV, 8 mi away).",
    "ridbFacilityId": "233678",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/233678",
    "lat": 38.68,
    "lng": -80.5469
  },
  {
    "id": 530,
    "name": "Stuart Rec Area",
    "state": "WV",
    "region": "Mountains",
    "drive": 4.3,
    "hookup": "elec",
    "type": "nps",
    "season": "year",
    "price": "$",
    "rvmax": 99,
    "t": [
      [
        42,
        20
      ],
      [
        45,
        22
      ],
      [
        54,
        29
      ],
      [
        66,
        37
      ],
      [
        73,
        47
      ],
      [
        80,
        56
      ],
      [
        83,
        60
      ],
      [
        82,
        58
      ],
      [
        77,
        52
      ],
      [
        66,
        39
      ],
      [
        55,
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
      "trout"
    ],
    "notes": "Electric hookups on 26 of 50 inspected sites. Max RV ~99 ft. The Stuart Campground and · Area is set in a mixed forest along the banks of the Shavers Fork River. The river provides excellent fishing and is regularly stocked with trout. Hiking trails lead to outstanding overlooks, local caves and Blackwater Falls. It is. Climate: NOAA 1991–2020 (Elkins Randolph Co AP, WV, 5 mi away).",
    "ridbFacilityId": "232007",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/232007",
    "lat": 38.9175,
    "lng": -79.7711
  },
  {
    "id": 531,
    "name": "Bulltown (Burnsville Lake)",
    "state": "WV",
    "region": "Mountains",
    "drive": 4.4,
    "hookup": "full",
    "type": "nps",
    "season": "year",
    "price": "$",
    "rvmax": 98,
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
    "notes": "Full hookups (131 W/E/S, 200 electric of 200 sites). Max RV ~98 ft. Head to Bulltown Campground to experience the scenery and historic significance of this central West Virginia region. The large campground is on the edge of Burnsville Lake, just beside the Bulltown Historic Area. This spot occupies the site of a Civil War. Climate: NOAA 1991–2020 (Sutton Lake, WV, 11 mi away).",
    "ridbFacilityId": "233443",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/233443",
    "lat": 38.7917,
    "lng": -80.5664
  },
  {
    "id": 532,
    "name": "Horseshoe Rec Area",
    "state": "WV",
    "region": "Mountains",
    "drive": 4.6,
    "hookup": "elec",
    "type": "nps",
    "season": "year",
    "price": "$",
    "rvmax": 35,
    "t": [
      [
        39,
        22
      ],
      [
        43,
        24
      ],
      [
        52,
        31
      ],
      [
        64,
        40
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
        83,
        63
      ],
      [
        82,
        62
      ],
      [
        76,
        55
      ],
      [
        65,
        43
      ],
      [
        53,
        33
      ],
      [
        43,
        27
      ]
    ],
    "acts": [
      "hike",
      "fish",
      "bird",
      "horse"
    ],
    "notes": "Electric hookups on 6 of 16 inspected sites. Max RV ~35 ft. Horseshoe · Area is located in north-central West Virginia, 7 miles from the town of St. George. The campground is tucked in a valley along Horseshoe Run, providing excellent opportunities for fishing, wildlife viewing, and relaxing beside the creek in the. Climate: NOAA 1991–2020 (Parsons 3 SE, WV, 8 mi away).",
    "ridbFacilityId": "232006",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/232006",
    "lat": 39.1803,
    "lng": -79.6006
  },
  {
    "id": 533,
    "name": "East Fork Campground",
    "state": "WV",
    "region": "Mountains",
    "drive": 4.9,
    "hookup": "elec",
    "type": "nps",
    "season": "year",
    "price": "$",
    "rvmax": 80,
    "t": [
      [
        43,
        26
      ],
      [
        47,
        28
      ],
      [
        56,
        34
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
        81,
        61
      ],
      [
        84,
        65
      ],
      [
        83,
        63
      ],
      [
        78,
        57
      ],
      [
        66,
        45
      ],
      [
        56,
        36
      ],
      [
        46,
        30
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
    "notes": "Electric hookups on 158 of 168 inspected sites (some with water). Max RV ~80 ft. East Fork Campground is located on the shores of East Lynn Lake on the East Fork of Twelvepole Creek, near East Lynn, WV. Visitors come to East Fork for camping, boating, water-skiing, fishing, hiking, hunting and picnicking. · East Lynn Lake stretches 12. Climate: NOAA 1991–2020 (Dunlow 1 SW, WV, 11 mi away).",
    "ridbFacilityId": "233493",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/233493",
    "lat": 38.0932,
    "lng": -82.319
  },
  {
    "id": 534,
    "name": "Robert W. Craig Campground",
    "state": "WV",
    "region": "Mountains",
    "drive": 4.9,
    "hookup": "elec",
    "type": "nps",
    "season": "year",
    "price": "$",
    "rvmax": 72,
    "t": [
      [
        40,
        21
      ],
      [
        44,
        22
      ],
      [
        53,
        28
      ],
      [
        67,
        37
      ],
      [
        76,
        47
      ],
      [
        84,
        56
      ],
      [
        89,
        61
      ],
      [
        87,
        59
      ],
      [
        80,
        52
      ],
      [
        67,
        40
      ],
      [
        54,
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
      "fish",
      "boat",
      "horse"
    ],
    "notes": "Electric hookups on 68 of 69 inspected sites. Max RV ~72 ft. The Robert W. Craig Campground is located off West Virginia State Highway Route 46, five miles from Elk Garden, West Virginia. The campground is located very close to Jennings Randolph Lake which provides many recreational opportunities including boating. Climate: NOAA 1991–2020 (Keyser 2 SSW, WV, 6 mi away).",
    "ridbFacilityId": "233604",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/233604",
    "lat": 39.4168,
    "lng": -79.1161
  },
  {
    "id": 535,
    "name": "Watsadler (Lake Hartwell)",
    "state": "GA",
    "region": "Foothills",
    "drive": 5.2,
    "hookup": "elec",
    "type": "nps",
    "season": "year",
    "price": "$",
    "rvmax": 50,
    "t": [
      [
        53,
        32
      ],
      [
        57,
        35
      ],
      [
        64,
        40
      ],
      [
        73,
        48
      ],
      [
        81,
        58
      ],
      [
        88,
        66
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
        83,
        63
      ],
      [
        74,
        51
      ],
      [
        64,
        40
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
    "notes": "Electric hookups on 49 of 49 inspected sites (some with water). Max RV ~50 ft. Watsadler Campground is a 36 acre site consisting of a relatively dense cover of pine and mixed hardwoods. The area is open year-round and is one of Hartwell’s most popular camping destinations. The site presently offers camping and boat launching facilities. Climate: NOAA 1991–2020 (Hartwell DAM, GA, 0 mi away).",
    "ridbFacilityId": "232735",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/232735",
    "lat": 34.3439,
    "lng": -82.8414
  },
  {
    "id": 536,
    "name": "Willis Knob Horse Camp",
    "state": "GA",
    "region": "Mountains",
    "drive": 5.3,
    "hookup": "elec",
    "type": "nps",
    "season": "year",
    "price": "$",
    "rvmax": 60,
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
        61,
        38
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
        82,
        62
      ],
      [
        85,
        65
      ],
      [
        84,
        64
      ],
      [
        79,
        58
      ],
      [
        70,
        47
      ],
      [
        61,
        38
      ],
      [
        53,
        32
      ]
    ],
    "acts": [
      "hike",
      "fish",
      "horse"
    ],
    "notes": "Electric hookups on 5 of 8 inspected sites (some with water). Max RV ~60 ft. Located in the northern Georgia mountains, far from civilization, Willis Knob Horse Campground is one of the Chattahoochee-Oconee National Forests most beloved horse-lover hideaways. The campground features equestrian camping, riding and hiking trails and. Climate: NOAA 1991–2020 (Long Creek, SC, 9 mi away).",
    "ridbFacilityId": "234374",
    "bookingUrl": "https://www.recreation.gov/camping/campgrounds/234374",
    "lat": 34.8994,
    "lng": -83.2225
  }
];
