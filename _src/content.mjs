// Site content: config, services, areas. Edit here, then run `node build.mjs`.

export const SITE = {
  name: 'Step & Co',
  legalName: 'Step & Co Ltd',
  domain: 'https://stepandcoltd.com',
  phone: '07307 218723',
  phoneTel: '+447307218723',
  email: 'stepandcoltd@gmail.com',
  owner: 'Patrick Steppel',
  locality: 'Bromley',
  region: 'Kent',
  checkatradeUrl: 'https://www.checkatrade.com/trades/stepandco',
  // TODO(client): confirm each of these before launch
  companyNumber: '',            // Companies House number for footer
  gtmId: 'GTM-M6R773H4',        // carried over from the old site (Consent Mode v2 + cookie banner kept)
  formEndpoint: 'https://formspree.io/f/xojgrdqd', // carried over from the old site
  showFmb: true,                // existing site claims FMB membership; Checkatrade lists it as self-certified
  pmlNote: 'Some reviews mention PML Construction. That is the name Patrick Steppel traded under before Step & Co.', // explains older reviews
  hours: '',                    // old site had a placeholder here; add real hours to show them
  builtBy: 'JWC Performance',
};

export const PILLARS = [
  {
    slug: 'construction',
    name: 'Construction',
    title: 'Construction Services in Bromley | Step & Co',
    desc: 'House extensions, loft conversions, garage conversions and new builds in Bromley, Kent and South East London. Local team, written quotes.',
    h1: 'Construction services in Bromley and South East London',
    intro: 'Need more space? We build house extensions, loft conversions, garage conversions and new builds across Bromley, Kent and South East London. We handle the build from groundwork to the final coat of paint, and we keep you updated at every stage.',
    why: 'Construction jobs are big, so clear communication matters. Customers tell us they like knowing what is happening each week, and that we match new brickwork to old.',
    faqs: [
      ['Do I need planning permission for an extension?', 'Not always. Many single-storey rear extensions fall under permitted development, but it depends on your property and area. You will almost always need Building Regulations approval. We can talk you through what applies to your home.'],
      ['How long does an extension take?', 'A typical single-storey extension takes a few months from start to finish. We give you a programme with your written quote so you know the timings before you commit.'],
      ['Do you work with architects and structural engineers?', 'Yes. If you already have plans, we will price from them. If you do not, we can work with the professionals you need.'],
    ],
    revRe: /extension|porch|new build|loft|knock through|bi-?fold|structural|widen/i,
  },
  {
    slug: 'refurbishment',
    name: 'Refurbishment',
    title: 'Refurbishment Services in Bromley | Step & Co',
    desc: 'Full house refurbishments, kitchens, bathrooms and period property restoration in Bromley and South East London. Free estimates, tidy sites.',
    h1: 'Refurbishment services in Bromley and South East London',
    intro: 'A refurbishment brings tired rooms back to life, or changes how your home works. We handle whole-house refurbishments, kitchens, bathrooms and period property restoration. One team looks after the trades, so you are not chasing five different people.',
    why: 'Refurbishment means living with a building site. We keep it tidy, we tell you what happens next, and we fix snags straight away.',
    faqs: [
      ['Can I stay in my home during a refurbishment?', 'Often, yes, if the work is done room by room. For larger jobs it can be easier to move out for a while. We will give you an honest view when we survey.'],
      ['Do you handle the plumbing, electrics and decorating?', 'We manage the whole job and bring in the right trades. You deal with us, not a long list of contractors.'],
      ['How do you handle changes halfway through?', 'We agree any changes and the cost in writing before we do the work, so there are no surprises on the final bill.'],
    ],
    revRe: /refurb|kitchen|bathroom|ensuite|renovat|redesign|decorat/i,
  },
  {
    slug: 'building',
    name: 'Building',
    title: 'Builders in Bromley, Kent | General Building | Step & Co',
    desc: 'Local builders in Bromley for general building, plastering, structural alterations, brickwork and insurance repairs. Free estimates, written quotes.',
    h1: 'Builders in Bromley and South East London',
    intro: 'We are local builders based in Bromley. We take on general building work of every size: a small plastering repair, a knocked-through wall, brickwork repairs or insurance repairs after a fire or flood. Small jobs are welcome here.',
    why: 'One customer put it this way: it is not easy to find a builder who takes on smaller jobs. We do, and we treat them the same as the big ones.',
    faqs: [
      ['Do you take on small jobs?', 'Yes. Small repairs and one-room jobs are part of our day-to-day work. Call us with the details and we will tell you how soon we can look at it.'],
      ['Do you give free estimates?', 'Yes. We survey the job, then send a written quote that explains the work in plain English.'],
      ['Do you work for landlords and businesses?', 'Yes. We take on domestic and commercial work, including insurance work.'],
    ],
    revRe: /plaster|ceiling|wall|door|fireplace|render|pointing|repair|windows|building|knock|structural/i,
  },
  {
    slug: 'roofing',
    name: 'Roofing',
    title: 'Roofers in Bromley | Roof Repairs & Replacement | Step & Co',
    desc: 'Roofers in Bromley, Kent and South East London. Flat roofs, pitched roof repairs, new roofs, gutters, fascias, chimneys and skylights. Free estimates.',
    h1: 'Roofers in Bromley and South East London',
    intro: 'A leaking roof will not wait, so we aim to survey fast and quote clearly. We repair and replace flat and pitched roofs, fit fascias, soffits and guttering, and fix chimneys, lead flashing and skylights. Our own team does the work, with scaffolding arranged where it is needed.',
    why: 'Most of our roofing customers call after a leak. We find the cause first, explain it, and only then quote for the fix.',
    faqs: [
      ['Can you repair my roof quickly after a leak?', 'We aim to survey promptly. Customers have told us we have visited within a day or two and finished the repair soon after. Availability depends on how busy we are and on the weather.'],
      ['Do you work on flat roofs and pitched roofs?', 'Yes, both. Flat roofs, tiled pitched roofs, lead flashing, chimneys and skylights are all part of our roofing work.'],
      ['Will you leave the site tidy?', 'Yes. Customers often mention that we left their property clean and tidy, and we clear waste away.'],
    ],
    revRe: /roof|gutter|fascia|soffit|chimney|lead|sky ?light|velux/i,
  },
];

