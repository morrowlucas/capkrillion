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
      ["Neil Armstrong", 10, ["Armstrong", "Neil A Armstrong"]],
      ["John Curry", 15, ["Curry", "John F Curry", "John Francis Curry", "General Curry"]],
      ["Sally Ride", 15, ["Ride", "Sally K Ride", "Sally Kristen Ride"]],
      ["Hap Arnold", 30, ["Arnold", "Henry Arnold", "Henry H Arnold", "Henry Harley Arnold", "General Arnold"]],
      ["Eddie Rickenbacker", 30, ["Rickenbacker", "Edward Rickenbacker", "Edward V Rickenbacker", "Captain Rickenbacker"]],
      ["Jimmy Doolittle", 60, ["Doolittle", "James Doolittle", "James H Doolittle", "General Doolittle"]],
      ["Robert Goddard", 60, ["Goddard", "Robert H Goddard", "Robert Hutchings Goddard", "Dr Goddard"]],
      ["Mary Feik", 85, ["Feik", "Mary S Feik", "Colonel Feik"]],
      ["Willa Brown", 85, ["Brown", "Willa Beatrice Brown", "Willa Brown Chappell"]],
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
      ["Cadet Second Lieutenant", 10, ["Second Lieutenant", "Cadet 2nd Lieutenant", "Cadet 2d Lt", "2d Lt", "2nd Lt", "C/2d Lt", "C/2nd Lt"]],
      ["Cadet Colonel", 15, ["Colonel", "Cadet Col", "Col", "C/Col"]],
      ["Cadet Captain", 30, ["Captain", "Cadet Capt", "Capt", "C/Capt"]],
      ["Cadet First Lieutenant", 60, ["First Lieutenant", "Cadet 1st Lieutenant", "Cadet 1st Lt", "1st Lt", "C/1st Lt", "C/1Lt"]],
      ["Cadet Major", 85, ["Major", "Cadet Maj", "Maj", "C/Maj"]],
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
      ["Cadet Officer School", 10, ["COS"]],
      ["Civic Leadership Academy", 10, ["CLA"]],
      ["Space Operations Academy", 15, ["SOA", "Space Ops Academy"]],
      ["Space and Rocketry School", 15, ["Space & Rocketry School", "Space Rocketry School"]],
      ["National Cyberspace Academies", 30, ["National Cyberspace Academy", "National Cyber Academy", "CAP National Cyber Academy", "CNCA"]],
      ["Air Force Specialized Undergraduate Pilot Training", 30, ["AFSUPT", "SUPT", "Specialized Undergraduate Pilot Training"]],
      ["Air Force Pararescue & Survival Orientation Course", 60, ["Pararescue and Survival Orientation Course", "Pararescue Survival Orientation Course", "Air Force Pararescue and Survival Orientation Course", "PJOC"]],
      ["Aircraft Manufacturing Academy", 60, ["AMA"]],
      ["Engineering Technologies Academy", 85, ["Engineering Technology Academy", "ETA"]],
      ["Space Technology and Career Exploration Academy", 85, ["Space Technology & Career Exploration Academy", "STCEA"]],
      ["Air Force Civil Engineering Academy", 100, ["Civil Engineering Academy", "AFCEA"]],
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
      ["Air Force Traditions", 10, ["Air Force Tradition"]],
      ["The Cadet & the Team", 10, ["The Cadet and the Team", "Cadet and Team", "Cadet and the Team"]],
      ["The NCO & the Team", 15, ["The NCO and the Team", "NCO and Team", "NCO and the Team"]],
      ["The Cadet Officer", 15, ["Cadet Officer"]],
      ["The Leader as Commander", 15, ["Leader as Commander"]],
      ["Effective Communication", 30, ["Effective Communications"]],
      ["The Art & the Science", 30, ["The Art and the Science", "Art and Science", "Art and the Science"]],
      ["The Staff Officer", 30, ["Staff Officer"]],
      ["Brainpower for Leadership", 60, ["Brain Power for Leadership"]],
      ["Schools of Thought", 60, ["School of Thought", "Leadership Schools of Thought"]],
      ["The Human Element", 60, ["Human Element"]],
      ["Introduction to Strategic Leadership", 85, ["Intro to Strategic Leadership", "Strategic Leadership"]],
      ["Strategic Communication & Negotiation", 85, ["Strategic Comm & Negotiation", "Strategic Communication and Negotiation", "Strategic Negotiation"]],
      ["Organizational Culture & Change", 85, ["Organizational Culture and Change", "Organizational Culture"]],
      ["Leading Public & Volunteer Organizations", 100, ["Leading Public and Volunteer Organizations", "Leading Public & Volunteer Orgs", "Leading Volunteer Organizations"]],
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
      ["Introduction to Flight", 10, ["Intro to Flight"]],
      ["Rockets", 15, ["Rocketry", "Rocket"]],
      ["Spacecraft", 30, ["Space Craft"]],
      ["Cyber Security", 30, ["Cybersecurity", "Cyber"]],
      ["Aircraft Systems and Airports", 60, ["Aircraft Systems & Airports", "Aircraft Systems", "Airports"]],
      ["Space Environment", 85, ["The Space Environment"]],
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
      ["Flight simulator", 10, ["Flight simulators", "Flight simulation", "Flight sim"]],
      ["Robotics", 15, ["Robots", "Robot"]],
      ["Astronomy", 30, ["Telescope", "Telescopes"]],
      ["Weather", 30, ["Meteorology", "Weather station"]],
      ["Quadcopter", 60, ["Quadcopters", "Drone", "Drones", "UAV", "sUAS"]],
      ["Navigation", 85, ["GPS"]],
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
      ["Cumulus", 10, ["Cumulus cloud", "Cu"]],
      ["Cirrus", 15, ["Cirrus cloud", "Ci"]],
      ["Stratus", 15, ["Stratus cloud", "St"]],
      ["Cumulonimbus", 30, ["Cumulonimbus cloud", "Cb"]],
      ["Stratocumulus", 30, ["Stratocumulus cloud", "Sc"]],
      ["Nimbostratus", 60, ["Nimbostratus cloud", "Ns"]],
      ["Altocumulus", 60, ["Altocumulus cloud", "Ac"]],
      ["Altostratus", 85, ["Altostratus cloud", "As"]],
      ["Cirrostratus", 85, ["Cirrostratus cloud", "Cs"]],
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
      ["Discovery", 10, ["OV-103", "Space Shuttle Discovery", "Shuttle Discovery"]],
      ["Challenger", 15, ["OV-099", "OV-99", "Space Shuttle Challenger", "Shuttle Challenger"]],
      ["Columbia", 30, ["OV-102", "Space Shuttle Columbia", "Shuttle Columbia"]],
      ["Atlantis", 60, ["OV-104", "Space Shuttle Atlantis", "Shuttle Atlantis"]],
      ["Endeavour", 85, ["Endeavor", "OV-105", "Space Shuttle Endeavour", "Space Shuttle Endeavor", "Shuttle Endeavour"]],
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
      ["Pacific Region", 10, ["Pacific", "PCR"]],
      ["Northeast Region", 15, ["Northeast", "North East", "NER"]],
      ["Southeast Region", 15, ["Southeast", "South East", "SER"]],
      ["Southwest Region", 30, ["Southwest", "South West", "SWR"]],
      ["Mid-Atlantic Region", 60, ["Mid-Atlantic", "Mid Atlantic Region", "Mid Atlantic", "MAR"]],
      ["Rocky Mountain Region", 85, ["Rocky Mountain", "Rocky Mountains", "Rocky Mt Region", "RMR"]],
      ["Great Lakes Region", 85, ["Great Lakes", "GLR"]],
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
      ["California Wing", 10, ["California", "CA", "CAWG"]],
      ["Hawaiʻi Wing", 15, ["Hawaii", "Hawaii Wing", "HI", "HIWG"]],
      ["Alaska Wing", 30, ["Alaska", "AK", "AKWG"]],
      ["Washington Wing", 60, ["Washington", "Washington State", "WA", "WAWG"]],
      ["Oregon Wing", 85, ["Oregon", "OR", "ORWG"]],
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
      ["Virginia Wing", 10, ["Virginia", "VA", "VAWG"]],
      ["Maryland Wing", 15, ["Maryland", "MD", "MDWG"]],
      ["North Carolina Wing", 30, ["North Carolina", "NC", "NCWG"]],
      ["Delaware Wing", 30, ["Delaware", "DE", "DEWG"]],
      ["South Carolina Wing", 60, ["South Carolina", "SC", "SCWG"]],
      ["West Virginia Wing", 85, ["West Virginia", "WV", "WVWG"]],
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
      ["Canada", 10, []],
      ["United Kingdom", 10, ["UK", "Great Britain", "Britain", "England"]],
      ["Australia", 15, []],
      ["France", 15, []],
      ["Germany", 15, []],
      ["Japan", 30, []],
      ["New Zealand", 30, ["NZ", "Aotearoa"]],
      ["China", 30, ["People's Republic of China", "PRC"]],
      ["Netherlands", 60, ["The Netherlands", "Holland"]],
      ["Belgium", 60, []],
      ["Sweden", 60, []],
      ["South Korea", 85, ["Republic of Korea", "ROK"]],
      ["Hong Kong", 85, ["Hong Kong SAR", "HK"]],
      ["Türkiye", 85, ["Turkey", "Turkiye"]],
      ["Philippines", 100, ["The Philippines"]],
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
      ["Atlantic City, New Jersey", 10, ["Atlantic City", "Atlantic City NJ", "Bader Field"]],
      ["Miami, Florida", 10, ["Miami", "Miami FL"]],
      ["Corpus Christi, Texas", 10, ["Corpus Christi", "Corpus Christi TX"]],
      ["Bar Harbor, Maine", 15, ["Bar Harbor", "Bar Harbor ME"]],
      ["Rehoboth, Delaware", 15, ["Rehoboth", "Rehoboth DE", "Rehoboth Beach", "Rehoboth Beach DE"]],
      ["Portland, Maine", 15, ["Portland", "Portland ME"]],
      ["Brownsville, Texas", 30, ["Brownsville", "Brownsville TX"]],
      ["Panama City, Florida", 30, ["Panama City", "Panama City FL"]],
      ["Sarasota, Florida", 30, ["Sarasota", "Sarasota FL"]],
      ["Charleston, South Carolina", 30, ["Charleston", "Charleston SC", "James Island", "James Island SC", "James Island Charleston South Carolina"]],
      ["Beaumont, Texas", 30, ["Beaumont", "Beaumont TX"]],
      ["St. Simons Island, Georgia", 60, ["St Simons Island", "St Simons Island GA", "Saint Simons Island", "St Simons"]],
      ["Beaufort, North Carolina", 60, ["Beaufort", "Beaufort NC"]],
      ["Falmouth, Massachusetts", 60, ["Falmouth", "Falmouth MA"]],
      ["Flagler Beach, Florida", 85, ["Flagler Beach", "Flagler Beach FL"]],
      ["Grand Isle, Louisiana", 85, ["Grand Isle", "Grand Isle LA"]],
      ["Manteo, North Carolina", 85, ["Manteo", "Manteo NC"]],
      ["Riverhead, New York", 85, ["Riverhead", "Riverhead NY", "Suffolk", "Suffolk County", "Suffolk Riverhead Long Island New York"]],
      ["Pascagoula, Mississippi", 85, ["Pascagoula", "Pascagoula MS"]],
      ["Lantana, Florida", 100, ["Lantana", "Lantana FL"]],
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
      ["Coastal patrol", 10, ["Coastal patrols", "Anti-submarine patrol", "Submarine patrol", "Sub patrol", "Antisubmarine patrol", "Coast patrol"]],
      ["Missing aircraft searches", 15, ["Missing aircraft search", "Search and rescue", "SAR", "Searching for missing aircraft", "Aircraft search"]],
      ["Courier missions", 30, ["Courier", "Courier flights", "Courier mission", "Air courier", "Delivering messages"]],
      ["Disaster relief", 60, ["Disaster response", "Disaster assistance"]],
      ["Aircraft warning", 85, ["Air warning", "Aircraft spotting", "Aircraft warning service", "Air raid warning", "Airplane spotting"]],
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
      ["John F. Curry", 10, ["Curry", "John Curry", "John Francis Curry", "General Curry"]],
      ["Earle L. Johnson", 15, ["Johnson", "Earle Johnson", "Earl Johnson", "Colonel Johnson"]],
      ["Lucas V. Beau", 30, ["Beau", "Lucas Beau", "General Beau"]],
      ["Frederic H. Smith Jr.", 30, ["Smith", "Frederic Smith", "Frederic Smith Jr", "Frederick Smith", "Frederick Smith Jr", "General Smith"]],
      ["Walter R. Agee", 60, ["Agee", "Walter Agee", "General Agee"]],
      ["Paul C. Ashworth", 85, ["Ashworth", "Paul Ashworth", "Colonel Ashworth"]],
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
      ["Cessna 172", 10, ["C172", "172", "Cessna Skyhawk", "Skyhawk"]],
      ["Cessna 182", 15, ["C182", "182", "Cessna Skylane", "Skylane"]],
      ["Cessna 206", 15, ["C206", "206", "Cessna Stationair", "Stationair"]],
      ["Piper J-3 Cub", 30, ["Piper Cub", "J-3", "Piper J-3", "L-4", "Piper L-4", "Piper Grasshopper"]],
      ["Beech T-34 Mentor", 30, ["Beech T-34", "Beechcraft T-34", "Beechcraft T-34 Mentor", "T-34", "T-34 Mentor", "Mentor"]],
      ["Cessna L-19 Bird Dog", 60, ["L-19", "L-19 Bird Dog", "Cessna L-19", "O-1", "Cessna O-1", "Cessna O-1 Bird Dog", "Bird Dog"]],
      ["Aeronca L-16", 85, ["L-16", "Aeronca L-16A", "Aeronca L-16B"]],
      ["Stinson 10A", 85, ["Stinson 10", "Stinson Voyager", "Stinson 10A Voyager", "Voyager 10A"]],
      ["Gippsland Airvan", 100, ["GippsAero GA8", "Gippsland GA8", "GA8", "GA8 Airvan", "Airvan"]]
    ]
  },
  {
    id: "former-commanders",
    category: "CAP History",
    prompt: "Name a former Civil Air Patrol national commander.",
    scope: "Former commanders in the wartime and modern eras count. Their surnames are accepted when unambiguous.",
    source: {
      label: "National Commander of the Civil Air Patrol, historical roster",
      url: "https://en.wikipedia.org/wiki/National_Commander_of_the_Civil_Air_Patrol#List_of_officeholders"
    },
    answers: [
      ["John F. Curry", 10, ["Curry", "John Curry", "John Francis Curry"]],
      ["Edward D. Phelka", 10, ["Phelka", "Ed Phelka", "Edward Phelka"]],
      ["Mark E. Smith", 15, ["Mark Smith"]],
      ["Amy Courter", 15, ["Courter"]],
      ["Joseph Vazquez", 15, ["Vazquez", "Joe Vazquez"]],
      ["Charles L. Carr Jr.", 30, ["Charles Carr", "Carr"]],
      ["Earle L. Johnson", 30, ["Earle Johnson", "Earl Johnson", "Johnson"]],
      ["Antonio J. Pineda", 30, ["Antonio Pineda", "Tony Pineda", "Pineda"]],
      ["Richard L. Bowling", 60, ["Richard Bowling", "Bowling"]],
      ["Richard L. Anderson", 60, ["Richard Anderson", "Anderson"]],
      ["Johnnie Boyd", 60, ["Boyd"]],
      ["Lucas V. Beau", 60, ["Lucas Beau", "Beau"]],
      ["William M. Patterson", 85, ["William Patterson", "Patterson"]],
      ["Eugene E. Harwell", 85, ["Eugene Harwell", "Harwell"]],
      ["Warren J. Barry", 85, ["Warren Barry", "Barry"]],
      ["James C. Bobick", 85, ["James Bobick", "Bobick"]],
      ["Frederic H. Smith Jr.", 85, ["Frederic Smith", "Frederick Smith"]],
      ["Dwight H. Wheless", 85, ["Dwight Wheless", "Wheless"]],
      ["Thomas C. Casaday", 100, ["Thomas Casaday", "Casaday"]],
      ["Howard L. Brookfield", 100, ["Howard Brookfield", "Brookfield"]],
      ["William B. Cass", 100, ["William Cass", "Cass"]],
      ["Paul M. Bergman", 100, ["Paul Bergman", "Bergman"]]
    ]
  },
  {
    id: "ncsa-wikipedia",
    category: "Cadet Program",
    prompt: "Name a National Cadet Special Activity.",
    scope: "Use an activity on Wikipedia’s 2021 list. Historical programs and names count.",
    source: {
      label: "Wikipedia, National Cadet Special Activities",
      url: "https://en.wikipedia.org/wiki/National_Cadet_Special_Activities#List_of_NCSAs_for_2021"
    },
    answers: [
      ["National Blue Beret", 10, ["NBB", "Blue Beret"]],
      ["Cadet Officer School", 10, ["COS"]],
      ["International Air Cadet Exchange", 10, ["IACE"]],
      ["National Cadet Competition", 15, ["NCC"]],
      ["Air Force Pararescue and Survival Orientation Course", 15, ["PJOC", "Pararescue and Survival Orientation Course", "Pararescue Orientation Course"]],
      ["Civic Leadership Academy", 15, ["CLA"]],
      ["National Emergency Services Academy", 15, ["NESA"]],
      ["Hawk Mountain Search and Rescue School", 30, ["Hawk Mountain", "HMRS", "Hawk Mountain Ranger School"]],
      ["National Cyber Academy", 30, ["NCA", "National Cyber Academy VA", "National Cyber Academy TX", "National Cyber Academy Virginia", "National Cyber Academy Texas"]],
      ["Space Command Familiarization Course", 30, ["SCFC"]],
      ["Air Force Specialized Undergraduate Pilot Training", 30, ["AFSUPT", "SUPT", "Air Force Specialized Undergraduate Pilot Training MS", "Air Force Specialized Undergraduate Pilot Training TX"]],
      ["Air Force Civil Engineering Academy", 60, ["AFCEA"]],
      ["Engineering Technologies Academy", 60, ["ETA", "Engineering Technologies Academy Robotics Focus"]],
      ["Aircraft Maintenance and Manufacturing Academy", 60, ["AMMA"]],
      ["National Character and Leadership Symposium", 60, ["NCLS"]],
      ["Alaska Wing Glider Flight Academy", 60, []],
      ["Alaska Wing Powered Flight Academy", 60, []],
      ["Great Lakes Region Powered Flight Academy", 60, []],
      ["Mid-Atlantic Region Honor Guard Academy", 60, []],
      ["Air Force Advanced Pararescue and Survival Orientation Course", 85, ["APJOC", "Advanced Pararescue and Survival Orientation Course"]],
      ["Desert Scorpion Search and Rescue Academy", 85, ["Desert Scorpion"]],
      ["Desert Eagle Flight Academy", 85, ["Desert Eagle"]],
      ["New Hampshire Wing Non-Commissioned Officer School", 85, ["NH Wing NCO School"]],
      ["National Virtual Private Pilot Ground School", 85, []],
      ["Cadet Aviation Ground School", 85, []],
      ["Great Lakes Region Cybersecurity Academy", 85, []],
      ["Northeast Region Cadet Leadership School", 85, []],
      ["Northeast Region Glider Flight Academy", 85, []],
      ["Southwest Region Powered Flight Academy", 85, []],
      ["Southwest Region Glider Flight Academy", 85, []],
      ["Southeast Region Glider Flight Academy", 85, []],
      ["Utah Wing Powered Flight Academy", 85, []],
      ["Texas Wing Powered Flight Academy", 85, []],
      ["Northcentral Region Glider Flight Academy", 85, []],
      ["Northcentral Region Powered Flight Academy", 85, []],
      ["Robert Ayres Solo and Ground Academy", 100, ["Robert Ayres"]],
      ["Shirley Martin Powered Flight Academy", 100, ["Shirley Martin"]],
      ["Lt. Col. Raymond Johnson Flight Academy", 100, ["Raymond Johnson Flight Academy"]],
      ["Pacific Region and Rocky Mountain Region Joint Honor Academy", 100, ["Joint Honor Academy"]],
      ["Falcon Powered Flight Academy", 100, ["Falcon Flight Academy"]],
      ["Col. Roland Butler Powered Flight Academy", 100, ["Roland Butler Powered Flight Academy"]]
    ]
  },
  {
    id: "specialty-tracks",
    category: "Senior Members",
    prompt: "Name a CAP specialty track.",
    scope: "Enter a specialty track name, common abbreviation or CAPR 40-1 track code.",
    source: {
      label: "CAPR 40-1, specialty track codes",
      url: "https://www.gocivilairpatrol.com/media/cms/R_401_2DBE51D881DDE.pdf#page=10"
    },
    answers: [
      ["Cadet Programs", 10, ["Cadet Programs Officer", "CPO", "216"]],
      ["Aerospace Education", 10, ["Aerospace Education Officer", "AE", "AEO", "215"]],
      ["Emergency Services", 15, ["Emergency Services Officer", "ES", "ESO", "213"]],
      ["Public Affairs", 15, ["Public Affairs Officer", "PA", "PAO", "201"]],
      ["Communications", 15, ["Communications Officer", "Comm", "214"]],
      ["Administration", 30, ["Administration Officer", "Admin", "205"]],
      ["Personnel", 30, ["Personnel Officer", "200"]],
      ["Education and Training", 30, ["Education and Training Officer", "Professional Development", "ET", "ETO", "204"]],
      ["Safety", 30, ["Safety Officer", "217"]],
      ["Logistics", 30, ["Logistics Officer", "206"]],
      ["Operations", 60, ["Operations Officer", "Ops", "211"]],
      ["Finance", 60, ["Finance Officer", "202"]],
      ["Command", 60, ["Commander", "222"]],
      ["Historian", 60, ["History", "History Officer", "223"]],
      ["Recruiting and Retention", 60, ["Recruitment and Retention", "Recruiting and Retention Officer", "226"]],
      ["Information Technology", 85, ["IT", "Information Technology Officer", "ITO", "227"]],
      ["Inspector General", 85, ["IG", "203"]],
      ["Health Services", 85, ["Health Services Officer", "HSO", "220"]],
      ["Legal", 85, ["Legal Officer", "219"]],
      ["Chaplain", 85, ["Chaplain Corps", "221"]],
      ["Character Development", 100, ["Character Development Instructor", "CDI", "225"]],
      ["Standardization and Evaluation", 100, ["Standards and Evaluation", "Stan Eval", "Stan/Eval", "212"]]
    ]
  },
  {
    id: "senior-awards",
    category: "Senior Members",
    prompt: "Name a CAP senior member award.",
    scope: "Individual education, service and achievement awards in the answer key count. Award names and common short names work.",
    source: {
      label: "CAPR 39-3, awards and decorations",
      url: "https://www.gocivilairpatrol.com/media/cms/R039_003_83459660D4F44.pdf"
    },
    answers: [
      ["Membership Award", 10, ["Membership Ribbon", "Membership"]],
      ["Benjamin O. Davis Jr. Award", 10, ["Davis Award", "Davis", "Benjamin O Davis Award"]],
      ["Gill Robb Wilson Award", 15, ["Wilson Award", "Wilson"]],
      ["Charles E. “Chuck” Yeager Aerospace Education Achievement Award", 15, ["Yeager Award", "Yeager", "Chuck Yeager Award"]],
      ["Grover Loening Aerospace Award", 30, ["Loening Award", "Loening"]],
      ["Paul E. Garber Award", 30, ["Garber Award", "Garber"]],
      ["Leadership Award", 30, ["Leadership Ribbon"]],
      ["Commander's Commendation Award", 60, ["Commanders Commendation", "Commander Commendation"]],
      ["Achievement Award", 60, ["CAP Achievement Award"]],
      ["Exceptional Service Award", 60, []],
      ["Meritorious Service Award", 60, []],
      ["Distinguished Service Medal", 85, ["DSM"]],
      ["Silver Medal of Valor", 85, ["Silver Medal of Valour", "Silver Medal"]],
      ["Bronze Medal of Valor", 85, ["Bronze Medal of Valour", "Bronze Medal"]],
      ["Lifesaving Award", 85, ["Lifesaving Ribbon", "Life Saving Award"]],
      ["A. Scott Crossfield Award", 100, ["Crossfield Award", "Crossfield"]],
      ["Frank G. Brewer Memorial Aerospace Award", 100, ["Brewer Award", "Brewer"]]
    ]
  },
  {
    id: "cap-regulations",
    category: "Publications",
    prompt: "Name a Civil Air Patrol regulation.",
    scope: "Enter the CAPR number or a title from the curated national publications answer key.",
    source: {
      label: "CAP National Headquarters, regulations index",
      url: "https://www.gocivilairpatrol.com/members/publications/indexes-regulations-and-manuals-1700"
    },
    answers: [
      ["CAPR 39-1 — Civil Air Patrol Uniform Regulation", 10, ["Uniform Regulation", "Uniform Manual", "39-1", "CAPR 39-1", "R 39-1", "Civil Air Patrol Uniform Regulation"]],
      ["CAPR 60-1 — Cadet Program Management", 10, ["60-1", "CAPR 60-1", "R 60-1", "Cadet Program Management"]],
      ["CAPR 39-2 — Civil Air Patrol Membership", 15, ["Membership Regulation", "39-2", "CAPR 39-2", "R 39-2", "Civil Air Patrol Membership"]],
      ["CAPR 60-2 — Cadet Protection Program", 15, ["CPP", "60-2", "CAPR 60-2", "R 60-2", "Cadet Protection Program"]],
      ["CAPR 39-3 — Award of CAP Medals, Ribbons and Certificates", 15, ["39-3", "CAPR 39-3", "R 39-3", "Award of CAP Medals, Ribbons and Certificates"]],
      ["CAPR 40-1 — Civil Air Patrol Senior Member Education & Training Program", 30, ["Senior Member Education and Training Program", "40-1", "CAPR 40-1", "R 40-1", "Civil Air Patrol Senior Member Education & Training Program"]],
      ["CAPR 70-1 — CAP Flight Management", 30, ["Flight Management", "70-1", "CAPR 70-1", "R 70-1", "CAP Flight Management"]],
      ["CAPR 30-1 — Organization of Civil Air Patrol", 30, ["30-1", "CAPR 30-1", "R 30-1", "Organization of Civil Air Patrol"]],
      ["CAPR 50-1 — Aerospace Education Mission", 30, ["50-1", "CAPR 50-1", "R 50-1", "Aerospace Education Mission"]],
      ["CAPR 35-5 — CAP Officer and NCO Appointments and Promotions", 60, ["Promotions Regulation", "35-5", "CAPR 35-5", "R 35-5", "CAP Officer and NCO Appointments and Promotions"]],
      ["CAPR 100-1 — Radio Communications Management", 60, ["100-1", "CAPR 100-1", "R 100-1", "Radio Communications Management"]],
      ["CAPR 20-1 — Inspector General Program", 60, ["20-1", "CAPR 20-1", "R 20-1", "Inspector General Program"]],
      ["CAPR 39-4 — Operations Ratings, Awards and Badges", 60, ["39-4", "CAPR 39-4", "R 39-4", "Operations Ratings, Awards and Badges"]],
      ["CAPR 60-3 — Cadets at School Program", 60, ["60-3", "CAPR 60-3", "R 60-3", "Cadets at School Program"]],
      ["CAPR 110-1 — Civil Air Patrol History Program", 85, ["110-1", "CAPR 110-1", "R 110-1", "Civil Air Patrol History Program"]],
      ["CAPR 110-3 — Civil Air Patrol Heraldry Program", 85, ["110-3", "CAPR 110-3", "R 110-3", "Civil Air Patrol Heraldry Program"]],
      ["CAPR 40-2 — Testing Administration and Security", 85, ["40-2", "CAPR 40-2", "R 40-2", "Testing Administration and Security"]],
      ["CAPR 80-1 — The Civil Air Patrol Chaplain Corps", 85, ["80-1", "CAPR 80-1", "R 80-1", "The Civil Air Patrol Chaplain Corps"]],
      ["CAPR 20-2 — Complaint Resolution", 85, ["20-2", "CAPR 20-2", "R 20-2", "Complaint Resolution"]],
      ["CAPR 76-1 — Civil Air Patrol Member Movement via Military Aircraft", 85, ["76-1", "CAPR 76-1", "R 76-1", "Civil Air Patrol Member Movement via Military Aircraft"]],
      ["CAPR 1-2 — Publications Management", 30, ["1-2", "R1-2", "Publications Management"]],
      ["CAPR 190-1 — CAP Public Affairs Program", 60, ["190-1", "R190-1", "Public Affairs Program"]],
      ["CAPR 160-1 — Civil Air Patrol Safety Program", 60, ["160-1", "R160-1", "Safety Program"]],
      ["CAPR 900-2 — CAP Name, Seal, Logo, Command Emblem and Flag Etiquette", 85, ["900-2", "R900-2", "Name Seal Logo Command Emblem and Flag Etiquette"]],
      ["CAPR 110-2 — Historical Repositories", 100, ["110-2", "CAPR 110-2", "R 110-2", "Historical Repositories"]],
      ["CAPR 100-3 — Radiotelephone Operations", 100, ["100-3", "CAPR 100-3", "R 100-3", "Radiotelephone Operations"]],
      ["CAPR 112-10 — Indemnification", 100, ["112-10", "CAPR 112-10", "R 112-10", "Indemnification"]],
      ["CAPR 35-8 — Membership Action Review Panel", 100, ["35-8", "CAPR 35-8", "R 35-8", "Membership Action Review Panel"]]
    ]
  },
  {
    id: "cap-pamphlets",
    category: "Publications",
    prompt: "Name a Civil Air Patrol pamphlet.",
    scope: "Enter the CAPP number or a title from the curated national publications answer key.",
    source: {
      label: "CAP National Headquarters, pamphlets index",
      url: "https://www.gocivilairpatrol.com/members/publications/pamphlets-1702"
    },
    answers: [
      ["CAPP 60-20 — New Cadet Guide", 10, ["60-20", "CAPP 60-20", "P 60-20", "New Cadet Guide"]],
      ["CAPP 60-33 — Drill and Ceremonies", 10, ["Drill and Ceremonies Manual", "Drill Manual", "60-33", "CAPP 60-33", "P 60-33", "Drill and Ceremonies"]],
      ["CAPP 60-31 — Cadet Staff Handbook", 15, ["60-31", "CAPP 60-31", "P 60-31", "Cadet Staff Handbook"]],
      ["CAPP 60-12 — Parents’ Guide to the CAP Cadet Program", 15, ["Parents Guide", "60-12", "CAPP 60-12", "P 60-12", "Parents’ Guide to the CAP Cadet Program"]],
      ["CAPP 60-34 — Drill and Ceremonies Practical Tests", 15, ["Drill Practical Tests", "60-34", "CAPP 60-34", "P 60-34", "Drill and Ceremonies Practical Tests"]],
      ["CAPP 60-35 — Cadet Advisory Council Guide", 30, ["CAC Guide", "60-35", "CAPP 60-35", "P 60-35", "Cadet Advisory Council Guide"]],
      ["CAPP 60-21 — Cadet Great Start Quick Program Guide", 30, ["Cadet Great Start", "60-21", "CAPP 60-21", "P 60-21", "Cadet Great Start Quick Program Guide"]],
      ["CAPP 39-3 — Awards Made Easy", 30, ["39-3", "CAPP 39-3", "P 39-3", "Awards Made Easy"]],
      ["CAPP 60-11 — Cadet Programs Officer Handbook and Specialty Track Guide", 30, ["60-11", "CAPP 60-11", "P 60-11", "Cadet Programs Officer Handbook and Specialty Track Guide"]],
      ["CAPP 1-2 — The CAP Guide to Effective Communication", 60, ["Effective Communication", "Effective Communications", "1-2", "CAPP 1-2", "P 1-2", "The CAP Guide to Effective Communication"]],
      ["CAPP 40-7 — Mentoring", 60, ["Mentoring Guide", "40-7", "CAPP 40-7", "P 40-7", "Mentoring"]],
      ["CAPP 40-40 — Education and Training Officer Specialty Track Study Guide", 60, ["40-40", "CAPP 40-40", "P 40-40", "Education and Training Officer Specialty Track Study Guide"]],
      ["CAPP 50-1 — Aerospace Education Officer Handbook", 60, ["50-1", "CAPP 50-1", "P 50-1", "Aerospace Education Officer Handbook"]],
      ["CAPP 40-2 — Transition Guide for Squadron Commanders", 85, ["40-2", "CAPP 40-2", "P 40-2", "Transition Guide for Squadron Commanders"]],
      ["CAPP 40-8 — Moving Beyond the Cadet Program", 85, ["40-8", "CAPP 40-8", "P 40-8", "Moving Beyond the Cadet Program"]],
      ["CAPP 60-18 — Positive Youth Development Glossary", 85, ["60-18", "CAPP 60-18", "P 60-18", "Positive Youth Development Glossary"]],
      ["CAPP 50-2 — Aerospace Education Specialty Track Guide", 85, ["50-2", "CAPP 50-2", "P 50-2", "Aerospace Education Specialty Track Guide"]],
      ["CAPP 40-110 — Historian Specialty Track Study Guide", 85, ["40-110", "CAPP 40-110", "P 40-110", "Historian Specialty Track Study Guide"]],
      ["CAPP 60-32 — Cadet Staff Duty Analysis Guide", 85, ["60-32", "CAPP 60-32", "P 60-32", "Cadet Staff Duty Analysis Guide"]],
      ["CAPP 3 — Guide to CAP Protocol", 100, ["3", "CAPP 3", "P 3", "Guide to CAP Protocol"]],
      ["CAPP 4 — Event Planner Guide", 100, ["4", "CAPP 4", "P 4", "Event Planner Guide"]],
      ["CAPP 10-3 — Legal Resources for Command", 100, ["10-3", "CAPP 10-3", "P 10-3", "Legal Resources for Command"]],
      ["CAPP 40-4 — Transition Guide for Wing Commanders", 100, ["40-4", "CAPP 40-4", "P 40-4", "Transition Guide for Wing Commanders"]],
      ["CAPP 52-5 — The Congressional Award", 100, ["52-5", "CAPP 52-5", "P 52-5", "The Congressional Award"]]
    ]
  },
  {
    id: "cap-visual-aids",
    category: "Publications",
    prompt: "Name a Civil Air Patrol visual aid.",
    scope: "Enter the CAPVA number or a title from the national visual aids index.",
    source: {
      label: "CAP National Headquarters, visual aids index",
      url: "https://www.gocivilairpatrol.com/members/publications/visual-aids"
    },
    answers: [
      ["CAPVA 60-100 — Cadet Super Chart", 10, ["Super Chart", "60-100", "CAPVA 60-100", "VA 60-100", "Cadet Super Chart"]],
      ["CAPVA 60-107 — Core Values Poster", 15, ["60-107", "CAPVA 60-107", "VA 60-107", "Core Values Poster"]],
      ["CAPVA 60-104 — Cadet Protection Policy Poster", 15, ["60-104", "CAPVA 60-104", "VA 60-104", "Cadet Protection Policy Poster"]],
      ["CAPVA 60-105 — Cadet Wingman Poster", 30, ["60-105", "CAPVA 60-105", "VA 60-105", "Cadet Wingman Poster"]],
      ["CAPVA 60-106 — Cadet Flight Plan Poster", 30, ["60-106", "CAPVA 60-106", "VA 60-106", "Cadet Flight Plan Poster"]],
      ["CAPVA 60-102 — Cadet Programs Fact Sheet", 30, ["60-102", "CAPVA 60-102", "VA 60-102", "Cadet Programs Fact Sheet"]],
      ["CAPVA 60-101a — Personal Cadet Tracker, Phases I and II", 60, ["Personal Cadet Tracker", "Personal Cadet Tracker Phase I and II", "60-101a", "CAPVA 60-101a", "VA 60-101a", "Personal Cadet Tracker, Phases I and II"]],
      ["CAPVA 60-101b — Personal Cadet Tracker, Phases III and IV", 60, ["Personal Cadet Tracker Phase III and IV", "60-101b", "CAPVA 60-101b", "VA 60-101b", "Personal Cadet Tracker, Phases III and IV"]],
      ["CAPVA 60-110 — Cadet Heritage", 60, ["60-110", "CAPVA 60-110", "VA 60-110", "Cadet Heritage"]],
      ["CAPVA 60-103 — Cadet 101 for Strategic Audiences", 60, ["60-103", "CAPVA 60-103", "VA 60-103", "Cadet 101 for Strategic Audiences"]],
      ["CAPVA 60-109 — Cadet Program Logic Model", 85, ["60-109", "CAPVA 60-109", "VA 60-109", "Cadet Program Logic Model"]],
      ["CAPVA 60-111 — Training Intensity Watch-Out List", 85, ["60-111", "CAPVA 60-111", "VA 60-111", "Training Intensity Watch-Out List"]],
      ["CAPVA 60-112 — Cadet KPIs", 85, ["60-112", "CAPVA 60-112", "VA 60-112", "Cadet KPIs"]],
      ["CAPVA 60-115a — Lead2Change (portrait)", 85, ["Lead2Change", "60-115a", "CAPVA 60-115a", "VA 60-115a", "Lead2Change (portrait)"]],
      ["CAPVA 60-115b — Lead2Change (landscape)", 85, ["60-115b", "CAPVA 60-115b", "VA 60-115b", "Lead2Change (landscape)"]],
      ["CAPVA 60-117 — Minimum Cadet-to-Adult Supervisory Ratios Poster", 85, ["60-117", "CAPVA 60-117", "VA 60-117", "Minimum Cadet-to-Adult Supervisory Ratios Poster"]],
      ["CAPVA 35-301 — Commanders Guide to Membership Termination", 100, ["35-301", "CAPVA 35-301", "VA 35-301", "Commanders Guide to Membership Termination"]],
      ["CAPVA 35-302 — Commanders Guide to Termination Appeal Boards", 100, ["35-302", "CAPVA 35-302", "VA 35-302", "Commanders Guide to Termination Appeal Boards"]],
      ["CAPVA 160-200 — NOC Reporting Workflow", 100, ["160-200", "CAPVA 160-200", "VA 160-200", "NOC Reporting Workflow"]]
    ]
  }
];
