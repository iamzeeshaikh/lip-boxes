import type { BlogPost } from '../types';

export const post: BlogPost = {
  slug: 'lip-balm-counter-display-sizing',
  title: 'Lip Balm Counter Displays: Tube Counts, Trays and Headers',
  h1: 'Lip Balm Counter Displays: Tube Counts, Trays and Headers',
  seoTitle: 'Lip Balm Counter Displays: Tube Counts, Trays and Headers',
  metaDescription:
    'How to size a lip balm counter display: choosing the tube count, tray footprint, front lip height, header card and board so it sells at the till.',
  published: '2026-12-23',
  deck: 'A counter display is a small sales fixture, not a big carton, and it has to be specified that way.',
  readingMinutes: 8,
  heroFrom: {
    slug: 'custom-lip-balm-boxes',
    file: 'custom-lip-balm-box-counter-display.png',
    alt: 'Kraft lip balm display box with a tall printed header panel showing a mountain scene and a die-cut hang slot',
  },
  related: ['custom-lip-balm-boxes', 'hang-tab-lip-balm-boxes', 'custom-lip-care-packaging'],
  sections: [
    {
      heading: 'A display is a fixture, not a bigger box',
      id: 'a-display-is-a-fixture',
      body: [
        'You have landed a few stockists, and every one of them wants your balm next to the till. The problem is that nobody has given you a size. The shop owner says "something small", the buyer at a regional chain sends a one-page guideline, and you are left guessing how many tubes to put in a tray and how tall the printed header should be.',
        'This post walks through the decisions in the order they need to be made: the tube count, the tray layout and footprint, the front lip and angle, the header card, the board, and the mistakes that send displays straight to the stockroom. Most of it applies to tins and pots too, but the numbers here assume a standard 0.15 oz (4.25 g) round tube.',
        'A counter display does three jobs that a single carton never has to. It ships your stock, it stands on a counter for weeks while customers handle it, and it has to advertise the product from two or three meters away. That last job is why it is worth designing alongside your <a href="/custom-lip-balm-boxes/">lip balm cartons and multipacks</a> rather than as an afterthought, so the colors and type carry across both.',
      ],
    },
    {
      heading: 'Choose the tube count before anything else',
      id: 'choose-the-tube-count',
      body: [
        'Every other dimension follows from how many tubes the tray holds, so settle this first. The right count is the number a typical stockist sells between visits, not the most you can fit. A tray that sits half empty for a month looks neglected, and a picked-over display sells worse than a full one.',
        'For an independent gift shop or cafe, 12 or 24 tubes is usually right. Pharmacies, farm shops and busy checkouts can carry 36 to 50. If you are launching several flavors, divide the count so each flavor gets at least a full row; four flavors in a 24-count tray gives six of each, which reads clearly from the front.',
        'The table gives inner tray footprints for upright, loose tubes at a 17 mm pitch, which is the 16 mm diameter of a standard tube plus about 1 mm of play. Add the wall thickness of your board on each side for the outer size, and remeasure if your tubes carry a wrap label, since the label adds to the diameter.',
      ],
      table: {
        columns: ['Tube count', 'Grid (across x deep)', 'Inner footprint', 'Where it usually fits'],
        rows: [
          ['12', '4 x 3', '68 x 51 mm', 'Cafe counters, salons, small boutiques'],
          ['24', '6 x 4', '102 x 68 mm', 'Gift shops, independent pharmacies'],
          ['36', '6 x 6', '102 x 102 mm', 'Farm shops, busy checkouts'],
          ['48', '8 x 6', '136 x 102 mm', 'Grocery and chain pharmacy tills'],
          ['50', '10 x 5', '170 x 85 mm', 'High-traffic counters with deep space'],
        ],
      },
    },
    {
      heading: 'Upright, lying down or boxed',
      id: 'upright-lying-or-boxed',
      body: [
        'Once you know the count, decide how the tubes sit. There are three common layouts, and they change both the footprint and how the product looks from the customer side of the counter.',
        "Upright loose tubes give the smallest footprint and show the cap and the top of the label. Tubes lying on their side in a stepped tray show the whole label but need far more counter width, because a standard tube is about 67 mm long. Individually boxed tubes in a display make sense when the carton carries the ingredient list and the tube is too small to hold it, which the <a href=\"/resources/lip-balm-box-size-guide/\">lip balm tube and carton sizes</a> guide covers in detail.",
      ],
      list: [
        'Upright and loose: smallest footprint, fastest to restock, relies on the tube label for branding.',
        'Lying in rows: best label visibility, roughly four times the counter area of an upright tray for the same count.',
        'Upright with a divider grid: keeps tubes from falling over as the tray empties, adds a little to the footprint.',
        'Boxed singles: the carton carries the regulated copy and the display becomes a branded holder for cartons.',
      ],
    },
    {
      heading: 'Front lip height and tray angle',
      id: 'front-lip-and-angle',
      body: [
        'The front lip is the low wall nearest the customer. Too high and it hides the product; too low and the last few tubes tip out when someone grabs one. For a 67 mm upright tube, a front lip of roughly 25 to 35 mm holds the tubes while leaving the top half visible. With a divider grid you can go lower, because the grid does the holding.',
        'Many displays raise the back of the tray so the base slopes toward the customer. A modest slope makes the rear rows visible from standing height, and it lets the tubes slide forward as the front rows sell. Keep the slope gentle on loose upright tubes, or they lean and topple. Ask for a white structural sample with a full set of tubes in it and stand it on a real counter before approving.',
        'Watch the depth too. Counters are shallow and crowded, with card readers, bag holders and impulse items already competing. A deep tray that overhangs the counter edge gets knocked off and moved somewhere less useful.',
      ],
    },
    {
      heading: 'Designing the header card',
      id: 'header-card',
      body: [
        'The header is the raised printed panel at the back, and it does the selling. Customers decide from a distance, so it needs your brand name, the product type and one reason to buy, in type large enough to read at arm plus counter length. Leave the ingredient list and directions on the tube or carton, where they belong.',
        'Height is a judgment call. A header that roughly doubles the visible height of the display is usually enough to be noticed without blocking the cashier. Larger chains often publish display guidelines that cap overall height including the header, so ask the buyer for theirs before you approve a die line. The same artwork rules apply as on any print job, so build the file to the supplied die line and follow the <a href="/artwork-guidelines/">artwork setup guidelines for print files</a>, with 3 mm bleed on every edge of the header.',
      ],
      list: [
        'Brand name and product type in the top third, readable from about two meters.',
        'One short benefit line, not a paragraph.',
        'Flavor names repeated on the front lip if the tubes are hard to tell apart.',
        'A hang slot only if the display may also go on a peg; otherwise leave it out.',
      ],
    },
    {
      heading: 'Board and construction',
      id: 'board-and-construction',
      body: [
        'A tray of 24 to 50 tubes, handled all day, needs more than carton board. E-flute corrugated is the usual choice: the trade association for North American box makers describes E flute as running about 90 flutes per foot, which gives a board roughly 1/16 in (about 1.5 mm) thick that is stiff enough to hold its shape yet fine enough to print well. Its <a href="https://www.fibrebox.org/what-is-corrugated" target="_blank" rel="noopener">overview of corrugated flute profiles</a> explains why smaller flutes print better and larger ones cushion more.',
        'For a 12-count display, a heavy paperboard in the 20pt to 24pt range can work, especially with a folded double wall at the front lip. Above that, go to E-flute. The printed outer can be a litho-laminated sheet for photographic artwork or direct print on a white-top liner for simpler designs. The <a href="/materials/">paperboard and corrugated material options</a> page sets out what each stock behaves like, and you should ask for the exact specification of whatever is quoted.',
        'Choose a structure that ships flat and folds up without glue or tape at the store. Lock-bottom trays with a tuck-in header are common. If the stockist has to find a tape gun, your display will not be built.',
      ],
    },
    {
      heading: 'Specifying a display in the right order',
      id: 'specifying-a-display',
      body: [
        'Briefs that go wrong usually skipped a step or did them out of order. This sequence avoids the common rework.',
      ],
      steps: [
        'Measure a filled, capped and labeled tube: height and widest diameter.',
        'Agree the tube count with your stockists, then split it by flavor.',
        'Choose the layout: upright loose, upright with dividers, lying in rows, or boxed singles.',
        'Ask your main stockist for counter space limits and any display guidelines.',
        'Request a die line and a plain structural sample, then load it with real tubes.',
        'Set the front lip height and header height on the sample, not on screen.',
        'Lay artwork on the approved die line and check a printed proof for color and type size.',
        'Decide how displays ship: flat inside the outer case, or packed and filled.',
      ],
    },
    {
      heading: 'Mistakes that send displays to the stockroom',
      id: 'common-mistakes',
      body: [
        'When a display disappears from the counter, the reason is rarely print quality. It is usually one of these.',
      ],
      list: [
        'Too many tubes for the stockist, so the tray looks tired long before it empties.',
        'A header so tall it blocks the card reader or the cashier, so staff fold it down.',
        'A footprint deeper than the counter ledge, so it gets pushed off or moved under the till.',
        'Loose tubes on a steep slope, which topple the moment the front row sells.',
        'No reorder information, so the empty tray gets recycled instead of refilled.',
        'Assembly that needs glue or tape, so the display never leaves the shipping case.',
      ],
    },
    {
      heading: 'Getting your display made',
      id: 'getting-it-made',
      body: [
        "Start with a filled tube, a target count and a photo of the counter where it will sit. That is enough to get a die line drawn and a structural sample made, and the sample will tell you more about lip height and header size than any drawing. When you are ready, send those details through our <a href=\"/request-a-quote/\">custom quote request form</a> and ask for the display and the matching cartons on the same order so the colors line up.",
      ],
    },
  ],
  faqs: [
    {
      q: 'What is the difference between a counter display and a PDQ?',
      a: 'PDQ stands for pretty darn quick and describes a display that arrives filled and goes on the counter with almost no setup. Every PDQ is a counter display, but not every counter display is a PDQ. Some ship flat and get filled in store.',
    },
    {
      q: 'Should the display ship already filled with tubes?',
      a: 'Shipping filled saves the stockist time and makes the display more likely to go out. It does need a protective outer case and a lid or film over the tray. Shipping flat is cheaper to freight but relies on the stockist to build and fill it.',
    },
    {
      q: 'Can one display hold balm tubes and tins together?',
      a: 'It can, with a divider insert sized for each container. Mixed trays are harder to restock neatly, so most brands keep tubes and tins in separate displays. If you do mix them, put the taller tubes at the back.',
    },
    {
      q: 'Do I need a barcode on the display itself?',
      a: 'The tubes or cartons carry the barcode that is scanned at the till. Some retailers also want a code on the outer case for receiving. Ask each stockist, because requirements differ between independents and chains.',
    },
    {
      q: 'How do I stop customers taking the tester?',
      a: 'Mark the tester clearly with a printed sticker or a different cap color, and give it its own slot or well in the front lip. A shallow molded or die-cut well works better than a loose tube that blends in with the stock.',
    },
    {
      q: 'Will a kraft display look right next to white cartons?',
      a: 'It can look intentional if the artwork uses the same type and colors, but brown board shifts printed colors darker and warmer. Ask for a printed sample on the actual board before committing. A white-top liner keeps colors closer to your cartons.',
    },
    {
      q: 'How long does a corrugated counter display last in a shop?',
      a: 'With normal handling, a well-built E-flute display usually holds up for the life of a few refills. The front lip and header fold wear first. If stockists refill often, ask for a double-thickness front lip.',
    },
    {
      q: 'Can the header be printed on both sides?',
      a: 'Yes. Printing the back of the header is useful when the display sits on an island counter or faces staff as well as customers. Many brands put reorder details or a simple shelf message on the reverse.',
    },
    {
      q: 'What information should go on the outer shipping case?',
      a: 'At minimum, the product name, flavor mix, count and a this-way-up mark. Add a reorder contact so the stockist knows who to call when the tray empties.',
    },
    {
      q: 'Should I make different display sizes for different stockists?',
      a: 'Two sizes cover most brands: a small count for independents and a larger one for busy counters. More than that multiplies die lines and stock without much gain. Use the same artwork family on both.',
    },
    {
      q: 'Can a counter display also hang on a peg hook?',
      a: 'Some trays include a hang slot in the header so they can go on a peg or a strip clip. The header then needs a stronger board or a reinforced slot, because the whole load hangs from one point.',
    },
  ],
};
