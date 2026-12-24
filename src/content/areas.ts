import type { Faq } from "./services";

export type Region = "hamilton" | "gta" | "niagara" | "waterloo";

export type Area = {
  slug: string;
  name: string;
  region: Region;
  /** schema.org type. Stoney Creek, Ancaster, Dundas and Binbrook are communities within the City of Hamilton; Caledonia is in Haldimand County. */
  placeType: "City" | "Place";
  /** Priority areas are surfaced first in navigation and the footer. */
  priority?: boolean;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  sections: { heading: string; paragraphs: string[] }[];
  neighbourhoods: string[];
  /** Services most relevant locally, with the reason why. */
  highlights: { service: string; reason: string }[];
  faqs: Faq[];
  nearby: string[];
};

export const regions: { id: Region; name: string }[] = [
  { id: "hamilton", name: "Hamilton & Area" },
  { id: "gta", name: "Halton & Peel" },
  { id: "niagara", name: "Niagara Region" },
  { id: "waterloo", name: "Waterloo Region & Area" },
];

/** "A, B and C" from the area's neighbourhoods. `offset` varies the pick, so sister pages name different places. */
export function placesIn(a: Area, offset = 0, count = 3) {
  const n = a.neighbourhoods;
  const picked = Array.from({ length: Math.min(count, n.length) }, (_, i) => n[(offset + i) % n.length]);
  return `${picked.slice(0, -1).join(", ")} and ${picked.at(-1)}`;
}

