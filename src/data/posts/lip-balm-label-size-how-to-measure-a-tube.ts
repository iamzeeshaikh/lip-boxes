import type { BlogPost } from '../types';

export const post: BlogPost = {
  slug: 'lip-balm-label-size-how-to-measure-a-tube',
  title: 'Lip Balm Label Size: How to Measure a Tube for a Wrap',
  h1: 'Lip Balm Label Size: How to Measure a Tube for a Wrap',
  seoTitle: 'Lip Balm Label Size: How to Measure a Tube for a Wrap',
  metaDescription:
    'How to work out lip balm label size from the tube itself: circumference, usable height, overlap, tamper tabs and the type size your copy needs.',
  published: '2026-11-27',
  deck: 'Two measurements and one allowance decide whether a wrap label sits flat or lifts at the seam.',
  readingMinutes: 8,
  heroFrom: {
    slug: 'custom-lip-balm-labels',
    file: 'custom-lip-balm-label-roll-format.png',
    alt: 'Sheet of pink lip balm wrap labels with tear seal tabs beside a labeled navy balm tube, a lip scrub tin and a roll of round labels',
  },
  related: ['lip-balm-labels', 'custom-lip-balm-labels', 'paper-lip-balm-tubes'],
  sections: [
    {
      heading: 'Why a label that should fit often does not',
      id: 'why-labels-miss',
      body: [
        'You search for a lip balm label size, find a number, order to it, and the labels arrive a couple of millimeters too long or too tall for the tube you actually bought. The ends double over the ingredient list, or the top edge rides up under the cap and creases the first time someone closes it.',
        'This post shows how to get the size from your own tube: the two measurements that matter, the overlap to add, how a tamper tab changes the height, and how much copy the finished area can carry.',
        'The reason a published size fails is simple. "0.15 oz" describes how much balm the tube holds, not its outside dimensions. Round tubes sold under that capacity range from roughly 15 to 16 mm across, and oval ones are wider on one axis and narrower on the other. One millimeter of diameter is about 3 mm of circumference, which is the entire overlap on a label this small.',
      ],
    },
    {
      heading: 'Measure the circumference, not the diameter',
      id: 'circumference',
      body: [
        'A wrap label is a rectangle, and its long side has to travel all the way around the barrel. That distance is the circumference, and it is the number people most often guess instead of measure.',
        'On a round tube you can calculate it: diameter multiplied by 3.14. A 16 mm barrel gives 50.3 mm, just under 2 in. The catch is that you need calipers to measure the diameter of a small plastic cylinder accurately, and a ruler held across the end will be out by enough to matter.',
        'On an oval tube the arithmetic stops being useful, because the perimeter of an oval is not a clean multiple of anything. Use a paper strip instead. Cut a strip about 10 mm wide, wrap it snugly around the middle of the barrel, mark where the end meets the strip, then lay it flat against a ruler. It takes thirty seconds and it works on every shape, which is why I would use it on round tubes too.',
        'Wrap the strip around the part of the barrel the label will actually cover. Some tubes taper very slightly toward the base, and a few have a raised band near the top.',
      ],
    },
    {
      heading: 'Find the usable height between cap and base',
      id: 'usable-height',
      body: [
        'The second measurement is the height of the band the label can occupy. It is not the height of the tube. A capped 0.15 oz twist-up stands around 67 mm tall, but the cap covers the top of the barrel and the turning wheel takes up the bottom, so the label band is much shorter.',
        'Push the cap fully on and mark the barrel at its lower edge. That line is the cap seat. Then find where the barrel meets the wheel or the base flange. The distance between the two is the maximum label height, and you should come in about 1 mm from each end so the label never touches a moving part.',
        'A label that crosses the cap seat gets scuffed and rolled back every time the cap goes on. A label that reaches the wheel gets rubbed by a thumb at every use. Both look fine on the day you apply them and tired a month later, even on the right material. The page on <a href="/lip-balm-labels/">lip balm label formats and stocks</a> covers which face stock survives a pocket; size comes first, because no stock survives being folded by a cap.',
      ],
    },
    {
      heading: 'Take the measurements in this order',
      id: 'measuring-steps',
      body: [
        'Work from a filled, capped tube from the batch you are going to label, not from the listing where you bought it. Record everything in millimeters and convert at the end.',
      ],
      steps: [
        'Push the cap fully home and pencil a line on the barrel at the lower edge of the cap.',
        'Mark the point where the barrel meets the turning wheel or base flange.',
        'Measure between the two marks, then subtract 2 mm. That is your label height.',
        'Wrap a paper strip around the middle of the band, mark where it meets itself, and measure it flat. That is the circumference.',
        'Add 3 mm to the circumference for the overlap. That is your label width.',
        'Repeat on three or four tubes from the same batch and use the smallest height and the largest circumference.',
        'Cut a plain paper rectangle to the final size, wrap it around a tube and put the cap on before you order anything.',
      ],
    },
    {
      heading: 'Typical label sizes by tube format',
      id: 'typical-sizes',
      body: [
        'The figures below are calculated from common barrel sizes with a 3 mm overlap. Use them to sanity-check your own measurements, not to replace them. If your number is 5 mm away from the table, measure again before assuming the tube is unusual.',
        'The widely sold stock size for a 0.15 oz tube, 2.125 x 1.6875 in (54 x 43 mm), sits right where the first two rows land, which is why it fits most tubes and fits few of them perfectly.',
        'One knock-on effect is easy to miss. A film label and its overlap add thickness to the barrel, so a carton drawn around a bare tube will be tight around a labeled one. If the tube goes into a box, read the guide to <a href="/resources/lip-balm-box-size-guide/">carton dimensions for common balm tubes</a> with the labeled tube in your hand.',
      ],
      table: {
        columns: ['Tube format', 'Barrel', 'Circumference', 'Label width with overlap', 'Label height'],
        rows: [
          ['0.15 oz round twist-up', 'About 16 mm (0.63 in) diameter', 'About 50 mm (1.98 in)', 'About 53 mm (2.1 in)', '38 to 43 mm (1.5 to 1.7 in)'],
          ['0.15 oz oval twist-up', 'About 18 x 14 mm (0.72 x 0.55 in)', 'About 51 mm (2.0 in)', 'About 54 mm (2.125 in)', '38 to 43 mm (1.5 to 1.7 in)'],
          ['0.3 oz paperboard push-up', 'About 19 mm (0.75 in) diameter', 'About 60 mm (2.36 in)', 'About 63 mm (2.5 in)', 'Set by cap depth; measure the band'],
          ['0.5 oz jumbo stick', 'About 23 mm (0.9 in) diameter', 'About 72 mm (2.83 in)', 'About 75 mm (2.95 in)', 'Set by cap depth; measure the band'],
        ],
      },
    },
    {
      heading: 'Overlap, seam position and the tamper tab',
      id: 'overlap-and-tamper-tab',
      body: [
        'Three millimeters, or an eighth of an inch, is the overlap I would start from on a tube this size. Label guides for larger bottles suggest up to a quarter inch, but on a 50 mm circumference that much overlap eats space you need for copy.',
        'Too little is the worse error. A label that only just meets itself leaves a hairline of bare tube, and balm oil from fingers works under both edges. With an overlap, the top edge is stuck to the label face rather than to the tube, so check that your laminate or varnish accepts adhesive. Most do; some soft-touch and high-slip coatings do not.',
        'Decide where the seam falls before the artwork is built. The usual answer is the back, centered on the ingredient panel margin, never through the logo or across the barcode. Keep the last 3 mm of the underlapping end free of anything that matters, because it disappears.',
        'A tamper tab, sometimes called a tear seal, is an extension of the label that runs up over the cap join and tears along a perforation at first opening. It changes the height, not the width. Wrap labels with a perforated tab for a 0.15 oz tube typically run 48 to 54 mm (1.875 to 2.125 in) tall overall. If you want one on <a href="/custom-lip-balm-labels/">custom printed labels cut to your tube</a>, specify these points along with the size.',
      ],
      list: [
        'The height of the main label and the height of the tab, as two separate numbers.',
        'Where the perforation sits. It belongs exactly on the cap seat line you marked.',
        'Whether the tab is the full label width or a narrower tongue, which is easier to tear.',
        'Whether the tab is printed. A plain or single-color tab hides small registration shifts at the perforation.',
      ],
    },
    {
      heading: 'How much copy the label area can hold',
      id: 'copy-and-type-size',
      body: [
        'Run the numbers on a round 0.15 oz tube and you get a label of roughly 53 x 40 mm. That is about 3.3 square inches for a brand name, a flavor, an ingredient list, a net quantity statement, a business name and address, and usually a barcode.',
        'In the United States the size of that area changes the rules on type. The <a href="https://www.fda.gov/cosmetics/cosmetics-labeling-regulations/cosmetics-labeling-guide" target="_blank" rel="noopener">FDA Cosmetics Labeling Guide</a> sets a minimum letter height of 1/16 in for the ingredient declaration, and allows 1/32 in when the total surface available for labeling is under 12 square inches. A single lip balm tube is far below that threshold. The wording sits in <a href="https://www.law.cornell.edu/cfr/text/21/701.3" target="_blank" rel="noopener">21 CFR 701.3</a>.',
        'Net quantity works differently. For a cylinder, the panel area is treated as 40 percent of height times circumference, and for a panel of 5 square inches or less the minimum letter height is 1/16 in. So on the same small label, the "0.15 oz" line may need to be twice the height of the ingredient text. The guide also describes an exemption from the net quantity statement for very small cosmetics sold in a properly labeled outer container or on a display card; read the conditions before relying on it.',
        'None of this is legal advice, and a printer prints the file you approve. The practical point for sizing is that 1/32 in is about 0.8 mm of letter height, and a long ingredient list at that size still needs most of the back of the label. If yours does not fit, the answer is a taller band, a peel-back label or an outer carton, not smaller type. The guide to <a href="/resources/cosmetic-packaging-label-requirements/">what a cosmetic package label carries</a> sets out those options.',
      ],
    },
    {
      heading: 'Paper tubes, tins and jars size differently',
      id: 'other-containers',
      body: [
        'A rolled paperboard push-up tube has no turning wheel, so the band can run almost to the base. It also has a long friction-fit cap that slides down over a large part of the body. Measure the band with the cap fully seated, and expect it to be shorter than the tube suggests.',
        'Paper tubes can also be printed directly, in which case there is no label and the artwork is a wrap with a seam allowance instead. That is covered on the page for <a href="/paper-lip-balm-tubes/">printed paper push-up balm tubes</a>. If you do label a kraft tube, remember that the surface is absorbent and slightly rough, and tell the supplier what the label is going onto.',
        'Tins and jars take a round label on the lid. Measure the flat area inside the rolled edge or embossed ring, not the full lid diameter, and subtract 2 to 3 mm so the label sits clear of the curve. A label that climbs the radius at the edge of a lid lifts within days.',
      ],
    },
    {
      heading: 'Check the size on paper before you order',
      id: 'check-before-ordering',
      body: [
        'Print your artwork at 100 percent on plain paper, cut it out along the trim line and tape it around a filled tube. Put the cap on and take it off ten times. Look at where the seam lands, whether the cap touches the top edge, and whether you can read the smallest line at arm\'s length. Then measure the letter height of the ingredient text with a ruler rather than trusting the point size in the file.',
        'If the paper mock-up passes, the label will. When you <a href="/request-a-quote/">request a custom quote for labels</a>, send the details below and, where you can, a sample tube. A physical tube settles every question a spec sheet leaves open.',
      ],
      list: [
        'Tube type and capacity, the supplier part number if there is one, and whether the barrel is round or oval.',
        'Measured circumference and band height in millimeters, and the overlap you have allowed.',
        'Tamper tab or no tab, with the cap seat position.',
        'Barrel material: polypropylene, paperboard or metal.',
        'Hand application from sheets or machine application from rolls, with the applicator model for rolls.',
        'How many designs share the one size.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Should I measure the lip balm tube empty or filled?',
      a: 'Filled and capped, from the batch you will label. Filling does not change a rigid plastic barrel, but measuring a finished unit confirms the cap seats where you expect and shows whether a slightly overfilled tube leaves the cap sitting high. It also means you are measuring the tubes you own, not a sample from an earlier shipment.',
    },
    {
      q: 'Can a lip balm label leave a gap instead of overlapping?',
      a: 'It can, and some brands do it deliberately on clear tubes so a stripe of product shows. Both exposed edges are then stuck only to the tube, so the stock and adhesive have to cope with oil reaching them. On an opaque tube a gap mostly looks like a label that was cut short.',
    },
    {
      q: 'Does a clear label need the same overlap as a white one?',
      a: 'Use the same overlap, but plan the artwork around it. Where a clear label overlaps itself, anything printed on the underlapping end shows through the top layer, and the doubled film can look slightly cloudy. Keep the overlap zone free of ink on both ends.',
    },
    {
      q: 'Which way should the text run on a tube label?',
      a: 'Most lip balm labels are read with the tube lying on its side, so the brand name runs along the length of the barrel. Text set that way stays on the visible face of the curve. A line that runs around the tube has to be turned to be read, which is acceptable for an ingredient list and poor for a brand name.',
    },
    {
      q: 'How should a barcode be placed on a lip balm tube?',
      a: 'On a tight curve the bars should run around the tube, like the rungs of a ladder when the tube stands upright. A scanner then reads straight along the barrel without the code bending away from it. Keep the quiet zones clear, and keep the code away from the seam and the perforation.',
    },
    {
      q: 'Why does my label wrinkle or lift at one edge?',
      a: 'The usual causes are a label that crosses a taper or a raised ring on the barrel, a face stock too stiff for a small diameter, or oil on the tube at the moment of application. Wipe filled tubes before labeling, and keep the label on the straight-sided part of the barrel. If only the overlap lifts, the coating on the label face may be rejecting the adhesive.',
    },
    {
      q: 'Do different flavors need different label sizes?',
      a: 'Not if they go into the same tube. One size and one cutting shape can serve every flavor in a range, with only the print changing. That is a strong reason to settle on a single tube and a single tube supplier before the label is sized.',
    },
    {
      q: 'What happens if I switch tube suppliers later?',
      a: 'Measure the new tube before reordering labels. Two tubes sold at the same capacity can differ in diameter and in where the cap seats, and a label cut for one can overlap too far or foul the cap on the other. Treat a change of tube as a change of label specification until the paper test proves otherwise.',
    },
    {
      q: 'How do I state the size so a supplier reads it correctly?',
      a: 'Give width first and height second, and say which dimension wraps around the tube. "53 mm around by 40 mm tall" cannot be misread, while "2.1 x 1.6" can be cut either way. If there is a tamper tab, state whether the height includes it.',
    },
    {
      q: 'How do I check that small type meets a minimum letter height?',
      a: 'Print the label at actual size and measure the letters with a fine ruler or a loupe. For mixed-case text the measurement is taken on a lowercase letter such as the "o", not on the capitals, so a font can pass at one point size and fail at the same size in a different typeface. Check the printed proof as well as the file.',
    },
    {
      q: 'Should corners on a wrap label be square or rounded?',
      a: 'Slightly rounded. A sharp corner is the first place a label catches on a pocket lining and starts to peel, and it is also harder to release cleanly from the liner. A small radius costs nothing in usable area.',
    },
    {
      q: 'Can one label size work for both a round and an oval 0.15 oz tube?',
      a: 'Sometimes, because the two circumferences are often within a millimeter or two of each other. The band heights are less likely to match, since cap depth differs between designs. Measure both, and if one label has to serve, size it to the larger circumference and the shorter band.',
    },
  ],
};
