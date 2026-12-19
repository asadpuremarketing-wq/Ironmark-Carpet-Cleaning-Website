export type Faq = { q: string; a: string };

export type Service = {
  slug: string;
  name: string;
  /** Short label for chips and tight layouts. */
  shortName: string;
  summary: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  about: string[];
  includes: string[];
  problems: { title: string; text: string }[];
  benefits: { title: string; text: string }[];
  process: { title: string; text: string }[];
  pricingIntro: string;
  pricingFactors: string[];
  /** Plain statement of what the service cannot promise. */
  goodToKnow: string;
  image: { src: string; alt: string };
  faqs: Faq[];
  related: string[];
  icon: string;
};

/**
 * Commercial carpet cleaning and carpet protection are planned but not approved.
 * To launch one: add a full entry below (plus a package in pricing.ts if needed).
 * Navigation, footer, forms, schema, city pages and the sitemap follow this list.
 */
export const services: Service[] = [
  {
    slug: "carpet-cleaning",
    name: "Carpet Cleaning",
    shortName: "Carpets",
    summary: "Bedrooms, living rooms, hallways and basements, cleaned room by room.",
    metaTitle: "Carpet Cleaning: Hamilton, GTA & Niagara | Ironmark",
    metaDescription:
      "Professional carpet cleaning for bedrooms, living rooms, hallways and basements in Hamilton, Burlington, Stoney Creek and nearby. Request a free quote.",
    h1: "Professional Carpet Cleaning in Hamilton and Surrounding Areas",
    intro:
      "Vacuuming lifts loose dust. Professional cleaning goes after what stays behind: the grit, oils and spills that settle into the pile and make a room look tired.",
    about: [
      "We clean wall-to-wall carpet in bedrooms, living rooms, hallways, finished basements and other lived-in spaces. It is a mobile service, so the equipment comes to you and nothing leaves your home.",
      "Every visit starts with a walk-through. We look at the carpet's fibre and backing, find the traffic lanes, and ask about any spots you already know about. That tells us how to clean it, and it lets us tell you honestly what is likely to lift and what may be permanent.",
    ],
    includes: [
      "Walk-through and spot check before work begins",
      "Attention to traffic lanes and entry points",
      "Cleaning approach chosen for your carpet fibre",
      "Final inspection with you, plus aftercare advice",
    ],
    problems: [
      { title: "Grey traffic lanes", text: "Hallways and the path to the sofa collect fine grit that dulls the fibres and makes the carpet look worn before it is." },
      { title: "Spills that come back", text: "A spot that reappears days later often means residue is still sitting below the surface and wicking up as it dries." },
      { title: "Stale rooms", text: "Basements and bedrooms with closed doors hold on to everyday odours that air freshener only covers." },
      { title: "Moving in or out", text: "Empty rooms show everything the furniture was hiding. It is also the easiest time to clean edge to edge." },
    ],
    benefits: [
      { title: "A brighter room", text: "Lifting embedded soil helps colour and texture show through again, especially in busy areas." },
      { title: "Less wear over time", text: "Grit acts like sandpaper underfoot. Removing it regularly is part of looking after the carpet." },
      { title: "Less hassle than renting", text: "No machine to pick up, no guessing at detergent, and no over-wet carpet to worry about afterwards." },
    ],
    process: [
      { title: "Inspect", text: "We check the fibre, look at problem areas and confirm the scope and quote with you." },
      { title: "Prepare", text: "Small items are moved, the surface is prepared and spots are treated where it is safe to do so." },
      { title: "Clean", text: "We work through each room in sections, with extra attention to traffic lanes." },
      { title: "Review", text: "We walk the rooms together and go over drying time, airflow and when to move furniture back." },
    ],
    pricingIntro:
      "Carpet cleaning is quoted from the rooms you need done. Two bedrooms of similar size can still differ in cost if one has heavy staining.",
    pricingFactors: [
      "Number and approximate size of rooms",
      "Hallways, closets and stairs to include",
      "Carpet fibre, pile height and condition",
      "Stains, pet concerns or heavy traffic wear",
      "How much furniture needs working around",
    ],
    goodToKnow:
      "Some marks are changes to the fibre itself rather than soil: bleach spots, sun fading, dye transfer, burns and worn pile. Cleaning can improve what surrounds them, but it cannot restore lost colour or fibre.",
    image: { src: "/images/services/carpet-cleaning.jpg", alt: "Carpet extraction wand leaving a cleaner stripe across light grey living room carpet" },
    faqs: [
      { q: "How long does carpet cleaning take?", a: "It depends on the number of rooms, the condition of the carpet and how much furniture is in the way. We give you an expected time window with your quote so you can plan the day." },
      { q: "Do I need to move my furniture?", a: "Please clear small and breakable items such as lamps, toys and anything stored under beds. Tell us about large pieces when you request a quote so we can agree on what will be moved and what we will clean around." },
      { q: "Should I vacuum before you arrive?", a: "A quick vacuum is helpful but not essential. If you can only do one thing, clear the floor so we can reach the edges of the room." },
      { q: "Can old carpet still be cleaned?", a: "Often, yes. If the fibres are sound, an older carpet can look noticeably better. If the backing is failing or the pile is worn through, we will tell you before you spend money on it." },
    ],
    related: ["stair-cleaning", "pet-stain-odour-removal", "area-rug-cleaning"],
    icon: "carpet",
  },
  {
    slug: "upholstery-cleaning",
    name: "Upholstery Cleaning",
    shortName: "Upholstery",
    summary: "Dining chairs, armchairs, headboards and other suitable fabric furniture.",
    metaTitle: "Upholstery Cleaning: Hamilton, GTA & Niagara | Ironmark",
    metaDescription:
      "Fabric furniture cleaning in Hamilton and nearby: dining chairs, armchairs, benches and headboards, with a fabric check before any cleaning begins.",
    h1: "Upholstery Cleaning for Fabric Furniture in Hamilton",
    intro:
      "Upholstery varies far more than carpet. The right approach starts with the fabric, its care code and a small test in a place nobody will see.",
    about: [
      "Fabric furniture takes on body oils, food, dust and pet hair, usually in the same few places: armrests, headrests and the front edge of the seat. The change is gradual, so it often goes unnoticed until you lift a cushion.",
      "We clean suitable upholstered pieces in your home, from a set of dining chairs to an upholstered headboard. If a fabric is not a good candidate for our process, we will say so instead of taking the chance.",
    ],
    includes: [
      "Care code and fabric check",
      "Discreet colour test before full cleaning",
      "Focus on armrests, headrests and seat edges",
      "Guidance on drying and when to use the piece again",
    ],
    problems: [
      { title: "Darkened armrests", text: "Skin oils build up where hands and heads rest, then hold on to dust." },
      { title: "Dining chair spills", text: "Food and drink soak into seat pads quickly, and household cleaners can set the mark or leave a ring." },
      { title: "Water rings from DIY cleaning", text: "Spot-wetting one area can leave a visible tide line around it when the fabric dries." },
      { title: "Second-hand finds", text: "A good frame with an unknown history is worth a proper clean before it joins the household." },
    ],
    benefits: [
      { title: "Keep furniture you like", text: "A clean can make a solid piece feel presentable again without the cost of replacing it." },
      { title: "Even results", text: "Cleaning whole panels instead of isolated spots helps avoid rings and patchy colour." },
      { title: "Fabric comes first", text: "We check suitability before any moisture touches the piece." },
    ],
    process: [
      { title: "Identify", text: "We read the care label, look at the weave and ask about earlier cleaning or treatments." },
      { title: "Test", text: "A hidden area is tested for colour stability and texture change." },
      { title: "Clean", text: "We loosen soil and clean panel by panel, controlling how much moisture is used." },
      { title: "Finish", text: "Cushions are set to dry properly and we explain when the piece is ready to use." },
    ],
    pricingIntro:
      "Upholstery is quoted by the piece. A photo of each item, and of the care tag if it has one, usually gives us what we need.",
    pricingFactors: [
      "Type and number of pieces",
      "Size, and whether cushions are loose or fixed",
      "Fabric type and care code",
      "Condition, staining and pet hair",
      "Piping, tufting and other detail",
    ],
    goodToKnow:
      "Care code X means vacuum only, and some silks, velvets, viscose blends and antique fabrics should not be wet-cleaned. We do not clean leather as part of this service. Ask if you are unsure what you have.",
    image: { src: "/images/services/upholstery-cleaning.jpg", alt: "Gloved hands cleaning the seat of a light grey fabric armchair with a handheld upholstery tool" },
    faqs: [
      { q: "What do upholstery care codes mean?", a: "W means water-based cleaning is suitable, S means solvent only, WS means either can be used, and X means vacuum only. The code is usually on a tag under the seat cushion. It is a starting point, so we still test the fabric." },
      { q: "Can you clean dining chairs?", a: "Yes, if the fabric is suitable. Let us know how many chairs you have and whether only the seat is upholstered or the back as well, since that changes the quote." },
      { q: "Will cleaning change the colour of my fabric?", a: "We test a hidden area first to check that the colour is stable. Soil removal can make a fabric look lighter because it is closer to its original shade. If a test shows risk, we stop and talk to you." },
      { q: "How soon can I sit on it?", a: "Wait until the fabric and the cushion underneath feel fully dry. Timing depends on the fabric, the filling and the airflow in the room, and we will give you a realistic estimate on the day." },
    ],
    related: ["sofa-couch-cleaning", "mattress-cleaning", "pet-stain-odour-removal"],
    icon: "chair",
  },
  {
    slug: "sofa-couch-cleaning",
    name: "Sofa, Couch & Sectional Cleaning",
    shortName: "Sofas & Sectionals",
    summary: "Sofas, couches, sectionals, loveseats, recliners, chairs and ottomans.",
    metaTitle: "Sofa & Couch Cleaning: Hamilton, GTA & Niagara | Ironmark",
    metaDescription:
      "Couch, sofa and sectional cleaning at your home in Hamilton, Burlington, Stoney Creek and nearby. Send a photo for a free, no-obligation quote.",
    h1: "Sofa, Couch and Sectional Cleaning in Hamilton and Area",
    intro:
      "The sofa is where movie nights, afternoon naps and the dog all end up. We clean it where it sits, so there is nothing to haul and nothing to unbolt.",
    about: [
      "We clean fabric sofas, couches, sectionals, loveseats, recliners, upholstered chairs and ottomans. Seat cushions, backs, arms and the front skirt are treated as one job, so the finished piece looks consistent.",
      "Sectionals deserve extra thought. Corner units and chaises get very different use, and the favourite seat is nearly always darker than the rest. We plan for that instead of giving every seat the same pass.",
    ],
    includes: [
      "Seats, backs, arms and front panels",
      "Both sides of loose cushions where the fabric allows",
      "Vacuuming of crevices and the deck under cushions",
      "Fabric test and care code check first",
    ],
    problems: [
      { title: "One seat darker than the rest", text: "Daily use concentrates oils and soil in the same place, which stands out on light fabrics." },
      { title: "Crumbs and hair in the seams", text: "Seams, tufts and the gap behind the cushions trap what a household vacuum misses." },
      { title: "Drink and snack stains", text: "Coffee, juice and sauce all behave differently. Rubbing tends to push them deeper." },
      { title: "Lingering smell", text: "Cushion cores hold on to pet, cooking and body odours long after the cover looks clean." },
    ],
    benefits: [
      { title: "No moving, no pickup", text: "We bring the equipment to your living room. Helpful for condos, stairs and oversized sectionals." },
      { title: "A consistent finish", text: "Cleaning the whole piece reduces the contrast between busy seats and the ones nobody uses." },
      { title: "Easy to combine", text: "Add the carpet, rug or stairs to the same visit and have the room done at once." },
    ],
    process: [
      { title: "Photo quote", text: "Send a picture and a seat count. We reply with a quote or a couple of quick questions." },
      { title: "Fabric check", text: "We confirm the care code and test a hidden spot before starting." },
      { title: "Clean by section", text: "Crevices are vacuumed, heavy-use areas are pre-treated, then each panel is cleaned." },
      { title: "Dry and reset", text: "Cushions are stood up for airflow and we tell you when to put everything back." },
    ],
    pricingIntro:
      "Couches and sectionals are quoted mostly by the number of seats. Count each seating position, including the corner and the chaise.",
    pricingFactors: [
      "Number of seats, plus any chaise or corner unit",
      "Loose cushions versus fixed seats and backs",
      "Recliner mechanisms and extra panels",
      "Fabric type and care code",
      "Stains, pet hair and odours",
    ],
    goodToKnow:
      "Denim transfer, ink, dye from throws and sun fading can be permanent. Microfibre, polyester and most cotton blends usually clean well, while viscose and some velvets need caution or may not be suitable at all.",
    image: { src: "/images/services/sofa-couch-cleaning.jpg", alt: "Clean beige fabric sectional sofa with navy cushions in a bright living room" },
    faqs: [
      { q: "How do I count seats on a sectional?", a: "Count every place a person would normally sit, plus the corner, and mention a chaise separately. A photo taken from the front is the easiest way to get it right." },
      { q: "Can you clean microfibre couches?", a: "Usually, yes. Check the tag for the care code, since some microfibre is marked S (solvent only). We confirm the code and run a test before cleaning." },
      { q: "Can the cushion covers just go in the washing machine?", a: "Only if the tag says so. Zippers are often there for manufacturing, and machine washing can shrink covers or make them fade differently from the rest of the sofa." },
      { q: "Do you clean leather sofas?", a: "Not as part of this service. Leather needs different products and conditioning. If your piece is a mix of leather and fabric, send a photo and we will tell you what we can do." },
    ],
    related: ["upholstery-cleaning", "carpet-cleaning", "pet-stain-odour-removal"],
    icon: "sofa",
  },
  {
    slug: "stair-cleaning",
    name: "Carpeted Stair Cleaning",
    shortName: "Stairs",
    summary: "Treads, risers, edges and landings on carpeted staircases.",
    metaTitle: "Carpeted Stair Cleaning: Hamilton, GTA & Niagara | Ironmark",
    metaDescription:
      "Carpeted stair cleaning for full staircases, steps and landings in Hamilton and surrounding areas. Tell us your step count and get a free quote.",
    h1: "Carpeted Stair Cleaning, Step by Step",
    intro:
      "Every trip through the house lands on the same few inches of each step. Stairs take more concentrated wear than almost any other carpet you own.",
    about: [
      "Stairs are slow to clean well. Each step has a tread, a nose, a riser and two tight edges, and a full-size machine cannot reach any of them properly. We clean them one at a time with tools made for small surfaces.",
      "We handle straight runs, turns, pie-shaped winders, open-sided stairs and landings. Wrapped steps and stair runners can be cleaned too, as long as the fibre is suitable.",
    ],
    includes: [
      "Treads, risers and the rolled front edge",
      "Corners and edges along the skirting",
      "Landings between flights",
      "Extra care around wood, paint and spindles",
    ],
    problems: [
      { title: "Dark centre track", text: "Foot traffic always lands in the middle of the tread, so it dulls long before the edges do." },
      { title: "Dusty edges", text: "Corners where the carpet meets the wall collect a line of fine dust that vacuum heads skip over." },
      { title: "Flattened step noses", text: "The front edge takes the pressure of every step. Cleaning lifts soil, though crushed fibre may not fully recover." },
      { title: "Pet hair on every riser", text: "If the stairs are a lookout post for the dog or cat, hair weaves itself into the pile." },
    ],
    benefits: [
      { title: "First thing people see", text: "In many homes the staircase faces the front door. Cleaning it changes the whole entrance." },
      { title: "Work you can skip", text: "Carrying a rental machine up a flight of stairs is awkward and hard on your back." },
      { title: "Matches the rest", text: "Cleaning the stairs with the adjoining hallway avoids an obvious line between fresh and tired carpet." },
    ],
    process: [
      { title: "Count and check", text: "We confirm the number of steps, the landings and the condition of the carpet." },
      { title: "Detail vacuum", text: "Edges, corners and risers are vacuumed before any moisture is used." },
      { title: "Clean each step", text: "Working through the flight, we treat and clean each tread, nose and riser by hand." },
      { title: "Safe drying", text: "We set up airflow where we can and remind everyone that damp stairs can be slippery." },
    ],
    pricingIntro:
      "Stairs are quoted by the step, with landings counted separately. Stand at the bottom and count the treads, and you are most of the way to a quote.",
    pricingFactors: [
      "Total number of carpeted steps",
      "Number and size of landings",
      "Winders, curves or open sides",
      "Runner versus wall-to-wall carpet",
      "Traffic wear, stains and pet hair",
    ],
    goodToKnow:
      "Damp carpet on stairs can be slippery, and damp socks on a hardwood landing even more so. Plan to limit trips up and down until the steps are dry, particularly with young children or older family members at home.",
    image: { src: "/images/services/stair-cleaning.jpg", alt: "Carpeted residential staircase with dark wood handrail in a bright front hall" },
    faqs: [
      { q: "How many steps are in a typical staircase?", a: "Many two-storey homes have somewhere around 12 to 15 steps between floors, but counting yours takes a few seconds and gives a more accurate quote. Include basement stairs if you want those done too." },
      { q: "Can we use the stairs while they dry?", a: "It is best to wait. If you need to go up or down, hold the handrail, go slowly and avoid wet socks. Ask us about timing when you book, so nobody is stuck on the wrong floor." },
      { q: "Do you clean stair runners?", a: "Yes, for suitable fibres. Wool and natural-fibre runners need a gentler approach, and sisal or jute may not be suitable for wet cleaning, so tell us the material if you know it." },
      { q: "Can you clean only the stairs?", a: "You can request stairs on their own. Many people add the upstairs hallway or a bedroom to the same visit because the equipment is already set up." },
    ],
    related: ["carpet-cleaning", "pet-stain-odour-removal", "area-rug-cleaning"],
    icon: "stairs",
  },
  {
    slug: "area-rug-cleaning",
    name: "Area Rug Cleaning",
    shortName: "Area Rugs",
    summary: "Suitable residential rugs, checked for fibre, dye and backing first.",
    metaTitle: "Area Rug Cleaning: Hamilton, GTA & Niagara | Ironmark",
    metaDescription:
      "Area rug cleaning for suitable residential rugs in Hamilton and surrounding areas. Fibre and dye are checked first. Send dimensions for a free quote.",
    h1: "Area Rug Cleaning for Suitable Residential Rugs",
    intro:
      "Two rugs can look alike and need completely different treatment. We identify what yours is made of before deciding whether, and how, to clean it.",
    about: [
      "Rugs tend to sit where life happens: under the coffee table, by the front door, beneath the dining chairs. Because they sit on hard floors, grit works down to the base of the pile and stays there.",
      "We clean suitable residential rugs, including many machine-made synthetic rugs and some wool ones. We check the fibre, the backing, the fringe and how stable the dyes are. If a rug is better off with a specialist rug-washing facility, we will tell you.",
    ],
    includes: [
      "Fibre, backing and construction check",
      "Dye stability test in a discreet spot",
      "Attention to borders and fringe",
      "Advice on drying and protecting the floor below",
    ],
    problems: [
      { title: "Flat, gritty pile", text: "Dry soil settles at the base of the fibres, where regular vacuuming struggles to reach it." },
      { title: "Dining room spills", text: "Food and drink under the table often go unnoticed until the chairs are pulled out." },
      { title: "Grey fringe", text: "Cotton fringe sits flat on the floor and picks up soil faster than the rest of the rug." },
      { title: "Musty smell after storage", text: "Rugs that were rolled while slightly damp can hold an odour when they are opened again." },
    ],
    benefits: [
      { title: "Pattern shows again", text: "Removing the grey film of fine dust helps contrast and detail stand out." },
      { title: "Kinder to hard floors", text: "Less trapped grit means less of it filtering through and rubbing against hardwood." },
      { title: "An honest assessment", text: "You get a clear yes, no, or not-by-us before any cleaning begins." },
    ],
    process: [
      { title: "Identify", text: "We look at the label, the back of the rug and the fibre to establish what it is." },
      { title: "Test", text: "Dyes are tested for bleeding, and existing damage is pointed out to you." },
      { title: "Clean", text: "Dry soil is removed first, then the rug is cleaned using a method suited to its construction." },
      { title: "Dry", text: "We advise on keeping the rug raised or ventilated, so moisture is not trapped against your floor." },
    ],
    pricingIntro:
      "Rugs are quoted by size and fibre. Measure the length and width, and take a photo of the back corner as well as the front.",
    pricingFactors: [
      "Length and width",
      "Fibre: synthetic, wool, cotton, viscose or natural",
      "Machine-made, hand-tufted or hand-knotted",
      "Condition, stains and pet accidents",
      "Fringe and border detail",
    ],
    goodToKnow:
      "Viscose, silk, jute, sisal, antique and hand-knotted rugs, and rugs with unstable dyes, can be damaged by on-site wet cleaning. We may decline these or suggest a specialist. That is better than risking a rug you care about.",
    image: { src: "/images/services/area-rug-cleaning.jpg", alt: "Navy and cream patterned area rug with fringe on a hardwood living room floor" },
    faqs: [
      { q: "How do I find out what my rug is made of?", a: "Check the label on the back, which usually lists the fibre. If there is no label, send us photos of the front, the back and a close-up of the pile, and we will help narrow it down." },
      { q: "Can you clean Persian or Oriental rugs?", a: "It depends on the rug. Hand-knotted and antique pieces often belong with a specialist who can wash and dry them in a controlled facility. Send photos and we will give you a straight answer." },
      { q: "Why does my new rug keep shedding?", a: "Many wool and hand-tufted rugs shed loose fibre for the first several months. Regular gentle vacuuming without a beater bar helps. Cleaning does not cause it and will not stop it entirely." },
      { q: "Is it safe to clean a rug on hardwood?", a: "Moisture should not be left trapped between a rug and a wood floor. We discuss placement beforehand, which may mean working on a protected or more suitable surface and drying the rug raised." },
    ],
    related: ["carpet-cleaning", "upholstery-cleaning", "pet-stain-odour-removal"],
    icon: "rug",
  },
  {
    slug: "mattress-cleaning",
    name: "Mattress Cleaning",
    shortName: "Mattresses",
    summary: "Residential mattresses from crib to king, with careful moisture control.",
    metaTitle: "Mattress Cleaning: Hamilton, GTA & Niagara | Ironmark",
    metaDescription:
      "In-home mattress cleaning for crib, twin, double, queen and king sizes in Hamilton and surrounding areas. Careful moisture control and free quotes.",
    h1: "Mattress Cleaning in Your Own Bedroom",
    intro:
      "Sheets get washed every week or two. The mattress underneath usually does not get cleaned at all.",
    about: [
      "Sweat, skin oils and dust build up on a mattress slowly, even under a fitted sheet. Cleaning the surface fabric is a practical way to freshen a mattress that still has years of support left in it.",
      "Moisture control matters more here than anywhere else in the house. A mattress is thick and cannot be wrung out, so we focus on the surface layers and keep the fill as dry as possible.",
    ],
    includes: [
      "Surface vacuuming, including seams and piping",
      "Spot treatment where the fabric allows",
      "Controlled-moisture cleaning of the sleeping surface",
      "Clear drying instructions before you make the bed",
    ],
    problems: [
      { title: "Yellowing", text: "Sweat and body oils slowly discolour the top panel. Cleaning often lightens it, though old discolouration may remain." },
      { title: "Accidents", text: "Children, pets and spilled drinks happen. Fresh spots respond better than ones that have been there for months." },
      { title: "Stale smell", text: "Bedrooms with little airflow let everyday odours settle into the fabric." },
      { title: "Guest rooms and moves", text: "A mattress that has been stored or passed along deserves a clean before somebody sleeps on it." },
    ],
    benefits: [
      { title: "A fresher bed", text: "Cleaning removes surface dust, oils and residue that laundry day never touches." },
      { title: "Done where it lies", text: "We work in your bedroom, so there is no lifting a king-size mattress down the stairs." },
      { title: "A good time to start fresh", text: "Pair the clean with a washable protector to keep the mattress in better shape." },
    ],
    process: [
      { title: "Strip and check", text: "With the bedding off, we check the fabric, the label and any marks." },
      { title: "Vacuum", text: "The surface, seams and sides are vacuumed thoroughly." },
      { title: "Treat and clean", text: "Spots are treated, then the surface is cleaned with limited moisture." },
      { title: "Air out", text: "We recommend airflow and a realistic drying window before sheets go back on." },
    ],
    pricingIntro:
      "Mattress quotes are based on size and how many you would like done. Let us know if you want one side or both.",
    pricingFactors: [
      "Mattress size: crib, twin, double, queen or king",
      "Number of mattresses",
      "One side or two, where the design allows",
      "Stains, accidents or odours",
      "Adding a fabric headboard or box spring",
    ],
    goodToKnow:
      "This is a cleaning service, not a medical or pest treatment. We do not treat bed bugs, and we make no health or allergy claims. Liquid that has soaked deep into foam may not be fully reachable from the surface.",
    image: { src: "/images/services/mattress-cleaning.jpg", alt: "Gloved hands cleaning a bare white quilted mattress with a handheld extraction tool" },
    faqs: [
      { q: "Can I sleep on the mattress the same night?", a: "Often, if it is cleaned early in the day and the room has good airflow, but it must feel completely dry first. Book a morning if you can, and have a backup place to sleep just in case." },
      { q: "Can you clean memory foam mattresses?", a: "The fabric cover can often be cleaned with very limited moisture. Foam itself should not be soaked. Check the manufacturer's care instructions and warranty, and tell us it is foam when you request a quote." },
      { q: "What should I do before you arrive?", a: "Remove all bedding, clear the nightstands and make sure we can get around the bed. Opening a window or running a fan afterwards will help it dry." },
      { q: "Do you treat bed bugs?", a: "No. Bed bugs need a licensed pest control company. If you suspect them, please have that handled before booking any cleaning." },
    ],
    related: ["upholstery-cleaning", "carpet-cleaning", "pet-stain-odour-removal"],
    icon: "mattress",
  },
  {
    slug: "pet-stain-odour-removal",
    name: "Pet Stain & Odour Removal",
    shortName: "Pet Stains & Odours",
    summary: "Targeted treatment for pet accidents on suitable carpet and upholstery.",
    metaTitle: "Pet Stain & Odour Removal: Hamilton, GTA & Niagara | Ironmark",
    metaDescription:
      "Pet stain and odour treatment for suitable carpets and upholstery in Hamilton and surrounding areas, with an honest assessment first. Get a free quote.",
    h1: "Pet Stain and Odour Treatment for Carpets and Upholstery",
    intro:
      "Pet accidents are usually bigger underneath than they look on top. We start by finding out how far one has gone, then tell you what treatment can realistically do.",
    about: [
      "When urine lands on carpet it spreads as it sinks, through the pile and backing and sometimes into the pad or subfloor. That is why a spot can look clean and still smell on a humid day.",
      "We treat pet-related stains and odours on suitable carpets and upholstery. Light, recent accidents tend to respond best. Old, repeated or heavily soaked areas may improve without disappearing, and some need the pad or carpet replaced. We will tell you which one we think you are dealing with.",
    ],
    includes: [
      "Assessment of affected areas and likely depth",
      "Targeted treatment of identified spots",
      "Cleaning of the surrounding area for a blended finish",
      "A frank opinion on what may remain",
    ],
    problems: [
      { title: "Smell that returns in summer", text: "Residue left in the carpet draws moisture from humid air, and the odour comes back with it." },
      { title: "Repeat visits to one spot", text: "Pets can smell what you cannot, and will often go back to a place they have marked before." },
      { title: "Yellow or bleached patches", text: "Older accidents can change the dye in the carpet. That is colour loss, not soil." },
      { title: "Moving into a pet home", text: "Odours the previous owners had stopped noticing can be obvious to you on day one." },
    ],
    benefits: [
      { title: "Treats the source", text: "Work is directed at the affected area rather than masking it with fragrance." },
      { title: "Straight answers", text: "You hear what is likely, what is uncertain and what is not worth paying for." },
      { title: "Carpet and furniture together", text: "If the dog uses the rug and the sofa, we can look at both during one visit." },
    ],
    process: [
      { title: "Share the history", text: "Where, how long ago, how often and what you have already used on it." },
      { title: "Assess", text: "We examine the areas and explain how deep the problem appears to go." },
      { title: "Treat and clean", text: "Affected spots are treated and given time to work, then the wider area is cleaned." },
      { title: "Follow up", text: "Odour can only be judged once everything is dry. We explain what to watch for and what comes next." },
    ],
    pricingIntro:
      "Pet treatment is quoted alongside the cleaning itself. The more you can tell us about the number and age of the spots, the closer the first quote will be.",
    pricingFactors: [
      "Number and size of affected areas",
      "How recent or repeated the accidents are",
      "Surface: carpet, stairs, rug or upholstery",
      "Whether the pad or subfloor may be involved",
      "Products already used on the area",
    ],
    goodToKnow:
      "No honest cleaner can guarantee complete stain or odour removal. Results depend on age, depth, fibre and previous treatments. We explain the likely outcome before you commit.",
    image: { src: "/images/services/pet-stain-odour-removal.jpg", alt: "Golden retriever lying on clean light grey living room carpet" },
    faqs: [
      { q: "What should I do right after an accident?", a: "Blot, do not rub, with a clean white cloth until no more moisture comes up, then rinse lightly with cool water and blot again. Avoid ammonia-based cleaners, which can smell similar to urine to a pet, and avoid steam or heat." },
      { q: "Can you guarantee the smell will be gone?", a: "No. We can treat the affected areas and tell you what to expect, but if urine has reached the pad or subfloor, cleaning from the surface may reduce the odour without eliminating it." },
      { q: "Will my pet go back to the same spot?", a: "It can happen, especially if any odour remains that the pet can detect. Treatment may help, and it is worth speaking with your veterinarian if accidents are frequent or new." },
      { q: "Where should my pet be during the cleaning?", a: "Somewhere secure and away from the work area, until surfaces are dry. Let us know about nervous or protective pets when you book." },
    ],
    related: ["carpet-cleaning", "sofa-couch-cleaning", "stair-cleaning"],
    icon: "paw",
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

/** Slim version that is safe to pass to client components. */
export const serviceLinks = services.map(({ slug, name, shortName }) => ({ slug, name, shortName }));