export const areas: Area[] = [
  {
    slug: "hamilton",
    name: "Hamilton",
    region: "hamilton",
    placeType: "City",
    priority: true,
    metaTitle: "Hamilton Carpet & Furniture Cleaning Services | Ironmark",
    metaDescription:
      "Carpet, couch and upholstery cleaning in Hamilton, from the lower city to the Mountain. Hamilton-based, mobile and quoted up front. Get a free quote.",
    h1: "Carpet and Upholstery Cleaning in Hamilton",
    intro:
      "Hamilton is home base. Whether you are in a century house below the Escarpment or a family home on the Mountain, we bring the equipment to you.",
    sections: [
      {
        heading: "Two kinds of Hamilton homes, two kinds of jobs",
        paragraphs: [
          "Lower-city neighbourhoods such as Durand, Kirkendall, Crown Point and Westdale are full of older houses. They often mix hardwood main floors with area rugs, carpeted stairs and one or two carpeted bedrooms upstairs. Staircases tend to be steep and narrow, which is exactly where compact tools beat a rented machine.",
          "On the Mountain, postwar bungalows and later subdivisions are more likely to have wall-to-wall carpet, finished basements and a busy family room. There the work is usually about traffic lanes, basement freshness and the sectional everyone fights over.",
        ],
      },
      {
        heading: "Student rentals, apartments and move-outs",
        paragraphs: [
          "Areas near McMaster University, including Westdale and Ainslie Wood, see a lot of turnover each spring. If you are a landlord or tenant, ask about cleaning between occupants, while the rooms are empty and every edge is reachable.",
          "For apartments and condos, tell us about elevators, parking and any building rules when you request a quote. It saves time on the day.",
        ],
      },
    ],
    neighbourhoods: ["Durand", "Kirkendall", "Westdale", "Ainslie Wood", "Crown Point", "Strathcona", "Hamilton Mountain", "East Hamilton", "Waterdown"],
    highlights: [
      { service: "stair-cleaning", reason: "Steep, narrow staircases are common in the lower city's older homes." },
      { service: "carpet-cleaning", reason: "Bedrooms, family rooms and finished basements across the Mountain." },
      { service: "sofa-couch-cleaning", reason: "Cleaned in place, so there is no carrying it down a tight stairwell." },
    ],
    faqs: [
      { q: "Do you serve both the Mountain and the lower city?", a: "Yes. We cover all of Hamilton, including the Mountain, downtown, the east and west ends, and surrounding communities such as Stoney Creek, Ancaster, Dundas and Waterdown." },
      { q: "Can you clean a rental between tenants in Hamilton?", a: "Yes. Request a date as early as you can, particularly around the end of April and the end of August when many leases change over, and let us know who will provide access." },
    ],
    nearby: ["stoney-creek", "ancaster", "dundas", "burlington", "binbrook"],
  },
  {
    slug: "stoney-creek",
    name: "Stoney Creek",
    region: "hamilton",
    placeType: "Place",
    priority: true,
    metaTitle: "Stoney Creek Carpet & Furniture Cleaning Services | Ironmark",
    metaDescription:
      "Carpet, stair and couch cleaning in Stoney Creek, from Winona and the lakeshore to Upper Stoney Creek. Mobile service from nearby Hamilton. Free quotes.",
    h1: "Carpet and Upholstery Cleaning in Stoney Creek",
    intro:
      "From lakeside townhomes to the newer streets above the Escarpment, Stoney Creek has plenty of carpeted stairs and busy family rooms. We are just next door in Hamilton.",
    sections: [
      {
        heading: "Townhomes and the three-level climb",
        paragraphs: [
          "Newer developments around Winona, Fifty Point and Upper Stoney Creek include a lot of two- and three-storey townhomes. Carpeted stairs connect everything, and they show wear first. Cleaning the flights and landings with the upstairs hall often makes the biggest visible difference for the effort.",
          "If your home still has its original builder-installed carpet, it is worth having it looked at before you plan on replacing it. Flattened pile may not fully recover, but soil and dullness often respond well.",
        ],
      },
      {
        heading: "Established homes below the Escarpment",
        paragraphs: [
          "Around Old Town Stoney Creek and the streets near Battlefield Park, homes are older and more varied. Finished basements and rec rooms are common, and they benefit from careful moisture control and good airflow while they dry.",
          "Close to the lake, summer humidity can slow drying. Running the air conditioning or a dehumidifier on cleaning day makes a real difference.",
        ],
      },
    ],
    neighbourhoods: ["Old Town", "Winona", "Fifty Point", "Upper Stoney Creek", "Valley Park", "Leckie Park", "Heritage Green", "Fruitland"],
    highlights: [
      { service: "stair-cleaning", reason: "Multi-level townhomes put a lot of feet on a few steps." },
      { service: "carpet-cleaning", reason: "Builder-grade carpet in newer homes benefits from regular care." },
      { service: "pet-stain-odour-removal", reason: "Basement and family-room accidents, assessed honestly before treatment." },
    ],
    faqs: [
      { q: "Do you go as far as Winona and Fifty Point?", a: "Yes. We cover Stoney Creek from the Hamilton side through Winona and Fifty Point, and continue on to Grimsby." },
      { q: "Can you clean all the stairs in a three-storey townhouse?", a: "Yes. Count the carpeted steps on every flight, including any down to the basement or garage level, and add the landings. That gives us what we need to quote it." },
    ],
    nearby: ["hamilton", "binbrook", "grimsby", "burlington"],
  },
  {
    slug: "ancaster",
    name: "Ancaster",
    region: "hamilton",
    placeType: "Place",
    metaTitle: "Ancaster Carpet & Furniture Cleaning Services | Ironmark",
    metaDescription:
      "Carpet, sectional and area rug cleaning in Ancaster, including the Meadowlands and Old Ancaster. Mobile service, clear scope and a free quote first.",
    h1: "Carpet and Upholstery Cleaning in Ancaster",
    intro:
      "Larger homes mean more rooms, more furniture and more decisions about what really needs cleaning. We help you prioritize, then quote only what you want done.",
    sections: [
      {
        heading: "Cleaning a larger home without overpaying",
        paragraphs: [
          "In a detached home in the Meadowlands or Ancaster Heights, not every carpet needs attention at the same time. Guest rooms and formal spaces may be fine for another year, while the stairs, upstairs hall and family room are overdue. Walk us through how you use the house and we will suggest an order.",
          "Finished basements and home theatres are easy to forget. They usually hold the biggest sectional in the house and the least airflow, so we plan extra drying time for them.",
        ],
      },
      {
        heading: "Trail season comes home with you",
        paragraphs: [
          "With the Dundas Valley trails so close, mud, leaf litter and wet paws are part of life here. Let mud dry completely, vacuum it up, and leave anything that remains for us. Scrubbing wet mud mostly spreads it.",
          "Homes in and around the old village often have area rugs over original wood floors. We check the fibre and dyes first, and talk through protecting the floor underneath.",
        ],
      },
    ],
    neighbourhoods: ["Meadowlands", "Old Ancaster", "Ancaster Heights", "Harmony Hall", "Duff's Corners", "Jerseyville"],
    highlights: [
      { service: "sofa-couch-cleaning", reason: "Large sectionals in family rooms and finished basements." },
      { service: "area-rug-cleaning", reason: "Area rugs over hardwood, with fibre checks first." },
      { service: "carpet-cleaning", reason: "Prioritized room by room for larger floor plans." },
    ],
    faqs: [
      { q: "Can I have only some of the rooms cleaned?", a: "Of course. Many people rotate: high-traffic rooms and stairs one visit, bedrooms the next. List only the rooms you want in your request." },
      { q: "Can you clean a basement sectional that will not fit up the stairs?", a: "Yes. We clean furniture where it sits, so it does not have to be moved out of the basement. Good airflow matters for drying, so have a fan or dehumidifier ready if you own one." },
    ],
    nearby: ["hamilton", "dundas", "brantford", "stoney-creek"],
  },
  {
    slug: "dundas",
    name: "Dundas",
    region: "hamilton",
    placeType: "Place",
    metaTitle: "Dundas Carpet & Furniture Cleaning Services | Ironmark",
    metaDescription:
      "Carpet, stair, rug and furniture cleaning in Dundas. Compact tools for older valley homes, fibre checks before cleaning, and free quotes up front.",
    h1: "Carpet and Upholstery Cleaning in Dundas",
    intro:
      "Dundas homes have character, along with tight staircases, uneven floors and rugs with a history. We take the time to look before we clean.",
    sections: [
      {
        heading: "Working carefully in older homes",
        paragraphs: [
          "Many houses near downtown Dundas were built long before wall-to-wall carpet existed. Carpet was often added later, over old wood floors and steep stairs. We check how it is fastened and what is underneath, because loose edges and tired backing need gentler handling.",
          "Stair runners are popular here too. Wool and synthetic runners can often be cleaned in place. Sisal and jute usually should not be wet-cleaned, and we will tell you if yours falls into that group.",
        ],
      },
      {
        heading: "Damp, shade and drying time",
        paragraphs: [
          "The valley setting is part of the appeal, but shaded houses and stone basements can hold moisture. On cleaning day, plan for airflow: open doors between rooms, run fans and use a dehumidifier downstairs if you have one.",
          "In the Pleasant View, Highland Hills and Governor's Road areas, mid-century and newer homes are more likely to have full carpeted levels, and those are usually straightforward to schedule as a half or full house.",
        ],
      },
    ],
    neighbourhoods: ["Downtown Dundas", "Pleasant View", "Highland Hills", "University Gardens", "Governor's Road", "Sydenham"],
    highlights: [
      { service: "area-rug-cleaning", reason: "Rugs of mixed age and fibre, assessed before anything gets wet." },
      { service: "stair-cleaning", reason: "Narrow stairs and runners that need hand tools." },
      { service: "upholstery-cleaning", reason: "Inherited and second-hand pieces that deserve a fabric check." },
    ],
    faqs: [
      { q: "Can you clean an antique or inherited rug?", a: "Sometimes. Send photos of the front, back and fringe. If it is hand-knotted, fragile or has unstable dyes, we will recommend a specialist rather than take a chance on it." },
      { q: "Is parking near downtown Dundas a problem?", a: "It is manageable if we know ahead of time. Tell us whether you have a driveway or rely on street parking, so we can plan how to bring the equipment in." },
    ],
    nearby: ["hamilton", "ancaster", "burlington", "guelph"],
  },
  {
    slug: "grimsby",
    name: "Grimsby",
    region: "hamilton",
    placeType: "City",
    metaTitle: "Grimsby Carpet & Furniture Cleaning Services | Ironmark",
    metaDescription:
      "Carpet, couch, stair and mattress cleaning in Grimsby, from the lakeside condos to the streets under the Escarpment. Mobile service and free quotes.",
    h1: "Carpet and Upholstery Cleaning in Grimsby",
    intro:
      "Between the lake and the Escarpment, Grimsby packs in lakeside condos, commuter townhomes and long-settled family streets. Each one calls for a slightly different visit.",
    sections: [
      {
        heading: "Condos and townhomes by the water",
        paragraphs: [
          "The Grimsby on the Lake area has grown quickly, with condos and stacked townhomes near Casablanca Boulevard. Most have hard floors in the living space and carpet in the bedrooms, so the request is often a short list: one or two bedrooms, a sofa and a mattress. That works well as a single visit.",
          "For condos, confirm visitor parking and elevator access with your building, and check whether there are set hours for trades.",
        ],
      },
      {
        heading: "Commuter homes and weekend cottages",
        paragraphs: [
          "If you commute along the QEW, booking can be the hard part. Use the request form to choose a time of day that suits you, and add a note about access.",
          "Small historic cottages around Grimsby Beach have limited floor space and little room to move furniture. We plan those visits around what can be shifted and how the rooms will dry.",
        ],
      },
    ],
    neighbourhoods: ["Grimsby on the Lake", "Grimsby Beach", "Downtown Grimsby", "Casablanca", "Grimsby Mountain"],
    highlights: [
      { service: "mattress-cleaning", reason: "Easy to pair with carpeted condo bedrooms." },
      { service: "sofa-couch-cleaning", reason: "Cleaned inside the unit, with no elevator booking for furniture." },
      { service: "carpet-cleaning", reason: "Bedrooms, halls and finished basements in family homes." },
    ],
    faqs: [
      { q: "Is Grimsby within your regular service area?", a: "Yes. Grimsby is a short drive along the QEW from Hamilton and is part of our regular area." },
      { q: "Can you combine a bedroom carpet, a sofa and a mattress?", a: "Yes, combined visits are common and efficient. Select each service in the form and we will quote them together." },
    ],
    nearby: ["stoney-creek", "lincoln", "st-catharines", "hamilton"],
  },
  {
    slug: "binbrook",
    name: "Binbrook",
    region: "hamilton",
    placeType: "Place",
    metaTitle: "Binbrook Carpet & Furniture Cleaning Services | Ironmark",
    metaDescription:
      "Carpet, stair, sofa and mattress cleaning in Binbrook and Glanbrook, from new subdivisions to rural homes off Highway 56. Fixed prices, mobile service.",
    h1: "Carpet and Upholstery Cleaning in Binbrook",
    intro:
      "Binbrook has grown from a farm village into one of Hamilton's busiest new-home communities. Much of its carpet is still young, and looking after it early pays off.",
    sections: [
      {
        heading: "New subdivisions, young carpet",
        paragraphs: [
          "Many Binbrook homes were built in the last twenty years, with builder-grade carpet on the stairs, the upper hall and the bedrooms. That carpet is usually a synthetic that cleans well, but it flattens quickly in the traffic lanes if grit is left to work at the base of the pile.",
          "A first clean in the second or third year, before the lanes set, keeps those floors looking newer for longer. The stairs and the upper hall are usually the place to start.",
        ],
      },
      {
        heading: "Farm lanes, fields and the edge of town",
        paragraphs: [
          "Beyond the newer streets, Glanbrook is still farm country. Homes on rural lots bring in field dust in summer and mud in spring, and a back entry or mudroom often takes the worst of it.",
          "Tell us about long driveways, gates or dogs on the property, and where we can park close to the door.",
        ],
      },
    ],
    neighbourhoods: ["Binbrook Village", "Glanbrook", "Mount Hope", "Hannon", "Woodburn"],
    highlights: [
      { service: "stair-cleaning", reason: "Builder carpet on stairs flattens first in newer homes." },
      { service: "sofa-couch-cleaning", reason: "Family sectionals in open-plan main floors." },
      { service: "carpet-cleaning", reason: "Upper halls and bedrooms, before traffic lanes set in." },
    ],
    faqs: [
      { q: "Do you come out to Binbrook?", a: "Yes. Binbrook is part of the City of Hamilton, and it is a straightforward drive from our base in east Hamilton." },
      { q: "Do you clean rural homes around Glanbrook?", a: "Yes, including farmhouses and homes on larger lots near Woodburn and Mount Hope. Let us know about the driveway and parking when you book." },
    ],
    nearby: ["stoney-creek", "hamilton", "caledonia"],
  },
  {
    slug: "caledonia",
    name: "Caledonia",
    region: "hamilton",
    placeType: "Place",
    metaTitle: "Caledonia Carpet & Furniture Cleaning Services | Ironmark",
    metaDescription:
      "Carpet, couch, stair and rug cleaning in Caledonia and nearby Haldimand County, from homes near the Grand River to rural properties. Fixed prices.",
    h1: "Carpet and Upholstery Cleaning in Caledonia",
    intro:
      "Caledonia sits on the Grand River, a short drive south of Hamilton along Highway 6. It mixes older homes near the main street, newer subdivisions and rural properties across Haldimand County.",
    sections: [
      {
        heading: "Older homes near the river",
        paragraphs: [
          "Houses near downtown and Argyle Street often have narrow staircases, a carpeted bedroom or two upstairs and hardwood or vinyl below. Compact tools make the stairs and the smaller rooms manageable.",
          "Homes close to the river can feel damp in summer. A dehumidifier or air conditioning helps carpet dry after cleaning, and helps it stay fresh between cleans.",
        ],
      },
      {
        heading: "Newer streets and country properties",
        paragraphs: [
          "Newer homes on the edges of town tend to have full carpeted upper floors and finished basements. Rural properties have their own challenges: gravel driveways, farm dust and a lot of boots by the back door.",
          "Let us know about long driveways or gates when you book, so we can park close to the entrance.",
        ],
      },
    ],
    neighbourhoods: ["Downtown Caledonia", "York", "Cayuga", "Hagersville", "Haldimand County"],
    highlights: [
      { service: "stair-cleaning", reason: "Narrow stairs in older homes near the main street." },
      { service: "pet-stain-odour-removal", reason: "Farm dogs and indoor cats on carpeted upper floors." },
      { service: "area-rug-cleaning", reason: "Rugs over hardwood and vinyl in older houses." },
    ],
    faqs: [
      { q: "Do you travel to Caledonia?", a: "Yes. Caledonia is a straightforward drive south from Hamilton on Highway 6, and we serve nearby Haldimand County communities too." },
      { q: "Can you clean a farmhouse or rural home?", a: "Yes. Tell us about the driveway, parking and any animals on the property, and we will plan the visit around them." },
    ],
    nearby: ["binbrook", "hamilton", "brantford"],
  },
  {
    slug: "burlington",
    name: "Burlington",
    region: "gta",
    placeType: "City",
    priority: true,
    metaTitle: "Burlington Carpet & Furniture Cleaning Services | Ironmark",
    metaDescription:
      "Carpet, upholstery and sofa cleaning in Burlington, from Aldershot and downtown to Millcroft and Alton Village. Mobile service with free quotes.",
    h1: "Carpet and Upholstery Cleaning in Burlington",
    intro:
      "Burlington is just across the bay from us. We clean carpets, stairs, sofas and rugs for homes from the lakeshore up to the newer communities north of Dundas Street.",
    sections: [
      {
        heading: "Different decades, different carpet",
        paragraphs: [
          "Homes in Aldershot, Roseland and the south end often combine original hardwood with rugs and carpeted bedrooms. Headon Forest, Brant Hills and Millcroft were largely built when broadloom was standard, so full carpeted upper floors are still common. In Alton Village and the Orchard, newer homes usually keep carpet to the stairs and bedrooms.",
          "Tell us roughly when your home was built and whether the carpet is original. Age and fibre affect both the approach and what we can realistically expect from it.",
        ],
      },
      {
        heading: "Selling, staging or settling in",
        paragraphs: [
          "If you are listing your home, book the cleaning after the painters and before the photographer, with at least a full day in between so everything is dry and the furniture is back in place.",
          "Buyers have it easier: the days between possession and the moving truck are the best chance you will get to clean empty rooms wall to wall.",
        ],
      },
    ],
    neighbourhoods: ["Aldershot", "Downtown Burlington", "Roseland", "Tyandaga", "Brant Hills", "Headon Forest", "Millcroft", "The Orchard", "Alton Village"],
    highlights: [
      { service: "carpet-cleaning", reason: "Full carpeted upper floors in many north Burlington homes." },
      { service: "upholstery-cleaning", reason: "Dining chairs and accent pieces, tested before cleaning." },
      { service: "stair-cleaning", reason: "Often the only carpet on show from the front door." },
    ],
    faqs: [
      { q: "Do you clean condos in downtown Burlington?", a: "Yes. Let us know about parking, elevator bookings and any hours your building sets for contractors, so we can schedule around them." },
      { q: "How far ahead of a home sale should I book?", a: "Aim for two to three days before photos or the first showing. That leaves time for drying and for putting furniture back." },
    ],
    nearby: ["hamilton", "oakville", "stoney-creek", "dundas"],
  },
  {
    slug: "oakville",
    name: "Oakville",
    region: "gta",
    placeType: "City",
    metaTitle: "Oakville Carpet & Furniture Cleaning Services | Ironmark",
    metaDescription:
      "Carpet, area rug and fine-fabric upholstery cleaning in Oakville, with fibre and dye checks before we start. Mobile service and a free written quote.",
    h1: "Carpet and Upholstery Cleaning in Oakville",
    intro:
      "Wool carpet, designer fabrics and large area rugs need a careful eye. We identify the material first, and we are comfortable telling you when something should go to a specialist.",
    sections: [
      {
        heading: "Know the fibre before you book",
        paragraphs: [
          "Wool, viscose and linen blends look beautiful and behave very differently when they get wet. Wool can be cleaned with the right care. Viscose, sometimes sold as bamboo silk or art silk, loses strength and can yellow or go flat, so it is often a poor candidate for wet cleaning.",
          "If you have the purchase receipt, a sample or a care tag, send a photo with your request. It is the quickest way to an accurate quote for rugs and furniture.",
        ],
      },
      {
        heading: "From Old Oakville to the Preserve",
        paragraphs: [
          "In Glen Abbey, River Oaks and Joshua Creek, family homes often have carpeted stairs, upper halls and finished lower levels. North of Dundas Street, newer homes and townhouses tend to have less carpet but more stairs.",
          "We can schedule one room or several areas of the house in a single visit. If you are having work done at home, book the cleaning after the dusty trades have finished.",
        ],
      },
    ],
    neighbourhoods: ["Old Oakville", "Bronte", "Glen Abbey", "River Oaks", "Joshua Creek", "West Oak Trails", "The Preserve", "College Park"],
    highlights: [
      { service: "area-rug-cleaning", reason: "Fibre and dye checks matter most with higher-value rugs." },
      { service: "upholstery-cleaning", reason: "Delicate and custom fabrics are tested, or declined, before cleaning." },
      { service: "carpet-cleaning", reason: "Stairs, upper halls and finished lower levels." },
    ],
    faqs: [
      { q: "Can you clean wool carpet?", a: "Often, yes. Wool needs a gentler approach with suitable products and limited moisture. Tell us it is wool when you request your quote so we can plan for it." },
      { q: "My rug might be viscose. How can I tell?", a: "Check the label for viscose, rayon, bamboo silk, art silk or Tencel. A very shiny rug that feels cool and crushes easily is another clue. Send us photos before anyone puts water on it." },
    ],
    nearby: ["burlington", "mississauga"],
  },
  {
    slug: "mississauga",
    name: "Mississauga",
    region: "gta",
    placeType: "City",
    metaTitle: "Mississauga Carpet & Furniture Cleaning Services | Ironmark",
    metaDescription:
      "Carpet, sofa and mattress cleaning in Mississauga condos, townhomes and houses. We plan around elevators, parking and building rules. Free quotes.",
    h1: "Carpet and Upholstery Cleaning in Mississauga",
    intro:
      "A high-rise near Square One and a detached home in Erin Mills are two very different appointments. Tell us which one you have and we will plan for it.",
    sections: [
      {
        heading: "High-rise appointments that run smoothly",
        paragraphs: [
          "In City Centre and along Hurontario, access is half the job. Before you book, ask your property manager about visitor parking, service elevator bookings, contractor requirements and permitted hours. Add the answers to your request and we will confirm what we can accommodate.",
          "Condo requests are often furniture first: a sofa, a sectional, a mattress, perhaps one carpeted bedroom. Those are all cleaned inside your unit.",
        ],
      },
      {
        heading: "Family homes in the west and north",
        paragraphs: [
          "Erin Mills, Meadowvale and Churchill Meadows have plenty of two-storey homes with carpeted bedrooms, stairs and basements used by several generations at once. When a house is busy, we can split the work so that bedrooms are dry before evening.",
          "Older areas such as Port Credit and Streetsville bring a mix of rugs, hardwood and smaller carpeted rooms, which makes combining several small items in one visit worthwhile.",
        ],
      },
    ],
    neighbourhoods: ["City Centre", "Port Credit", "Streetsville", "Erin Mills", "Meadowvale", "Churchill Meadows", "Lorne Park", "Cooksville"],
    highlights: [
      { service: "sofa-couch-cleaning", reason: "Cleaned in your unit, with nothing to move through the lobby." },
      { service: "mattress-cleaning", reason: "A practical add-on when the bedroom carpet is being done." },
      { service: "carpet-cleaning", reason: "Bedrooms, stairs and shared basements in family homes." },
    ],
    faqs: [
      { q: "What do you need to know about my condo building?", a: "Parking, buzzer or concierge instructions, elevator booking rules, permitted work hours and any documents your management requires from contractors. Please check these before the appointment is confirmed." },
      { q: "Can bedrooms be dry by the same evening?", a: "Often, if we start with the bedrooms early in the day and there is good airflow. Thick carpet, humidity and heavy soil all add time, so we cannot promise an exact hour." },
    ],
    nearby: ["oakville", "burlington"],
  },
  {
    slug: "st-catharines",
    name: "St. Catharines",
    region: "niagara",
    placeType: "City",
    metaTitle: "St. Catharines Carpet & Furniture Cleaning Services | Ironmark",
    metaDescription:
      "Carpet, couch and mattress cleaning in St. Catharines for family homes, student rentals and downsizers. Mobile service with free, itemized quotes.",
    h1: "Carpet and Upholstery Cleaning in St. Catharines",
    intro:
      "From Port Dalhousie to the streets around Brock, St. Catharines has everything from long-held family homes to rentals that change hands every spring.",
    sections: [
      {
        heading: "Rentals near Brock University",
        paragraphs: [
          "Student houses in Glenridge and nearby streets take a lot of wear in eight months. Landlords usually get the best value by cleaning bedrooms, stairs and common-room furniture together in the gap between leases.",
          "Before you book, walk the rooms with your phone and photograph anything that worries you. We can tell you which marks are worth treating and where replacing the carpet makes more sense.",
        ],
      },
      {
        heading: "Long-time homes and downsizing",
        paragraphs: [
          "In the north end and Merritton, many bungalows and side-splits have carpet that has been well looked after for decades. If the backing is sound, a careful clean can carry it through to a sale or a move.",
          "Helping a parent downsize? We can quote the carpet that stays with the house and the furniture that is moving, as two separate lines.",
        ],
      },
    ],
    neighbourhoods: ["Port Dalhousie", "Glenridge", "Merritton", "North End", "Western Hill", "Downtown St. Catharines", "Port Weller"],
    highlights: [
      { service: "carpet-cleaning", reason: "Between-lease cleans and older carpet with life left in it." },
      { service: "upholstery-cleaning", reason: "Freshen the furniture that is coming with you." },
      { service: "mattress-cleaning", reason: "Useful for furnished rentals at turnover." },
    ],
    faqs: [
      { q: "Can you work around a lease turnover date?", a: "We will do our best. Turnover dates are popular, so send your request early and tell us exactly when the unit will be empty and who can let us in." },
      { q: "Can I get separate prices for the carpet and the furniture?", a: "Yes. Ask for an itemized quote in the notes and we will list each part on its own line." },
    ],
    nearby: ["niagara-on-the-lake", "niagara-falls", "lincoln", "welland"],
  },
  {
    slug: "niagara-falls",
    name: "Niagara Falls",
    region: "niagara",
    placeType: "City",
    metaTitle: "Niagara Falls Carpet & Furniture Cleaning Services | Ironmark",
    metaDescription:
      "Carpet, upholstery and mattress cleaning in Niagara Falls for homeowners and short-term rental hosts. Request a date and get a free quote online.",
    h1: "Carpet and Upholstery Cleaning in Niagara Falls",
    intro:
      "People live here as well as visit. We clean for local households, and for hosts who need a place guest-ready before the next check-in.",
    sections: [
      {
        heading: "For vacation rental hosts",
        paragraphs: [
          "Guests notice soft furnishings. A sofa bed, an upholstered headboard and the carpet beside it collect a season's worth of strangers, and regular turnover cleaning rarely touches them.",
          "The key is drying time. Block at least one night, and preferably two, between the cleaning and your next arrival. Quieter weeks between late fall and early spring are the easiest time to do the whole unit.",
        ],
      },
      {
        heading: "For everyday homes",
        paragraphs: [
          "In Stamford, Chippawa and the newer subdivisions around Garner Road, requests look much like anywhere else: bedrooms, stairs, the family-room couch and the spot where the dog sleeps.",
          "Road salt is a winter regular. White, crusty marks near the door should be vacuumed once dry, then lightly blotted with cool water. If they keep returning, there is more salt lower in the pile than blotting can reach.",
        ],
      },
    ],
    neighbourhoods: ["Stamford", "Chippawa", "Lundy's Lane", "Garner", "Drummondville", "Mount Carmel", "Silvertown"],
    highlights: [
      { service: "mattress-cleaning", reason: "A step beyond fresh sheets for guest rooms." },
      { service: "sofa-couch-cleaning", reason: "Sofa beds and living-room seating that see heavy turnover." },
      { service: "carpet-cleaning", reason: "Off-season deep cleans and everyday family rooms." },
    ],
    faqs: [
      { q: "Can you clean an Airbnb or vacation rental?", a: "Yes, for residential units. Tell us the check-out and next check-in dates so we can advise whether there is enough drying time in between." },
      { q: "How do I get winter salt out of the entrance carpet?", a: "Let it dry, vacuum thoroughly, then blot with a little cool water and a clean cloth. Avoid soaking it. If residue comes back, it is ready for a proper clean." },
    ],
    nearby: ["niagara-on-the-lake", "st-catharines", "welland", "fort-erie"],
  },
  {
    slug: "niagara-on-the-lake",
    name: "Niagara-on-the-Lake",
    region: "niagara",
    placeType: "City",
    metaTitle: "Niagara-on-the-Lake Carpet & Furniture Cleaning Services | Ironmark",
    metaDescription:
      "Careful carpet, rug and upholstery cleaning in Niagara-on-the-Lake, Virgil, St. Davids and Queenston. Fibre checks first, with free quotes.",
    h1: "Carpet, Rug and Upholstery Cleaning in Niagara-on-the-Lake",
    intro:
      "Heritage houses, quality furnishings and the occasional glass of red. In Niagara-on-the-Lake, knowing when to be gentle matters as much as knowing how to clean.",
    sections: [
      {
        heading: "Heritage rooms and traditional furnishings",
        paragraphs: [
          "Homes in the Old Town often have wool carpet, traditional rugs and upholstered pieces that have been in the family for years. We inspect fibre, dye and construction first. If a piece is fragile or valuable enough to need a specialist facility, we will say so plainly.",
          "In Virgil, St. Davids and Niagara on the Green, newer homes and bungalow communities are more straightforward: bedroom carpet, stairs to a finished lower level and the furniture in the great room.",
        ],
      },
      {
        heading: "About that red wine",
        paragraphs: [
          "In wine country it is a question of when. Blot straight away with a clean white cloth, working from the outside in. Dab with cool water and blot again. Skip the salt, the white wine and the coloured cleaning products, and call us if a shadow remains.",
          "Time is the deciding factor. A spill handled the same day has much better odds than one discovered under a side table a month later.",
        ],
      },
    ],
    neighbourhoods: ["Old Town", "Virgil", "St. Davids", "Queenston", "Niagara on the Green", "Glendale"],
    highlights: [
      { service: "area-rug-cleaning", reason: "Traditional rugs are assessed before anything else happens." },
      { service: "upholstery-cleaning", reason: "Older fabrics get a hidden-area test first." },
      { service: "carpet-cleaning", reason: "Wool and synthetic carpet, each handled on its own terms." },
    ],
    faqs: [
      { q: "Can red wine be removed from carpet?", a: "Often it can be reduced or removed if it is treated quickly. Wine that has dried, been scrubbed or been treated with the wrong product may leave a permanent mark. Tell us when it happened and what you have tried." },
      { q: "Do you clean for bed and breakfasts?", a: "We clean residential properties, and can look at guest rooms in a home-based B&B. Share the number of rooms and your quiet dates, and we will let you know." },
    ],
    nearby: ["st-catharines", "niagara-falls", "fort-erie", "lincoln"],
  },
  {
    slug: "lincoln",
    name: "Lincoln",
    region: "niagara",
    placeType: "City",
    metaTitle: "Lincoln Carpet & Furniture Cleaning Services | Ironmark",
    metaDescription:
      "Carpet, couch, rug and mattress cleaning in Lincoln, including Beamsville, Vineland and Jordan. Mobile service with fixed prices and free quotes.",
    h1: "Carpet and Upholstery Cleaning in Lincoln",
    intro:
      "Lincoln stretches from the lake up the Escarpment, taking in Beamsville, Vineland and Jordan. It is wine and greenhouse country, with farmhouses, village homes and newer subdivisions side by side.",
    sections: [
      {
        heading: "Beamsville's newer streets",
        paragraphs: [
          "Beamsville has grown with new townhomes and family houses. Many have carpeted bedrooms and stairs, and a finished basement that becomes the family room. That usually means stairs, an upper hall and a busy sectional.",
          "If you live in a townhome complex, mention any visitor parking rules when you book.",
        ],
      },
      {
        heading: "Farmhouses, wineries and seasonal work",
        paragraphs: [
          "Around Vineland and Jordan, older farmhouses and village homes have their own character: narrow stairs, older fabric and area rugs over original floors. Harvest season brings mud, dust and long days.",
          "If you work in the vineyards or greenhouses, tell us which days suit you and we will try to work around the harvest.",
        ],
      },
    ],
    neighbourhoods: ["Beamsville", "Vineland", "Jordan", "Jordan Station", "Campden", "Vineland Station"],
    highlights: [
      { service: "carpet-cleaning", reason: "Bedrooms and basements in Beamsville's newer homes." },
      { service: "area-rug-cleaning", reason: "Rugs over original floors in village homes." },
      { service: "upholstery-cleaning", reason: "Older chairs and heirloom fabric, tested first." },
    ],
    faqs: [
      { q: "Do you serve all of Lincoln?", a: "Yes, including Beamsville, Vineland, Jordan and the rural areas on the Bench. Lincoln is just past Grimsby on the QEW." },
      { q: "Can you clean a short-term rental or guest suite?", a: "Yes. Tell us your turnover dates and we will try to fit the cleaning in between guests, with time left for drying." },
    ],
    nearby: ["grimsby", "st-catharines", "welland"],
  },
  {
    slug: "welland",
    name: "Welland",
    region: "niagara",
    placeType: "City",
    metaTitle: "Welland Carpet & Furniture Cleaning Services | Ironmark",
    metaDescription:
      "Carpet, couch, stair and mattress cleaning in Welland, from older homes near the canal to rentals near Niagara College. Fixed prices, mobile service.",
    h1: "Carpet and Upholstery Cleaning in Welland",
    intro:
      "Welland grew up around the canal, and its streets show it: older brick homes near downtown, postwar bungalows, newer subdivisions and plenty of rentals near Niagara College.",
    sections: [
      {
        heading: "Older homes and postwar bungalows",
        paragraphs: [
          "Many Welland homes were built in the middle of the last century. They often have one level of living space, carpeted bedrooms and a basement finished over the years. Basement carpet needs good drying, so we plan the airflow with you.",
          "If the basement has ever taken on water, tell us when you book. It affects how we clean and what we can expect.",
        ],
      },
      {
        heading: "Student rentals and turnovers",
        paragraphs: [
          "Rentals near Niagara College turn over regularly, often at the end of the school year. Cleaning carpets and mattresses while the unit is empty makes the job quicker and the result more even.",
          "Landlords and tenants can both book. Tell us whether the unit will be empty and who will let us in.",
        ],
      },
    ],
    neighbourhoods: ["Downtown Welland", "North Welland", "Dain City", "Crowland", "Cooks Mills", "Niagara College area"],
    highlights: [
      { service: "carpet-cleaning", reason: "Bungalow bedrooms and finished basements." },
      { service: "mattress-cleaning", reason: "Rentals and student housing between leases." },
      { service: "pet-stain-odour-removal", reason: "Older carpet with a pet history." },
    ],
    faqs: [
      { q: "Do you serve all of Welland?", a: "Yes, from downtown and North Welland to Dain City and Cooks Mills. Welland is part of our regular Niagara area." },
      { q: "Can you clean a rental between tenants?", a: "Yes. An empty unit is the best time. Tell us the move-out and move-in dates when you book." },
    ],
    nearby: ["st-catharines", "niagara-falls", "fort-erie", "lincoln"],
  },
  {
    slug: "fort-erie",
    name: "Fort Erie",
    region: "niagara",
    placeType: "City",
    metaTitle: "Fort Erie Carpet & Furniture Cleaning Services | Ironmark",
    metaDescription:
      "Carpet, couch, rug and mattress cleaning in Fort Erie, Crystal Beach, Ridgeway and Stevensville, for beach homes, cottages and family homes. Fixed prices.",
    h1: "Carpet and Upholstery Cleaning in Fort Erie",
    intro:
      "Fort Erie runs from the Peace Bridge along the Niagara River to the beaches of Lake Erie. Its homes range from older houses in the north end to cottages and year-round beach homes in Crystal Beach.",
    sections: [
      {
        heading: "Beach homes and cottages",
        paragraphs: [
          "In Crystal Beach and along the lakeshore, sand comes indoors with every trip to the water. It settles deep in carpet and rugs, where it wears the fibres like sandpaper. Regular vacuuming, especially near the entrances, helps more than anything else.",
          "Cottages that have been closed for the winter can smell musty. Air them out for a day or two before the cleaning.",
        ],
      },
      {
        heading: "Year-round homes and families",
        paragraphs: [
          "Ridgeway, Stevensville and the north end have family homes with carpeted bedrooms, basements and stairs. A combined visit for carpets, stairs and furniture is usually the most efficient choice.",
          "Fort Erie is at the far end of our Niagara area, so a flexible date helps us fit you in sooner.",
        ],
      },
    ],
    neighbourhoods: ["Bridgeburg", "Crystal Beach", "Ridgeway", "Stevensville", "Douglastown", "Garrison Road"],
    highlights: [
      { service: "area-rug-cleaning", reason: "Sandy entry rugs in beach homes." },
      { service: "mattress-cleaning", reason: "Cottage and rental beds before the season." },
      { service: "carpet-cleaning", reason: "Family homes in Ridgeway and Stevensville." },
    ],
    faqs: [
      { q: "Do you travel to Fort Erie?", a: "Yes, including Crystal Beach, Ridgeway and Stevensville. Booking a few days ahead, with a flexible date, helps us plan the route." },
      { q: "Can you clean a cottage before the summer season?", a: "Yes. Spring is a popular time to clean cottages and rentals before guests arrive. Book early if you have a fixed opening date." },
    ],
    nearby: ["niagara-falls", "welland", "niagara-on-the-lake"],
  },
  {
    slug: "kitchener",
    name: "Kitchener",
    region: "waterloo",
    placeType: "City",
    metaTitle: "Kitchener Carpet & Furniture Cleaning Services | Ironmark",
    metaDescription:
      "Carpet, stair, couch and pet stain cleaning in Kitchener homes, from Forest Heights to Doon South. Request a date online and get a free quote.",
    h1: "Carpet and Upholstery Cleaning in Kitchener",
    intro:
      "Side-splits in Forest Heights, brick houses by Victoria Park, new townhomes in Huron Park. We clean carpets and furniture in all of them.",
    sections: [
      {
        heading: "Split-levels and finished basements",
        paragraphs: [
          "Forest Heights, Stanley Park and Country Hills have many side-split and back-split homes. They come with several short flights of stairs rather than one long one, so count every carpeted step when you ask for a quote.",
          "Lower levels in these homes are usually the TV room, the playroom and the pet's favourite place. They are also cooler and slower to dry. Set the furnace fan to On rather than Auto and leave doors open for a few hours.",
        ],
      },
      {
        heading: "Newer communities in the south end",
        paragraphs: [
          "Around Doon South and Huron Park, homes are newer and often have carpet only on the stairs and upper level. Cleaning those together keeps the whole run looking consistent.",
          "We travel from Hamilton, so combining carpets, stairs and furniture in one visit is the sensible way to plan a Kitchener appointment. If a neighbour or family member wants a quote too, mention it.",
        ],
      },
    ],
    neighbourhoods: ["Forest Heights", "Stanley Park", "Victoria Park", "Doon South", "Huron Park", "Country Hills", "Westmount"],
    highlights: [
      { service: "stair-cleaning", reason: "Side-splits have short flights that add up." },
      { service: "pet-stain-odour-removal", reason: "Lower-level accidents are often missed until the weather turns humid." },
      { service: "carpet-cleaning", reason: "Playrooms, bedrooms and basement family rooms." },
    ],
    faqs: [
      { q: "How do I count stairs in a split-level home?", a: "Add up the carpeted steps in each short flight and note any landings. Skip steps that are bare wood. A total such as 'three flights, 19 steps, one landing' is perfect." },
      { q: "Do you cover Waterloo and Cambridge as well?", a: "Yes. We serve all three cities along with Guelph and nearby communities. Use your postal code in the form and we will confirm." },
    ],
    nearby: ["waterloo", "cambridge", "guelph", "brantford"],
  },
  {
    slug: "waterloo",
    name: "Waterloo",
    region: "waterloo",
    placeType: "City",
    metaTitle: "Waterloo Carpet & Furniture Cleaning Services | Ironmark",
    metaDescription:
      "Carpet, couch and mattress cleaning in Waterloo for student rentals, condos and family homes. Turnover-friendly planning and free quotes.",
    h1: "Carpet and Upholstery Cleaning in Waterloo",
    intro:
      "With two universities in town, Waterloo moves house more often than most cities. We clean for the people leaving, the people arriving and the families who stay put.",
    sections: [
      {
        heading: "Three terms, constant turnover",
        paragraphs: [
          "Co-op schedules mean Waterloo rentals can change hands in January, May and September, not only once a year. If you manage units near Northdale or Uptown, it helps to plan cleaning dates a term ahead.",
          "Tenants: check your lease to see whether professional cleaning is expected, and take photos before and after. Ask us for an itemized invoice if you need one for your records.",
        ],
      },
      {
        heading: "Family neighbourhoods",
        paragraphs: [
          "Beechwood, Laurelwood, Eastbridge and Colonial Acres are a different pace. Homes often have carpeted bedrooms, a finished basement and a well-loved sectional, and the priority is fitting the visit around school and work.",
          "Leave the date flexible on your request if you can. It gives us more ways to group Waterloo Region appointments and find you a time.",
        ],
      },
    ],
    neighbourhoods: ["Uptown Waterloo", "Northdale", "Beechwood", "Laurelwood", "Eastbridge", "Lakeshore", "Colonial Acres"],
    highlights: [
      { service: "mattress-cleaning", reason: "For furnished rentals and second-hand finds between terms." },
      { service: "carpet-cleaning", reason: "Empty-unit cleans at the end of a lease." },
      { service: "sofa-couch-cleaning", reason: "Shared-house couches and family sectionals alike." },
    ],
    faqs: [
      { q: "Can I get a receipt for my landlord?", a: "Yes. Tell us in the notes that you need an itemized invoice showing the address and the rooms cleaned." },
      { q: "When should landlords book for a September turnover?", a: "As soon as you know the vacancy dates. Late August is busy across the region, so a few weeks of notice makes it much easier to secure a time." },
    ],
    nearby: ["kitchener", "cambridge", "guelph", "brantford"],
  },
  {
    slug: "cambridge",
    name: "Cambridge",
    region: "waterloo",
    placeType: "City",
    metaTitle: "Cambridge Carpet & Furniture Cleaning Services | Ironmark",
    metaDescription:
      "Carpet, stair, rug and couch cleaning in Cambridge, Ontario: Galt, Preston and Hespeler. Mobile service, honest advice and free quotes.",
    h1: "Carpet and Upholstery Cleaning in Cambridge",
    intro:
      "Galt, Preston and Hespeler each have their own feel, and their own housing. We bring the same careful inspection to every one of them.",
    sections: [
      {
        heading: "Old stone, old stairs",
        paragraphs: [
          "Galt is known for its limestone and granite buildings, and the houses around its core often have tall ceilings, narrow stairs and rooms that were never designed for wall-to-wall carpet. We look at seams, edges and what lies below before using moisture.",
          "Converted units in older buildings may have limited parking and no elevator. Include the floor number and the closest place to unload when you send your request.",
        ],
      },
      {
        heading: "Hespeler and the 401 corridor",
        paragraphs: [
          "North Cambridge and Hespeler have many newer family homes whose owners commute along the 401. If nobody is home during the day, tell us in the notes. We will work out access and a walk-through time that suits you.",
          "If the carpet in the main hall is the problem but the bedrooms are fine, request just the hall and stairs. There is no need to clean what does not need cleaning.",
        ],
      },
    ],
    neighbourhoods: ["Galt", "West Galt", "Preston", "Hespeler", "North Galt", "Blair"],
    highlights: [
      { service: "stair-cleaning", reason: "Narrow heritage stairs and busy entry halls." },
      { service: "area-rug-cleaning", reason: "Rugs over original floors, assessed for fibre and dye." },
      { service: "carpet-cleaning", reason: "Family homes in Hespeler and north Cambridge." },
    ],
    faqs: [
      { q: "Does someone need to be home?", a: "An adult should be there for the walk-through at the start and, ideally, at the end. If that is difficult, mention it in your request and we can talk through the options." },
      { q: "Can you clean only a hallway and stairs?", a: "You can request any combination of areas. Since we travel to Cambridge, we will let you know if adding a room or a piece of furniture would make better use of the visit." },
    ],
    nearby: ["kitchener", "guelph", "brantford", "waterloo"],
  },
  {
    slug: "guelph",
    name: "Guelph",
    region: "waterloo",
    placeType: "City",
    metaTitle: "Guelph Carpet & Furniture Cleaning Services | Ironmark",
    metaDescription:
      "Carpet, couch and pet stain cleaning in Guelph, with practical advice on hard water and detergent residue. Mobile service and free quotes.",
    h1: "Carpet and Upholstery Cleaning in Guelph",
    intro:
      "If you have shampooed a carpet in Guelph and watched it get dirty again within weeks, your water and leftover detergent may be part of the story.",
    sections: [
      {
        heading: "Hard water and sticky carpet",
        paragraphs: [
          "Guelph relies on groundwater, and it is hard. Minerals make detergent less effective, so it is tempting to add more. With a rental machine, the extra soap can stay in the pile, feel stiff or tacky, and attract new soil.",
          "If you have used a home machine recently, tell us how often and with which product. Removing residue may need to be part of the plan, and it is useful to know before we start.",
        ],
      },
      {
        heading: "Around the university and the south end",
        paragraphs: [
          "Houses near the University of Guelph, including the Old University area and Kortright, include many shared rentals. Carpeted bedrooms, stairs and common-room couches are the usual list at the end of term.",
          "In the south end, newer townhomes have carpeted stairs and upper floors, while older homes around Exhibition Park lean toward rugs and hardwood. If pet accidents are part of the picture in either kind of home, our answer always starts with an assessment.",
        ],
      },
    ],
    neighbourhoods: ["Exhibition Park", "Old University", "Kortright", "South End", "St. George's", "Downtown Guelph", "Westminster Woods"],
    highlights: [
      { service: "carpet-cleaning", reason: "Including carpets with residue from home machines." },
      { service: "pet-stain-odour-removal", reason: "Assessed first, with realistic expectations." },
      { service: "upholstery-cleaning", reason: "Shared-house seating and family favourites." },
    ],
    faqs: [
      { q: "Why does my carpet get dirty so quickly after I shampoo it?", a: "Leftover detergent is a common cause. It stays slightly sticky and holds on to soil from shoes and socks. Using less product and more rinsing helps, and hard water can make the problem worse." },
      { q: "Does hard water affect professional cleaning?", a: "It is something to account for, mainly in how products are chosen and how thoroughly the carpet is rinsed. Tell us if your home has a water softener." },
    ],
    nearby: ["cambridge", "kitchener", "waterloo"],
  },
  {
    slug: "brantford",
    name: "Brantford",
    region: "waterloo",
    placeType: "City",
    metaTitle: "Brantford Carpet & Furniture Cleaning Services | Ironmark",
    metaDescription:
      "Carpet, stair, couch and mattress cleaning in Brantford, from West Brant to Lynden Hills. An easy trip from Hamilton, with free no-obligation quotes.",
    h1: "Carpet and Upholstery Cleaning in Brantford",
    intro:
      "Brantford is an easy run down Highway 403 from Hamilton. We clean for new families in West Brant, long-time owners in the north end, and everyone in between.",
    sections: [
      {
        heading: "New to Brantford?",
        paragraphs: [
          "Plenty of people have moved here from Hamilton and the GTA for more space. If you have just taken possession of a resale home, clean the carpets before the furniture arrives. You can reach every corner, and you start fresh with no unknown history underfoot.",
          "Ask the seller about pets and past leaks if you have the chance. It helps us tell the difference between a surface stain and a deeper problem.",
        ],
      },
      {
        heading: "West Brant to the north end",
        paragraphs: [
          "West Brant's newer subdivisions mean young carpet, young families and a lot of traffic on the stairs. In Brier Park, Lynden Hills and Greenbrier, homes are older and frequently have carpeted basements where airflow matters most.",
          "In Holmedale and Eagle Place, smaller older houses suit a combined visit: one carpeted room, the stairs, a rug and the couch, all quoted together.",
        ],
      },
    ],
    neighbourhoods: ["West Brant", "Brier Park", "Lynden Hills", "Holmedale", "Eagle Place", "Greenbrier", "Terrace Hill"],
    highlights: [
      { service: "carpet-cleaning", reason: "Ideal between possession and moving day." },
      { service: "pet-stain-odour-removal", reason: "For odours that came with the house." },
      { service: "sofa-couch-cleaning", reason: "Add the couch to any carpet visit." },
    ],
    faqs: [
      { q: "Can you clean before I move in?", a: "Yes, and it is the best time. Send us your possession date and the date the movers arrive, and leave at least a day between the cleaning and the furniture if you can." },
      { q: "Do you serve Paris and other parts of Brant County?", a: "We consider requests from communities near Brantford. Enter your postal code in the quote form and we will confirm whether we can get to you." },
    ],
    nearby: ["ancaster", "hamilton", "caledonia", "cambridge"],
  },
];

export const getArea = (slug: string) => areas.find((a) => a.slug === slug);
export const priorityAreas = areas.filter((a) => a.priority);
export const areasByRegion = regions.map((r) => ({ ...r, areas: areas.filter((a) => a.region === r.id) }));
