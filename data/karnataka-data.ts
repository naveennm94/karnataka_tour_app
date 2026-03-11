export interface TouristPlace {
  id: string;
  name: string;
  description: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  category: string;
  bestTimeToVisit: string;
  entryFee?: string;
  timing?: string;
}

export interface District {
  id: string;
  name: string;
  famousPlaces: TouristPlace[];
}

export const karnatakaDistricts: District[] = [
  {
    id: "bangalore",
    name: "Bengaluru",
    famousPlaces: [
      {
        id: "lalbagh",
        name: "Lalbagh Botanical Garden",
        description: "A 240-acre botanical garden with rare plants and a glasshouse modeled on London's Crystal Palace.",
        coordinates: { lat: 12.9508, lng: 77.5849 },
        category: "Garden",
        bestTimeToVisit: "October to February",
        entryFee: "₹30 for adults",
        timing: "6:00 AM - 7:00 PM"
      },
      {
        id: "bangalore-palace",
        name: "Bangalore Palace",
        description: "A magnificent palace built in Tudor-style architecture, surrounded by beautiful gardens.",
        coordinates: { lat: 12.9965, lng: 77.5960 },
        category: "Historical Monument",
        bestTimeToVisit: "September to March",
        entryFee: "₹230 for adults",
        timing: "10:00 AM - 5:30 PM"
      },
      {
        id: "cubbon-park",
        name: "Cubbon Park",
        description: "A sprawling 300-acre park with lush greenery, walking trails, and historical buildings.",
        coordinates: { lat: 12.9762, lng: 77.5935 },
        category: "Park",
        bestTimeToVisit: "November to February",
        entryFee: "Free",
        timing: "6:00 AM - 6:00 PM"
      },
      {
        id: "vidhana-soudha",
        name: "Vidhana Soudha",
        description: "The seat of the state legislature, an impressive building in Neo-Dravidian architecture.",
        coordinates: { lat: 12.9797, lng: 77.5907 },
        category: "Government Building",
        bestTimeToVisit: "October to March",
        entryFee: "Free",
        timing: "9:00 AM - 5:30 PM"
      }
    ]
  },
  {
    id: "mysuru",
    name: "Mysuru",
    famousPlaces: [
      {
        id: "mysore-palace",
        name: "Mysore Palace",
        description: "A magnificent palace and former royal residence, one of India's most visited monuments.",
        coordinates: { lat: 12.3051, lng: 76.6547 },
        category: "Palace",
        bestTimeToVisit: "October to February",
        entryFee: "₹70 for adults",
        timing: "10:00 AM - 5:30 PM"
      },
      {
        id: "brindavan-gardens",
        name: "Brindavan Gardens",
        description: "Beautiful terraced gardens with musical fountains, located behind the Krishnarajasagara Dam.",
        coordinates: { lat: 12.4259, lng: 76.7064 },
        category: "Garden",
        bestTimeToVisit: "September to March",
        entryFee: "₹15 for adults",
        timing: "6:00 AM - 8:00 PM"
      },
      {
        id: "chamundi-hills",
        name: "Chamundi Hills",
        description: "Sacred hills with a temple dedicated to Goddess Chamundeshwari, offering panoramic views.",
        coordinates: { lat: 12.2774, lng: 76.6581 },
        category: "Religious Site",
        bestTimeToVisit: "October to March",
        entryFee: "Free",
        timing: "7:30 AM - 9:00 PM"
      }
    ]
  },
  {
    id: "hampi",
    name: "Ballari (Hampi)",
    famousPlaces: [
      {
        id: "virupaksha-temple",
        name: "Virupaksha Temple",
        description: "UNESCO World Heritage Site, dedicated to Lord Shiva, part of the Group of Monuments at Hampi.",
        coordinates: { lat: 15.3353, lng: 76.4620 },
        category: "Religious Site",
        bestTimeToVisit: "October to February",
        entryFee: "Free",
        timing: "6:00 AM - 9:00 PM"
      },
      {
        id: "vijaya-vittala-temple",
        name: "Vijaya Vittala Temple",
        description: "Famous for its stone chariot and musical pillars, an architectural marvel of the Vijayanagara Empire.",
        coordinates: { lat: 15.3228, lng: 76.4601 },
        category: "Religious Site",
        bestTimeToVisit: "November to February",
        entryFee: "₹40 for foreigners",
        timing: "8:30 AM - 5:00 PM"
      },
      {
        id: "lotus-mahal",
        name: "Lotus Mahal",
        description: "A beautiful two-storied structure with Indo-Islamic architecture, part of the Zenana enclosure.",
        coordinates: { lat: 15.3265, lng: 76.4598 },
        category: "Historical Monument",
        bestTimeToVisit: "October to March",
        entryFee: "Included in Hampi entry fee",
        timing: "8:00 AM - 6:00 PM"
      }
    ]
  },
  {
    id: "coorg",
    name: "Kodagu (Coorg)",
    famousPlaces: [
      {
        id: "abbey-falls",
        name: "Abbey Falls",
        description: "A stunning waterfall nestled in coffee plantations, offering a picturesque view.",
        coordinates: { lat: 12.4219, lng: 75.7187 },
        category: "Waterfall",
        bestTimeToVisit: "July to October",
        entryFee: "₹15 for adults",
        timing: "9:00 AM - 5:00 PM"
      },
      {
        id: "dubare-elephant-camp",
        name: "Dubare Elephant Camp",
        description: "A unique elephant training camp where visitors can interact with and learn about elephants.",
        coordinates: { lat: 12.4594, lng: 75.9042 },
        category: "Wildlife",
        bestTimeToVisit: "September to May",
        entryFee: "₹150 for adults",
        timing: "8:30 AM - 11:30 AM, 4:30 PM - 5:30 PM"
      },
      {
        id: "talacauvery",
        name: "Talacauvery",
        description: "The origin of the River Cauvery, a sacred pilgrimage site located in the Brahmagiri hills.",
        coordinates: { lat: 12.3867, lng: 75.5139 },
        category: "Religious Site",
        bestTimeToVisit: "October to May",
        entryFee: "Free",
        timing: "6:00 AM - 8:00 PM"
      }
    ]
  },
  {
    id: "chikmagalur",
    name: "Chikmagalur",
    famousPlaces: [
      {
        id: "mullayanagiri",
        name: "Mullayanagiri Peak",
        description: "Highest peak in Karnataka, offering breathtaking views and trekking opportunities.",
        coordinates: { lat: 13.2396, lng: 75.7254 },
        category: "Hill Station",
        bestTimeToVisit: "September to March",
        entryFee: "Free",
        timing: "6:00 AM - 6:00 PM"
      },
      {
        id: "baba-budangiri",
        name: "Baba Budangiri",
        description: "Sacred mountain range with both Hindu and Muslim religious significance.",
        coordinates: { lat: 13.2157, lng: 75.7428 },
        category: "Religious Site",
        bestTimeToVisit: "October to March",
        entryFee: "Free",
        timing: "6:00 AM - 6:00 PM"
      },
      {
        id: "coffee-museum",
        name: "Coffee Museum",
        description: "Learn about the history and process of coffee cultivation in the coffee land of India.",
        coordinates: { lat: 13.3286, lng: 75.7770 },
        category: "Museum",
        bestTimeToVisit: "Throughout the year",
        entryFee: "Free",
        timing: "10:00 AM - 5:00 PM"
      }
    ]
  },
  {
    id: "gokarna",
    name: "Uttara Kannada (Gokarna)",
    famousPlaces: [
      {
        id: "om-beach",
        name: "Om Beach",
        description: "Beautiful beach named for its naturally occurring 'Om' shape, popular for water sports.",
        coordinates: { lat: 14.5432, lng: 74.3179 },
        category: "Beach",
        bestTimeToVisit: "October to March",
        entryFee: "Free",
        timing: "Throughout the day"
      },
      {
        id: "mahabaleshwar-temple",
        name: "Mahabaleshwar Temple",
        description: "Ancient Shiva temple with the Atmalinga, one of the most sacred Shiva sites in India.",
        coordinates: { lat: 14.5459, lng: 74.3159 },
        category: "Religious Site",
        bestTimeToVisit: "October to March",
        entryFee: "Free",
        timing: "6:00 AM - 12:30 PM, 5:00 PM - 8:30 PM"
      },
      {
        id: "kudle-beach",
        name: "Kudle Beach",
        description: "Semi-crescent shaped beach perfect for relaxation and watching sunsets.",
        coordinates: { lat: 14.5408, lng: 74.3146 },
        category: "Beach",
        bestTimeToVisit: "November to February",
        entryFee: "Free",
        timing: "Throughout the day"
      }
    ]
  },
  {
    id: "badami",
    name: "Bagalkot (Badami)",
    famousPlaces: [
      {
        id: "badami-cave-temples",
        name: "Badami Cave Temples",
        description: "Rock-cut cave temples dating back to the 6th century, showcasing amazing Indian rock-cut architecture.",
        coordinates: { lat: 15.9150, lng: 75.6773 },
        category: "Religious Site",
        bestTimeToVisit: "October to March",
        entryFee: "₹25 for Indians",
        timing: "9:00 AM - 5:30 PM"
      },
      {
        id: "bhoothanatha-temples",
        name: "Bhoothanatha Temples",
        description: "Ancient temples dedicated to Lord Shiva, set beside Agastya Lake with stunning views.",
        coordinates: { lat: 15.9125, lng: 75.6792 },
        category: "Religious Site",
        bestTimeToVisit: "October to March",
        entryFee: "Free",
        timing: "9:00 AM - 6:00 PM"
      }
    ]
  },
  {
    id: "bijapur",
    name: "Vijayapura (Bijapur)",
    famousPlaces: [
      {
        id: "gol-gumbaz",
        name: "Gol Gumbaz",
        description: "Mausoleum of Muhammad Adil Shah with the world's second largest dome, famous for its whispering gallery.",
        coordinates: { lat: 16.8316, lng: 75.7236 },
        category: "Historical Monument",
        bestTimeToVisit: "October to March",
        entryFee: "₹20 for Indians",
        timing: "10:00 AM - 5:00 PM"
      },
      {
        id: "ibrahim-rauza",
        name: "Ibrahim Rauza",
        description: "Beautiful tomb and mosque complex, considered the inspiration for the Taj Mahal.",
        coordinates: { lat: 16.8298, lng: 75.7219 },
        category: "Historical Monument",
        bestTimeToVisit: "October to March",
        entryFee: "₹10 for Indians",
        timing: "10:00 AM - 5:00 PM"
      }
    ]
  },
  {
    id: "dharwad",
    name: "Dharwad",
    famousPlaces: [
      {
        id: "university-agricultural-sciences",
        name: "University of Agricultural Sciences",
        description: "Premier agricultural university with beautiful campus and research facilities.",
        coordinates: { lat: 15.4609, lng: 75.0077 },
        category: "Educational Institution",
        bestTimeToVisit: "Throughout the year",
        entryFee: "Free",
        timing: "9:00 AM - 5:00 PM"
      },
      {
        id: "sidharoodha-math",
        name: "Siddharoodha Math",
        description: "Ancient ashram dedicated to Siddharoodha Swami, a spiritual center in Dharwad.",
        coordinates: { lat: 15.4590, lng: 75.0070 },
        category: "Religious Site",
        bestTimeToVisit: "Throughout the year",
        entryFee: "Free",
        timing: "6:00 AM - 8:00 PM"
      }
    ]
  },
  {
    id: "hubli",
    name: "Hubballi-Dharwad",
    famousPlaces: [
      {
        id: "chandramouleshwara-temple",
        name: "Chandramouleshwara Temple",
        description: "Ancient Shiva temple with beautiful architecture, dating back to the Chalukya period.",
        coordinates: { lat: 15.3647, lng: 75.1240 },
        category: "Religious Site",
        bestTimeToVisit: "October to March",
        entryFee: "Free",
        timing: "6:00 AM - 8:00 PM"
      },
      {
        id: "nrupatunga-betta",
        name: "Nrupatunga Betta",
        description: "Scenic hill offering panoramic views of Hubballi city and surrounding areas.",
        coordinates: { lat: 15.3647, lng: 75.1240 },
        category: "Hill Station",
        bestTimeToVisit: "October to March",
        entryFee: "Free",
        timing: "6:00 AM - 6:00 PM"
      }
    ]
  },
  {
    id: "kalaburagi",
    name: "Kalaburagi (Gulbarga)",
    famousPlaces: [
      {
        id: "gulbarga-fort",
        name: "Gulbarga Fort",
        description: "Historical fort with ancient mosques and palaces, showcasing Indo-Islamic architecture.",
        coordinates: { lat: 17.3350, lng: 76.8310 },
        category: "Historical Monument",
        bestTimeToVisit: "October to March",
        entryFee: "₹15 for Indians",
        timing: "9:00 AM - 5:00 PM"
      },
      {
        id: "khwaja-bandanawaz-dargah",
        name: "Khwaja Bande Nawaz Dargah",
        description: "Sufi shrine of Khwaja Bande Nawaz, a major pilgrimage center for Muslims.",
        coordinates: { lat: 17.3387, lng: 76.8330 },
        category: "Religious Site",
        bestTimeToVisit: "Throughout the year",
        entryFee: "Free",
        timing: "5:00 AM - 10:00 PM"
      }
    ]
  },
  {
    id: "belagavi",
    name: "Belagavi (Belgaum)",
    famousPlaces: [
      {
        id: "belgaum-fort",
        name: "Belgaum Fort",
        description: "Historic fort with ancient temples and mosques, built by the Yadava dynasty.",
        coordinates: { lat: 15.8497, lng: 74.4977 },
        category: "Historical Monument",
        bestTimeToVisit: "October to March",
        entryFee: "Free",
        timing: "9:00 AM - 6:00 PM"
      },
      {
        id: "kapileshwar-temple",
        name: "Kapileshwar Temple",
        description: "Ancient Shiva temple with beautiful architecture and spiritual significance.",
        coordinates: { lat: 15.8497, lng: 74.4977 },
        category: "Religious Site",
        bestTimeToVisit: "Throughout the year",
        entryFee: "Free",
        timing: "6:00 AM - 8:00 PM"
      }
    ]
  },
  {
    id: "mangaluru",
    name: "Mangaluru (Mangalore)",
    famousPlaces: [
      {
        id: "panambur-beach",
        name: "Panambur Beach",
        description: "Beautiful beach with golden sand, perfect for water sports and sunset views.",
        coordinates: { lat: 12.9423, lng: 74.7973 },
        category: "Beach",
        bestTimeToVisit: "October to March",
        entryFee: "Free",
        timing: "Throughout the day"
      },
      {
        id: "kadri-manjunatha-temple",
        name: "Kadri Manjunatha Temple",
        description: "Ancient temple dedicated to Lord Manjunatha, with natural spring tanks.",
        coordinates: { lat: 12.8721, lng: 74.8460 },
        category: "Religious Site",
        bestTimeToVisit: "Throughout the year",
        entryFee: "Free",
        timing: "6:00 AM - 8:00 PM"
      },
      {
        id: "st-marys-island",
        name: "St. Mary's Island",
        description: "Group of four islands with unique hexagonal basaltic rock formations.",
        coordinates: { lat: 13.3998, lng: 74.7061 },
        category: "Island",
        bestTimeToVisit: "October to March",
        entryFee: "₹300 for boat ride",
        timing: "9:00 AM - 5:00 PM"
      }
    ]
  },
  {
    id: "udupi",
    name: "Udupi",
    famousPlaces: [
      {
        id: "krishna-temple",
        name: "Udupi Krishna Temple",
        description: "Famous Hindu temple dedicated to Lord Krishna, known for its unique worship style.",
        coordinates: { lat: 13.3409, lng: 74.7421 },
        category: "Religious Site",
        bestTimeToVisit: "Throughout the year",
        entryFee: "Free",
        timing: "5:00 AM - 9:00 PM"
      },
      {
        id: "malpe-beach",
        name: "Malpe Beach",
        description: "Scenic beach with golden sand and clear waters, perfect for relaxation.",
        coordinates: { lat: 13.3547, lng: 74.7041 },
        category: "Beach",
        bestTimeToVisit: "October to March",
        entryFee: "Free",
        timing: "Throughout the day"
      }
    ]
  },
  {
    id: "chitradurga",
    name: "Chitradurga",
    famousPlaces: [
      {
        id: "chitradurga-fort",
        name: "Chitradurga Fort",
        description: "Massive fort built on a hill, known for its military architecture and water reservoirs.",
        coordinates: { lat: 14.2341, lng: 76.3983 },
        category: "Historical Monument",
        bestTimeToVisit: "October to March",
        entryFee: "₹20 for Indians",
        timing: "10:00 AM - 5:30 PM"
      },
      {
        id: "chandravalli-caves",
        name: "Chandravalli Caves",
        description: "Ancient caves with prehistoric paintings and Buddhist relics.",
        coordinates: { lat: 14.2027, lng: 76.4019 },
        category: "Historical Site",
        bestTimeToVisit: "October to March",
        entryFee: "Free",
        timing: "9:00 AM - 5:00 PM"
      }
    ]
  },
  {
    id: "shivamogga",
    name: "Shivamogga (Shimoga)",
    famousPlaces: [
      {
        id: "jog-falls",
        name: "Jog Falls",
        description: "Second highest plunge waterfall in India, created by Sharavathi River.",
        coordinates: { lat: 14.2039, lng: 74.8120 },
        category: "Waterfall",
        bestTimeToVisit: "August to December",
        entryFee: "Free",
        timing: "6:00 AM - 6:00 PM"
      },
      {
        id: "tyavarekoppa-lion-safari",
        name: "Tyavarekoppa Lion Safari",
        description: "Wildlife sanctuary offering safari tours to see lions in their natural habitat.",
        coordinates: { lat: 14.2742, lng: 74.8473 },
        category: "Wildlife",
        bestTimeToVisit: "October to March",
        entryFee: "₹100 for adults",
        timing: "10:00 AM - 5:00 PM"
      }
    ]
  },
  {
    id: "tumakuru",
    name: "Tumakuru (Tumkur)",
    famousPlaces: [
      {
        id: "siddaganga-mutt",
        name: "Siddaganga Mutt",
        description: "Ancient ashram and educational institution, spiritual center for Shaivism.",
        coordinates: { lat: 13.3406, lng: 77.2670 },
        category: "Religious Site",
        bestTimeToVisit: "Throughout the year",
        entryFee: "Free",
        timing: "5:00 AM - 9:00 PM"
      },
      {
        id: "devarayanadurga",
        name: "Devarayanadurga",
        description: "Hill station with ancient temples and trekking opportunities.",
        coordinates: { lat: 13.2069, lng: 77.2141 },
        category: "Hill Station",
        bestTimeToVisit: "October to March",
        entryFee: "Free",
        timing: "6:00 AM - 6:00 PM"
      }
    ]
  },
  {
    id: "raichur",
    name: "Raichur",
    famousPlaces: [
      {
        id: "raichur-fort",
        name: "Raichur Fort",
        description: "Historic fort with Persian and Arabic inscriptions, overlooking the Krishna River.",
        coordinates: { lat: 16.2076, lng: 77.3523 },
        category: "Historical Monument",
        bestTimeToVisit: "October to March",
        entryFee: "Free",
        timing: "9:00 AM - 6:00 PM"
      },
      {
        id: "ekminar-mosque",
        name: "Ekminar Mosque",
        description: "Ancient mosque with unique architecture, dating back to the 17th century.",
        coordinates: { lat: 16.2076, lng: 77.3523 },
        category: "Religious Site",
        bestTimeToVisit: "Throughout the year",
        entryFee: "Free",
        timing: "5:00 AM - 9:00 PM"
      }
    ]
  },
  {
    id: "bellary",
    name: "Ballari",
    famousPlaces: [
      {
        id: "kumbara-gudda",
        name: "Kumbara Gudda",
        description: "Scenic hill with ancient rock paintings and panoramic views of the city.",
        coordinates: { lat: 15.1394, lng: 76.9214 },
        category: "Hill Station",
        bestTimeToVisit: "October to March",
        entryFee: "Free",
        timing: "6:00 AM - 6:00 PM"
      },
      {
        id: "ballari-fort",
        name: "Ballari Fort",
        description: "Historic fort built on a monolithic rock, offering stunning views.",
        coordinates: { lat: 15.1394, lng: 76.9214 },
        category: "Historical Monument",
        bestTimeToVisit: "October to March",
        entryFee: "Free",
        timing: "9:00 AM - 6:00 PM"
      }
    ]
  },
  {
    id: "bidar",
    name: "Bidar",
    famousPlaces: [
      {
        id: "bidar-fort",
        name: "Bidar Fort",
        description: "15th-century fort with impressive architecture and historical significance.",
        coordinates: { lat: 17.9135, lng: 77.5170 },
        category: "Historical Monument",
        bestTimeToVisit: "October to March",
        entryFee: "₹25 for Indians",
        timing: "9:00 AM - 5:30 PM"
      },
      {
        id: "bahmani-tombs",
        name: "Bahmani Tombs",
        description: "Ancient tombs of Bahmani rulers with unique Indo-Islamic architecture.",
        coordinates: { lat: 17.9135, lng: 77.5170 },
        category: "Historical Monument",
        bestTimeToVisit: "October to March",
        entryFee: "₹15 for Indians",
        timing: "9:00 AM - 5:00 PM"
      }
    ]
  },
  {
    id: "mandya",
    name: "Mandya",
    famousPlaces: [
      {
        id: "krishnaraja-sagar-dam",
        name: "Krishnaraja Sagar Dam",
        description: "Massive dam across the Cauvery River, famous for Brindavan Gardens.",
        coordinates: { lat: 12.4259, lng: 76.7064 },
        category: "Dam",
        bestTimeToVisit: "Throughout the year",
        entryFee: "Free",
        timing: "6:00 AM - 6:00 PM"
      },
      {
        id: "ranganathittu-bird-sanctuary",
        name: "Ranganathittu Bird Sanctuary",
        description: "Bird sanctuary on the banks of Cauvery River, home to migratory birds.",
        coordinates: { lat: 12.4244, lng: 76.6950 },
        category: "Wildlife",
        bestTimeToVisit: "December to February",
        entryFee: "₹50 for adults",
        timing: "9:00 AM - 6:00 PM"
      }
    ]
  },
  {
    id: "hassan",
    name: "Hassan",
    famousPlaces: [
      {
        id: "belur-temple",
        name: "Belur Temple",
        description: "Ancient Hoysala temple with intricate carvings and architecture.",
        coordinates: { lat: 13.1693, lng: 75.8666 },
        category: "Religious Site",
        bestTimeToVisit: "October to March",
        entryFee: "Free",
        timing: "7:30 AM - 9:00 PM"
      },
      {
        id: "halebidu-temple",
        name: "Halebidu Temple",
        description: "12th-century Hoysala temple complex with magnificent sculptures.",
        coordinates: { lat: 13.2140, lng: 75.9926 },
        category: "Religious Site",
        bestTimeToVisit: "October to March",
        entryFee: "Free",
        timing: "6:30 AM - 9:00 PM"
      },
      {
        id: "sharavanabelagola",
        name: "Shravanabelagola",
        description: "Jain pilgrimage site with the world's tallest monolithic statue.",
        coordinates: { lat: 12.8643, lng: 76.4887 },
        category: "Religious Site",
        bestTimeToVisit: "October to March",
        entryFee: "Free",
        timing: "8:00 AM - 6:00 PM"
      }
    ]
  },
  {
    id: "dakshina-kannada",
    name: "Dakshina Kannada",
    famousPlaces: [
      {
        id: "dharmasthala",
        name: "Dharmasthala",
        description: "Sacred pilgrimage site dedicated to Lord Manjunatha, known for charity work.",
        coordinates: { lat: 12.9539, lng: 75.3856 },
        category: "Religious Site",
        bestTimeToVisit: "Throughout the year",
        entryFee: "Free",
        timing: "6:30 AM - 2:00 PM, 5:00 PM - 9:00 PM"
      },
      {
        id: "kukke-subramanya",
        name: "Kukke Subramanya",
        description: "Ancient temple dedicated to Lord Subramanya, located in the Western Ghats.",
        coordinates: { lat: 12.6583, lng: 75.6064 },
        category: "Religious Site",
        bestTimeToVisit: "Throughout the year",
        entryFee: "Free",
        timing: "6:30 AM - 9:00 PM"
      }
    ]
  },
  {
    id: "uttara-kannada",
    name: "Uttara Kannada",
    famousPlaces: [
      {
        id: "yana-rocks",
        name: "Yana Rocks",
        description: "Unique rock formations in the Western Ghats, popular for trekking.",
        coordinates: { lat: 14.5167, lng: 74.5167 },
        category: "Natural Formation",
        bestTimeToVisit: "October to March",
        entryFee: "Free",
        timing: "6:00 AM - 6:00 PM"
      },
      {
        id: "murudeshwar",
        name: "Murudeshwar",
        description: "Coastal town with a massive Shiva statue and beautiful beach.",
        coordinates: { lat: 14.0940, lng: 74.4840 },
        category: "Religious Site",
        bestTimeToVisit: "October to March",
        entryFee: "Free",
        timing: "6:00 AM - 9:00 PM"
      }
    ]
  },
  {
    id: "udupi",
    name: "Udupi",
    famousPlaces: [
      {
        id: "krishna-temple",
        name: "Udupi Krishna Temple",
        description: "Famous Hindu temple dedicated to Lord Krishna, known for its unique worship style.",
        coordinates: { lat: 13.3409, lng: 74.7421 },
        category: "Religious Site",
        bestTimeToVisit: "Throughout the year",
        entryFee: "Free",
        timing: "5:00 AM - 9:00 PM"
      },
      {
        id: "malpe-beach",
        name: "Malpe Beach",
        description: "Scenic beach with golden sand and clear waters, perfect for relaxation.",
        coordinates: { lat: 13.3547, lng: 74.7041 },
        category: "Beach",
        bestTimeToVisit: "October to March",
        entryFee: "Free",
        timing: "Throughout the day"
      }
    ]
  },
  {
    id: "chikballapur",
    name: "Chikballapur",
    famousPlaces: [
      {
        id: "nandi-hills",
        name: "Nandi Hills",
        description: "Ancient hill fortress with stunning sunrise views and historical significance.",
        coordinates: { lat: 13.3760, lng: 77.6831 },
        category: "Hill Station",
        bestTimeToVisit: "September to March",
        entryFee: "₹100 for adults",
        timing: "6:00 AM - 10:00 PM"
      },
      {
        id: "bhoga-nandeeshwara-temple",
        name: "Bhoga Nandeeshwara Temple",
        description: "Ancient temple dedicated to Lord Shiva, showcasing Dravidian architecture.",
        coordinates: { lat: 13.3406, lng: 77.6741 },
        category: "Religious Site",
        bestTimeToVisit: "Throughout the year",
        entryFee: "Free",
        timing: "6:00 AM - 8:00 PM"
      }
    ]
  },
  {
    id: "kolar",
    name: "Kolar",
    famousPlaces: [
      {
        id: "kolar-gold-fields",
        name: "Kolar Gold Fields",
        description: "Historic gold mining area with colonial architecture and mining history.",
        coordinates: { lat: 12.9755, lng: 78.2771 },
        category: "Historical Site",
        bestTimeToVisit: "October to March",
        entryFee: "Free",
        timing: "Throughout the day"
      },
      {
        id: "antharagange",
        name: "Antharagange",
        description: "Hill with volcanic rock formations and caves, popular for trekking.",
        coordinates: { lat: 13.1167, lng: 78.1667 },
        category: "Hill Station",
        bestTimeToVisit: "October to March",
        entryFee: "Free",
        timing: "6:00 AM - 6:00 PM"
      }
    ]
  },
  {
    id: "chamarajanagar",
    name: "Chamarajanagar",
    famousPlaces: [
      {
        id: "bhimeshwari-temple",
        name: "Bhimeshwari Temple",
        description: "Ancient temple dedicated to Lord Shiva, located on the banks of Cauvery River.",
        coordinates: { lat: 12.1767, lng: 77.2167 },
        category: "Religious Site",
        bestTimeToVisit: "Throughout the year",
        entryFee: "Free",
        timing: "6:00 AM - 8:00 PM"
      },
      {
        id: "bandipur-national-park",
        name: "Bandipur National Park",
        description: "Tiger reserve and wildlife sanctuary with diverse flora and fauna.",
        coordinates: { lat: 11.6536, lng: 76.6526 },
        category: "Wildlife",
        bestTimeToVisit: "October to May",
        entryFee: "₹300 for adults",
        timing: "6:00 AM - 9:00 AM, 3:00 PM - 6:00 PM"
      }
    ]
  },
  {
    id: "kodagu",
    name: "Kodagu (Coorg)",
    famousPlaces: [
      {
        id: "abbey-falls",
        name: "Abbey Falls",
        description: "A stunning waterfall nestled in coffee plantations, offering a picturesque view.",
        coordinates: { lat: 12.4219, lng: 75.7187 },
        category: "Waterfall",
        bestTimeToVisit: "July to October",
        entryFee: "₹15 for adults",
        timing: "9:00 AM - 5:00 PM"
      },
      {
        id: "dubare-elephant-camp",
        name: "Dubare Elephant Camp",
        description: "A unique elephant training camp where visitors can interact with and learn about elephants.",
        coordinates: { lat: 12.4594, lng: 75.9042 },
        category: "Wildlife",
        bestTimeToVisit: "September to May",
        entryFee: "₹150 for adults",
        timing: "8:30 AM - 11:30 AM, 4:30 PM - 5:30 PM"
      },
      {
        id: "talacauvery",
        name: "Talacauvery",
        description: "The origin of the River Cauvery, a sacred pilgrimage site located in the Brahmagiri hills.",
        coordinates: { lat: 12.3867, lng: 75.5139 },
        category: "Religious Site",
        bestTimeToVisit: "October to May",
        entryFee: "Free",
        timing: "6:00 AM - 8:00 PM"
      }
    ]
  },
  {
    id: "raichur",
    name: "Raichur",
    famousPlaces: [
      {
        id: "raichur-fort",
        name: "Raichur Fort",
        description: "Historic fort with Persian and Arabic inscriptions, overlooking the Krishna River.",
        coordinates: { lat: 16.2076, lng: 77.3523 },
        category: "Historical Monument",
        bestTimeToVisit: "October to March",
        entryFee: "Free",
        timing: "9:00 AM - 6:00 PM"
      },
      {
        id: "ekminar-mosque",
        name: "Ekminar Mosque",
        description: "Ancient mosque with unique architecture, dating back to the 17th century.",
        coordinates: { lat: 16.2076, lng: 77.3523 },
        category: "Religious Site",
        bestTimeToVisit: "Throughout the year",
        entryFee: "Free",
        timing: "5:00 AM - 9:00 PM"
      }
    ]
  }
];

export const getAllDistricts = (): string[] => {
  return karnatakaDistricts.map(district => district.name);
};

export const getDistrictByName = (name: string): District | undefined => {
  return karnatakaDistricts.find(district => 
    district.name.toLowerCase() === name.toLowerCase()
  );
};

export const getDistrictById = (id: string): District | undefined => {
  return karnatakaDistricts.find(district => district.id === id);
};
