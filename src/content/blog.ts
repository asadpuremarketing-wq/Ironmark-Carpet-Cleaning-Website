/**
 * Blog articles. Paragraphs and list items support inline links: [text](/path).
 * Add a new object to publish a post; routes, schema and the sitemap follow.
 */
export type Block =
  | { type: "p"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "note"; text: string };

export type Post = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  category: string;
  published: string;
  updated?: string;
  image: { src: string; alt: string };
  /** Short, direct answer shown at the top of the article. */
  answer: string;
  sections: { heading: string; blocks: Block[] }[];
  services: string[];
};

const p = (text: string): Block => ({ type: "p", text });
const ul = (...items: string[]): Block => ({ type: "list", items });
const ol = (...items: string[]): Block => ({ type: "list", items, ordered: true });

const img = {
  carpet: { src: "/images/services/carpet-cleaning.jpg", alt: "Carpet extraction wand cleaning light grey carpet" },
  room: { src: "/images/clean-living-room.jpg", alt: "Bright living room with clean light grey wall-to-wall carpet" },
  upholstery: { src: "/images/services/upholstery-cleaning.jpg", alt: "Fabric armchair being cleaned with a handheld upholstery tool" },
  pet: { src: "/images/services/pet-stain-odour-removal.jpg", alt: "Dog lying on light grey living room carpet" },
  rug: { src: "/images/services/area-rug-cleaning.jpg", alt: "Patterned area rug with fringe on a hardwood floor" },
  sofa: { src: "/images/services/sofa-couch-cleaning.jpg", alt: "Bright living room with a fabric sectional on a light rug" },
  stairs: { src: "/images/services/stair-cleaning.jpg", alt: "Carpeted staircase in a bright front hall" },
};