// Sub-services. Order matters: it is the order shown on the pillar page.
export const SERVICES = [
  // ---------------- CONSTRUCTION ----------------
  {
    slug: 'house-extensions', parent: 'construction', name: 'House Extensions',
    title: 'House Extensions in Bromley | Step & Co',
    desc: 'Rear, side, kitchen and two-storey house extensions in Bromley and South East London. Brick matching, clear quotes and a tidy site.',
    h1: 'House extensions in Bromley',
    kw: 'house extension bromley',
    intro: 'An extension gives you the room you need without the cost and stress of moving. We build single-storey, two-storey, rear, side and porch extensions. We can match your existing brickwork so the new part looks like it was always there.',
    points: ['Single-storey rear and side extensions', 'Two-storey extensions', 'Kitchen extensions and kitchen-diner knock-throughs', 'Porch extensions', 'Brick matching to your existing home', 'Structural openings, steels and bi-fold door openings'],
    faqs: [
      ['Do I need planning permission?', 'Many extensions can go ahead under permitted development, but not all. Homes in conservation areas and flats have tighter rules. Check with your council, or ask us what usually applies to your type of property.'],
      ['Will the new brickwork match?', 'We take care to match colour and bond. One customer told us we matched old, oddly coloured bricks perfectly on a two-storey extension.'],
      ['Is a party wall agreement needed?', 'If you build on or near a shared boundary, the Party Wall Act may apply. Your architect or surveyor can advise, and we will plan the work around it.'],
    ],
    revRe: /extension|porch/i, related: ['loft-conversions', 'structural-alterations', 'full-house-refurbishment'],
  },
  {
    slug: 'loft-conversions', parent: 'construction', name: 'Loft Conversions',
    title: 'Loft Conversions in Bromley | Step & Co',
    desc: 'Loft conversions in Bromley and South East London: extra bedrooms, home offices and en-suites. Roofing and building done by one local team.',
    h1: 'Loft conversions in Bromley',
    kw: 'loft conversion bromley',
    intro: 'A loft conversion turns unused roof space into a bedroom, office or en-suite. Because we are both builders and roofers, one team handles the roof, the structure and the finish. That means fewer hand-offs and fewer gaps for things to go wrong.',
    points: ['Velux and roof window installation', 'Rafter and structural work', 'Insulation, plasterboard and plastering', 'Staircase access and fire safety requirements', 'Dormer and roof window work', 'Painting and finishing'],
    faqs: [
      ['Do I need planning permission for a loft conversion?', 'Many loft conversions fall under permitted development, within set volume limits. Conservation areas and flats are different. Check with your council before you commit.'],
      ['Will my loft work as a bedroom?', 'It needs enough head height, a safe staircase and Building Regulations approval. We will check the space at the survey and tell you honestly.'],
      ['How long does it take?', 'It depends on the type of conversion. We give you the expected timings in your written quote.'],
    ],
    revRe: /loft|velux|rafter/i, related: ['house-extensions', 'roof-windows-and-skylights', 'roof-replacement'],
  },
  {
    slug: 'new-builds', parent: 'construction', name: 'New Builds',
    title: 'New Build Construction in Bromley & Kent | Step & Co',
    desc: 'New build and small development construction in Bromley, Kent and South East London. Groundworks, brickwork, roofing and finishing from one team.',
    h1: 'New build construction in Bromley and Kent',
    kw: 'new build builders bromley',
    intro: 'We build new homes and outbuildings from the ground up. Foundations, brickwork, structure, roof and finishing are all handled by one company, so you have one point of contact from start to finish.',
    points: ['Foundations and concreting', 'Brickwork and blockwork', 'Structural carpentry and roof construction', 'Flat and pitched roofs', 'Internal finishing and plastering', 'Garages, annexes and outbuildings'],
    faqs: [
      ['Do you build from architect drawings?', 'Yes. Send us the drawings and the structural details and we will price from them.'],
      ['Do you handle the roof as well?', 'Yes. We are builders and roofers, so the roof is part of the same job.'],
      ['Can you take on a small development?', 'Tell us the scope and location. We will say honestly whether it is a good fit for our team.'],
    ],
    revRe: /new build|new roof/i, related: ['house-extensions', 'garage-conversions', 'roof-replacement'],
  },
  {
    slug: 'garage-conversions', parent: 'construction', name: 'Garage Conversions',
    title: 'Garage Conversions in Bromley | Step & Co',
    desc: 'Garage conversions in Bromley and South East London. Turn a garage into a bedroom, office or playroom. Local builders, written quotes.',
    h1: 'Garage conversions in Bromley',
    kw: 'garage conversion bromley',
    intro: 'A garage can become a bedroom, home office, gym or playroom. Most of the work is behind the walls: the floor, the insulation, the opening where the door was, and getting the heating and electrics right. We do the building work and finishing.',
    points: ['Blocking up or replacing the garage door opening', 'Floor levelling, damp-proofing and insulation', 'Wall and ceiling insulation', 'Plastering and decorating', 'Windows and doors', 'Flooring'],
    faqs: [
      ['Do I need planning permission to convert a garage?', 'Often not, if you are not changing the outside much, but some homes have a planning condition on the garage. Check with your council first.'],
      ['Will the room be warm and dry?', 'Yes, if the floor, walls and ceiling are insulated and damp-proofed properly. That is where most of the effort goes.'],
      ['Do you replace the garage door with a wall?', 'Yes. We can brick up the opening and finish it to match the front of your house as closely as possible.'],
    ],
    revRe: /garage/i, related: ['house-extensions', 'full-house-refurbishment', 'plastering'],
  },

  // ---------------- REFURBISHMENT ----------------
  {
    slug: 'full-house-refurbishment', parent: 'refurbishment', name: 'Full House Refurbishment',
    title: 'Full House Refurbishment in Bromley | Step & Co',
    desc: 'Whole-house refurbishment in Bromley and South East London. One team for building, plastering, kitchens, bathrooms and decorating.',
    h1: 'Full house refurbishment in Bromley',
    kw: 'house refurbishment bromley',
    intro: 'A full refurbishment is a lot of work, and it goes better when one team runs it. We manage the building, plastering, joinery, kitchens, bathrooms and decorating, and we plan the order so rooms are not ripped out twice.',
    points: ['Strip-out and making good', 'Knock-throughs and layout changes', 'Plastering and ceilings', 'Kitchens and bathrooms', 'Doors, flooring and joinery', 'Internal and external decorating'],
    faqs: [
      ['How do you keep a big job organised?', 'We agree a scope and a written quote first, then plan the order of work. You get regular updates, and any changes are agreed in writing.'],
      ['Can you work around my budget?', 'Tell us your budget at the start. We can often suggest ways to phase the work.'],
      ['Do you manage other trades?', 'Yes. We bring in and manage the trades you need, so you have one point of contact.'],
    ],
    revRe: /refurb|full house/i, related: ['kitchen-refurbishment', 'bathroom-refurbishment', 'plastering'],
  },
  {
    slug: 'kitchen-refurbishment', parent: 'refurbishment', name: 'Kitchen Refurbishment',
    title: 'Kitchen Refurbishment & Fitting in Bromley | Step & Co',
    desc: 'Kitchen refurbishment, knock-throughs and fitting in Bromley and South East London. Clear pricing, agreed timings, tidy work.',
    h1: 'Kitchen refurbishment in Bromley',
    kw: 'kitchen refurbishment bromley',
    intro: 'A new kitchen often means more than new units. Walls come down, ceilings get repaired, floors change. We handle the building side and the fitting, so the kitchen is finished properly and not just installed.',
    points: ['Knock-throughs between kitchen and dining room', 'Ceiling and wall plastering', 'Kitchen fitting', 'Door widening and new openings', 'Flooring and decorating', 'Making good after plumbing and electrical work'],
    faqs: [
      ['Can you remove a wall between my kitchen and dining room?', 'Yes. We handle the structural work, including steels where needed, then plaster and finish the area.'],
      ['Do you supply the kitchen?', 'You can choose and buy your own kitchen, and we fit it. Tell us what you prefer.'],
      ['How long will I be without a kitchen?', 'It depends on the job. We will tell you the expected timings before we start.'],
    ],
    revRe: /kitchen/i, related: ['full-house-refurbishment', 'structural-alterations', 'plastering'],
  },
  {
    slug: 'bathroom-refurbishment', parent: 'refurbishment', name: 'Bathroom Refurbishment',
    title: 'Bathroom Refurbishment & En-suites in Bromley | Step & Co',
    desc: 'Bathroom refurbishments and en-suites in Bromley and South East London. Tiling, plumbing, plastering and finishing done properly.',
    h1: 'Bathroom and en-suite refurbishment in Bromley',
    kw: 'bathroom refurbishment bromley',
    intro: 'A good bathroom depends on the work you cannot see: the walls, the waterproofing and the pipework. We handle the whole job, from stripping out to the last coat of paint. We have also built en-suites inside existing rooms.',
    points: ['Full bathroom strip-out and refit', 'En-suite creation', 'Tiling', 'Plastering and replastering', 'Plumbing for showers, sinks and toilets', 'Redecorating'],
    faqs: [
      ['Can you add an en-suite?', 'Often, yes. It depends on the layout and where the waste pipes can run. We check this at the survey.'],
      ['Do you do the tiling and plumbing too?', 'Yes. We manage the whole bathroom so you do not have to coordinate separate trades.'],
      ['Can you repair damage after a leak?', 'Yes. We repair ceilings, plaster and decoration after leaks, and we can help with insurance work.'],
    ],
    revRe: /bathroom|ensuite|en-suite/i, related: ['full-house-refurbishment', 'plastering', 'insurance-repairs'],
  },
  {
    slug: 'period-property-restoration', parent: 'refurbishment', name: 'Period Property Restoration',
    title: 'Period Property Restoration in Bromley | Step & Co',
    desc: 'Careful restoration of period and listed homes in Bromley, Kent and South East London. Lime-friendly repairs, lead, brickwork and roofing.',
    h1: 'Period property restoration in Bromley',
    kw: 'period property restoration bromley',
    intro: 'Older buildings need a careful hand. We repair period homes in Bromley and nearby, from brickwork and rendering to roofs and lead. We have worked on a listed building and stayed within the rules that applied to it.',
    points: ['Repointing and brickwork repairs', 'Render repairs and repainting', 'Lead flashing and leadwork', 'Roof tile repairs on older roofs', 'Chimney repairs', 'Matching existing details'],
    faqs: [
      ['Do you work on listed buildings?', 'We have. Listed building work has its own rules, so we plan around them and agree what is needed before we start.'],
      ['Can you match old brick or tile?', 'We do our best to match what is there. We will tell you honestly what is possible.'],
      ['My home is in a conservation area. Does that change things?', 'It can. Some work needs consent in conservation areas. Check with your council, and we will work with what they require.'],
    ],
    revRe: /listed|period|render|pointing|church|chimney/i, related: ['brickwork-and-rendering', 'chimney-and-leadwork', 'pitched-roof-repairs'],
  },

  // ---------------- BUILDING ----------------
  {
    slug: 'general-building', parent: 'building', name: 'General Building',
    title: 'General Builders in Bromley | Step & Co',
    desc: 'General building work in Bromley, Kent and South East London: repairs, alterations, carpentry, doors, windows and maintenance. Free estimates.',
    h1: 'General builders in Bromley',
    kw: 'builders bromley',
    intro: 'We are a local building company. Call us for repairs, alterations, carpentry, doors, windows and general maintenance. Landlords, homeowners and businesses all use us for jobs that need a reliable builder.',
    points: ['Building repairs and alterations', 'Carpentry, doors and door frames', 'Windows and sill repairs', 'Interior walls and partitions', 'Ceilings and access panels', 'Property maintenance for landlords'],
    faqs: [
      ['What kind of jobs do you do?', 'Anything from fitting a door to building a wall or replacing a ceiling. If you are not sure, call and describe it.'],
      ['Do you work for landlords and letting agents?', 'Yes. We deal with repairs and maintenance for rented properties, including work after leaks.'],
      ['Are your quotes in writing?', 'Yes. Customers tell us our quotes are detailed, and that helps avoid surprises.'],
    ],
    revRe: /door|window|wall|general building|ceiling|panel|fireplace/i, related: ['plastering', 'structural-alterations', 'insurance-repairs'],
  },
  {
    slug: 'plastering', parent: 'building', name: 'Plastering',
    title: 'Plastering in Bromley | Ceilings & Walls | Step & Co',
    desc: 'Plastering and replastering for ceilings and walls in Bromley and South East London. Small repairs to full rooms. Clean, tidy and on time.',
    h1: 'Plastering in Bromley',
    kw: 'plasterers bromley',
    intro: 'We plaster ceilings and walls, from a small patch to a full room. After leaks, damp or building work, we make the surface good and ready to paint. We can also paint the finished plaster, so you get one team start to finish.',
    points: ['Ceiling replastering and repairs', 'Wall replastering', 'Skim coats', 'Repairs after leaks or building work', 'Plastering after extensions and knock-throughs', 'Painting once the plaster is dry'],
    faqs: [
      ['Can you do a small plastering job?', 'Yes. Customers have used us to fix a small area of wall within a couple of days.'],
      ['Do you repair ceilings after a leak?', 'Yes. We take out the damaged plaster, redo it and redecorate if you want us to.'],
      ['Will you agree extra work before doing it?', 'Yes. If we find more damage once the ceiling is opened up, we show you and agree the cost first.'],
    ],
    revRe: /plaster|ceiling/i, related: ['general-building', 'bathroom-refurbishment', 'insurance-repairs'],
  },
  {
    slug: 'structural-alterations', parent: 'building', name: 'Knock-throughs & Structural Alterations',
    title: 'Knock-Throughs & Structural Work in Bromley | Step & Co',
    desc: 'Knock-throughs, wider doorways, bi-fold door openings and structural repairs in Bromley and South East London. Concrete, brick and steel work.',
    h1: 'Knock-throughs and structural alterations in Bromley',
    kw: 'knock through builders bromley',
    intro: 'Opening up a wall or widening a doorway changes how your home works. It also changes how it is held up. We handle the structural side: supports, steels, lintels, and the brickwork and plastering that make it all look right afterwards.',
    points: ['Knock-throughs between rooms', 'Widening doorways', 'Openings for bi-fold doors', 'Brick and concrete structural repairs', 'Concreting and foundations', 'Partition walls'],
    faqs: [
      ['Do I need an engineer for a knock-through?', 'For load-bearing walls, yes. A structural engineer sets out the support needed, and you will need Building Regulations approval. We build to their design.'],
      ['Will it be very messy?', 'Structural work makes dust. We protect the area, clear up each day and leave the site tidy.'],
      ['Do you finish the room afterwards?', 'Yes. We plaster and make good so the new opening looks finished.'],
    ],
    revRe: /knock through|widen|bi-?fold|structural|opening/i, related: ['house-extensions', 'kitchen-refurbishment', 'plastering'],
  },
  {
    slug: 'brickwork-and-rendering', parent: 'building', name: 'Brickwork, Pointing & Rendering',
    title: 'Brickwork, Pointing & Rendering in Bromley | Step & Co',
    desc: 'Brickwork repairs, repointing, render repairs and external painting in Bromley and South East London. Stop damp and keep your home weatherproof.',
    h1: 'Brickwork, pointing and rendering in Bromley',
    kw: 'repointing bromley',
    intro: 'Cracked render and crumbling mortar let water in, and water causes damp. We repair brickwork, repoint walls, patch and replace render, and repaint the outside so the repair is hard to spot.',
    points: ['Repointing brickwork', 'Chimney breast and stack repairs', 'Render repairs and replacement', 'Crack repairs, filling and repainting', 'External masonry painting', 'Preparation work for rendering'],
    faqs: [
      ['How do I know if my brickwork needs repointing?', 'Look for crumbling or missing mortar between bricks, or damp patches inside. We can survey it and tell you.'],
      ['Can you hide render repairs?', 'We aim to. One customer said nobody could tell the cracks had been filled and repainted.'],
      ['Do you work on older homes?', 'Yes, including period and listed properties. We use methods that suit the building.'],
    ],
    revRe: /render|pointing|repoint|masonry|brick/i, related: ['period-property-restoration', 'chimney-and-leadwork', 'general-building'],
  },
  {
    slug: 'insurance-repairs', parent: 'building', name: 'Fire, Flood & Insurance Repairs',
    title: 'Fire, Flood & Insurance Repairs in Bromley | Step & Co',
    desc: 'Building and roofing repairs after fire, flood or storm damage in Bromley and South East London. We undertake insurance work and give clear paperwork.',
    h1: 'Fire, flood and insurance repairs in Bromley',
    kw: 'insurance building repairs bromley',
    intro: 'Damage from a fire, flood or leak is stressful. We carry out the repairs and take insurance work on. We explain what needs doing in plain English and keep photos and records you can send to your insurer.',
    points: ['Fire and flood renovation', 'Ceiling, wall and plaster repairs after leaks', 'Roof repairs after storm damage', 'Demolition and strip-out of damaged areas', 'Redecorating after repairs', 'Photos and written quotes for your claim'],
    faqs: [
      ['Do you work with insurers?', 'We undertake insurance work. Your insurer will tell you what they need, and we provide the quote and photos to support your claim.'],
      ['Can you fix the cause of the leak too?', 'Yes. We can fix leaking roofs, gutters and downpipes, then repair the damage inside.'],
      ['Can you start quickly?', 'We will give you an honest start date at the survey. Customers have told us we brought dates forward when they were in a bind.'],
    ],
    revRe: /leak|insurance|fire|flood|stain/i, related: ['plastering', 'pitched-roof-repairs', 'general-building'],
  },

  // ---------------- ROOFING ----------------
  {
    slug: 'flat-roofs', parent: 'roofing', name: 'Flat Roofs',
    title: 'Flat Roofers in Bromley | Flat Roof Repair & Replacement',
    desc: 'Flat roof repair, renovation and replacement in Bromley and South East London. Clear materials advice and no-leak workmanship. Free estimates.',
    h1: 'Flat roofing in Bromley',
    kw: 'flat roof bromley',
    intro: 'Flat roofs are common on extensions, garages and porches, and they are the ones that tend to leak first. We repair, renovate and replace them. We tell you which materials we plan to use and how long the work will take, before we start.',
    points: ['New flat roofs, including sub-frame work', 'Flat roof repairs and renovation', 'Felt, fibreglass (GRP) and rubber (EPDM) systems', 'Porch and extension roofs', 'Skylights and roof lights', 'Gutters and edge details'],
    faqs: [
      ['Should I repair or replace my flat roof?', 'If the problem is a small area, a repair is often enough. If the roof is old and failing in several places, replacing it can cost less over time. We will tell you what we see.'],
      ['How long does a flat roof take to replace?', 'Most are a matter of days. It depends on size and weather, and we will give a timescale in the quote.'],
      ['Which material is best?', 'It depends on the roof, the budget and how long you want it to last. We explain the options so you can choose.'],
    ],
    revRe: /flat roof|new flat|porch/i, related: ['roof-replacement', 'roof-windows-and-skylights', 'fascias-soffits-guttering'],
  },
  {
    slug: 'pitched-roof-repairs', parent: 'roofing', name: 'Pitched Roof Repairs',
    title: 'Roof Repairs in Bromley | Leaks & Tiles | Step & Co',
    desc: 'Pitched roof repairs in Bromley and South East London: leaks, slipped or cracked tiles, lead flashing and ridge repairs. Prompt surveys.',
    h1: 'Pitched roof repairs in Bromley',
    kw: 'roof repair bromley',
    intro: 'Rainwater getting in is the main reason people call us. We find where the leak starts, explain it, and then repair it. Common causes are cracked or slipped tiles, worn lead flashing and damaged mortar.',
    points: ['Leak investigation and survey', 'Cracked and slipped tile replacement', 'Lead flashing repairs', 'Mortar and ridge repairs', 'Porch and bay roof repairs', 'Repairs after storms'],
    faqs: [
      ['How fast can you come out for a leak?', 'We aim to survey quickly. One customer had a survey, a written quote and the repair finished within a couple of days.'],
      ['Will you give me a written quote?', 'Yes. We list the work and the cost so you can see what you are paying for.'],
      ['What if the roof is too far gone to repair?', 'We will say so. If it needs replacing, we give you a quote for that instead, and explain why.'],
    ],
    revRe: /pitched|leak|tile|porch|repair of/i, related: ['roof-replacement', 'chimney-and-leadwork', 'fascias-soffits-guttering'],
  },
  {
    slug: 'roof-replacement', parent: 'roofing', name: 'Roof Replacement',
    title: 'New Roofs & Roof Replacement in Bromley | Step & Co',
    desc: 'Re-roofing and roof replacement in Bromley and South East London. Retiling, rafter repairs, scaffolding and fully tidy sites.',
    h1: 'Roof replacement in Bromley',
    kw: 'roofers bromley',
    intro: 'Sometimes a roof needs more than a repair. We strip and retile roofs, replace damaged rafters, and fit new flat roofs. We arrange the scaffolding, keep the programme tight and leave the site clean.',
    points: ['Full re-roofing and retiling', 'Rafter and timber repairs', 'New flat roofs', 'Velux and roof window replacement', 'Scaffolding arranged for you', 'Gutters and fascias renewed at the same time'],
    faqs: [
      ['How do I know if I need a whole new roof?', 'Signs include many slipped or cracked tiles, sagging, repeated leaks and rotting timbers. We survey it and tell you honestly.'],
      ['Do you arrange scaffolding?', 'Yes. We arrange scaffolding and manage it, and we work to the agreed timeframe.'],
      ['Can you replace the gutters at the same time?', 'Yes, and it often makes sense. The scaffold is already up, which saves money.'],
    ],
    revRe: /roof replacement|new roof|retiled|roof$|^roof/i, related: ['pitched-roof-repairs', 'flat-roofs', 'fascias-soffits-guttering'],
  },
  {
    slug: 'fascias-soffits-guttering', parent: 'roofing', name: 'Fascias, Soffits & Guttering',
    title: 'Fascias, Soffits & Guttering in Bromley | Step & Co',
    desc: 'UPVC fascias, soffits and guttering: new fitting, repairs and replacement in Bromley and South East London. Tidy, on-time work.',
    h1: 'Fascias, soffits and guttering in Bromley',
    kw: 'fascias and soffits bromley',
    intro: 'Gutters, fascias and soffits keep water away from your walls and roof timbers. When they fail, damp and rot follow. We fit new UPVC fascias, soffits and guttering, repair leaks, and clear blockages.',
    points: ['New UPVC fascias and soffits', 'New guttering and downpipes', 'Gutter repairs and clearing', 'Fixing leaking downpipes', 'Gutter re-felting and coping stones', 'Painting and finishing'],
    faqs: [
      ['How often should gutters be cleaned?', 'At least once a year, and more often if you have trees close by. Blocked gutters overflow and soak the wall.'],
      ['Can you fix a leaking downpipe?', 'Yes. We find the cause first. One job turned out to be soil and mud built up around the pipe.'],
      ['Do you do this at the same time as roof work?', 'Yes. It is often cheaper to do it while the scaffold is up.'],
    ],
    revRe: /fascia|soffit|gutter|downpipe/i, related: ['roof-replacement', 'pitched-roof-repairs', 'flat-roofs'],
  },
  {
    slug: 'chimney-and-leadwork', parent: 'roofing', name: 'Chimney Repairs & Leadwork',
    title: 'Chimney Repairs & Leadwork in Bromley | Step & Co',
    desc: 'Chimney repointing, pot sealing, lead flashing and leadwork in Bromley and South East London. Stop chimney leaks at the source.',
    h1: 'Chimney repairs and leadwork in Bromley',
    kw: 'chimney repairs bromley',
    intro: 'A damp patch on a chimney breast usually means water is getting in around the stack. We repoint the brickwork, reseal the pots, replace cracked tiles and fit new lead flashing where the chimney meets the roof.',
    points: ['Chimney repointing', 'Chimney pot sealing and replacement', 'Lead flashing and leadwork', 'Cracked tile replacement around stacks', 'Chimney render repairs', 'Fireplace and chimney breast removal'],
    faqs: [
      ['Why is my chimney breast damp?', 'Common causes are failed flashing, crumbling mortar or open pots. We check each of these on the survey.'],
      ['Do you do leadwork?', 'Yes. We fit and repair lead flashing and have done lead work on side elevations and listed buildings.'],
      ['Can you remove a chimney breast?', 'We can take out fireplaces and chimney breasts. Structural support is needed, which we plan first.'],
    ],
    revRe: /chimney|lead|fireplace/i, related: ['pitched-roof-repairs', 'brickwork-and-rendering', 'period-property-restoration'],
  },
  {
    slug: 'roof-windows-and-skylights', parent: 'roofing', name: 'Roof Windows & Skylights',
    title: 'Skylights & Roof Windows in Bromley | Step & Co',
    desc: 'Skylight and Velux roof window fitting, repair and leak fixes in Bromley and South East London. Weatherproof, tidy and clearly priced.',
    h1: 'Roof windows and skylights in Bromley',
    kw: 'velux fitting bromley',
    intro: 'Skylights bring in daylight, but they can leak when the seal or flashing fails. We fit new roof windows, replace old ones and repair leaking skylights on flat and pitched roofs.',
    points: ['Velux and roof window fitting', 'Replacing old or leaking roof windows', 'Skylight repairs on extension roofs', 'Flashing and weatherproofing', 'Rafter changes where needed', 'Making good inside after fitting'],
    faqs: [
      ['Why does my skylight leak?', 'The most common causes are a failed seal, worn flashing or a poorly fitted frame. We look at the whole installation.'],
      ['Can you fit a skylight in a flat roof?', 'Yes. We fit roof lights in flat roofs and extensions.'],
      ['Do you do the plastering around it?', 'Yes. We can plaster and paint the reveal so the finish is clean.'],
    ],
    revRe: /sky ?light|velux|dormer|roof window/i, related: ['loft-conversions', 'flat-roofs', 'roof-replacement'],
  },
];

