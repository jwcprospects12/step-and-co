// SEO copy for service pages. SERVICE_SEO overrides existing services by slug.
// NEW_SERVICES are added to the site. Sections: [heading, [paragraph | [list items], ...]]. Links: [text](/path/)

export const SERVICE_SEO = {
  // ---------------- CONSTRUCTION ----------------
  'house-extensions': {
    title: 'House Extensions in Bromley | Rear & Side | Step & Co',
    desc: 'House extension builders in Bromley. Rear, side, kitchen and two-storey extensions with brick matching and a tidy site. Free written quotes.',
    h1: 'House extensions in Bromley',
    intro: 'An extension gives you the room you need without the cost and stress of moving. We build rear extensions, side extensions, two-storey extensions and porches in Bromley and nearby. We match your existing brickwork so the new part looks like it was always there.',
    sections: [
      ['Types of house extension we build', [
        ['Single-storey rear extensions, the most popular choice for a bigger kitchen or living area', 'Side and side-return extensions', 'Two-storey extensions, which add a room upstairs and downstairs', 'Porch extensions', 'Kitchen-diner extensions with bi-fold or sliding doors'],
        'Planning a [kitchen extension](/construction/kitchen-extensions/)? We have a page just for that. Want to use the roof space instead? Look at [loft conversions](/construction/loft-conversions/).',
      ]],
      ['From groundwork to finish', [
        'We build the whole extension: foundations, brickwork, structure, [roof](/roofing/), windows, plastering and finishing. Where a wall comes out, we handle the [structural opening](/building/structural-alterations/) too. One team means one point of contact and no gaps between trades.',
        'One customer told us we matched old, oddly coloured bricks on a two-storey extension. We take that seriously. The join between old and new is where most people look.',
      ]],
      ['Planning, Building Regulations and your neighbours', [
        'Many rear extensions can be built without a full planning application under permitted development rules. Flats and homes in conservation areas are different, and some Bromley streets have extra limits. You will almost always need Building Regulations approval. If you build on or near a shared boundary, the Party Wall Act may apply.',
        'We can tell you what usually applies, but your council or architect has the final say. Read our guide: [how much does a house extension cost?](/guides/house-extension-cost/)',
      ]],
    ],
    faqs: [
      ['How much does a house extension cost in Bromley?', 'It depends on size, type and finish. Published UK guides put a single-storey extension at roughly £1,800 to £3,000 per square metre before VAT, and London and the South East are often higher. We give you a written quote after a visit. See our [cost guide](/guides/house-extension-cost/).'],
      ['Do I need planning permission for a rear extension?', 'Many single-storey rear extensions fall under permitted development, but not all. Flats and homes in conservation areas have tighter rules. Check with your council, or ask us what usually applies to your type of home.'],
      ['Will the new brickwork match?', 'We take care to match colour and bond. One customer told us we matched old, oddly coloured bricks perfectly on a two-storey extension.'],
      ['Is a party wall agreement needed?', 'If you build on or near a shared boundary, the Party Wall Act may apply. Your architect or surveyor can advise, and we will plan the work around it.'],
      ['How long does a house extension take?', 'A single-storey extension usually takes a few months. We put a programme in your written quote so you know the timings before you start.'],
    ],
  },

  'loft-conversions': {
    title: 'Loft Conversions in Bromley | Velux & Dormer | Step & Co',
    desc: 'Loft conversions in Bromley and South East London. Velux and dormer conversions for extra bedrooms, offices and en-suites. Builders and roofers in one team.',
    h1: 'Loft conversions in Bromley',
    intro: 'A loft conversion turns empty roof space into a bedroom, office or en-suite. We are both builders and roofers, so one team handles the roof, the structure and the finish. That means fewer hand-offs and fewer gaps for things to go wrong.',
    sections: [
      ['Loft conversion types', [
        ['Velux (roof window) conversions: the roof stays the same shape and you add roof windows. Often the quickest and cheapest option.', 'Dormer conversions: a box added to the roof for extra head height and floor space. The most common type.', 'Hip-to-gable conversions: a sloping side of the roof is built out into a straight wall, which suits many semi-detached and end-of-terrace houses.'],
        'The right type depends on your roof shape, the headroom you have and your budget. We check your loft at the survey and tell you honestly what will work.',
      ]],
      ['Why builders and roofers should do it together', [
        'A loft conversion is roofing work, structural work and finishing work in one job. When one company does all three, there is nobody to blame if something needs fixing. We fit [Velux and roof windows](/roofing/roof-windows-and-skylights/), build the structure, then insulate, board, plaster and decorate.',
      ]],
      ['Planning permission and the rules', [
        'Many loft conversions fall under permitted development, within set volume limits. Flats do not have these rights, and conservation areas have tighter rules. You will need Building Regulations approval, including a safe staircase and fire safety. Read our full guide: [do you need planning permission for a loft conversion?](/guides/loft-conversion-planning-permission/)',
        'Thinking about cost? See [how much does a loft conversion cost?](/guides/loft-conversion-cost/)',
      ]],
    ],
    faqs: [
      ['How much does a loft conversion cost in Bromley?', 'Published UK guides put a Velux conversion at roughly £22,500 to £30,000 and a dormer at roughly £40,000 to £60,000 for a typical 30 square metre loft. London and the South East can be higher. We give you a written quote after a survey. See our [loft conversion cost guide](/guides/loft-conversion-cost/).'],
      ['Do I need planning permission for a loft conversion?', 'Many loft conversions fall under permitted development, within set volume limits. Flats and conservation areas are different. Check with your council before you commit. Our [planning guide](/guides/loft-conversion-planning-permission/) explains the main rules.'],
      ['Will my loft work as a bedroom?', 'It needs enough head height, a safe staircase and Building Regulations approval. We check the space at the survey and tell you honestly.'],
      ['How long does a loft conversion take?', 'A Velux conversion is usually quicker than a dormer. We give you the expected timings in your written quote.'],
      ['Does a loft conversion add value?', 'A good one often does, because an extra bedroom adds useable space. How much depends on your street and the quality of the work. An estate agent can give you a local view.'],
    ],
  },

  'new-builds': {
    title: 'New Build Construction in Bromley & Kent | Step & Co',
    desc: 'New build and small development construction in Bromley, Kent and South East London. Groundworks, brickwork, roofing and finishing from one team.',
    sections: [
      ['What we build', [
        ['New houses and small developments', 'Detached annexes and outbuildings', 'Garages and garden buildings', 'Extensions that work like a new build, such as a full second storey'],
        'We start with the ground and finish with the paint. Foundations, brickwork, structure, [roof](/roofing/) and finishing are all handled by one company.',
      ]],
      ['Working from your drawings', [
        'Send us the architect drawings and structural details and we will price from them. If you do not have drawings yet, we can talk through the idea and the professionals you will need. Planning and Building Regulations approval are needed for a new building, and we plan the programme around them.',
      ]],
    ],
  },

  'garage-conversions': {
    title: 'Garage Conversions in Bromley | Step & Co',
    desc: 'Garage conversion builders in Bromley and South East London. Turn a garage into a bedroom, office or playroom. Written quotes and tidy work.',
    h1: 'Garage conversions in Bromley',
    intro: 'A garage can become a bedroom, home office, gym or playroom. Most of the work is behind the walls: the floor, the insulation, the opening where the door was, and the heating and electrics. We do the building work and the finishing.',
    sections: [
      ['What goes into a garage conversion', [
        'A garage is built to keep cars dry, not to keep people warm. To make it a proper room, the floor, walls and roof need insulation and damp-proofing, and the big door opening needs a new wall and window. Then comes plastering, flooring and decorating.',
        ['Blocking up the garage door and fitting a window', 'Raising and insulating the floor', 'Insulating walls and ceiling', 'Plastering, flooring and decorating', 'New windows and doors', 'Making sure the room meets Building Regulations'],
      ]],
      ['Rules to check first', [
        'You will need Building Regulations approval for a garage conversion. Planning permission is often not needed for an inside conversion, but some homes have a planning condition that keeps the garage or a parking space. Check with your council first. Our guide covers it in more detail: [how much does a garage conversion cost?](/guides/garage-conversion-cost/)',
      ]],
    ],
    faqs: [
      ['How much does a garage conversion cost in Bromley?', 'UK cost guides put a single garage conversion at roughly £10,000 to £20,000, depending on size, finish and whether you add plumbing. We give a written quote after a survey. See our [garage conversion cost guide](/guides/garage-conversion-cost/).'],
      ['Do I need planning permission to convert a garage?', 'Often not, if you are not changing the outside much, but some homes have a planning condition on the garage. Check with your council first.'],
      ['Do I need Building Regulations for a garage conversion?', 'Yes. The room needs proper insulation, ventilation, fire safety and a damp-proof floor. We build to those rules.'],
      ['Will the room be warm and dry?', 'Yes, if the floor, walls and ceiling are insulated and damp-proofed properly. That is where most of the effort goes.'],
      ['Do you replace the garage door with a wall?', 'Yes. We can brick up the opening and finish it to match the front of your house as closely as possible.'],
    ],
  },

  // ---------------- REFURBISHMENT ----------------
  'full-house-refurbishment': {
    title: 'House Refurbishment in Bromley | Whole-House | Step & Co',
    desc: 'Whole-house refurbishment in Bromley and South East London. One team for building, plastering, kitchens, bathrooms and decorating. Free quotes.',
    h1: 'House refurbishment in Bromley',
    sections: [
      ['One team, one plan', [
        'A full refurbishment has a lot of parts, and the order matters. If the plastering is done before the pipes are moved, someone has to knock it out again. We plan the sequence first so each trade works once and the job flows.',
        ['Strip-out and making good', 'Layout changes and [knock-throughs](/building/structural-alterations/)', '[Plastering](/building/plastering/) and ceilings', '[Kitchens](/refurbishment/kitchen-refurbishment/) and [bathrooms](/refurbishment/bathroom-refurbishment/)', 'Doors, flooring and [joinery](/building/carpentry/)', 'Internal and external [decorating](/refurbishment/decorating/)'],
      ]],
      ['Keeping control of cost', [
        'Tell us your budget at the start. We price the work in writing, and if we find something unexpected behind a wall we show you and agree the cost before going ahead. Many customers phase the job, doing the rooms that matter most first.',
      ]],
    ],
    faqs: [
      ['How much does a full house refurbishment cost?', 'It depends on the size of the house, how much work it needs and the finish you choose. We do not guess over the phone. We survey first, then give you a written quote.'],
      ['How do you keep a big job organised?', 'We agree a scope and a written quote first, then plan the order of work. You get regular updates, and any changes are agreed in writing.'],
      ['Can you work around my budget?', 'Tell us your budget at the start. We can often suggest ways to phase the work.'],
      ['Do you manage other trades?', 'Yes. We bring in and manage the trades you need, so you have one point of contact.'],
    ],
  },

  'kitchen-refurbishment': {
    title: 'Kitchen Fitters in Bromley | Kitchen Refurbishment | Step & Co',
    desc: 'Kitchen fitters and refurbishment in Bromley and South East London. Fitting, knock-throughs, plastering and finishing. Clear quotes, tidy work.',
    h1: 'Kitchen fitters and refurbishment in Bromley',
    kw: 'kitchen fitters bromley',
    intro: 'A new kitchen often means more than new units. Walls come down, ceilings get repaired and floors change. We are kitchen fitters with a builder\'s skills, so we handle the building side and the fitting. The kitchen ends up finished properly, not just installed.',
    sections: [
      ['Kitchen fitting and the work around it', [
        'You can choose and buy your own kitchen, and we fit it. We also do the work that makes it look right afterwards.',
        ['Fitting units, worktops and appliances', 'Knock-throughs between kitchen and dining room', 'Plastering walls and ceilings', 'Widening doors and making new openings', 'Flooring', 'Painting and making good after plumbing and electrical work'],
      ]],
      ['Want a bigger kitchen?', [
        'If knocking through is not enough, a [kitchen extension](/construction/kitchen-extensions/) adds new floor space. We build those too, so the extension and the kitchen fit-out can be one project.',
      ]],
    ],
    faqs: [
      ['Do you supply the kitchen?', 'You can choose and buy your own kitchen, and we fit it. Tell us what you prefer.'],
      ['Can you remove a wall between my kitchen and dining room?', 'Yes. We handle the structural work, including steels where needed, then plaster and finish the area.'],
      ['How long will I be without a kitchen?', 'It depends on the job. We will tell you the expected timings before we start.'],
      ['How much does it cost to refit a kitchen?', 'It depends on the units you choose, the size of the room and how much building work is involved. We give a written quote after a visit.'],
      ['Do you fit kitchens as well as do the building work?', 'Yes. We handle the fitting and the building work around it, and we bring in other trades where needed.'],
    ],
  },

  'bathroom-refurbishment': {
    title: 'Bathroom Fitters in Bromley | Refurbishment | Step & Co',
    desc: 'Bathroom fitters in Bromley and South East London. Bathroom refurbishment and en-suites with tiling, plumbing, plastering and finishing done properly.',
    h1: 'Bathroom fitters and refurbishment in Bromley',
    kw: 'bathroom fitters bromley',
    intro: 'A good bathroom depends on the work you cannot see: the walls, the waterproofing and the pipework. We handle the whole job, from stripping out to the last coat of paint. We have also built en-suites inside existing rooms.',
    sections: [
      ['What a bathroom job includes', [
        ['Strip-out and removal of the old suite', 'Plumbing for showers, baths, sinks and toilets', 'Plastering and preparing the walls', 'Tiling floors and walls', 'Fitting the new suite', 'Painting and finishing'],
        'You do not have to chase separate trades. We manage the whole bathroom.',
      ]],
      ['Adding an en-suite', [
        'An en-suite can often fit inside an existing bedroom or landing. It depends on the layout and where the waste pipe can run. We check that at the survey and tell you if it will work before you spend anything.',
      ]],
      ['Repairs after a leak', [
        'If a bathroom leak has damaged a ceiling below, we can fix the cause and repair the damage. See [plastering](/building/plastering/) and [insurance repairs](/building/insurance-repairs/).',
      ]],
    ],
    faqs: [
      ['Can you add an en-suite?', 'Often, yes. It depends on the layout and where the waste pipes can run. We check this at the survey.'],
      ['Do you do the tiling and plumbing too?', 'Yes. We manage the whole bathroom so you do not have to coordinate separate trades.'],
      ['How long does a bathroom refit take?', 'A typical bathroom refit takes days rather than weeks, but it depends on the size and what is behind the walls. We give the timings in your written quote.'],
      ['Can you repair damage after a leak?', 'Yes. We repair ceilings, plaster and decoration after leaks, and we can help with insurance work.'],
    ],
  },

  'period-property-restoration': {
    title: 'Period Property Restoration in Bromley | Step & Co',
    desc: 'Careful restoration of period and listed homes in Bromley, Kent and South East London. Repointing, lead, brickwork, render and roofing.',
    sections: [
      ['Care with older buildings', [
        'Victorian and Edwardian homes are common across Bromley, Beckenham and Chislehurst. Older walls and roofs are built differently from modern ones, and the wrong repair can cause more damage. We use methods that suit the building and match what is there where we can.',
        ['[Repointing](/building/brickwork-and-rendering/) and brickwork repairs', 'Render repairs and repainting', '[Lead flashing and leadwork](/roofing/chimney-and-leadwork/)', 'Roof tile repairs on older [pitched roofs](/roofing/pitched-roof-repairs/)', 'Chimney repairs', 'Matching existing details'],
      ]],
      ['Listed buildings and conservation areas', [
        'We have worked on a listed building and stayed within the rules that applied to it. Listed building work needs consent for many changes. Conservation areas can also limit what you can do. We plan around the rules and agree what is needed before we start.',
      ]],
    ],
  },

  // ---------------- BUILDING ----------------
  'general-building': {
    title: 'Builders in Bromley | General Building Work | Step & Co',
    desc: 'Local builders in Bromley, Kent. General building, repairs, alterations, carpentry, doors and windows for homes, landlords and businesses. Free estimates.',
    h1: 'Builders in Bromley',
    kw: 'builders bromley',
    intro: 'We are a local building company based in Bromley. Call us for repairs, alterations, carpentry, doors, windows and general maintenance. Homeowners, landlords and businesses all use us for jobs that need a reliable builder.',
    sections: [
      ['What our builders do', [
        ['Building repairs and alterations', 'Doors, door frames and [carpentry](/building/carpentry/)', 'Windows and sill repairs', 'Interior walls and partitions', 'Ceilings and access panels', '[Plastering](/building/plastering/) and [brickwork](/building/brickwork-and-rendering/)', 'Property maintenance for landlords and letting agents'],
      ]],
      ['Big jobs and small jobs', [
        'We build [extensions](/construction/house-extensions/) and manage [refurbishments](/refurbishment/), but a lot of our work is smaller: a repaired wall, a new door, a ceiling that needs replacing. A customer once said it is hard to find a builder who takes on small jobs. We do.',
      ]],
      ['Local builders you can reach', [
        'We are based in Bromley and work in Orpington, Beckenham, Chislehurst, Sidcup, Croydon, West Wickham and nearby areas. Because we are local, we can usually visit quickly. Call and describe the job and we will tell you how soon we can look.',
      ]],
    ],
    faqs: [
      ['What kind of jobs do your builders do?', 'Anything from fitting a door to building a wall or replacing a ceiling. If you are not sure, call and describe it.'],
      ['Do you work for landlords and letting agents?', 'Yes. We deal with repairs and maintenance for rented properties, including work after leaks.'],
      ['Are your quotes in writing?', 'Yes. Customers tell us our quotes are detailed, and that helps avoid surprises.'],
      ['How do I find a good builder in Bromley?', 'Read real reviews, ask for a written quote and check they are insured. Our Checkatrade reviews are shown in full on our [reviews page](/reviews/).'],
    ],
  },

  'plastering': {
    title: 'Plasterers in Bromley | Ceilings & Walls | Step & Co',
    desc: 'Plastering in Bromley and South East London. Ceiling and wall plastering, skim coats and repairs from small patches to full rooms. Tidy and on time.',
    h1: 'Plasterers in Bromley',
    kw: 'plasterers bromley',
    sections: [
      ['Plastering work we do', [
        'We plaster ceilings and walls, from a small patch to a full room. We work after [extensions](/construction/house-extensions/), [knock-throughs](/building/structural-alterations/), [bathroom](/refurbishment/bathroom-refurbishment/) and [kitchen](/refurbishment/kitchen-refurbishment/) refits, and repairs after leaks. Because we are builders, we can also paint the plaster once it is dry, so one team takes the job from bare wall to finished room.',
      ]],
      ['Ceiling repairs after a leak', [
        'A brown stain or a bulge in a ceiling usually means water. First we find and fix the cause, whether that is a roof, a pipe or a gutter. Then we take out the damaged plaster, redo it and redecorate if you want us to. If your insurer is involved, see [insurance repairs](/building/insurance-repairs/).',
      ]],
    ],
  },

  'structural-alterations': {
    title: 'Knock-Throughs & Structural Work in Bromley | Step & Co',
    desc: 'Knock-throughs, wider doorways, bi-fold door openings and structural repairs in Bromley and South East London. Steel, brick and concrete work.',
    sections: [
      ['What structural alterations involve', [
        'Opening up a wall changes how your home works. It also changes how it is held up. Before a load-bearing wall comes out, a structural engineer works out the support needed, usually a steel beam. You will also need Building Regulations approval. We build to the engineer\'s design.',
        ['Knock-throughs between rooms, such as kitchen and dining room', 'Widening doorways', 'Openings for bi-fold and sliding doors', 'Lintels, steels and padstones', 'Brick and concrete structural repairs', 'Partition walls'],
      ]],
      ['The finish matters', [
        'A steel in the ceiling is only half the job. We plaster, make good and prepare the room so the new opening looks finished. If you are planning a bigger change, look at [house extensions](/construction/house-extensions/) and [kitchen refurbishment](/refurbishment/kitchen-refurbishment/).',
      ]],
    ],
  },

  'brickwork-and-rendering': {
    title: 'Brickwork in Bromley | Repointing & Rendering | Step & Co',
    desc: 'Brickwork repairs, repointing, render repairs and external painting in Bromley and South East London. Keep water out and your walls sound.',
    h1: 'Brickwork, repointing and rendering in Bromley',
    kw: 'brickwork bromley',
    sections: [
      ['Why brickwork and render need care', [
        'Crumbling mortar and cracked render let water in, and water causes damp, frost damage and decay. A small repair now stops a bigger one later. We repair brickwork, repoint walls, patch or replace render, and repaint the outside so the repair is hard to see.',
        ['Repointing brickwork', 'Replacing damaged bricks', 'Chimney breast and stack repairs', 'Render repairs and replacement', 'Filling cracks and repainting', 'External masonry painting'],
      ]],
      ['Brickwork for extensions and new builds', [
        'We also lay new brickwork on [extensions](/construction/house-extensions/) and [new builds](/construction/new-builds/), and we take care to match what is already there. For older houses, see [period property restoration](/refurbishment/period-property-restoration/).',
      ]],
    ],
  },

  'insurance-repairs': {
    title: 'Fire, Flood & Insurance Repairs in Bromley | Step & Co',
    desc: 'Building and roofing repairs after fire, flood or storm damage in Bromley and South East London. We undertake insurance work and give clear paperwork.',
    sections: [
      ['Repairs after fire, flood and leaks', [
        'Damage from a fire, flood or leak is stressful. We carry out the repairs and take on insurance work. We explain what needs doing in plain English and keep photos and written quotes you can send to your insurer.',
        ['Fire and flood renovation', 'Ceiling, wall and plaster repairs after leaks', 'Roof repairs after storm damage', 'Strip-out of damaged areas', 'Redecorating after repairs'],
      ]],
      ['Fixing the cause as well as the damage', [
        'Because we are builders and roofers, we can fix a leaking [roof](/roofing/roof-leak-repair/), [gutter](/roofing/gutter-repairs/) or downpipe, then repair the damage inside. Your insurer will tell you what paperwork they need. We provide the quote and photos to support your claim.',
      ]],
    ],
  },

  // ---------------- ROOFING ----------------
  'flat-roofs': {
    title: 'Flat Roofing in Bromley | Repair & Replacement | Step & Co',
    desc: 'Flat roofing in Bromley and South East London. Flat roof repair, renovation and replacement in felt, EPDM or GRP. Free estimates and clear quotes.',
    h1: 'Flat roofing in Bromley',
    kw: 'flat roofing bromley',
    intro: 'Flat roofs are common on extensions, garages and porches, and they are the ones that tend to leak first. We repair, renovate and replace them. We tell you which materials we plan to use and how long the work will take, before we start.',
    sections: [
      ['Flat roof repair or replacement?', [
        'If the problem is a small area, a repair is often enough. If the roof is old and failing in several places, replacing it can cost less over time. We climb up, look at the roof, and tell you which one makes sense. Our guide has more: [flat roof cost and lifespan](/guides/flat-roof-cost-and-lifespan/).',
      ]],
      ['Flat roof materials', [
        ['Felt: the lowest price, with a shorter life', 'EPDM rubber: a single sheet with few joins, popular on garages and extensions', 'GRP (fibreglass): a hard-wearing finish that is good where people walk on the roof'],
        'We explain the options and the trade-offs, then you choose. Edges, gutters and any roof lights are part of the job.',
      ]],
      ['Flat roofs on extensions and garages', [
        'We build new flat roofs on [house extensions](/construction/house-extensions/) and garages, including the timber frame underneath. We also fit [skylights and roof lights](/roofing/roof-windows-and-skylights/). If water is coming through now, see [roof leak repair](/roofing/roof-leak-repair/).',
      ]],
    ],
    faqs: [
      ['How much does a flat roof cost in Bromley?', 'It depends on the size, the material and the state of the deck. Published UK guides put a garage-sized roof at roughly £1,200 to £2,700. We give a written quote after a survey. See our [flat roof cost guide](/guides/flat-roof-cost-and-lifespan/).'],
      ['Should I repair or replace my flat roof?', 'If the problem is a small area, a repair is often enough. If the roof is old and failing in several places, replacing it can cost less over time. We will tell you what we see.'],
      ['How long does a flat roof last?', 'It depends on the material. Felt often lasts 10 to 20 years. EPDM and GRP can last 25 years or more when fitted well. See our [guide](/guides/flat-roof-cost-and-lifespan/).'],
      ['How long does a flat roof take to replace?', 'Most are a matter of days. It depends on size and weather, and we give a timescale in the quote.'],
      ['Which flat roof material is best?', 'It depends on the roof, the budget and how long you want it to last. We explain the options so you can choose.'],
    ],
  },

  'pitched-roof-repairs': {
    title: 'Roof Repairs in Bromley | Tiles, Lead & Ridges | Step & Co',
    desc: 'Pitched roof repairs in Bromley and South East London: slipped or cracked tiles, lead flashing and ridge repairs. Prompt surveys and written quotes.',
    h1: 'Roof repairs in Bromley',
    kw: 'roof repairs bromley',
    intro: 'Rainwater getting in is the main reason people call us. We find where the problem starts, explain it, and then repair it. Common causes are cracked or slipped tiles, worn lead flashing and damaged mortar.',
    sections: [
      ['Common roof repairs', [
        ['Replacing cracked and slipped tiles', 'Lead flashing repairs', 'Ridge tile and mortar repairs', 'Porch and bay roof repairs', 'Repairs after storms', '[Chimney](/roofing/chimney-and-leadwork/) and stack repairs'],
        'Got a leak right now? See [roof leak repair](/roofing/roof-leak-repair/).',
      ]],
      ['Repair or replace?', [
        'A good repair can add years to a roof. But if many tiles are slipping, the timbers are rotten or the roof keeps leaking, patching costs more in the end. We will say so honestly, and quote for [a new roof](/roofing/roof-replacement/) if that is the better answer.',
      ]],
      ['Fast surveys, written quotes', [
        'One customer had a survey, a written quote and the repair done within a couple of days. We cannot promise that every time, because it depends on how busy we are and the weather. We do aim to look at it quickly and tell you what it will cost. See also: [how much does roof repair cost?](/guides/roof-repair-cost/)',
      ]],
    ],
    faqs: [
      ['How much does a roof repair cost in Bromley?', 'It depends on the fault and how hard the roof is to reach. A few tiles costs far less than a re-lay of a whole slope. We give a written quote after a survey. See our [roof repair cost guide](/guides/roof-repair-cost/).'],
      ['How fast can you come out for a leak?', 'We aim to survey quickly. One customer had a survey, a written quote and the repair finished within a couple of days.'],
      ['Will you give me a written quote?', 'Yes. We list the work and the cost so you can see what you are paying for.'],
      ['What if the roof is too far gone to repair?', 'We will say so. If it needs replacing, we give you a quote for that instead, and explain why.'],
      ['Do you repair roofs after storm damage?', 'Yes. We repair slipped tiles, ridge damage and flashing, and we can help with insurance paperwork.'],
    ],
  },

  'roof-replacement': {
    title: 'Roof Replacement in Bromley | New Roofs | Step & Co',
    desc: 'Roof replacement and re-roofing in Bromley and South East London. Retiling, rafter repairs, scaffolding and a tidy site. Free written quotes.',
    h1: 'Roof replacement in Bromley',
    kw: 'roof replacement bromley',
    intro: 'Sometimes a roof needs more than a repair. We strip and retile roofs, replace damaged rafters, and fit new flat roofs. We arrange the scaffolding, keep the programme tight and leave the site clean.',
    sections: [
      ['Signs you need a new roof', [
        ['Many slipped, cracked or missing tiles', 'A sagging roof line', 'Leaks that keep coming back after repairs', 'Rotten or damaged timbers in the loft', 'Moss and crumbling tiles on an old roof'],
        'We survey the roof, show you what we find and tell you honestly if a repair will do.',
      ]],
      ['What a roof replacement involves', [
        'We put up scaffolding, strip the old covering, repair or replace any damaged timbers, fit new felt and battens, and lay the new tiles or covering. Then we deal with the edges, flashings and ridge. It is the best time to renew [fascias, soffits and gutters](/roofing/fascias-soffits-guttering/), because the scaffold is already there.',
      ]],
      ['Flat roof or pitched roof', [
        'We replace both. For flat roofs see [flat roofing](/roofing/flat-roofs/). Planning a conversion? A new roof often goes with a [loft conversion](/construction/loft-conversions/).',
      ]],
    ],
    faqs: [
      ['How much does a roof replacement cost in Bromley?', 'It depends on the size and shape of the roof, the tiles you choose and the scaffolding. We give a written quote after a survey. See our [roof cost guide](/guides/roof-repair-cost/).'],
      ['How do I know if I need a whole new roof?', 'Signs include many slipped or cracked tiles, sagging, repeated leaks and rotting timbers. We survey it and tell you honestly.'],
      ['Do you arrange scaffolding?', 'Yes. We arrange scaffolding and manage it, and we work to the agreed timeframe.'],
      ['Can you replace the gutters at the same time?', 'Yes, and it often makes sense. The scaffold is already up, which saves money.'],
      ['Do I need planning permission to replace a roof?', 'Usually not for a like-for-like replacement, but listed buildings and some conservation areas have rules. Check with your council if you are unsure.'],
    ],
  },

  'fascias-soffits-guttering': {
    title: 'Fascias, Soffits & Guttering in Bromley | Step & Co',
    desc: 'UPVC fascias, soffits and guttering in Bromley and South East London. New fitting, repairs and replacement. Tidy, on-time work and written quotes.',
    h1: 'Fascias, soffits and guttering in Bromley',
    kw: 'fascias and soffits bromley',
    sections: [
      ['Why these parts matter', [
        'Fascias and soffits protect the ends of your roof timbers. Gutters carry rain away from your walls. When they fail, water gets into walls and timber, and damp and rot follow. We fit new UPVC fascias, soffits and guttering, and repair or replace what has failed.',
        ['New UPVC fascias and soffits', 'New guttering and downpipes', 'Fixing leaking joints and downpipes', 'Clearing blocked gutters', 'Painting and finishing'],
      ]],
      ['Do it with the roof work', [
        'If you are having the [roof replaced](/roofing/roof-replacement/), do the fascias and gutters at the same time. The scaffold is already up, so you save money. Only need a gutter fixed? See [gutter repair](/roofing/gutter-repairs/).',
      ]],
    ],
  },

  'chimney-and-leadwork': {
    title: 'Chimney Repairs in Bromley | Leadwork & Flashing | Step & Co',
    desc: 'Chimney repairs, repointing, pot sealing, lead flashing and leadwork in Bromley and South East London. Stop chimney leaks at the source.',
    h1: 'Chimney repairs and leadwork in Bromley',
    kw: 'chimney repairs bromley',
    sections: [
      ['Where chimney leaks come from', [
        'A damp patch on a chimney breast usually means water is getting in around the stack. The usual causes are crumbling mortar, open or cracked pots, and worn lead flashing where the chimney meets the roof. We check each of these at the survey.',
        ['Chimney repointing', 'Chimney pot sealing and replacement', 'New lead flashing and leadwork', 'Replacing cracked tiles around stacks', 'Chimney render repairs', 'Removing fireplaces and chimney breasts'],
      ]],
      ['Leadwork on older and listed buildings', [
        'We fit and repair lead flashing on side walls and chimneys, and we have done leadwork on listed buildings. See also [period property restoration](/refurbishment/period-property-restoration/) and [brickwork and repointing](/building/brickwork-and-rendering/).',
      ]],
    ],
  },

  'roof-windows-and-skylights': {
    title: 'Velux Windows & Skylights in Bromley | Step & Co',
    desc: 'Velux and roof window fitting, skylight repairs and leak fixes in Bromley and South East London. Weatherproof, tidy and clearly priced.',
    h1: 'Velux windows and skylights in Bromley',
    kw: 'velux windows bromley',
    sections: [
      ['Roof windows and skylights we fit and repair', [
        ['Fitting new Velux and roof windows', 'Replacing old or leaking roof windows', 'Skylights and roof lights in flat roofs and extensions', 'Flashing and weatherproofing', 'Rafter changes where needed', 'Plastering and making good inside'],
        'Skylights bring in daylight, but they can leak when a seal or flashing fails. We look at the whole installation, not only the glass.',
      ]],
      ['Roof windows for loft conversions', [
        'Velux windows are the heart of many [loft conversions](/construction/loft-conversions/). We fit them, then plaster and finish the reveals so the room looks right. For a leak around an existing window, see [roof leak repair](/roofing/roof-leak-repair/).',
      ]],
    ],
  },
};