export const posts: Post[] = [
  {
    slug: "carpet-cleaning-cost-hamilton",
    title: "How Much Does Carpet Cleaning Cost in Hamilton?",
    metaTitle: "Carpet Cleaning Cost in Hamilton: What Affects It | Ironmark",
    description:
      "What drives the price of carpet cleaning in Hamilton, how companies charge, and the questions that help you compare quotes fairly.",
    category: "Pricing",
    published: "2026-12-19",
    image: img.carpet,
    answer:
      "There is no single price, because cleaners charge by the room, by the square foot or by the job. Your total depends mostly on how much carpet you have, its condition, and extras such as stairs, pet treatment or furniture. A written quote with a clear scope is the only number worth comparing.",
    sections: [
      {
        heading: "How carpet cleaners charge",
        blocks: [
          p("Three pricing models are common, and each suits a different home."),
          {
            type: "table",
            head: ["Model", "Works well for", "Ask about"],
            rows: [
              ["Per room", "Average-sized bedrooms and living rooms", "The maximum room size, and whether an L-shaped or open-plan space counts as two"],
              ["Per square foot", "Large or unusual spaces", "Whether it is measured by floor area or only the carpet actually cleaned"],
              ["By the job", "Mixed requests with stairs, rugs and furniture", "An itemized list, so you can add or drop things"],
            ],
          },
          p("Many companies also have a minimum charge, since the travel and set-up are the same for one room as for five. If you only need a small area done, adding [the stairs](/services/stair-cleaning) or [a sofa](/services/sofa-couch-cleaning) often makes better use of the visit."),
        ],
      },
      {
        heading: "What moves the price up or down",
        blocks: [
          ul(
            "Size: the number of rooms, hallways and closets.",
            "Condition: heavy soil takes more preparation and more passes than light upkeep.",
            "Fibre: wool and other delicate materials need a slower, gentler approach.",
            "Stains and pet accidents: targeted treatment is usually a separate line.",
            "Stairs: each step is cleaned individually, so they are normally priced by the step.",
            "Furniture: moving heavy pieces adds time, and not every company does it.",
            "Access: parking, elevators and several flights of stairs all affect the length of the job."
          ),
        ],
      },
      {
        heading: "Be careful with very low advertised prices",
        blocks: [
          p("An extremely low per-room offer can be genuine, but read the terms. Check for a room minimum, a size limit, or pre-treatment being sold as an extra once the technician is at the door. A fair quote tells you what is included before anyone arrives."),
          p("Before you accept any quote, ask these five questions:"),
          ol(
            "What exactly is included, and what would cost extra?",
            "Is tax included in this number?",
            "Are spot treatment and traffic lanes part of the price?",
            "Who moves the furniture?",
            "What happens if the job turns out to be different on the day?"
          ),
        ],
      },
      {
        heading: "How to get an accurate quote quickly",
        blocks: [
          p("Send the number of carpeted rooms, the number of carpeted steps, your postal code, and a few photos of the worst areas. Mention pets and any product you have already used on a stain. That is usually enough to price the work without a visit."),
          p("You can do all of that on our [free estimate form](/free-estimate), and our [pricing page](/pricing) lists our fixed prices, with a calculator for your total."),
        ],
      },
    ],
    services: ["carpet-cleaning", "stair-cleaning"],
  },
  {
    slug: "how-often-should-carpets-be-professionally-cleaned",
    title: "How Often Should Carpets Be Professionally Cleaned?",
    metaTitle: "How Often Should You Professionally Clean Carpets? | Ironmark",
    description:
      "A practical schedule for professional carpet cleaning based on pets, children, traffic and warranty terms, plus signs that it is already overdue.",
    category: "Carpet Care",
    published: "2026-12-19",
    image: img.room,
    answer:
      "For an average household, every 12 to 18 months is a common guideline. Homes with pets, young children or heavy traffic may want it every 6 to 12 months, while a rarely used guest room can wait longer. Check your warranty first, because it may set its own schedule.",
    sections: [
      {
        heading: "A schedule that fits your household",
        blocks: [
          {
            type: "table",
            head: ["Household", "Reasonable starting point"],
            rows: [
              ["One or two adults, no pets, shoes off", "Every 18 months or so"],
              ["Average family home", "Every 12 to 18 months"],
              ["Pets or young children", "Every 6 to 12 months"],
              ["Stairs and main hallway in a busy home", "Every 6 to 12 months"],
              ["Guest rooms and little-used spaces", "When they look or smell like they need it"],
            ],
          },
          p("These are starting points, not rules. How the carpet looks and how the house is used matter more than the calendar."),
        ],
      },
      {
        heading: "You do not have to clean everything at once",
        blocks: [
          p("Soil is not spread evenly. Stairs, halls and the family room may need attention twice before a spare bedroom needs it once. Rotating areas keeps the cost down and puts the effort where it counts. [Stair cleaning](/services/stair-cleaning) on its own can freshen up a whole entrance."),
        ],
      },
      {
        heading: "Signs you have waited long enough",
        blocks: [
          ul(
            "The carpet under a chair or sofa is clearly lighter than the path beside it.",
            "Vacuuming no longer makes a visible difference.",
            "Old spots keep reappearing.",
            "The room smells stale after being closed up for a day.",
            "The pile feels stiff, sticky or gritty."
          ),
        ],
      },
      {
        heading: "Read the warranty",
        blocks: [
          p("Some carpet manufacturers require professional cleaning at set intervals, and may ask for receipts if you make a claim. Look for the maintenance section in your warranty document, note any required method, and keep your invoices together."),
          p("In Southern Ontario, two times of year make practical sense: late spring, once road salt and mud season are over, and early fall, before the windows close for winter. If you are due, you can [request an appointment](/book-online) for a date that suits you."),
        ],
      },
    ],
    services: ["carpet-cleaning", "stair-cleaning"],
  },
  {
    slug: "how-long-do-carpets-take-to-dry",
    title: "How Long Do Carpets Take to Dry After Cleaning?",
    metaTitle: "How Long Does Carpet Take to Dry After Cleaning? | Ironmark",
    description:
      "Typical carpet drying times, what slows them down in an Ontario home, and simple steps to help carpet dry sooner after professional cleaning.",
    category: "Aftercare",
    published: "2026-12-19",
    image: img.sofa,
    answer:
      "Most professionally cleaned carpet dries in several hours, though thick pile, humid weather or poor airflow can extend that to a full day. If carpet is still noticeably wet after 24 hours, increase the airflow and contact whoever cleaned it.",
    sections: [
      {
        heading: "What affects drying time",
        blocks: [
          ul(
            "Pile: dense or plush carpet holds more water than a low loop.",
            "Method: some methods use much more moisture than others.",
            "Humidity: a muggy July day in Hamilton is slower than a dry one in April.",
            "Airflow: still air is the most common reason for slow drying.",
            "Location: basements are cooler and take longer than upstairs rooms."
          ),
        ],
      },
      {
        heading: "Five ways to help carpet dry faster",
        blocks: [
          ol(
            "Set your furnace or air handler fan to On instead of Auto, so the air keeps moving.",
            "Run the air conditioning in summer, or gentle heat in winter.",
            "Point portable fans across the carpet, not straight down at it.",
            "Use a dehumidifier in the basement with the windows closed.",
            "Open windows only when the air outside is drier than inside."
          ),
          { type: "note", text: "Opening the windows on a humid day can make drying slower. If the outdoor air feels sticky, use air conditioning or a dehumidifier instead." },
        ],
      },
      {
        heading: "When can you walk on it and move furniture back?",
        blocks: [
          p("Light traffic in clean, dry socks is usually fine once the surface is just slightly damp. Avoid bare feet, which leave oils, and outdoor shoes, which leave everything else. Take care stepping from damp carpet onto hard floors, since it is easy to slip."),
          p("Wait until the carpet is fully dry before returning furniture. If a piece must go back sooner, put foil or plastic tabs under the legs. Wood stain and metal feet can mark damp fibre permanently."),
        ],
      },
      {
        heading: "When to be concerned",
        blocks: [
          p("Carpet that stays wet for more than a day, or that develops a musty smell, needs action. Get air moving immediately and call the company that did the work. Long-term dampness can affect the pad and the floor underneath."),
          p("Planning a clean around a busy household? See how we handle [carpet cleaning](/services/carpet-cleaning), or read [how to prepare your home](/blog/how-to-prepare-for-carpet-cleaning)."),
        ],
      },
    ],
    services: ["carpet-cleaning"],
  },
  {
    slug: "how-to-prepare-for-carpet-cleaning",
    title: "How to Prepare Your Home for Carpet Cleaning",
    metaTitle: "How to Prepare for Carpet Cleaning: A Checklist | Ironmark",
    description:
      "A simple checklist to get your home ready for carpet cleaning: what to move, what to leave, where pets go and what to tell your cleaner.",
    category: "Carpet Care",
    published: "2026-12-19",
    image: img.stairs,
    answer:
      "Clear small items off the floor, pick up breakables, give the carpet a quick vacuum, secure pets, and point out the stains you care about. Sort out parking and access ahead of time. Most homes can be ready in under an hour.",
    sections: [
      {
        heading: "The day before",
        blocks: [
          ul(
            "Pick up toys, shoes, floor lamps, cords and laundry.",
            "Empty the bottom of any closets you want cleaned.",
            "Clear out anything stored under beds.",
            "Move fragile items off side tables and shelves that might get bumped.",
            "Fold up bed skirts and long curtains so that they stay dry."
          ),
        ],
      },
      {
        heading: "The morning of",
        blocks: [
          ol(
            "Vacuum if you have time, especially along the edges and on the stairs.",
            "Leave the closest parking spot or the driveway open.",
            "Move pets to a closed room that is not being cleaned.",
            "Check that hot water is available and the lights work in every room.",
            "Plan where everyone will be for the next few hours."
          ),
        ],
      },
      {
        heading: "What you can leave alone",
        blocks: [
          p("There is no need to scrub stains before your appointment. Fresh detergent can make them harder to assess, and rubbing can damage the fibres. Blot anything wet, then leave it."),
          p("You should not be dragging heavy furniture about either. Agree with your cleaner beforehand on what will be moved. Beds, loaded bookcases, pianos and electronics usually stay where they are."),
        ],
      },
      {
        heading: "What to tell your cleaner",
        blocks: [
          ul(
            "Where the problem areas are, and what caused them if you know.",
            "Any cleaner, vinegar or baking soda you have already used.",
            "The carpet's age and fibre, if you have the paperwork.",
            "Loose seams, lifting edges or past water damage.",
            "Condo rules, elevator times or permit parking."
          ),
          p("You can add all of this to the notes in our [booking form](/book-online), along with photos. Afterwards, see our guide on [drying times](/blog/how-long-do-carpets-take-to-dry)."),
        ],
      },
    ],
    services: ["carpet-cleaning", "stair-cleaning"],
  },
  {
    slug: "professional-vs-diy-upholstery-cleaning",
    title: "Professional Upholstery Cleaning vs. DIY: Which Makes Sense?",
    metaTitle: "Professional vs. DIY Upholstery Cleaning | Ironmark",
    description:
      "When it is fine to clean your own couch, when it is risky, and how to read upholstery care codes before you put any water on fabric.",
    category: "Upholstery",
    published: "2026-12-19",
    image: img.upholstery,
    answer:
      "DIY is fine for vacuuming and for small, fresh spills on washable fabric. Consider a professional for a whole sofa, old or unknown stains, delicate fabric, strong odours, or anything labelled S or X.",
    sections: [
      {
        heading: "Start with the care code",
        blocks: [
          p("Look for a tag under the seat cushions. One letter tells you most of what you need to know."),
          {
            type: "table",
            head: ["Code", "Meaning", "At home"],
            rows: [
              ["W", "Water-based cleaners", "Small spots are usually fine after a hidden test"],
              ["S", "Solvent-based cleaners only", "Keep water away; leave it to a professional"],
              ["WS", "Water or solvent", "Test first, use little moisture"],
              ["X", "Vacuum or light brushing only", "Do not use any liquid"],
            ],
          },
        ],
      },
      {
        heading: "What you can do yourself",
        blocks: [
          ul(
            "Vacuum weekly with an upholstery tool, including under the cushions.",
            "Rotate and flip loose cushions so they wear evenly.",
            "Blot fresh spills with a white cloth, working from the edge inward.",
            "Remove pet hair with a rubber glove or squeegee before vacuuming."
          ),
          { type: "note", text: "Always test any cleaner somewhere hidden and let it dry completely before judging the result. Colour change often shows up only once the fabric is dry." },
        ],
      },
      {
        heading: "Where DIY tends to go wrong",
        blocks: [
          p("The usual trouble is too much water and not enough removal. The fabric gets soaked, the cushion core stays wet, and soil wicks back to the surface as a ring. Too much soap makes it worse, because what stays behind attracts new dirt."),
          p("The other common mistake is cleaning only the spot. One bright patch on a dull seat can be more obvious than the stain was."),
        ],
      },
      {
        heading: "When a professional is worth it",
        blocks: [
          p("A professional brings proper extraction, so less water stays in the piece. You also get somebody who can recognize a fabric that should not be wet-cleaned. That judgment matters most with viscose, velvet, wool, silk and older furniture."),
          p("If you are not sure which category you are in, send a photo of the piece and its tag with a [free quote request](/free-estimate). You can read more about our [upholstery cleaning](/services/upholstery-cleaning) and [sofa and sectional cleaning](/services/sofa-couch-cleaning)."),
        ],
      },
    ],
    services: ["upholstery-cleaning", "sofa-couch-cleaning"],
  },
  {
    slug: "how-pet-stains-affect-carpets",
    title: "How Pet Stains and Odours Affect Your Carpet",
    metaTitle: "How Pet Stains and Odours Affect Carpet | Ironmark",
    description:
      "Why pet urine smells come back, how accidents reach the pad and subfloor, what to do in the first ten minutes, and when carpet cannot be saved.",
    category: "Pets",
    published: "2026-12-19",
    image: img.pet,
    answer:
      "Urine spreads as it soaks down, so the affected area below is often larger than the mark on top. As it dries it leaves salts that draw moisture from the air, which is why odours return in humid weather. Quick blotting limits the damage; old or repeated accidents may be only partly treatable.",
    sections: [
      {
        heading: "What happens below the surface",
        blocks: [
          p("Carpet is a stack: face fibre, backing, pad, then subfloor. A small accident may stay in the fibre. A larger or repeated one passes through to the pad, which works like a sponge, and can then reach the wood or concrete below."),
          p("That is also why a surface cleaner can make things look better without solving the smell. The visible part is gone and the source is not."),
        ],
      },
      {
        heading: "Why the smell comes back",
        blocks: [
          p("Dried urine leaves salts and other residue behind. In damp air they take up moisture and release odour again. Many people in Southern Ontario notice a problem in June that they were sure they had dealt with in February."),
        ],
      },
      {
        heading: "The first ten minutes",
        blocks: [
          ol(
            "Blot with clean white towels, pressing firmly. Keep going until they come up nearly dry.",
            "Dampen the spot with a small amount of cool water and blot again.",
            "If you use an enzyme-based pet product, follow the label and give it the full contact time.",
            "Let it dry with a fan, and keep the pet away."
          ),
          { type: "note", text: "Avoid ammonia-based products, which can smell like urine to a pet. Avoid steam and hot water, which can set the stain. Never mix cleaning products, and especially never mix anything with bleach." },
        ],
      },
      {
        heading: "Staining, or permanent colour change?",
        blocks: [
          p("If the area has turned yellow, orange or lighter than the rest, the dye in the carpet may have changed. Cleaning cannot put colour back. A quick check is to dampen a white cloth and press it on the spot. If nothing transfers, it could be colour loss."),
        ],
      },
      {
        heading: "When replacement is the honest answer",
        blocks: [
          p("If a large area has been soaked many times, or the pad and subfloor are affected, treating the surface is unlikely to be enough. Replacing the pad, sealing the subfloor and fitting new carpet in that section may be money better spent."),
          p("We would rather tell you that at the start. Read how we approach [pet stain and odour treatment](/services/pet-stain-odour-removal), or [send photos for a quote](/free-estimate). If accidents are new or frequent, speak to your veterinarian too."),
        ],
      },
    ],
    services: ["pet-stain-odour-removal", "carpet-cleaning"],
  },
  {
    slug: "when-to-professionally-clean-area-rugs",
    title: "When Should Area Rugs Be Professionally Cleaned?",
    metaTitle: "When Should You Have Area Rugs Cleaned? | Ironmark",
    description:
      "Two quick tests to see if your rug needs cleaning, how often to do it by location, and which rugs should go to a specialist instead.",
    category: "Area Rugs",
    published: "2026-12-19",
    image: img.rug,
    answer:
      "Clean an area rug when grit falls out of it, when the colours look flat, or after a spill you cannot fully blot up. For a rug in a busy room that often works out to every one to two years. Silk, viscose, antique and hand-knotted rugs should usually go to a rug specialist.",
    sections: [
      {
        heading: "Two tests you can do right now",
        blocks: [
          p("The corner test: fold back a corner and tap the back firmly over a dark surface. If fine grit falls out, there is far more in the rest of the rug."),
          p("The white cloth test: rub a dry white cloth over the pile for ten seconds. A grey cloth means the rug is ready for a clean. If you see the rug's own colour on it, the dye may be unstable, so do not wet it. Ask for advice first."),
        ],
      },
      {
        heading: "How often, by location",
        blocks: [
          {
            type: "table",
            head: ["Where the rug lives", "Check or clean about"],
            rows: [
              ["Front entrance or hallway", "Every 12 months"],
              ["Under the dining table", "Every 12 months, or after a major spill"],
              ["Living room", "Every 12 to 24 months"],
              ["Bedroom or formal room", "Every 24 to 36 months"],
            ],
          },
          p("Pets, children and a shoes-on household all shorten those intervals."),
        ],
      },
      {
        heading: "Know your fibre first",
        blocks: [
          ul(
            "Polypropylene, nylon and polyester: usually good candidates for cleaning.",
            "Wool: cleans well with gentle products and controlled moisture.",
            "Cotton: can shrink, and fringe may brown as it dries.",
            "Viscose, bamboo silk and art silk: weak when wet and easily marked.",
            "Jute and sisal: wet cleaning can cause browning and distortion.",
            "Silk, antique and hand-knotted: best assessed by a rug specialist."
          ),
        ],
      },
      {
        heading: "Simple care between cleanings",
        blocks: [
          p("Vacuum both sides from time to time, and turn off the beater bar for wool and anything with long pile. Rotate the rug twice a year so that sun and foot traffic are shared out. Use a proper rug pad, which reduces wear and stops slipping."),
          p("Not sure about yours? Send a photo of the front, the back and the label through our [estimate form](/free-estimate), or read about our [area rug cleaning service](/services/area-rug-cleaning)."),
        ],
      },
    ],
    services: ["area-rug-cleaning"],
  },
  {
    slug: "maintain-carpets-between-cleanings",
    title: "How to Maintain Carpets Between Professional Cleanings",
    metaTitle: "Carpet Care Between Professional Cleanings | Ironmark",
    description:
      "Everyday habits that keep carpet looking better for longer: vacuuming technique, entry mats, spill response and handling winter road salt.",
    category: "Carpet Care",
    published: "2026-12-19",
    image: img.carpet,
    answer:
      "Vacuum slowly and often in busy areas, stop dirt at the door with mats and a shoes-off habit, blot spills right away without rubbing, and deal with winter salt while it is fresh. Those four habits do more than any spray.",
    sections: [
      {
        heading: "Vacuum for grit, not for looks",
        blocks: [
          p("The soil that wears carpet is dry and gritty, and it sinks. Slow down. Two slow passes in different directions pull out more than six quick ones."),
          ul(
            "High-traffic lanes and stairs: two or three times a week.",
            "Bedrooms: about once a week.",
            "Edges and corners: monthly, with the crevice tool.",
            "Vacuum bag, canister and filter: check them before every use."
          ),
        ],
      },
      {
        heading: "Stop it at the door",
        blocks: [
          p("Use a coarse mat outside and an absorbent one inside, both long enough for a couple of steps. Wash or shake them regularly, because a full mat just passes the dirt along. A bench and a boot tray make a shoes-off rule much easier to keep."),
        ],
      },
      {
        heading: "Handle spills in the right order",
        blocks: [
          ol(
            "Scoop up solids with a spoon.",
            "Blot liquid with a white cloth. Work from the outside in.",
            "Dab with cool water and blot again.",
            "If needed, use a little carpet-safe cleaner that you have tested somewhere hidden.",
            "Rinse with plain water and blot dry. Leftover soap attracts dirt."
          ),
        ],
      },
      {
        heading: "Ontario's extra challenge: road salt",
        blocks: [
          p("Salt dries into a white crust, pulls moisture from the air, and feels crunchy underfoot. Let it dry, vacuum it thoroughly, and blot what is left with a small amount of cool water. Pouring water on it only carries the salt deeper."),
          p("By the end of winter, entrances and stairs usually need more than blotting. Spring is a sensible time for [carpet cleaning](/services/carpet-cleaning)."),
        ],
      },
      {
        heading: "Small things that add up",
        blocks: [
          ul(
            "Shift furniture slightly once or twice a year to relieve dents and change the traffic pattern.",
            "Close blinds on strong afternoon sun to slow fading.",
            "Trim loose tufts with scissors. Never pull them.",
            "Keep the paperwork for your carpet, including the warranty and fibre details."
          ),
          p("When vacuuming stops making a difference, it is time for a deeper clean. See [how often to book one](/blog/how-often-should-carpets-be-professionally-cleaned)."),
        ],
      },
    ],
    services: ["carpet-cleaning", "stair-cleaning"],
  },
  {
    slug: "carpet-stain-first-aid-guide",
    title: "Carpet Stain First Aid: What to Do for 10 Common Spills",
    metaTitle: "Carpet Stain First Aid for 10 Common Spills | Ironmark",
    description:
      "Coffee, wine, grease, ink, pet accidents and more: the right first step for each carpet stain, what to avoid, and when to stop and call a professional.",
    category: "Stains",
    published: "2026-12-19",
    image: img.room,
    answer:
      "Lift off solids, then blot liquid with a clean white cloth, working from the outside in. Dab with cool water and blot again. Do not rub, do not use hot water, and test any product in a hidden spot first. Stop if colour starts coming off the carpet.",
    sections: [
      {
        heading: "The first step for each stain",
        blocks: [
          {
            type: "table",
            head: ["Spill", "Do this first", "Avoid"],
            rows: [
              ["Coffee or tea", "Blot, dab with cool water, blot dry", "Hot water"],
              ["Red wine", "Blot hard with white towels, then cool water", "Salt, white wine, coloured cleaners"],
              ["Juice or pop", "Blot, then rinse lightly to remove the sugar", "Leaving it to dry sticky"],
              ["Grease or oil", "Scrape, blot with a dry paper towel", "Water as a first step"],
              ["Blood", "Blot with cold water only", "Warm or hot water, which can set it"],
              ["Pet urine", "Press with dry towels, then a little cool water", "Steam and ammonia-based cleaners"],
              ["Mud", "Let it dry fully, then vacuum", "Wiping it while wet"],
              ["Ink", "Blot with a dry cloth and cover it", "Hairspray and rubbing"],
              ["Candle wax", "Harden with an ice pack in a bag, then lift it off", "Pulling at the fibres"],
              ["Nail polish", "Blot with a dry cloth and stop", "Acetone, which can dissolve some fibres"],
            ],
          },
        ],
      },
      {
        heading: "Why blotting beats rubbing",
        blocks: [
          p("Rubbing spreads the spill sideways, pushes it deeper and roughens the yarn. The roughened patch reflects light differently, so it can look like a stain even after the colour is gone."),
          p("Press straight down with your weight on the cloth. Move to a clean section each time, and keep going until very little transfers."),
        ],
      },
      {
        heading: "Three ways a small stain becomes a big one",
        blocks: [
          ul(
            "Too much water. It carries the spill into the backing and pad, and the mark can rise again as it dries.",
            "Too much detergent. What stays behind is sticky and attracts new dirt.",
            "Mixing products. Some combinations are dangerous. Never mix bleach with vinegar, ammonia or any other cleaner."
          ),
          p("Wool needs extra care. Avoid strong alkaline, oxygen-based or enzyme cleaners unless the label says they are safe for wool."),
        ],
      },
      {
        heading: "When to stop and get help",
        blocks: [
          p("Stop if the carpet's own colour transfers to your cloth, if the mark keeps coming back, or if the spill has soaked through. Take a photo and write down what was spilled and what you used on it. That helps us choose a safe treatment."),
          p("Some marks are permanent, including bleach, burns and many dyes. We assess stains before [carpet cleaning](/services/carpet-cleaning) and tell you what is realistic. For accidents, see [pet stain and odour treatment](/services/pet-stain-odour-removal)."),
        ],
      },
    ],
    services: ["carpet-cleaning", "pet-stain-odour-removal"],
  },
  {
    slug: "upholstery-care-codes-explained",
    title: "Upholstery Care Codes Explained: W, S, WS and X",
    metaTitle: "Upholstery Care Codes Explained: W, S, WS, X | Ironmark",
    description:
      "What the W, S, WS and X codes on your couch tag mean, where to find the tag, and what each code says about cleaning your sofa or chairs safely.",
    category: "Upholstery",
    published: "2026-12-19",
    image: img.upholstery,
    answer:
      "W means water-based cleaners are suitable. S means solvent-based cleaners only, with no water. WS means either can be used. X means vacuum or light brushing only. The code is usually on a tag under the seat cushions, and the fabric should still be tested in a hidden spot.",
    sections: [
      {
        heading: "The four codes at a glance",
        blocks: [
          {
            type: "table",
            head: ["Code", "What it means", "For a small spill"],
            rows: [
              ["W", "Water-based cleaners are suitable", "Blot, then dab with a little cool water"],
              ["S", "Solvent-based cleaners only", "Blot dry. Do not add water"],
              ["WS", "Water-based or solvent-based cleaners", "Blot, then dab lightly with water"],
              ["X", "Vacuum or brush only", "Blot dry and get advice"],
            ],
          },
        ],
      },
      {
        heading: "Where to find the tag",
        blocks: [
          p("Lift the seat cushions and check the deck beneath them. If it is not there, look at the underside of the frame, the inside of a zipped cushion cover, or the back near the floor. On sectionals, the tag may be on only one piece."),
          p("Do not confuse it with the label listing the filling materials. The cleaning code is normally a single letter, or the letters WS."),
        ],
      },
      {
        heading: "What the code does not tell you",
        blocks: [
          ul(
            "Whether the dye is stable after years of sunlight.",
            "Whether a fabric protector or home cleaner has been used.",
            "Whether the trim, piping or buttons match the main fabric.",
            "Whether the filling will dry quickly."
          ),
          p("That is why a hidden-area test comes before any proper clean, even on a fabric marked W."),
        ],
      },
      {
        heading: "No tag? Do this",
        blocks: [
          p("Search for the maker and model, or check your receipt. Until you know, treat the fabric as delicate and use dry blotting only. Send us photos of the piece and a close-up of the weave and we will tell you whether we think it is a candidate for [sofa cleaning](/services/sofa-couch-cleaning) or [upholstery cleaning](/services/upholstery-cleaning)."),
          p("Thinking of cleaning it yourself? Read [professional upholstery cleaning vs. DIY](/blog/professional-vs-diy-upholstery-cleaning) first."),
        ],
      },
    ],
    services: ["upholstery-cleaning", "sofa-couch-cleaning"],
  },
  {
    slug: "move-out-carpet-cleaning-ontario",
    title: "Move-Out Carpet Cleaning in Ontario: A Guide for Tenants and Landlords",
    metaTitle: "Move-Out Carpet Cleaning in Ontario: A Guide | Ironmark",
    description:
      "Who is responsible for carpet at the end of an Ontario tenancy, what counts as wear and tear, and how to plan cleaning around your move-out date.",
    category: "Renting",
    published: "2026-12-19",
    image: img.stairs,
    answer:
      "In Ontario, tenants are responsible for ordinary cleanliness and for damage they or their guests cause, but not for normal wear and tear. Landlords can collect a deposit for the last month of rent, not a damage deposit. Clean after the furniture is out, allow at least a day to dry, and keep photos and the invoice.",
    sections: [
      {
        heading: "Wear and tear, soil or damage?",
        blocks: [
          {
            type: "table",
            head: ["What you see", "Usually considered", "Will cleaning help?"],
            rows: [
              ["Flattened pile in a hallway", "Normal wear", "It looks fresher but stays flat"],
              ["Dull, grey traffic lanes", "Soil", "Often, quite a lot"],
              ["Dents from furniture", "Normal wear", "Sometimes"],
              ["Burns, bleach marks or cuts", "Damage", "No"],
              ["Pet urine", "Damage, in many cases", "Depends on the depth and age"],
            ],
          },
          p("These are general examples, not legal advice. The Landlord and Tenant Board decides disputes, and every case depends on its facts."),
        ],
      },
      {
        heading: "Checklist for tenants",
        blocks: [
          ol(
            "Read your lease and compare the rooms with your move-in photos.",
            "Ask your landlord in writing what they expect.",
            "Move the furniture out and vacuum thoroughly.",
            "Have the carpet cleaned at least a day before you return the keys.",
            "Take dated photos once it is dry, and keep the itemized invoice."
          ),
        ],
      },
      {
        heading: "Checklist for landlords and property managers",
        blocks: [
          ol(
            "Walk through the empty unit while the carpet is dry, and photograph each room.",
            "Separate what can be cleaned from what must be repaired.",
            "Compare the cost with replacement if the carpet is near the end of its life.",
            "Leave a full day between cleaning and the next move-in.",
            "File the invoice with the condition report."
          ),
          p("If you have several units, send one list with addresses, rooms and vacancy dates. We can itemize the quote by address."),
        ],
      },
      {
        heading: "Busy dates to plan around",
        blocks: [
          p("The end of April, the end of August and the first of most months are popular moving dates. In student areas of [Hamilton](/service-areas/hamilton/carpet-cleaning), [Waterloo](/service-areas/waterloo/carpet-cleaning), [Guelph](/service-areas/guelph/carpet-cleaning) and [St. Catharines](/service-areas/st-catharines/carpet-cleaning), it pays to book as soon as you know the date."),
          p("For your rights and duties, go to the Landlord and Tenant Board or a community legal clinic. For the carpet, [request a free quote](/free-estimate?service=carpet-cleaning)."),
        ],
      },
    ],
    services: ["carpet-cleaning", "stair-cleaning"],
  },
  {
    slug: "carpet-cleaning-methods-compared",
    title: "Steam, Low-Moisture or Dry: Carpet Cleaning Methods Compared",
    metaTitle: "Carpet Cleaning Methods Compared: Steam vs. Dry | Ironmark",
    description:
      "How hot water extraction, low-moisture, dry compound and shampoo carpet cleaning differ in drying time, soil removal and suitability for your carpet.",
    category: "Carpet Care",
    published: "2026-12-19",
    image: img.carpet,
    answer:
      "Hot water extraction, often called steam cleaning, rinses soil out of the pile and suits most synthetic carpet, but it takes longer to dry. Low-moisture and dry compound methods dry faster and suit light soil or moisture-sensitive carpet. The fibre, the backing and how dirty it is should decide the method.",
    sections: [
      {
        heading: "Four common methods side by side",
        blocks: [
          {
            type: "table",
            head: ["Method", "How it works", "Drying", "Often suits"],
            rows: [
              ["Hot water extraction", "Solution is sprayed in and vacuumed out", "Several hours or longer", "Synthetic carpet with embedded soil"],
              ["Low-moisture (encapsulation)", "Product surrounds soil, dries and is vacuumed up", "Usually faster", "Light to moderate soil"],
              ["Dry compound", "Damp, absorbent granules are brushed in and vacuumed", "Very short", "Carpet that should not get wet"],
              ["Shampoo", "Foam is worked in with a brush", "Varies", "Rarely a first choice, as residue can stay behind"],
            ],
          },
        ],
      },
      {
        heading: "Is it really steam?",
        blocks: [
          p("Not usually. Steam cleaning is the everyday name for hot water extraction, which uses hot liquid water and strong suction. Very high heat is not better for every carpet. Wool, for example, needs a gentler approach."),
        ],
      },
      {
        heading: "Questions to ask any carpet cleaner",
        blocks: [
          ul(
            "Which method do you suggest for my carpet, and why?",
            "How will you check the fibre and the backing?",
            "How long is it likely to take to dry?",
            "What is included in the price, and what costs extra?",
            "What do you think will not come out?"
          ),
          p("Clear answers tell you more than a brand name or a low advertised price. Our guide to [carpet cleaning costs](/blog/carpet-cleaning-cost-hamilton) explains what goes into a quote."),
        ],
      },
      {
        heading: "Which one is right for you?",
        blocks: [
          p("Check your carpet's warranty first, as some name an accepted method. Then consider the soil. Dry, light dust needs less than a hallway with years of traffic. If you have wool, an older jute-backed carpet or a below-grade room, moisture control matters most."),
          p("When you request [carpet cleaning](/services/carpet-cleaning), tell us the fibre if you know it and the age of the carpet. We will recommend an approach and explain the [drying time](/blog/how-long-do-carpets-take-to-dry)."),
        ],
      },
    ],
    services: ["carpet-cleaning"],
  },
];

export const getPost = (slug: string) => posts.find((x) => x.slug === slug);
export const postsForService = (slug: string) => posts.filter((x) => x.services.includes(slug));
