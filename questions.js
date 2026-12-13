const QUESTIONS = [
  {
    id: "cadet-honorees",
    category: "Cadet Program",
    prompt: "Name someone honored by a numbered Civil Air Patrol cadet achievement.",
    scope: "Use a namesake from Achievements 1–16. The named milestone awards are separate.",
    source: {
      label: "CAP Stripes to Diamonds",
      url: "https://www.gocivilairpatrol.com/programs/cadets/stripes-to-diamonds"
    },
    answers: [
      ["Neil Armstrong", 34, ["Armstrong", "Neil A Armstrong"]],
      ["John Curry", 41, ["Curry", "John F Curry", "John Francis Curry", "General Curry"]],
      ["Sally Ride", 50, ["Ride", "Sally K Ride", "Sally Kristen Ride"]],
      ["Hap Arnold", 58, ["Arnold", "Henry Arnold", "Henry H Arnold", "Henry Harley Arnold", "General Arnold"]],
      ["Eddie Rickenbacker", 67, ["Rickenbacker", "Edward Rickenbacker", "Edward V Rickenbacker", "Captain Rickenbacker"]],
      ["Jimmy Doolittle", 73, ["Doolittle", "James Doolittle", "James H Doolittle", "General Doolittle"]],
      ["Robert Goddard", 81, ["Goddard", "Robert H Goddard", "Robert Hutchings Goddard", "Dr Goddard"]],
      ["Mary Feik", 86, ["Feik", "Mary S Feik", "Colonel Feik"]],
      ["Willa Brown", 95, ["Brown", "Willa Beatrice Brown", "Willa Brown Chappell"]],
      ["George Boyd", 100, ["Boyd", "George E Boyd", "Colonel Boyd"]]
    ]
  },
  {
    id: "cadet-officer-grades",
    category: "Cadet Program",
    prompt: "Name a grade a CAP cadet officer can hold.",
    scope: "There are six cadet officer grades. Standard abbreviations count.",
    source: {
      label: "CAP Stripes to Diamonds",
      url: "https://www.gocivilairpatrol.com/programs/cadets/stripes-to-diamonds"
    },
    answers: [
      ["Cadet Second Lieutenant", 34, ["Second Lieutenant", "Cadet 2nd Lieutenant", "Cadet 2d Lt", "2d Lt", "2nd Lt", "C/2d Lt", "C/2nd Lt"]],
      ["Cadet Colonel", 46, ["Colonel", "Cadet Col", "Col", "C/Col"]],
      ["Cadet Captain", 59, ["Captain", "Cadet Capt", "Capt", "C/Capt"]],
      ["Cadet First Lieutenant", 72, ["First Lieutenant", "Cadet 1st Lieutenant", "Cadet 1st Lt", "1st Lt", "C/1st Lt", "C/1Lt"]],
      ["Cadet Major", 88, ["Major", "Cadet Maj", "Maj", "C/Maj"]],
      ["Cadet Lieutenant Colonel", 100, ["Lieutenant Colonel", "Cadet Lt Col", "Lt Col", "C/Lt Col"]]
    ]
  },
  {
    id: "career-pathways",
    category: "Cadet Program",
    prompt: "Name a National Cadet Special Activity from CAP’s career pathway examples.",
    scope: "Use an activity named as an NCSA on CAP’s Cadet Activities page.",
    source: {
      label: "CAP Cadet Activities",
      url: "https://www.gocivilairpatrol.com/programs/cadets/activities"
    },
    answers: [
      ["Cadet Officer School", 34, ["COS"]],
      ["Civic Leadership Academy", 45, ["CLA"]],
      ["Space Operations Academy", 51, ["SOA", "Space Ops Academy"]],
      ["Space and Rocketry School", 57, ["Space & Rocketry School", "Space Rocketry School"]],
      ["National Cyberspace Academies", 64, ["National Cyberspace Academy", "National Cyber Academy", "CAP National Cyber Academy", "CNCA"]],
      ["Air Force Specialized Undergraduate Pilot Training", 70, ["AFSUPT", "SUPT", "Specialized Undergraduate Pilot Training"]],
      ["Air Force Pararescue & Survival Orientation Course", 76, ["Pararescue and Survival Orientation Course", "Pararescue Survival Orientation Course", "Air Force Pararescue and Survival Orientation Course", "PJOC"]],
      ["Aircraft Manufacturing Academy", 81, ["AMA"]],
      ["Engineering Technologies Academy", 87, ["Engineering Technology Academy", "ETA"]],
      ["Space Technology and Career Exploration Academy", 92, ["Space Technology & Career Exploration Academy", "STCEA"]],
      ["Air Force Civil Engineering Academy", 97, ["Civil Engineering Academy", "AFCEA"]],
      ["Aviation and Aeronautics Business Academy", 100, ["Aviation & Aeronautics Business Academy", "AABA"]]
    ]
  },
  {
    id: "leadership-chapters",
    category: "Cadet Program",
    prompt: "Name a chapter in CAP’s Learn to Lead series.",
    scope: "The four volumes contain 16 chapters. Use a title or its main topic.",
    source: {
      label: "CAP Learn to Lead Textbooks",
      url: "https://www.gocivilairpatrol.com/programs/cadets/library/l2l"
    },
    answers: [
      ["Air Force Traditions", 34, ["Air Force Tradition"]],
      ["The Cadet & the Team", 45, ["The Cadet and the Team", "Cadet and Team", "Cadet and the Team"]],
      ["The NCO & the Team", 52, ["The NCO and the Team", "NCO and Team", "NCO and the Team"]],
      ["The Cadet Officer", 59, ["Cadet Officer"]],
      ["The Leader as Commander", 67, ["Leader as Commander"]],
      ["Effective Communication", 74, ["Effective Communications"]],
      ["The Art & the Science", 79, ["The Art and the Science", "Art and Science", "Art and the Science"]],
      ["The Staff Officer", 84, ["Staff Officer"]],
      ["Brainpower for Leadership", 91, ["Brain Power for Leadership"]],
      ["Schools of Thought", 93, ["School of Thought", "Leadership Schools of Thought"]],
      ["The Human Element", 94, ["Human Element"]],
      ["Introduction to Strategic Leadership", 95, ["Intro to Strategic Leadership", "Strategic Leadership"]],
      ["Strategic Communication & Negotiation", 96, ["Strategic Comm & Negotiation", "Strategic Communication and Negotiation", "Strategic Negotiation"]],
      ["Organizational Culture & Change", 97, ["Organizational Culture and Change", "Organizational Culture"]],
      ["Leading Public & Volunteer Organizations", 99, ["Leading Public and Volunteer Organizations", "Leading Public & Volunteer Orgs", "Leading Volunteer Organizations"]],
      ["Airpower as Strategic Laboratory", 100, ["Air Power as Strategic Laboratory", "Airpower as a Strategic Laboratory"]]
    ]
  },
  {
    id: "aerospace-dimensions",
    category: "Aerospace",
    prompt: "Name a module from CAP’s Aerospace Dimensions curriculum.",
    scope: "Enter the topic of one of the seven modules.",
    source: {
      label: "CAP Aerospace Curriculum Map",
      url: "https://www.gocivilairpatrol.com/media/cms/P_6011_919C5849F2A2E.pdf#page=18"
    },
    answers: [
      ["Introduction to Flight", 34, ["Intro to Flight"]],
      ["Rockets", 44, ["Rocketry", "Rocket"]],
      ["Spacecraft", 57, ["Space Craft"]],
      ["Cyber Security", 69, ["Cybersecurity", "Cyber"]],
      ["Aircraft Systems and Airports", 80, ["Aircraft Systems & Airports", "Aircraft Systems", "Airports"]],
      ["Space Environment", 91, ["The Space Environment"]],
      ["Air Environment", 100, ["The Air Environment"]]
    ]
  },
  {
    id: "stem-kit-topics",
    category: "Aerospace",
    prompt: "Name a STEM kit topic featured in CAP’s cadet aerospace curriculum map.",
    scope: "Think of one of the seven example topics in the March 2026 map.",
    source: {
      label: "CAP Aerospace Curriculum Map",
      url: "https://www.gocivilairpatrol.com/media/cms/P_6011_919C5849F2A2E.pdf#page=18"
    },
    answers: [
      ["Flight simulator", 34, ["Flight simulators", "Flight simulation", "Flight sim"]],
      ["Robotics", 44, ["Robots", "Robot"]],
      ["Astronomy", 57, ["Telescope", "Telescopes"]],
      ["Weather", 68, ["Meteorology", "Weather station"]],
      ["Quadcopter", 80, ["Quadcopters", "Drone", "Drones", "UAV", "sUAS"]],
      ["Navigation", 91, ["GPS"]],
      ["Hydraulics", 100, ["Hydraulic systems"]]
    ]
  },
  {
    id: "basic-clouds",
    category: "Aerospace",
    prompt: "Name one of the ten basic cloud types a cadet might study in aviation weather.",
    scope: "Use the formal cloud type, such as a name ending in -stratus.",
    source: {
      label: "NOAA Ten Basic Clouds",
      url: "https://www.noaa.gov/jetstream/clouds/ten-basic-clouds"
    },
    answers: [
      ["Cumulus", 33, ["Cumulus cloud", "Cu"]],
      ["Cirrus", 42, ["Cirrus cloud", "Ci"]],
      ["Stratus", 49, ["Stratus cloud", "St"]],
      ["Cumulonimbus", 56, ["Cumulonimbus cloud", "Cb"]],
      ["Stratocumulus", 69, ["Stratocumulus cloud", "Sc"]],
      ["Nimbostratus", 78, ["Nimbostratus cloud", "Ns"]],
      ["Altocumulus", 86, ["Altocumulus cloud", "Ac"]],
      ["Altostratus", 92, ["Altostratus cloud", "As"]],
      ["Cirrostratus", 98, ["Cirrostratus cloud", "Cs"]],
      ["Cirrocumulus", 100, ["Cirrocumulus cloud", "Cc"]]
    ]
  },
  {
    id: "shuttle-orbiters",
    category: "Aerospace",
    prompt: "Name a NASA Space Shuttle orbiter.",
    scope: "The approach-and-landing test orbiter counts, along with the five that flew in space.",
    source: {
      label: "NASA Space Shuttle Orbiters",
      url: "https://www.nasa.gov/space-shuttle-recordation/orbiter-vehicle/"
    },
    answers: [
      ["Discovery", 35, ["OV-103", "Space Shuttle Discovery", "Shuttle Discovery"]],
      ["Challenger", 46, ["OV-099", "OV-99", "Space Shuttle Challenger", "Shuttle Challenger"]],
      ["Columbia", 57, ["OV-102", "Space Shuttle Columbia", "Shuttle Columbia"]],
      ["Atlantis", 70, ["OV-104", "Space Shuttle Atlantis", "Shuttle Atlantis"]],
      ["Endeavour", 84, ["Endeavor", "OV-105", "Space Shuttle Endeavour", "Space Shuttle Endeavor", "Shuttle Endeavour"]],
      ["Enterprise", 100, ["OV-101", "Space Shuttle Enterprise", "Shuttle Enterprise"]]
    ]
  },
  {
    id: "cap-regions",
    category: "CAP Geography",
    prompt: "Name one of Civil Air Patrol’s eight geographic regions.",
    scope: "Use the region name or its standard three-letter abbreviation.",
    source: {
      label: "CAP Regions, Wings and Locations",
      url: "https://www.gocivilairpatrol.com/members/cap-unit-web-sites"
    },
    answers: [
      ["Pacific Region", 34, ["Pacific", "PCR"]],
      ["Northeast Region", 42, ["Northeast", "North East", "NER"]],
      ["Southeast Region", 51, ["Southeast", "South East", "SER"]],
      ["Southwest Region", 59, ["Southwest", "South West", "SWR"]],
      ["Mid-Atlantic Region", 71, ["Mid-Atlantic", "Mid Atlantic Region", "Mid Atlantic", "MAR"]],
      ["Rocky Mountain Region", 80, ["Rocky Mountain", "Rocky Mountains", "Rocky Mt Region", "RMR"]],
      ["Great Lakes Region", 89, ["Great Lakes", "GLR"]],
      ["North Central Region", 100, ["North Central", "NCR"]]
    ]
  },
  {
    id: "pacific-wings",
    category: "CAP Geography",
    prompt: "Name a wing in Civil Air Patrol’s Pacific Region.",
    scope: "The state name, wing name or postal abbreviation counts.",
    source: {
      label: "CAP Pacific Region",
      url: "https://pcr.cap.gov/"
    },
    answers: [
      ["California Wing", 33, ["California", "CA", "CAWG"]],
      ["Hawaiʻi Wing", 47, ["Hawaii", "Hawaii Wing", "HI", "HIWG"]],
      ["Alaska Wing", 61, ["Alaska", "AK", "AKWG"]],
      ["Washington Wing", 74, ["Washington", "Washington State", "WA", "WAWG"]],
      ["Oregon Wing", 86, ["Oregon", "OR", "ORWG"]],
      ["Nevada Wing", 100, ["Nevada", "NV", "NVWG"]]
    ]
  },
  {
    id: "mid-atlantic-wings",
    category: "CAP Geography",
    prompt: "Name a wing in Civil Air Patrol’s Mid-Atlantic Region.",
    scope: "Use one of the region’s seven wings, including its Washington, D.C.-area wing.",
    source: {
      label: "CAP National Capital Wing",
      url: "https://natcapwg.cap.gov/about"
    },
    answers: [
      ["Virginia Wing", 34, ["Virginia", "VA", "VAWG"]],
      ["Maryland Wing", 43, ["Maryland", "MD", "MDWG"]],
      ["North Carolina Wing", 57, ["North Carolina", "NC", "NCWG"]],
      ["Delaware Wing", 68, ["Delaware", "DE", "DEWG"]],
      ["South Carolina Wing", 76, ["South Carolina", "SC", "SCWG"]],
      ["West Virginia Wing", 89, ["West Virginia", "WV", "WVWG"]],
      ["National Capital Wing", 100, ["National Capital", "National Capitol Wing", "Washington DC", "District of Columbia", "DC", "DCWG", "NATCAP"]]
    ]
  },
  {
    id: "cadet-exchange",
    category: "CAP Geography",
    prompt: "Name a place outside the U.S. listed by the International Air Cadet Exchange Association.",
    scope: "CAP represents the United States. Use another nation or territory in the association’s handbook.",
    source: {
      label: "International Air Cadet Exchange Association",
      url: "https://iacea.com/handbook/participating-organisations"
    },
    answers: [
      ["Canada", 31, []],
      ["United Kingdom", 38, ["UK", "Great Britain", "Britain", "England"]],
      ["Australia", 45, []],
      ["France", 51, []],
      ["Germany", 56, []],
      ["Japan", 60, []],
      ["New Zealand", 65, ["NZ", "Aotearoa"]],
      ["China", 71, ["People's Republic of China", "PRC"]],
      ["Netherlands", 75, ["The Netherlands", "Holland"]],
      ["Belgium", 79, []],
      ["Sweden", 83, []],
      ["South Korea", 86, ["Republic of Korea", "ROK"]],
      ["Hong Kong", 89, ["Hong Kong SAR", "HK"]],
      ["Türkiye", 92, ["Turkey", "Turkiye"]],
      ["Philippines", 96, ["The Philippines"]],
      ["Luxembourg", 100, []]
    ]
  },
  {
    id: "coastal-patrol-bases",
    category: "CAP History",
    prompt: "Name a community that hosted a World War II CAP Coastal Patrol base.",
    scope: "Use the final location of one of the 21 numbered coastal bases. A state alone is too broad.",
    source: {
      label: "U.S. Air Force History of Civil Air Patrol",
      url: "https://www.govinfo.gov/content/pkg/GOVPUB-D301-PURL-gpo126575/pdf/GOVPUB-D301-PURL-gpo126575.pdf#page=32"
    },
    answers: [
      ["Atlantic City, New Jersey", 33, ["Atlantic City", "Atlantic City NJ", "Bader Field"]],
      ["Miami, Florida", 39, ["Miami", "Miami FL"]],
      ["Corpus Christi, Texas", 47, ["Corpus Christi", "Corpus Christi TX"]],
      ["Bar Harbor, Maine", 52, ["Bar Harbor", "Bar Harbor ME"]],
      ["Rehoboth, Delaware", 56, ["Rehoboth", "Rehoboth DE", "Rehoboth Beach", "Rehoboth Beach DE"]],
      ["Portland, Maine", 60, ["Portland", "Portland ME"]],
      ["Brownsville, Texas", 65, ["Brownsville", "Brownsville TX"]],
      ["Panama City, Florida", 69, ["Panama City", "Panama City FL"]],
      ["Sarasota, Florida", 73, ["Sarasota", "Sarasota FL"]],
      ["Charleston, South Carolina", 76, ["Charleston", "Charleston SC", "James Island", "James Island SC", "James Island Charleston South Carolina"]],
      ["Beaumont, Texas", 79, ["Beaumont", "Beaumont TX"]],
      ["St. Simons Island, Georgia", 82, ["St Simons Island", "St Simons Island GA", "Saint Simons Island", "St Simons"]],
      ["Beaufort, North Carolina", 85, ["Beaufort", "Beaufort NC"]],
      ["Falmouth, Massachusetts", 88, ["Falmouth", "Falmouth MA"]],
      ["Flagler Beach, Florida", 90, ["Flagler Beach", "Flagler Beach FL"]],
      ["Grand Isle, Louisiana", 92, ["Grand Isle", "Grand Isle LA"]],
      ["Manteo, North Carolina", 94, ["Manteo", "Manteo NC"]],
      ["Riverhead, New York", 96, ["Riverhead", "Riverhead NY", "Suffolk", "Suffolk County", "Suffolk Riverhead Long Island New York"]],
      ["Pascagoula, Mississippi", 97, ["Pascagoula", "Pascagoula MS"]],
      ["Lantana, Florida", 99, ["Lantana", "Lantana FL"]],
      ["Parksley, Virginia", 100, ["Parksley", "Parksley VA"]]
    ]
  },
  {
    id: "wartime-service",
    category: "CAP History",
    prompt: "Name a type of work CAP volunteers performed during World War II.",
    scope: "Use one of the six roles highlighted in CAP National Headquarters’ historical timeline.",
    source: {
      label: "CAP National Headquarters History",
      url: "https://www.gocivilairpatrol.com/about/history-of-civil-air-patrol"
    },
    answers: [
      ["Coastal patrol", 34, ["Coastal patrols", "Anti-submarine patrol", "Submarine patrol", "Sub patrol", "Antisubmarine patrol", "Coast patrol"]],
      ["Missing aircraft searches", 48, ["Missing aircraft search", "Search and rescue", "SAR", "Searching for missing aircraft", "Aircraft search"]],
      ["Courier missions", 61, ["Courier", "Courier flights", "Courier mission", "Air courier", "Delivering messages"]],
      ["Disaster relief", 74, ["Disaster response", "Disaster assistance"]],
      ["Aircraft warning", 87, ["Air warning", "Aircraft spotting", "Aircraft warning service", "Air raid warning", "Airplane spotting"]],
      ["Forest patrols", 100, ["Forest patrol", "Forest fire patrol", "Fire patrol", "Forest fire spotting", "Wildfire patrol"]]
    ]
  },
  {
    id: "early-commanders",
    category: "CAP History",
    prompt: "Name a Civil Air Patrol national commander who served by December 1963.",
    scope: "CAP Times pictured seven early leaders in its December 1963 retrospective.",
    source: {
      label: "CAP Times Archive, December 1963",
      url: "https://history.cap.gov/media/cms/CAP_8AA6B27689B20.pdf"
    },
    answers: [
      ["John F. Curry", 32, ["Curry", "John Curry", "John Francis Curry", "General Curry"]],
      ["Earle L. Johnson", 44, ["Johnson", "Earle Johnson", "Earl Johnson", "Colonel Johnson"]],
      ["Lucas V. Beau", 59, ["Beau", "Lucas Beau", "General Beau"]],
      ["Frederic H. Smith Jr.", 70, ["Smith", "Frederic Smith", "Frederic Smith Jr", "Frederick Smith", "Frederick Smith Jr", "General Smith"]],
      ["Walter R. Agee", 80, ["Agee", "Walter Agee", "General Agee"]],
      ["Paul C. Ashworth", 90, ["Ashworth", "Paul Ashworth", "Colonel Ashworth"]],
      ["Stephen D. McElroy", 100, ["McElroy", "Stephen McElroy", "General McElroy"]]
    ]
  },
  {
    id: "cap-aircraft",
    category: "CAP History",
    prompt: "Name an aircraft model in Nevada Wing’s CAP fleet retrospective.",
    scope: "The 2018 article covers volunteer-owned aircraft, surplus trainers and later fleet workhorses.",
    source: {
      label: "Nevada Wing, CAP Airplanes Then and Now",
      url: "https://nvwg.cap.gov/news/silver-wings-over-nevada/2011-2020/2018/spring-2018/cap-airplanes-then-and-now"
    },
    answers: [
      ["Cessna 172", 32, ["C172", "172", "Cessna Skyhawk", "Skyhawk"]],
      ["Cessna 182", 39, ["C182", "182", "Cessna Skylane", "Skylane"]],
      ["Cessna 206", 49, ["C206", "206", "Cessna Stationair", "Stationair"]],
      ["Piper J-3 Cub", 60, ["Piper Cub", "J-3", "Piper J-3", "L-4", "Piper L-4", "Piper Grasshopper"]],
      ["Beech T-34 Mentor", 73, ["Beech T-34", "Beechcraft T-34", "Beechcraft T-34 Mentor", "T-34", "T-34 Mentor", "Mentor"]],
      ["Cessna L-19 Bird Dog", 82, ["L-19", "L-19 Bird Dog", "Cessna L-19", "O-1", "Cessna O-1", "Cessna O-1 Bird Dog", "Bird Dog"]],
      ["Aeronca L-16", 90, ["L-16", "Aeronca L-16A", "Aeronca L-16B"]],
      ["Stinson 10A", 96, ["Stinson 10", "Stinson Voyager", "Stinson 10A Voyager", "Voyager 10A"]],
      ["Gippsland Airvan", 100, ["GippsAero GA8", "Gippsland GA8", "GA8", "GA8 Airvan", "Airvan"]]
    ]
  }
];