// Areas. `pc` = postcodes matched against review job locations.
export const AREAS = [
  { slug: 'bromley', name: 'Bromley', pc: ['BR1', 'BR2'], kw: ['builders bromley', 'roofers bromley'],
    blurb: 'Bromley is home. Our base is here, and a large share of our reviews come from BR1 and BR2.',
    homes: 'Bromley has a mix of Victorian and Edwardian houses, interwar semis and newer homes. Older roofs, chimneys and rendering often need attention, and many homes suit rear and loft extensions.' },
  { slug: 'orpington', name: 'Orpington', pc: ['BR5', 'BR6'], kw: ['builders orpington', 'roofers orpington'],
    blurb: 'We regularly work in Orpington, Petts Wood and St Paul\'s Cray.',
    homes: 'Orpington and Petts Wood have many interwar and Arts and Crafts style homes. Porches, tiled roofs, fascias and refurbishments are common jobs.' },
  { slug: 'chislehurst', name: 'Chislehurst', pc: ['BR7'], kw: ['builders chislehurst', 'roofers chislehurst'],
    blurb: 'We have worked on houses and larger projects in Chislehurst, including extensions and full refurbishments.',
    homes: 'Chislehurst has areas with extra planning controls, including conservation areas. If you live in one, check what consent you need before work starts. We will work around what your council requires.' },
  { slug: 'sidcup', name: 'Sidcup', pc: ['DA14', 'DA15'], kw: ['builders sidcup', 'roofers sidcup'],
    blurb: 'We cover Sidcup and the DA14 and DA15 postcodes.',
    homes: 'Sidcup is full of 1930s semi-detached and detached houses. Their pitched tiled roofs, chimneys and flat-roofed bays tend to need repairs as they age, and many are good candidates for extensions.' },
  { slug: 'beckenham', name: 'Beckenham', pc: ['BR3', 'BR2'], kw: ['builders beckenham', 'roofers beckenham'],
    blurb: 'Beckenham is a short drive from our Bromley base.',
    homes: 'Beckenham has many Victorian and Edwardian houses and some conservation areas. Roof repairs, brickwork, loft conversions and extensions are all popular here.' },
  { slug: 'eltham', name: 'Eltham', pc: ['SE9', 'SE12'], kw: ['builders eltham', 'roofers eltham'],
    blurb: 'We work across Eltham, Mottingham and Lee in SE9 and SE12.',
    homes: 'Eltham has a lot of 1930s housing and some conservation areas. Typical jobs include guttering and fascias, plastering, repairs and extensions.' },
  { slug: 'dartford', name: 'Dartford', pc: ['DA1', 'DA6'], kw: ['builders dartford', 'roofers dartford'],
    blurb: 'We take on projects in Dartford, Bexleyheath and nearby DA postcodes.',
    homes: 'Dartford and Bexley have a wide spread of housing. We have done extension openings and structural work in this area.' },
  { slug: 'sevenoaks', name: 'Sevenoaks', pc: ['TN13', 'TN14', 'TN16'], kw: ['builders sevenoaks', 'roofers sevenoaks'],
    blurb: 'We cover Sevenoaks, Westerham and nearby villages on the Kent border.',
    homes: 'Parts of this area are Green Belt or protected landscape, so planning rules can be tighter. We have repaired chimneys and roofs and fitted kitchens here.' },
];