// ---------------- NEW SERVICE PAGES ----------------
export const NEW_SERVICES = [
  {
    slug: 'kitchen-extensions', parent: 'construction', name: 'Kitchen Extensions',
    title: 'Kitchen Extensions in Bromley | Step & Co',
    desc: 'Kitchen extensions in Bromley and South East London. Rear and side extensions for a bigger kitchen-diner, built and finished by one team.',
    h1: 'Kitchen extensions in Bromley',
    kw: 'kitchen extension bromley',
    intro: 'A kitchen extension gives you a bigger, brighter room where the family can cook, eat and talk. We build rear and side extensions for kitchen-diners across Bromley and nearby, and we can fit the kitchen too.',
    points: ['Rear and side kitchen extensions', 'Kitchen-diner knock-throughs', 'Bi-fold and sliding door openings', 'Skylights and roof lights', 'Plastering, flooring and decorating', 'Kitchen fitting'],
    sections: [
      ['Planning a kitchen extension', [
        'Most kitchen extensions are single-storey and go on the back of the house. Many fall under permitted development, but not all, and you will need Building Regulations approval. Think about where the sun falls, how the room will join the old kitchen, and whether you want doors opening on to the garden.',
        'If you do not need a lot more space, a [knock-through](/building/structural-alterations/) to the dining room and a new [kitchen](/refurbishment/kitchen-refurbishment/) may be enough.',
      ]],
      ['One team for the shell and the finish', [
        'We build the extension: foundations, walls, [flat roof](/roofing/flat-roofs/) or pitched roof, and roof lights. Then we plaster, lay floors and decorate. If you want us to fit the kitchen, we do that as well. See our [house extensions](/construction/house-extensions/) page for more.',
      ]],
      ['What does it cost?', [
        'Kitchen extensions cost more per square metre than a simple room, because of the units, plumbing and electrics. Our [house extension cost guide](/guides/house-extension-cost/) explains typical ranges and what pushes the price up or down.',
      ]],
    ],
    faqs: [
      ['How much does a kitchen extension cost?', 'A kitchen extension costs more than the same space as a plain room, because of units, worktops, plumbing and electrics. Read our [cost guide](/guides/house-extension-cost/) for typical UK ranges, or ask us for a written quote.'],
      ['Do I need planning permission for a kitchen extension?', 'Many single-storey rear extensions fall under permitted development, but flats and homes in conservation areas have tighter rules. You will almost always need Building Regulations approval.'],
      ['Does a kitchen extension add value?', 'It often does, because a large kitchen-diner is what many buyers want. How much depends on your street and the quality of the build. An estate agent can give you a local view.'],
      ['Can you fit the kitchen as well?', 'Yes. You can choose your own kitchen and we will fit it.'],
    ],
    revRe: /extension|kitchen/i, related: ['house-extensions', 'kitchen-refurbishment', 'structural-alterations'],
  },
  {
    slug: 'decorating', parent: 'refurbishment', name: 'Painting & Decorating',
    title: 'Decorators in Bromley | Painting & Decorating | Step & Co',
    desc: 'Painting and decorating in Bromley and South East London. Interior and exterior decorating, ceilings, walls and finishing after building work.',
    h1: 'Decorators in Bromley',
    kw: 'decorators bromley',
    intro: 'Good decorating is mostly preparation. We fill, sand, seal and paint ceilings, walls and woodwork, inside and out. We decorate after our own building work, and we take on decorating jobs by themselves.',
    points: ['Interior painting of walls, ceilings and woodwork', 'Redecorating after leaks and repairs', 'Painting new plaster', 'External masonry and render painting', 'Preparation, filling and sanding', 'Decorating after extensions and refurbishments'],
    sections: [
      ['Decorating inside and out', [
        'Inside, we paint rooms, hallways, stairs and ceilings. Outside, we paint rendered walls and masonry so repairs blend in. One customer told us nobody could tell where the cracks had been filled and repainted.',
      ]],
      ['After building work or a leak', [
        'Decorating is the last step in many jobs: after [plastering](/building/plastering/), after a [kitchen](/refurbishment/kitchen-refurbishment/) or [bathroom](/refurbishment/bathroom-refurbishment/) refit, or after a roof leak has stained a ceiling. Because we do the building work as well, there is no waiting for another trade to turn up.',
      ]],
    ],
    faqs: [
      ['Do you do decorating on its own, without other building work?', 'Yes. We take on decorating jobs by themselves as well as after building work.'],
      ['Can you decorate after a roof leak?', 'Yes. We repair the plaster, then paint so the stain does not show. We can fix the leak too. See [roof leak repair](/roofing/roof-leak-repair/).'],
      ['Do you paint the outside of houses?', 'Yes. We paint rendered walls and masonry, and we repair cracks first.'],
      ['How much does decorating cost?', 'It depends on the size of the rooms and the preparation needed. We give a written quote after a visit.'],
    ],
    revRe: /decorat|paint/i, related: ['full-house-refurbishment', 'plastering', 'brickwork-and-rendering'],
  },
  {
    slug: 'carpentry', parent: 'building', name: 'Carpentry & Joinery',
    title: 'Carpenters in Bromley | Carpentry & Joinery | Step & Co',
    desc: 'Carpentry and joinery in Bromley and South East London. Doors, frames, skirting, stud walls, roof timbers and repairs from local builders.',
    h1: 'Carpenters in Bromley',
    kw: 'carpenter bromley',
    intro: 'Our carpenters handle first-fix and second-fix work, from stud walls and roof timbers to doors, frames and skirting. We do carpentry as part of bigger jobs and as stand-alone work.',
    points: ['Fitting and replacing doors and frames', 'Skirting boards, architraves and trims', 'Stud partition walls', 'Floor and ceiling joist repairs', 'Roof timbers and rafter repairs', 'Boxing in, panels and access hatches'],
    sections: [
      ['Carpentry for homes and landlords', [
        'We fit and repair internal and external doors, build partition walls and repair timber that has been damaged by damp or rot. Landlords and letting agents use us for repairs between tenants.',
      ]],
      ['Carpentry on bigger projects', [
        'Carpentry is part of nearly every [extension](/construction/house-extensions/), [loft conversion](/construction/loft-conversions/) and [refurbishment](/refurbishment/full-house-refurbishment/) we do. Roof structures, floors and stairs all depend on it. See also [roof replacement](/roofing/roof-replacement/) for rafter and timber work.',
      ]],
    ],
    faqs: [
      ['Do you do carpentry jobs on their own?', 'Yes. We fit doors, skirting and frames, and build stud walls, as stand-alone jobs.'],
      ['Can you fix rotten timber?', 'Yes. We cut out and replace damaged timber, and we find and fix the cause of the damp or rot.'],
      ['What is the difference between a carpenter and a joiner?', 'A carpenter works on timber on site, such as floors, roofs and stud walls. A joiner makes items like doors and frames in a workshop. Our team covers the site carpentry and fits finished doors and frames.'],
    ],
    revRe: /door|carpent|window|timber|joist/i, related: ['general-building', 'structural-alterations', 'roof-replacement'],
  },
  {
    slug: 'roof-leak-repair', parent: 'roofing', name: 'Roof Leak Repair',
    title: 'Roof Leak Repair in Bromley | Step & Co',
    desc: 'Roof leak repair in Bromley and South East London. We find where the water gets in, explain it, fix it and repair the ceiling. Written quotes.',
    h1: 'Roof leak repair in Bromley',
    kw: 'roof leak repair bromley',
    intro: 'A leaking roof needs attention before it damages ceilings, walls and timbers. We find where the water is getting in, tell you in plain English, and fix it. If the ceiling below is damaged, we can repair that too.',
    points: ['Finding the source of a leak', 'Replacing cracked and slipped tiles', 'Lead flashing and chimney leaks', 'Skylight and roof window leaks', 'Flat roof leaks', 'Plastering and decorating after the leak'],
    sections: [
      ['Where roof leaks come from', [
        'Water often runs along timbers and shows up a long way from the hole. A stain over the sofa might come from flashing three metres away. We trace it back so we fix the cause, not just the stain.',
        ['Cracked, slipped or missing tiles', 'Worn lead flashing around chimneys and walls', 'Crumbling mortar on ridges and hips', 'Failed seals on [skylights and Velux windows](/roofing/roof-windows-and-skylights/)', 'Splits and blisters on [flat roofs](/roofing/flat-roofs/)', 'Blocked or broken [gutters](/roofing/gutter-repairs/)'],
      ]],
      ['What to do while you wait', [
        'Move furniture and valuables away from the wet area and put a bucket under any drip. Take photos of the damage, because your insurer may want them. Do not climb on the roof yourself. Then call us and we will arrange a survey.',
      ]],
      ['Repairing the damage inside', [
        'Once the roof is sound, we can [plaster and repair the ceiling](/building/plastering/) and [redecorate](/refurbishment/decorating/). If you are claiming on insurance, see [insurance repairs](/building/insurance-repairs/).',
      ]],
    ],
    faqs: [
      ['How much does it cost to repair a roof leak?', 'It depends on the cause. Replacing a few tiles costs much less than a flat roof overlay. We give a written quote after a survey. See our [roof repair cost guide](/guides/roof-repair-cost/).'],
      ['How fast can you come out for a roof leak?', 'We aim to survey quickly. Customers have told us we visited within a day or two and finished the repair soon after. It depends on how busy we are and the weather.'],
      ['Why is my ceiling stained but the roof looks fine?', 'Water can travel along timbers, so the leak may be a long way from the stain. A survey in the loft and on the roof finds the real source.'],
      ['Can you fix a leaking skylight?', 'Yes. The usual causes are a failed seal or worn flashing. We look at the whole installation.'],
    ],
    revRe: /leak|stain|repair of/i, related: ['pitched-roof-repairs', 'flat-roofs', 'chimney-and-leadwork'],
  },
  {
    slug: 'gutter-repairs', parent: 'roofing', name: 'Gutter Repair & Replacement',
    title: 'Gutter Repair in Bromley | Cleaning & Replacement | Step & Co',
    desc: 'Gutter repair, clearing and replacement in Bromley and South East London. Fix leaking joints and downpipes before damp sets in. Written quotes.',
    h1: 'Gutter repair in Bromley',
    kw: 'gutter repair bromley',
    intro: 'A leaking or blocked gutter sends water down your walls, and that leads to damp patches and rot. We repair and replace guttering and downpipes, clear blockages and find out why the water is going wrong.',
    points: ['Repairing leaking joints and brackets', 'Clearing blocked gutters and downpipes', 'Replacing damaged guttering and downpipes', 'Fixing sagging and overflowing gutters', 'Fitting new gutters with fascias and soffits', 'Finding hidden causes, such as soil built up round a downpipe'],
    sections: [
      ['Common gutter problems', [
        ['Gutters that overflow in heavy rain', 'Drips at joints', 'Sagging runs where brackets have failed', 'Green staining and damp patches on the wall below', 'Downpipes that leak or block'],
        'One job turned out to be a downpipe leaking because soil and mud had built up around it. We found the cause first, cleared it, then repaired the pipe.',
      ]],
      ['Repair or replace?', [
        'A joint or bracket is a quick fix. When gutters are cracked or sagging along their whole length, new ones cost less than constant repairs. If the fascias behind them are rotten, replace them together. See [fascias, soffits and guttering](/roofing/fascias-soffits-guttering/).',
      ]],
    ],
    faqs: [
      ['How much does it cost to repair a gutter?', 'A leaking joint is a small job. Replacing a whole run costs more, especially if scaffolding is needed. We give a written quote after a visit.'],
      ['How often should gutters be cleaned?', 'At least once a year, and more often if you have trees close by. Blocked gutters overflow and soak the wall.'],
      ['Can you fix a leaking gutter joint?', 'Yes. We reseal or replace the joint and check the brackets and the fall.'],
      ['Do you do gutters at the same time as roof work?', 'Yes. It is often cheaper to do it while the scaffold is up.'],
    ],
    revRe: /gutter|downpipe|fascia/i, related: ['fascias-soffits-guttering', 'roof-replacement', 'pitched-roof-repairs'],
  },
];

