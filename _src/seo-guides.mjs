// Guide pages for high-volume question searches. Costs are rough UK guides from published 2026 cost guides.
const COSTNOTE = 'These are rough UK figures from published cost guides, shown to help you plan. London and the South East are often higher. Your real price depends on a survey, so ask us for a written quote.';
export const GUIDES = [
  {
    slug: 'loft-conversion-planning-permission',
    title: 'Loft Conversion Planning Permission: Do You Need It?',
    desc: 'Do you need planning permission for a loft conversion? The main permitted development rules in England, when you do need it, and Building Regulations.',
    h1: 'Do you need planning permission for a loft conversion?',
    intro: 'Often, no. Many loft conversions in England fall under permitted development, which means you can build without a full planning application if you stay inside set limits. But there are exceptions, and you will almost always need Building Regulations approval.',
    kw: 'planning permission loft conversion',
    sections: [
      ['The main permitted development limits', [
        ['Volume: you can add up to 40 cubic metres on a terraced house and 50 cubic metres on a semi-detached or detached house, counting any earlier roof additions', 'The extension cannot go higher than the highest part of the existing roof', 'It cannot extend beyond the existing roof slope at the front, the side facing the road', 'No balconies, verandas or raised platforms', 'Materials should look similar to the existing house', 'Side-facing windows must be obscure glazed and open only 1.7 metres or more above the floor', 'Roof extensions must be set back at least 20 centimetres from the original eaves'],
        'Roof windows that do not stick out much more than 15 centimetres from the roof slope usually do not count towards the volume.',
      ]],
      ['When you do need planning permission', [
        ['Flats and maisonettes: they do not have these permitted development rights', 'Conservation areas, Areas of Outstanding Natural Beauty and National Parks: roof extensions need permission', 'Listed buildings: you need listed building consent', 'Homes where permitted development rights have been removed, for example by an Article 4 direction or an old planning condition', 'Plans that go over the volume or height limits'],
        'Bromley has a number of conservation areas, so it is worth checking before you plan anything.',
      ]],
      ['Building Regulations are different', [
        'Even when you do not need planning permission, a loft conversion must meet Building Regulations. That covers the structure, fire safety, a safe staircase, insulation and head height. Your builder or a building control body signs this off.',
      ]],
      ['Party wall notices', [
        'If you cut into or build on a wall you share with a neighbour, the Party Wall Act may apply. You have to give notice, and you may need a party wall agreement.',
      ]],
      ['A safe way to check', [
        'You can ask your council for a Lawful Development Certificate. It confirms that your plan is permitted development and gives you written proof if you sell. We can talk through your loft and what usually applies. See our [loft conversions](/construction/loft-conversions/) page or read [how much a loft conversion costs](/guides/loft-conversion-cost/).',
      ]],
    ],
    faqs: [
      ['Do you need planning permission for a loft conversion?', 'Often not, if you stay within permitted development limits. Flats, conservation areas and some other homes need permission.'],
      ['Do you need Building Regulations for a loft conversion?', 'Yes, always.'],
      ['Do I need to tell my neighbours?', 'If the work affects a shared wall, the Party Wall Act may apply and you must give notice.'],
    ],
    related: ['loft-conversions', 'house-extensions', 'planning-architects-party-walls'],
    sources: [['GOV.UK Planning Portal: loft conversion', 'https://www.planningportal.co.uk/permission/common-projects/loft-conversion/planning-permission']],
  },
  {
    slug: 'loft-conversion-cost',
    title: 'How Much Does a Loft Conversion Cost? UK Price Guide',
    desc: 'How much does a loft conversion cost in the UK? Typical prices for Velux, dormer and hip-to-gable conversions, what changes the price, and how to get a quote.',
    h1: 'How much does a loft conversion cost?',
    intro: 'Most UK loft conversions cost somewhere between about £27,500 and £75,000, depending on the type, size and finish. ' + COSTNOTE,
    kw: 'loft conversion cost',
    sections: [
      ['Typical prices by type', [
        'Checkatrade\'s 2026 guide gives these averages for a typical 30 square metre loft:',
        ['Velux (roof window) conversion: around £27,500, with a range of about £22,500 to £30,000', 'Dormer conversion: around £50,000, with a range of about £40,000 to £60,000', 'Hip-to-gable conversion: around £60,000'],
        'Other guides give lower or higher numbers, and London prices are often higher. Treat all of them as a starting point.',
      ]],
      ['What changes the price', [
        ['The type of conversion: Velux is simplest, dormer and hip-to-gable need more structure', 'Size and head height', 'Whether you add an en-suite', 'The staircase and where it goes', 'Windows, insulation and finish', 'Scaffolding and access', 'Architect, engineer and Building Regulations fees'],
      ]],
      ['How to get an accurate price', [
        'We visit, measure the loft, check the roof structure and talk through what you want. Then you get a written quote. If you want to know the rules first, read [do you need planning permission for a loft conversion?](/guides/loft-conversion-planning-permission/) or see our [loft conversions](/construction/loft-conversions/) service.',
      ]],
    ],
    faqs: [
      ['How much does a loft conversion cost in London?', 'Published guides put typical London prices above the UK average, with dormer conversions often starting around £40,000 or more. Ask for a written quote.'],
      ['How long does a loft conversion take?', 'A Velux conversion usually takes a few weeks. A dormer takes longer. We give timings in your quote.'],
      ['Does a loft conversion add value?', 'A good one often does, because it adds a bedroom. The amount depends on your street. An estate agent can give a local view.'],
    ],
    related: ['loft-conversions', 'roof-windows-and-skylights', 'house-extensions'],
    sources: [['Checkatrade: loft conversion cost guide', 'https://www.checkatrade.com/blog/cost-guides/loft-conversion-cost/'], ['MyJobQuote: loft conversion cost', 'https://www.myjobquote.co.uk/costs/loft-conversion']],
  },
  {
    slug: 'house-extension-cost',
    title: 'How Much Does a House Extension Cost? UK Price Guide',
    desc: 'How much does a house extension or kitchen extension cost in the UK? Typical price per square metre, example totals, and what pushes the price up or down.',
    h1: 'How much does a house extension cost?',
    intro: 'A single-storey extension usually costs between about £1,800 and £3,000 per square metre for the build, before VAT and fees. ' + COSTNOTE,
    kw: 'house extension cost',
    sections: [
      ['Typical prices', [
        ['Single-storey extension: roughly £1,800 to £3,000 per square metre (Checkatrade, before VAT)', 'Shell-only extension, where you do plastering and decorating yourself: roughly £1,200 to £1,700 per square metre', 'Two-storey extension: costs less per square metre, but more in total because it is bigger', 'Kitchen extension: costs more than a plain room because of units, plumbing and electrics'],
        'As a rough idea, a 20 square metre single-storey extension might be around £40,000 to £56,000 at those rates, before VAT, fees and the kitchen.',
      ]],
      ['What changes the price', [
        ['Size and type: side returns are often dearer per square metre', 'Foundations and ground conditions', 'Steelwork and knock-throughs', 'Bi-fold doors, roof lights and finishes', 'Whether the kitchen and bathroom are included', 'Architect, engineer, planning and Building Regulations fees', 'VAT'],
      ]],
      ['Kitchen extension cost', [
        'A kitchen extension costs more than a living room extension of the same size. Budget for units, worktops, appliances, plumbing, electrics and flooring on top of the build. See our [kitchen extensions](/construction/kitchen-extensions/) page.',
      ]],
      ['Get a written quote', [
        'We visit, measure and quote in writing. See [house extensions](/construction/house-extensions/) or [planning, architects and party walls](/construction/planning-architects-party-walls/).',
      ]],
    ],
    faqs: [
      ['How much does a kitchen extension cost?', 'Expect the build cost per square metre above, plus the kitchen itself. Many guides give a total for a 30 square metre kitchen extension well above £60,000 before VAT.'],
      ['Does an extension add value?', 'Often, yes, because more space is what buyers want. The amount depends on your area. An estate agent can give a local view.'],
      ['Do I need a structural engineer?', 'Usually, for steel beams, new openings and foundations. Your Building Regulations approval will need it.'],
    ],
    related: ['house-extensions', 'kitchen-extensions', 'structural-alterations'],
    sources: [['Checkatrade: house extension cost guide', 'https://www.checkatrade.com/blog/cost-guides/house-extension-cost/'], ['HomeOwners Alliance: house extension costs', 'https://hoa.org.uk/advice/guides-for-homeowners/for-owners/house-extension-costs/']],
  },
  {
    slug: 'garage-conversion-cost',
    title: 'How Much Does a Garage Conversion Cost? UK Price Guide',
    desc: 'How much does a garage conversion cost in the UK, and do you need planning permission or Building Regulations? Typical prices and what changes them.',
    h1: 'How much does a garage conversion cost?',
    intro: 'A single garage conversion usually costs somewhere around £10,000 to £20,000. ' + COSTNOTE,
    kw: 'garage conversion cost',
    sections: [
      ['Typical prices', [
        'Checkatrade\'s guide gives an average of £10,000 to £20,000 for a 16 square metre integrated or attached garage. Other guides give lower or higher numbers. Bedrooms with an en-suite cost more than a simple office.',
      ]],
      ['What changes the price', [
        ['Whether you add plumbing, such as an en-suite or utility', 'The floor: raising and insulating it', 'The size of the new front wall and windows', 'Heating and electrics', 'Plastering, flooring and decorating', 'Matching the brickwork at the front'],
      ]],
      ['Planning permission and Building Regulations', [
        'You need Building Regulations approval for a garage conversion. Planning permission is often not needed for an internal conversion, but some homes have a planning condition that keeps the garage or parking. Check with your council. A bedroom also needs a safe escape route and a window you can climb out of.',
      ]],
      ['Does a garage conversion add value?', [
        'It can, because you gain a usable room without extending outwards. Check that you are not losing parking that buyers in your street expect. See our [garage conversions](/construction/garage-conversions/) page.',
      ]],
    ],
    faqs: [
      ['Do I need an architect for a garage conversion?', 'Not always. A simple conversion can be drawn by a designer or by us with the right professionals. Your Building Regulations application needs drawings.'],
      ['Do I need planning permission for a garage conversion?', 'Often not, but check for conditions on your home. Your council can tell you.'],
      ['How long does it take?', 'A simple conversion can take a few weeks. We give timings in the quote.'],
    ],
    related: ['garage-conversions', 'house-extensions', 'damp-proofing'],
    sources: [['Checkatrade: garage conversion cost', 'https://www.checkatrade.com/blog/cost-guides/garage-conversion-cost/']],
  },
  {
    slug: 'flat-roof-cost-and-lifespan',
    title: 'Flat Roof Cost and Lifespan: Felt, EPDM or GRP?',
    desc: 'How much does a flat roof cost, how long does it last, and which material is best? A plain guide to felt, EPDM rubber and GRP fibreglass roofs.',
    h1: 'Flat roof cost and lifespan',
    intro: 'A new garage-sized flat roof usually costs from around £1,200 to £2,700 depending on the material. Felt is cheapest and lasts the shortest time. EPDM and GRP cost more and can last 25 years or more. ' + COSTNOTE,
    kw: 'how long does a flat roof last',
    sections: [
      ['The three common materials', [
        ['Felt: lowest price, often 10 to 20 years', 'EPDM rubber: one sheet with few joins, often 25 to 40 years', 'GRP fibreglass: hard-wearing and walkable, often 25 years or more'],
        'MyJobQuote gives about £1,200 to £1,800 for a felt garage roof, £1,650 to £2,400 for rubber and £1,800 to £2,700 for GRP. Lifespans depend on fitting and care.',
      ]],
      ['Repair or replace?', [
        'A patch can fix a small split. If the roof has blisters, pools of water and leaks in several places, a new roof is better value. Standing water, called ponding, often means the deck is not falling correctly, and that needs fixing, not just covering.',
      ]],
      ['Looking after a flat roof', [
        ['Clear leaves and debris from the surface and outlets', 'Cut back overhanging branches', 'Check it after heavy storms', 'Deal with small splits early'],
        'See our [flat roofing](/roofing/flat-roofs/) service, or [roof leak repair](/roofing/roof-leak-repair/) if it is leaking now.',
      ]],
    ],
    faqs: [
      ['How long does a flat roof last?', 'Felt often lasts 10 to 20 years. EPDM and GRP can last 25 years or more when fitted well.'],
      ['Can you put solar panels on a flat roof?', 'Often yes, but the roof must be strong enough, in good condition and fitted with the right mounts. Speak to a solar installer and your roofer before you start.'],
      ['How much does it cost to replace a flat roof?', 'It depends on size, material and the state of the deck. Ask for a written quote after a survey.'],
    ],
    related: ['flat-roofs', 'roof-leak-repair', 'roof-replacement'],
    sources: [['MyJobQuote: flat roof replacement cost', 'https://www.myjobquote.co.uk/costs/flat-roof-construction-cost'], ['Checkatrade: flat roof replacement costs', 'https://www.checkatrade.com/blog/cost-guides/flat-roof-replacement-costs/']],
  },
  {
    slug: 'roof-repair-cost',
    title: 'How Much Does Roof Repair Cost? UK Guide',
    desc: 'How much does roof repair or roof replacement cost in the UK? What affects the price, when to repair and when to replace, and how to get a fair quote.',
    h1: 'How much does roof repair cost?',
    intro: 'Roof repair prices range from a small call-out job to a major re-roof. The cause, the access and the size of the roof change the price more than anything. We do not quote over the phone, because a fair price needs a look at the roof.',
    kw: 'roof repair cost',
    sections: [
      ['What changes the price', [
        ['The cause and size of the damage', 'Whether scaffolding is needed', 'The roof type: tiles, slate, flat roof', 'How hard the roof is to reach', 'Lead flashing, chimneys and skylights', 'Damage inside that also needs repair'],
      ]],
      ['Small repair, big repair, new roof', [
        'Replacing a few tiles is a small job. Repairing flashing or a chimney is bigger. If most of the roof is failing, a [new roof](/roofing/roof-replacement/) costs more up front but stops you paying for repair after repair.',
      ]],
      ['Getting a fair quote', [
        ['Ask for a written quote that lists the work', 'Ask who does the work and who is insured', 'Ask what happens if they find more damage', 'Read recent reviews. Ours are shown in full on our [reviews page](/reviews/)'],
        'See [pitched roof repairs](/roofing/pitched-roof-repairs/) and [roof leak repair](/roofing/roof-leak-repair/).',
      ]],
    ],
    faqs: [
      ['How much does a roof repair cost in Bromley?', 'It depends on the fault and access. Call us and we will arrange a survey and a written quote.'],
      ['How much does a roof replacement cost?', 'It depends on roof size and covering. We quote after a survey.'],
      ['How do I spot a dodgy roofer?', 'Warning signs include pressure to decide on the spot, no written quote, cash-only deals and no reviews you can check.'],
    ],
    related: ['pitched-roof-repairs', 'roof-leak-repair', 'roof-replacement'],
    sources: [],
  },
];