export const HOME_FAQS = [
  ['What areas do you cover?', 'We are based in Bromley and work across Bromley, Orpington, Chislehurst, Sidcup, Beckenham, Eltham, Dartford, Sevenoaks and the surrounding parts of Kent and South East London.'],
  ['Do you give free quotes?', 'Yes. We offer free estimates. We visit, survey the job and send you a written quote.'],
  ['Do you do small jobs as well as big projects?', 'Yes. We do small repairs, roof leaks and plastering as well as extensions and full refurbishments.'],
  ['Are you on Checkatrade?', 'Yes. We have been on Checkatrade since February 2016 and have 69 reviews there. Checkatrade members get a £1,000 guarantee, subject to their terms.'],
  ['Do you do commercial work?', 'Yes. We work for homeowners, landlords and businesses, and we take on insurance work.'],
];

export const PROCESS = [
  ['Call or send a message', 'Tell us what you need. We book a visit, often within a few days.'],
  ['We survey and quote', 'We look at the job, explain what we find, and send a written quote. Estimates are free.'],
  ['We do the work', 'You get a start date and regular updates. Changes are agreed in writing first.'],
  ['We tidy up and check', 'We clear the site, go through the job with you and fix any snags straight away.'],
];

// ---------- SEO copy layer (see seo-*.mjs) ----------
import { PILLAR_SEO } from './seo-pillars.mjs';
import { SERVICE_SEO, NEW_SERVICES, NEW_SERVICES_2 } from './seo-services.mjs';
import { AREA_SEO, NEW_AREAS } from './seo-areas.mjs';
export { GUIDES } from './seo-guides.mjs';