// ---------------- EXTRA PAGES (specialist work Patrick manages and subs out where needed) ----------------
const SUBNOTE = 'Where a job needs a specialist, we bring one in and manage it, so you still deal with one company.';
export const NEW_SERVICES_2 = [
  {
    slug: 'damp-proofing', parent: 'building', name: 'Damp Proofing',
    title: 'Damp Proofing in Bromley | Damp Treatment | Step & Co',
    desc: 'Damp proofing and damp repairs in Bromley and South East London. We find the cause, fix it and repair the plaster. Written quotes, one point of contact.',
    h1: 'Damp proofing in Bromley',
    kw: 'damp proofing bromley',
    intro: 'Damp is a symptom. The fix depends on the cause: a leaking gutter, cracked render, a failed roof detail or a bridged damp course. We find the cause first, then fix it and repair the damage. ' + SUBNOTE,
    points: ['Damp surveys and finding the cause', 'Damp-proof course repairs and treatment', 'Fixing the source: gutters, render, pointing and roofs', 'Replastering damp-damaged walls', 'Garage and basement damp-proofing', 'Redecorating once the wall is dry'],
    sections: [
      ['Find the cause before you treat it', [
        'Many damp patches come from outside water, not rising damp. A blocked [gutter](/roofing/gutter-repairs/), cracked [render](/building/brickwork-and-rendering/), crumbling pointing or a leaking [roof](/roofing/roof-leak-repair/) can all soak a wall. Treating the wall without fixing the source only hides the problem for a while.',
        'As builders and roofers, we can fix the cause whatever it is, then repair the plaster and decorate.',
      ]],
      ['Damp after building work', [
        'Damp also matters in [garage conversions](/construction/garage-conversions/) and extensions, where floors and walls need a proper damp-proof layer. We build that into the job. A past customer had a serious damp problem cured by stripping and re-rendering a wall.',
      ]],
    ],
    faqs: [
      ['How much does damp proofing cost in Bromley?', 'It depends on the cause and how much wall is affected. We survey first and give a written quote.'],
      ['What causes damp in walls?', 'Common causes are leaking gutters, cracked render, crumbling pointing, roof leaks, high ground outside and a failed damp-proof course. We check each.'],
      ['Do you do the specialist damp treatment yourselves?', SUBNOTE],
      ['Can you replaster after damp?', 'Yes. Once the wall has dried, we replaster and redecorate.'],
    ],
    revRe: /damp|render|leak|stain/i, related: ['brickwork-and-rendering', 'plastering', 'gutter-repairs'],
  },
  {
    slug: 'conservatories', parent: 'construction', name: 'Conservatories & Roof Replacement',
    title: 'Conservatories in Bromley | Build & Roof Upgrades | Step & Co',
    desc: 'Conservatory building, base work and conservatory roof replacement in Bromley and South East London. Free quotes from local builders and roofers.',
    h1: 'Conservatories in Bromley',
    kw: 'conservatory bromley',
    intro: 'We build conservatories and upgrade tired ones. That includes bases, walls and roofs, and replacing an old polycarbonate or glass roof with a warmer, solid one. ' + SUBNOTE,
    points: ['New conservatory bases and dwarf walls', 'Conservatory roof replacement', 'Solid and tiled roof upgrades', 'Repairs to leaking conservatory roofs', 'Converting a conservatory into a full extension', 'Flooring, plastering and decorating'],
    sections: [
      ['Roof upgrades', [
        'Old conservatories can be too hot in summer and too cold in winter. A new roof can fix that. Because we are roofers, we handle the roof, the flashing to the house wall and the [gutters](/roofing/gutter-repairs/).',
      ]],
      ['Conservatory or extension?', [
        'A solid-roofed room built like a [house extension](/construction/house-extensions/) is often warmer and more useful all year. We can talk through both options at the survey.',
      ]],
    ],
    faqs: [
      ['How much does a conservatory roof replacement cost?', 'It depends on the size and the roof type. We give a written quote after a survey.'],
      ['Do I need planning permission for a conservatory?', 'Often not, but it depends on size and where you live. Building Regulations may apply to larger or converted ones. Check with your council.'],
      ['Can you repair a leaking conservatory roof?', 'Yes. We find the cause, then repair or replace the failed part.'],
    ],
    revRe: /conservator|extension|porch/i, related: ['house-extensions', 'roof-replacement', 'flat-roofs'],
  },
  {
    slug: 'garden-rooms', parent: 'construction', name: 'Garden Rooms & Outbuildings',
    title: 'Garden Rooms in Bromley | Outbuildings & Annexes | Step & Co',
    desc: 'Garden rooms, home offices, annexes and outbuildings built in Bromley and South East London. Foundations to finish by one local team.',
    h1: 'Garden rooms in Bromley',
    kw: 'garden room bromley',
    intro: 'A garden room can be a home office, gym, studio or guest room. We build garden rooms and outbuildings from the foundations up, with a proper roof, insulation and electrics. ' + SUBNOTE,
    points: ['Foundations and concrete bases', 'Brick, block or timber-frame structure', 'Flat and pitched roofs', 'Insulation, plastering and flooring', 'Doors, windows and bi-fold doors', 'Annexes and garage-style outbuildings'],
    sections: [
      ['Rules to check', [
        'Many garden buildings fall under permitted development if they are not too big or too close to the boundary. Sleeping accommodation and some sizes need Building Regulations or planning permission. Check with your council. We will talk through what usually applies.',
        'See also: [new builds](/construction/new-builds/), [garage conversions](/construction/garage-conversions/).',
      ]],
    ],
    faqs: [
      ['Do I need planning permission for a garden room?', 'Often not, if it is within permitted development limits for size, height and distance from the boundary. Homes in conservation areas and flats differ. Check with your council.'],
      ['How much does a garden room cost?', 'It depends on size and finish. We give a written quote after a visit.'],
      ['Can you build a garden room with a bedroom or toilet?', 'Yes, but it needs Building Regulations approval and possibly planning permission. We plan for that.'],
    ],
    revRe: /garden|outbuilding|annex/i, related: ['new-builds', 'garage-conversions', 'flat-roofs'],
  },
  {
    slug: 'planning-architects-party-walls', parent: 'construction', name: 'Planning, Architects & Party Walls',
    title: 'Architects, Planning & Party Wall Help in Bromley | Step & Co',
    desc: 'Help with architects, planning permission, Building Regulations and party wall surveyors for extensions and loft conversions in Bromley.',
    h1: 'Planning, architects and party walls in Bromley',
    kw: 'party wall surveyor bromley',
    intro: 'Before a big build you may need drawings, a planning decision, Building Regulations approval and sometimes a party wall agreement. We are builders, not architects or surveyors. We work with local professionals and manage the process so it fits the build.',
    points: ['Introductions to architects and drawings', 'Working with structural engineers', 'Planning permission and permitted development advice', 'Building Regulations approval and inspections', 'Party wall notices and surveyors', 'Pricing from approved drawings'],
    sections: [
      ['Who does what', [
        ['An architect or designer draws the plans', 'A structural engineer designs steels and foundations', 'The council decides planning and Building Regulations', 'A party wall surveyor handles agreements with neighbours', 'We build to the approved drawings'],
        'Getting these in the right order saves time and money. Start with the question you actually have: [do you need planning permission for a loft conversion?](/guides/loft-conversion-planning-permission/)',
      ]],
    ],
    faqs: [
      ['Do I need an architect for an extension?', 'You need drawings, but they do not always have to come from an architect. A designer or architectural technologist can draw them. We can point you to people we work with.'],
      ['Do I need a party wall surveyor?', 'If you build on or near a shared boundary, the Party Wall Act may apply and you may need a surveyor. We will say when we think it is likely.'],
      ['Can you arrange planning permission for me?', 'We are not planning consultants, but we work with professionals who are, and we can manage the process alongside the build.'],
    ],
    revRe: /extension|plan|structural/i, related: ['house-extensions', 'loft-conversions', 'structural-alterations'],
  },
  {
    slug: 'scaffolding', parent: 'roofing', name: 'Scaffolding for Roof Work',
    title: 'Scaffolding in Bromley for Roof & Building Work | Step & Co',
    desc: 'We arrange and manage scaffolding for roof repairs, replacements and building work in Bromley and South East London. One quote, one point of contact.',
    h1: 'Scaffolding in Bromley',
    kw: 'scaffolding bromley',
    intro: 'Most roof and building jobs above ground level need scaffolding. We arrange it and manage it as part of the job, so you do not have to find a scaffolder and coordinate dates.',
    points: ['Scaffolding for roof replacement and repairs', 'Scaffolding for chimney and gutter work', 'Scaffolding for extensions and loft conversions', 'Erected and removed to the job programme', 'Included in your written quote', 'Booked and managed by us'],
    sections: [
      ['Scaffolding as part of the job', [
        'We include scaffolding in the quote and book it to fit the work. While it is up, it makes sense to do other jobs at height, such as [gutters and fascias](/roofing/fascias-soffits-guttering/) and [chimney repairs](/roofing/chimney-and-leadwork/).',
      ]],
    ],
    faqs: [
      ['Do you hire out scaffolding on its own?', 'We arrange scaffolding for our own jobs. If you only need a scaffolder, call us and we will tell you whether we can help.'],
      ['Is scaffolding included in the quote?', 'Yes, where it is needed, it is listed in your written quote.'],
      ['How long does scaffolding stay up?', 'Only as long as the job needs. We plan the programme so it comes down as soon as the work is done.'],
    ],
    revRe: /scaffold|roof/i, related: ['roof-replacement', 'fascias-soffits-guttering', 'chimney-and-leadwork'],
  },
  {
    slug: 'skip-hire-and-clearance', parent: 'building', name: 'Skips, Waste & Site Clearance',
    title: 'Skip Hire & Site Clearance in Bromley | Step & Co',
    desc: 'Skips, waste removal and site clearance for building jobs in Bromley and South East London. We arrange and manage it so your site stays tidy.',
    h1: 'Skips and site clearance in Bromley',
    kw: 'skip hire bromley',
    intro: 'Building work makes waste. We arrange skips and waste removal as part of the job and clear the site as we go. For clearance and strip-out jobs, we can take on the whole task.',
    points: ['Skips arranged for building jobs', 'Strip-out and demolition of damaged areas', 'Rubbish removal after work', 'Site clearance before building', 'Waste taken away by licensed carriers', 'A clean, tidy site at the end'],
    sections: [
      ['A tidy site', [
        'Customers often mention that we left their property clean and tidy. That includes taking waste away. If you only need a skip, call us and tell us what it is for. Where a licence is needed to place a skip on the road, we arrange it.',
      ]],
    ],
    faqs: [
      ['Do you hire out skips on their own?', 'We arrange skips for our building work. If you only need a skip, call us and we will say whether we can help or point you the right way.'],
      ['Do I need a permit for a skip on the road?', 'Yes, usually, if the skip goes on the public road. The skip company or we arrange it.'],
      ['Do you do strip-out and clearance?', 'Yes, as part of [refurbishment](/refurbishment/full-house-refurbishment/), [insurance repairs](/building/insurance-repairs/) and building jobs.'],
    ],
    revRe: /clear|tidy|waste|strip/i, related: ['insurance-repairs', 'general-building', 'structural-alterations'],
  },
];
