import type { BlogPost } from '../types';

export const post: BlogPost = {
  slug: 'lipstick-shade-swatch-color-matching',
  title: 'Lipstick Shade Swatches: Matching Box Color to Product',
  h1: 'Lipstick Shade Swatches: Matching Box Color to Product',
  seoTitle: 'Lipstick Shade Swatches: Matching Box Color to Product',
  metaDescription:
    'How to make the printed shade swatch on a lipstick carton match the bullet: capturing the color, spot or CMYK, board and finish effects, and proofing.',
  published: '2026-12-15',
  deck: 'Shoppers choose a lipstick by the swatch on the box, so the swatch has to tell the truth. Here is how to get it close and keep it there.',
  readingMinutes: 8,
  heroFrom: {
    slug: 'lipstick-boxes',
    file: 'lipstick-box-single-shade-carton.png',
    alt: 'White textured lipstick carton with a printed mauve brushstroke swatch standing beside an open mauve lipstick in a gray case',
  },
  related: ['lipstick-boxes', 'custom-lipstick-boxes', 'hang-tab-lipstick-boxes'],
  sections: [
    {
      heading: 'Why the swatch on the box rarely matches the bullet',
      id: 'why-it-rarely-matches',
      body: [
        'You approve a carton on screen, the boxes arrive, and the printed swatch is a shade warmer, darker or flatter than the lipstick inside. On a peg wall or a counter, the shopper compares the two in a second. If the swatch says berry and the bullet is plum, you get returns, complaints and a range that looks careless.',
        'This post explains why a printed shade drifts from the product, how to capture the real color before artwork starts, when to use a spot ink instead of a four-color build, what the board and finish do to the result, and how to proof and approve a swatch so reprints stay consistent. It applies to any shade-led carton, though it matters most on <a href="/lipstick-boxes/">printed folding cartons for lipstick</a>, where the swatch is often the only thing that tells one shade from the next.',
      ],
    },
    {
      heading: 'Why ink on board and pigment in wax look different',
      id: 'ink-versus-pigment',
      body: [
        'A lipstick is pigment suspended in wax and oil. Light goes into the surface, scatters, and comes back out with a soft sheen. A printed swatch is a thin film of ink sitting on paperboard, lit from the front and reflected straight back. Even when the two measure close, the eye reads them differently.',
        'Printers and color labs describe color with numbers rather than names, using the CIELAB system published by the <a href="https://cie.co.at/" target="_blank" rel="noopener">International Commission on Illumination</a>. Every shade gets three values: lightness (L*), red to green (a*) and yellow to blue (b*). The gap between two colors is expressed as Delta E. Working in those numbers is the only way to stop arguments about whether a proof is "a bit too pink".',
        'Four things cause most of the mismatch you will see:',
      ],
      list: [
        'Gamut. Four-color process ink cannot reach every shade. Saturated reds, deep berries, bright corals and clean fuchsias often sit outside what cyan, magenta, yellow and black can build.',
        'Metamerism. Two colors that match under one light can split apart under another. A swatch that matches in daylight may drift under warm store spotlights or cool fluorescent tubes.',
        'Texture and finish. Cream, satin, matte and sheer lipsticks reflect light differently, and flat ink cannot copy shimmer or pearl at all.',
        'Substrate. The same ink looks brighter on coated white board, duller on uncoated board, and warmer and darker on kraft.',
      ],
    },
    {
      heading: 'Capture the real shade before anyone opens the artwork',
      id: 'capture-the-shade',
      body: [
        "The most common mistake is matching the swatch to a product photo, a screen, or the shade name. A photo is already a color interpretation, and a monitor shows light, not ink. Start from the physical product and work forward.",
        'If your lab or filler can supply it, a spectrophotometer reading of the shade gives you L*a*b* values to hand straight to the printer. If not, the steps below still give a reliable physical target.',
      ],
      steps: [
        'Take a bullet from a production batch, not a lab sample, since pigment loads can shift slightly between development and production.',
        'Make a drawdown: spread the lipstick in an even, opaque layer across a piece of white coated card, plus a thinner swiped stroke beside it to show how the shade looks on application.',
        'Let it sit for an hour so any surface oil settles, then label it with the shade name and batch number.',
        'View the drawdown under a daylight-balanced lamp and choose the nearest spot color from a current coated ink guide, and from an uncoated guide too if your board is uncoated.',
        'Record the chosen ink reference and, if you have them, the measured L*a*b* values in one shade sheet for the whole range.',
        'Send the physical drawdown to the printer with the artwork, so the press operator is matching a real object rather than a number alone.',
      ],
    },
    {
      heading: 'Spot ink, CMYK build or photographic swatch',
      id: 'spot-or-cmyk',
      body: [
        'There are three common ways to print a shade swatch, and the right one depends on how many shades you run and how accurate each needs to be. Our opinion: for a single hero shade or a small range of nudes and reds, a spot ink is worth it. For a 20-shade range on one sheet, a well-controlled CMYK build with a tight tolerance is usually more practical.',
        'A spot color is premixed to a formula and printed as one solid ink, so it does not depend on how four process colors overlap. That is why it repeats better between runs. The trade-off is one extra ink station per shade on the press. The detail on each print process is on the page covering <a href="/printing-options/">offset, digital and spot color printing</a>.',
      ],
      table: {
        columns: ['Swatch method', 'How accurate', 'Best for', 'Watch for'],
        rows: [
          ['Spot ink (solid)', 'Closest and most repeatable from run to run', 'Hero shades, nudes, reds, small ranges', 'Each shade adds an ink, so large ranges get costly to run together'],
          ['CMYK build', 'Good inside the process gamut, drifts within normal press tolerance', 'Large shade ranges ganged on one sheet', 'Bright reds, corals and fuchsias may fall outside the gamut'],
          ['Photographic swatch', 'Shows texture and sheen, color depends on the photo and the press', 'Brushstroke or smear graphics like the hero photo above', 'Highlights blow out and pinks shift; always proof on the real board'],
          ['Metallic ink or foil accent', 'Suggests shimmer, does not match the base shade', 'Pearl, frost and metallic lipsticks', 'Use alongside a flat swatch, not instead of one'],
        ],
      },
    },
    {
      heading: 'How board and finish move the color',
      id: 'board-and-finish',
      body: [
        'Choose the board and finish before you lock the swatch, because both change what the shopper sees. A swatch matched on coated board and then printed on uncoated stock will come out duller and slightly darker, since uncoated fiber absorbs more ink. Kraft adds its own brown under every color.',
        'Coatings and films matter as much. Gloss lamination tends to make colors look deeper and more saturated. Matte lamination scatters light and can flatten or shift a shade noticeably, especially mid-tone reds and berries. Spot UV over the swatch adds a wet look that reads closer to a cream or gloss lipstick. The finishing options themselves are described on the page about <a href="/finishes/">lamination, spot UV and foil finishes</a>.',
        'A few practical rules for shade swatches:',
      ],
      list: [
        'Pick the ink reference from the guide that matches your board: coated for coated board, uncoated for uncoated.',
        'If the carton will be matte laminated, ask the printer to proof the swatch with the laminate applied, not before it.',
        'On kraft, expect every shade to read warmer, and consider a white ink layer under the swatch only.',
        'Keep the swatch away from heavy embossing or texture, which breaks up the solid and makes it read lighter.',
        'For a matte lipstick, a matte swatch area usually looks more honest than a gloss one, even on a gloss carton.',
      ],
    },
    {
      heading: 'Proofing and approving the swatch',
      id: 'proofing-and-approval',
      body: [
        'Never approve a shade swatch from a PDF. A monitor cannot show how ink sits on board, and two screens rarely agree with each other. Ask for a physical proof on the production board, or a press proof if the shade is critical, and compare it to your drawdown and to the bullet itself.',
        'Lighting decides the outcome. The graphic arts viewing standard, ISO 3664, sets a D50 light source at about 2,000 lux for critical print comparison. You do not need a viewing booth at home, but check the proof under a daylight-balanced lamp, then again under a warm household bulb and under the type of light your main retailer uses. If the swatch holds up under all three, it will hold up on the shelf. Printer profiles that turn your artwork into ink follow the standards of the <a href="https://www.color.org/" target="_blank" rel="noopener">International Color Consortium</a>, which is why it helps to ask which profile your file will be printed to.',
        'Agree a numeric tolerance in the order, not just "match the sample". Brand owners in packaging commonly ask for spot colors within a Delta E 2000 value of about 2 against the approved target, with a little more allowed for secondary colors. A trained eye can usually see a difference around that point on a flat solid. Approve one sample in writing, keep it out of the light, and use it as the reference for every reprint. Our page on <a href="/sample-kit/">swatches, structural samples and printed proofs</a> explains which type of sample answers which question.',
      ],
    },
    {
      heading: 'Keeping a shade range consistent across reprints',
      id: 'reprint-consistency',
      body: [
        'A swatch that matched on the first run can drift on the third. Board batches change, inks are remixed, and a different press may run the job. The fix is documentation and discipline rather than luck.',
        'Build the swatch into the artwork so it cannot be altered by accident: place each shade on its own named layer, specified by its ink reference, with no transparency or effects over it. The page on <a href="/artwork-guidelines/">artwork file setup for printed cartons</a> covers how to supply named spot colors and layers.',
      ],
      list: [
        'Keep one approved printed carton per shade, stored flat in an envelope away from daylight, as the master.',
        'Keep the original drawdown alongside it, dated and labeled with the batch number.',
        'Specify the same board grade and finish on every reorder, because a board change alone can move the swatch.',
        'When you reformulate a shade, make a new drawdown and re-check the swatch, even if the shade name stays the same.',
        'Replace ink guides that have yellowed or faded, since an old guide is no longer a fair reference.',
      ],
    },
    {
      heading: 'What to send when you order shade cartons',
      id: 'what-to-send',
      body: [
        'Gather a production bullet and a labeled drawdown for every shade, the ink reference or L*a*b* values you chose, the board and finish you want, and how strict the tolerance needs to be for each shade. Say which shades are hero colors that must match closely and which can run as a CMYK build. With that in hand you can ask for a <a href="/request-a-quote/">custom quote for shade-matched cartons</a> and a physical proof before the full run.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a printed swatch ever match a lipstick exactly?',
      a: 'Not exactly, because ink on board and pigment in wax reflect light differently. A good swatch reads as the same shade at arm length under normal store light. Aim for that, with a numeric tolerance agreed in advance.',
    },
    {
      q: 'Should I match the swatch to the bullet or to the color on the lips?',
      a: 'Most brands match the bullet or an opaque drawdown, because that is what the shopper compares at the shelf. For sheer formulas, a second, lighter swatch showing the applied color can help, as long as it is clearly labeled.',
    },
    {
      q: 'Why does my swatch look right in the office and wrong in the store?',
      a: 'That is metamerism: two colors match under one light source and separate under another. Check proofs under daylight, warm bulbs and the kind of lighting your retailer uses before approving.',
    },
    {
      q: 'Is a Pantone number enough to get the right color?',
      a: 'It is a good start, but give the printer the guide type as well, coated or uncoated, and send a physical reference. The same number printed on a different board or under a different finish can look noticeably different.',
    },
    {
      q: 'How do I show a shimmer or metallic lipstick on the box?',
      a: 'Flat ink cannot copy shimmer, so use a flat swatch for the base shade and add a metallic ink, foil line or pearlescent varnish nearby to signal the finish. Do not rely on foil alone, since it shows sparkle but not the color.',
    },
    {
      q: 'Will a digital proof printed on paper show the final color?',
      a: 'Only roughly. A proof on white proofing paper does not show how ink behaves on your board or under a laminate. For shade swatches, ask for a proof on the production board with the finish applied.',
    },
    {
      q: 'What Delta E should I ask for on a shade swatch?',
      a: 'Many packaging buyers specify around 2 in the Delta E 2000 formula for spot colors on critical panels. Confirm the formula and the light source with the printer, since numbers from different formulas cannot be compared.',
    },
    {
      q: 'Do nude shades need more care than bright ones?',
      a: 'Usually yes. Nudes sit close together, and small shifts toward yellow or pink make one look like its neighbor. Spot inks and tight tolerances pay off most on a nude range.',
    },
    {
      q: 'Can I use the same swatch file for the carton and the tube label?',
      a: 'You can use the same ink reference, but expect a small difference because a film label and a paperboard carton reflect light differently. Approve them side by side so the gap is one you have chosen to accept.',
    },
    {
      q: 'How often should I recheck shade swatches?',
      a: 'At every reprint, against the stored master carton and drawdown, and any time the formula, board or finish changes. A quick side-by-side check under the same lamp is usually enough.',
    },
    {
      q: 'Does a window on the carton remove the need for a swatch?',
      a: 'Not on a lipstick, because a window usually shows the case or cap rather than the bullet. A printed swatch is still the clearest way to tell the shopper which shade is inside.',
    },
  ],
};