for (const p of PILLARS) Object.assign(p, PILLAR_SEO[p.slug] || {});
for (const s of SERVICES) Object.assign(s, SERVICE_SEO[s.slug] || {});
// Insert new services after the last service of the same pillar.
for (const n of [...NEW_SERVICES, ...NEW_SERVICES_2]) {
  let idx = -1;
  SERVICES.forEach((s, i) => { if (s.parent === n.parent) idx = i; });
  SERVICES.splice(idx + 1, 0, n);
}
for (const a of AREAS) Object.assign(a, AREA_SEO[a.slug] || {});
AREAS.push(...NEW_AREAS);

export const HOME_FAQS_SEO = [
  ['Who are the best builders in Bromley?', 'We will let our customers answer that. We have 69 reviews on Checkatrade, and 62 of them scored 9 out of 10 or higher. We show every review in full on our [reviews page](/reviews/), including the ones that were not perfect.'],
  ['What areas do you cover?', 'We are based in Bromley and work across Bromley, Orpington, Beckenham, Chislehurst, Sidcup, West Wickham, Croydon, Eltham, Bexleyheath, Dartford, Sevenoaks and nearby parts of Kent and South East London.'],
  ['Do you give free quotes?', 'Yes. We offer free estimates. We visit, survey the job and send you a written quote.'],
  ['Do you do small jobs as well as big projects?', 'Yes. We do small repairs, roof leaks and plastering as well as extensions and full refurbishments.'],
  ['Are you builders and roofers?', 'Yes, both. That means the roof, the structure and the finishing can be done by one team, which suits loft conversions, extensions and insurance repairs.'],
  ['What if a job needs a specialist?', 'We bring in the right specialist and manage them, so you still deal with one company.'],
  ['Are you on Checkatrade?', 'Yes. We have been on Checkatrade since February 2016 and have 69 reviews there. Checkatrade members get a £1,000 guarantee, subject to their terms.'],
  ['Do you do commercial work?', 'Yes. We work for homeowners, landlords and businesses, and we take on insurance work.'],
];
HOME_FAQS.splice(0, HOME_FAQS.length, ...HOME_FAQS_SEO);
