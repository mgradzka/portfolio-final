export type CaseBlock =
  | { type: 'text'; text: string }
  | { type: 'image'; src: string; alt: string; caption?: string }
  /** Short muted loop from public/videos; the poster is an image from public/images */
  | { type: 'video'; src: string; poster: string; alt: string; caption?: string }
  /** Highlighted statement, e.g. the design goal */
  | { type: 'callout'; label: string; text: string }
  /** Bullet list with a bold lead-in per item */
  | { type: 'list'; items: { title: string; text: string }[] }
  /** Two-column table (e.g. inspiration → how it shows up in the app) */
  | { type: 'table'; head: [string, string]; rows: [string, string][] }

export interface CaseGroup {
  heading?: string
  blocks: CaseBlock[]
}

export interface CaseSection {
  id: string
  title: string
  groups: CaseGroup[]
}

export interface CaseLink {
  label: string
  href: string
  icon: string
}

/** Which side of the work a project shows: pink = design, blue = code (used on the home page) */
export interface Discipline {
  label: string
  kind: 'design' | 'code'
}

export interface CaseStudy {
  slug: string
  name: string
  role: string
  disciplines: Discipline[]
  /** One-sentence summary used on cards and in meta descriptions */
  summary: string
  overview: string
  tools: string[]
  cover: string
  coverAlt: string
  links: CaseLink[]
  note?: string
  sections: CaseSection[]
}

const text = (value: string): CaseBlock => ({ type: 'text', text: value })
const image = (src: string, alt: string, caption?: string): CaseBlock => ({ type: 'image', src, alt, caption })
const video = (src: string, poster: string, alt: string, caption?: string): CaseBlock => ({
  type: 'video',
  src,
  poster,
  alt,
  caption,
})
const callout = (label: string, value: string): CaseBlock => ({ type: 'callout', label, text: value })
const list = (items: { title: string; text: string }[]): CaseBlock => ({ type: 'list', items })
const table = (head: [string, string], rows: [string, string][]): CaseBlock => ({ type: 'table', head, rows })

export const caseStudies: CaseStudy[] = [
  {
    slug: 'cumulus-redesign',
    name: 'Cumulus redesign',
    role: 'UX/UI design',
    disciplines: [
      { label: 'UX research', kind: 'design' },
      { label: 'UI design', kind: 'design' },
    ],
    summary:
      'A redesign concept for the Cumulus sleeping bag shop: filters and product cards that let a buyer narrow 37 bags to the right few, and a product page that answers “will it fit?” on the first screen.',
    overview:
      'Cumulus is a Polish maker of high-end down sleeping bags. The shop has all the data a buyer needs, but makes it hard to use. I redesigned the product listing and the product page so a buyer can narrow 37 bags to the right few and know a bag will fit before adding it to the cart. Solo project, from audit to prototype, desktop only.',
    tools: ['Figma', 'Usability testing', 'Prototyping'],
    cover: 'cumulus-cover',
    coverAlt:
      'Redesigned product page for the X-Lite 200: a large product photo on the left, and on the right the price, comfort and weight boxes, “fits users up to 185 cm”, zip choice and the add to cart button',
    links: [
      {
        label: 'Figma prototype',
        href: 'https://www.figma.com/proto/B2TwgqRcFZqGANfMrjaVr6/Cumulus-redesign-concept?node-id=2135-31590&t=6s6uTL0tIdxnt46s-1&starting-point-node-id=2135%3A31590&show-proto-sidebar=1',
        icon: 'ph:figma-logo',
      },
    ],
    note: 'Unsolicited concept, not commissioned by Cumulus.',
    sections: [
      {
        id: 'problem',
        title: 'The problem',
        groups: [
          {
            blocks: [
              text(
                'I audited the listing and the product page with one task in mind: find the lightest bag rated to –5 °C that fits someone 185 cm tall. Three things got in the way.',
              ),
              list([
                {
                  title: 'The numbers buyers compare are the smallest text on the card.',
                  text: 'Comfort, limit and weight sit in 10 px grey.',
                },
                {
                  title: 'Sorting hides inside the “Filters” button',
                  text: 'as 12 arrow buttons, and the list never says how it is sorted.',
                },
                {
                  title: 'The product page feels chaotic.',
                  text: 'A full-screen landscape photo pushes the product below the fold, there are three “Add to cart” buttons, and the height a bag fits is row 7 of a collapsed technical table.',
                },
              ]),
              image(
                'cumulus-before-listing',
                'The current Cumulus listing: product cards with the specs as small grey rows under each photo',
                'Before: the current listing on cumulus.equipment, December 2026',
              ),
              image(
                'cumulus-before-product',
                'The current product page for Excuistic 1500: a full-screen photo of a hiker in the snow, with the product name below the fold',
                'Before: the product page opens on a full-screen photo',
              ),
            ],
          },
        ],
      },
      {
        id: 'testing',
        title: 'What testing showed',
        groups: [
          {
            blocks: [
              text(
                'I watched a real user do the same task on the live site. Comparing two bags was quick, because the cards list specs in the same order. But they used the sort arrow in the wrong direction, and spent the longest time just finding out whether a bag would fit them.',
              ),
              callout('Two priorities:', 'make sorting and filtering obvious, and put “will it fit?” where people look.'),
            ],
          },
        ],
      },
      {
        id: 'decisions',
        title: 'Key decisions',
        groups: [
          {
            heading: 'Keep the technical language, make it readable',
            blocks: [
              text(
                'Cumulus buyers know what comfort, limit and fill power mean. So the specs stay on every card, as the largest, darkest numbers.',
              ),
            ],
          },
          {
            heading: 'Tags instead of taglines',
            blocks: [
              text(
                'Cards used to mix seasons with marketing lines like “3 seasons, extremely light”, each written differently. Now every photo carries one tag from a single scale (Summer, 2 seasons, 2–3 seasons, 3 seasons, Winter, Expedition), so you see what a bag is for at a glance.',
              ),
            ],
          },
          {
            heading: 'Filters in two layers',
            blocks: [
              text(
                'The bar holds what most people use first: Down or Synthetic as instant chips, then Mass, Comfort and Price. Everything else (purpose, limit, fill weight, fill power and height) lives in a More filters panel. Every panel shows the result count before you apply, active filters appear as removable tags under the bar, and sorting sits apart on the right, because it is not a filter.',
              ),
            ],
          },
          {
            heading: 'Answer “will it fit?” twice',
            blocks: [
              text(
                'In the filters it is “Your height”, because people know their height, not a bag’s length. On the product page it is “Fits users up to 185 cm”, next to the temperatures, with a link to the configurator for anyone taller.',
              ),
            ],
          },
          {
            heading: 'One clear structure, and let the photos work',
            blocks: [
              text(
                'Cumulus has great photography, so the gallery takes the left column as a grid of product and outdoor shots. The buy box on the right stays in view while you scroll through them. Description, features and technical data move into accordions below the gallery, with specs as clean two-column tables.',
              ),
              video(
                'cumulus-product-page',
                'cumulus-product-page-poster',
                'Scrolling the X-Lite 200 product page: the photo gallery moves while the buy box on the right stays in place, then the product description opens in an accordion',
              ),
            ],
          },
          {
            heading: 'Never a dead end',
            blocks: [
              text(
                'When no bag matches, or a model is almost right, the configurator steps in and says exactly what you can change.',
              ),
              image(
                'cumulus-empty-state',
                'Empty state for down, up to 500 g and winter: the active filters as grey tags, the message “Nie mamy śpiwora, który spełnia te warunki” and a full-width configurator banner',
              ),
            ],
          },
        ],
      },
      {
        id: 'iterations',
        title: 'Iterations',
        groups: [
          {
            blocks: [text('The biggest changes came from asking whether each control matched how buyers think.')],
          },
          {
            heading: 'Mass filter: from checkboxes to a range',
            blocks: [
              text(
                'Checkboxes let you pick “up to 500 g” and “up to 1000 g” at once, which means nothing. Presets plus a from–to range let you pick a quick step or an exact 1200–1500 g. The look changed with it: hard black boxes became soft pills, and the panel shows the result count before you apply.',
              ),
              image(
                'cumulus-iteration-mass',
                'Mass filter before and after: a checkbox list with up to 500, 750, 1000 and 1500 g, next to presets, from and to fields, a range slider and a “Pokaż 37 wyników” button',
              ),
            ],
          },
          {
            heading: 'Comfort filter: from a range to a threshold',
            blocks: [
              text(
                'Nobody shops for “–32 to 13 °C”. People think “I’ll sleep at –5”, so the filter became “–5 °C and below”.',
              ),
              image(
                'cumulus-iteration-comfort',
                'Comfort filter before and after: a from–to range from –32 to 13 °C with a slider, next to chips from “0 °C i niżej” to “–20 °C i niżej”',
              ),
            ],
          },
          {
            heading: 'Product card: from small print to clear numbers',
            blocks: [
              text(
                'The first card squeezed the name and price into one line, used smaller type and added a height box. Now the name gets its own line with the price below, the two spec boxes use larger numbers, and height moved to the filters and the product page, where buyers actually check fit.',
              ),
              image(
                'cumulus-iteration-card',
                'Excuistic 1500 product card before and after: a compact card with name and price on one line and three small spec boxes, next to a larger card with the name on its own line and two spec boxes',
              ),
            ],
          },
        ],
      },
      {
        id: 'design-system',
        title: 'Design system',
        groups: [
          {
            blocks: [
              text(
                'A small set of tokens (two typefaces, a short colour palette, a 5 px spacing scale) drives every component, from chips and filter panels to product cards. They share a few simple rules.',
              ),
              list([
                { title: 'Chips pick one option,', text: 'checkboxes pick several.' },
                { title: 'Only the main action on a screen is black.', text: 'Everything else steps back.' },
                {
                  title: 'Chips in the bar filter instantly;',
                  text: 'panels apply on “Show X results”, so you see the count before you commit.',
                },
              ]),
              image(
                'cumulus-style-guide',
                'Style guide: TT Norms Pro Compact and Cantata One with the type scale, seven colour swatches from Page to Applied filter, the 5 px spacing scale, radius values and components in use',
              ),
            ],
          },
        ],
      },
      {
        id: 'result',
        title: 'The result',
        groups: [
          {
            blocks: [
              text(
                'In the prototype you can go from 37 bags to 4 in a few clicks: a summer bag under 500 g, 900 FP down, fitting someone up to 185 cm. Then open the X-Lite 200 and see everything that matters on the first screen.',
              ),
              video(
                'cumulus-filtering',
                'cumulus-filtering-poster',
                'Filtering in the prototype: choosing up to 500 g, then summer, a limit of 0 °C and below, 200 g of 900 FP down and height up to 185 cm in the More filters panel, with the result count dropping to 4, and opening the X-Lite 200',
              ),
              text(
                'Try also a filter combination with no results. Instead of a blank page, you see which filters caused it and get a way out: remove one, or design your own bag.',
              ),
            ],
          },
        ],
      },
      {
        id: 'next',
        title: 'What’s next',
        groups: [
          {
            blocks: [
              text(
                'Mobile comes next: filters in a bottom sheet and a sticky cart bar. After that I would test the prototype on the same task, especially the fit check that failed on the live site.',
              ),
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'korona-gor-polski',
    name: 'Korona Gór Polski',
    role: 'UI design & frontend',
    disciplines: [
      { label: 'UI design', kind: 'design' },
      { label: 'Frontend', kind: 'code' },
    ],
    summary:
      'A web app for hikers collecting the Crown of Polish Mountains, with the feel of an old mountain magazine: every peak on one map, summit weather and visible progress.',
    overview:
      'Every peak of the Crown, with the feel of an old mountain magazine. A web app for hikers collecting the Crown of Polish Mountains — the highest peaks of 28 ranges. It puts every peak on one map, shows the weather on the summit, and turns each climb into visible progress. I designed it and built it.',
    tools: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Leaflet', 'REST APIs'],
    cover: 'kgp-mockup2',
    coverAlt: 'Korona Gór Polski on a laptop, with the vintage map and the green progress panel, and on a phone, with the peak view for Rysy',
    links: [
      { label: 'Live demo', href: 'https://korona-gor-polski-mg.vercel.app/', icon: 'ph:arrow-square-out' },
      { label: 'Source code', href: 'https://github.com/mgradzka/korona-gor-polski', icon: 'ph:github-logo' },
    ],
    sections: [
      {
        id: 'goal',
        title: 'The goal',
        groups: [
          {
            blocks: [
              text(
                'People collecting the Crown keep track of it in different places: a paper booklet, a spreadsheet, a note on the phone. Information about each peak is scattered too — the height in one place, the route in another, the weather somewhere else. I wanted one place where all 28 peaks live together, and where your own progress is the first thing you see.',
              ),
              callout('Design goal:', 'a collection of every peak in one place, with the feel of an old mountain magazine.'),
            ],
          },
        ],
      },
      {
        id: 'inspiration',
        title: 'Inspiration',
        groups: [
          {
            blocks: [
              text(
                'I didn’t want another map app with blue pins. Hiking has a long printed history: travel posters, magazine covers, paper maps with contour lines and a key in the corner. I collected covers and posters from old mountain and travel magazines and looked at what they had in common.',
              ),
              list([
                {
                  title: 'A limited palette with one warm accent.',
                  text: 'On a 1970s National Geographic cover about the Pacific Crest Trail, the hikers’ red jackets are the only warm colour against a green forest.',
                },
                { title: 'Type as atmosphere.', text: 'Classic serif mastheads, small condensed capitals for the cover lines.' },
                {
                  title: 'Printed hiking maps.',
                  text: 'Contour lines, muted colours and a key in the corner that explains every symbol.',
                },
                { title: 'The texture of print.', text: 'Faded colours, grain, paper.' },
              ]),
              text('These four ideas became the rules for the whole interface.'),
              image(
                'kgp-moodboard',
                'Moodboard: a 1940s Great Northern Railway poster for Glacier National Park, the April 1938 cover of the Polish magazine Turystyka and the June 1971 National Geographic cover about the Pacific Crest Trail',
                'Great Northern Railway poster, 1940s · Turystyka, April 1938, cover by Edmund Bartłomiejczyk · National Geographic, June 1971, cover photo by David Hiser',
              ),
            ],
          },
        ],
      },
      {
        id: 'decisions',
        title: 'Design decisions',
        groups: [
          {
            blocks: [text('Each decision below comes with the way I built it.')],
          },
          {
            heading: 'List and map as one view',
            blocks: [
              text(
                'The home screen pairs a list of all 28 peaks with a topographic map. Pick a peak on either side and the map flies to it and opens a card with a photo, a short description and a link to the peak page.',
              ),
              image(
                'kgp-list-map',
                'Home page: the peak list with Babia Góra selected, the progress panel with 5 of 28 peaks climbed, and the vintage map with the peak card and the legend',
              ),
            ],
          },
          {
            heading: 'All the facts, without a wait',
            blocks: [
              text(
                'There is no API for the Crown, so the repo keeps only names, heights and ranges. Descriptions, photos and coordinates come from the Wikipedia API, which accepts many titles at once: all 28 peaks load in two requests, run in a React Server Component and cached for 24 hours.',
              ),
            ],
          },
          {
            heading: 'A forecast for the summit, not the valley',
            blocks: [
              text(
                'A mountain forecast is only useful when it describes the top. I pass each peak’s height to Open-Meteo, which corrects the temperature for altitude. The forecast is cached for an hour and streamed in with Suspense, so the rest of the page never waits for it.',
              ),
            ],
          },
          {
            heading: 'Make every summit feel like an achievement',
            blocks: [
              text(
                'Marking a peak as climbed is the most important action, so it gets a small celebration: the counter rolls like a mechanical odometer, a square pops into the grid, and rings spread from the peak on the map. The animations are plain CSS and switch off for people who prefer reduced motion.',
              ),
              video(
                'kgp-conquer',
                'kgp-conquer-poster',
                'Selecting Rysy on the list, the map flying to it, and marking it as climbed: the counter rolls from 02 to 03, a square turns pink and rings spread from the peak',
              ),
            ],
          },
          {
            heading: 'No account, no friction',
            blocks: [
              text(
                'Climbed peaks and their dates are saved in the browser, so you can start without signing up. A small store on useSyncExternalStore keeps the counter, the squares, the map and the list in sync, even across open tabs.',
              ),
            ],
          },
          {
            heading: 'On the phone, the summit comes first',
            blocks: [
              text(
                'The moment that matters most, reaching the top, happens on a phone. There the app opens on the map with a bottom bar for peaks and progress, and each peak fills the screen with its summit weather and one large button to mark the climb.',
              ),
              image('kgp-mobile', 'Two phone screens: the map with the progress counter and legend, and the full-screen view of Śnieżka marked as climbed'),
            ],
          },
        ],
      },
      {
        id: 'visual-language',
        title: 'Visual language',
        groups: [
          {
            blocks: [
              text('Each rule from the inspiration became a concrete choice in the interface.'),
              table(
                ['From old print', 'In the app'],
                [
                  [
                    'Limited palette, one warm accent',
                    'Muted green, dark ink and cream paper. Pink is the one warm accent: it marks your latest summit and the peak you have selected.',
                  ],
                  ['Serif mastheads', 'Instrument Serif for peak names, the big counter and the question „Ile już masz?”'],
                  ['Small condensed capitals', 'Barlow Condensed for labels, heights and ranges'],
                  ['Masthead rules', 'A double line under the header, „Nr 01 · 28 szczytów” like an issue number'],
                  ['Printed paper maps', 'Topographic tiles warmed towards sepia, a key in the corner, cream background'],
                  ['Texture of print', 'A fine paper grain over the whole interface'],
                  ['Duotone photos', 'Peak photos printed in the app’s green'],
                ],
              ),
              text(
                'Both print effects are pure CSS: the vintage map is a filter on standard map tiles, and the grain is a noise texture generated in SVG, so there are no extra images to download.',
              ),
              text(
                'Colour has meaning, not just mood. The map, the progress squares and the buttons share one code: mint means „to climb”, ink means „climbed”, pink marks the most recent summit. The legend on the map spells it out.',
              ),
              image('kgp-palette', 'Colour palette with five swatches, the three typefaces with samples, the map marker states and the progress squares'),
            ],
          },
        ],
      },
      {
        id: 'reflection',
        title: 'Reflection',
        groups: [
          {
            blocks: [
              text(
                'Working on design and code side by side let me judge the vintage look on real map tiles and real weather, not on a static mock-up. The hardest part was keeping the retro feel while making colour carry meaning: every tone had to look like old print and still tell you what you’ve climbed.',
              ),
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'eridonna-webshop',
    name: 'Eridonna Webshop',
    role: 'Frontend Developer',
    disciplines: [{ label: 'Shopify theme', kind: 'code' }],
    summary: 'A custom Shopify theme for a Slovak jewellery store, made dynamic with JavaScript and REST API endpoints.',
    overview:
      'A webshop for a Slovak jewellery store. In this project I developed a custom theme on Shopify and made it more dynamic by working with JavaScript and REST API endpoints.',
    tools: ['Shopify', 'Liquid', 'JavaScript', 'Bootstrap'],
    cover: 'eridonna-mockup1',
    coverAlt: 'Eridonna webshop displayed on a laptop and a phone',
    links: [
      { label: 'Live demo', href: 'https://eridonna.myshopify.com/', icon: 'ph:arrow-square-out' },
      { label: 'Source code', href: 'https://github.com/mgradzka/eridonna', icon: 'ph:github-logo' },
    ],
    note: 'Webshop password: skaygo',
    sections: [
      {
        id: 'shopify',
        title: 'Shopify',
        groups: [
          {
            heading: 'Products',
            blocks: [
              text(
                'Products are added in the Shopify admin, under the products section. Apart from the title, description and images, each product gets its own category, type, vendor and tags. This makes it possible to add products to a collection automatically, depending on the conditions set for that collection.',
              ),
              image('case1', 'Product editing view in the Shopify admin'),
              text(
                'In addition to variants such as ring sizes, the project requires more specific product information, including material, surface and stone type. To meet this requirement, metafields are used to create a custom product definition and define its content type. This captures and organises the information in a structured way.',
              ),
              image('case2', 'Custom metafield definitions for products in Shopify'),
              text('Those metafields are then displayed at the bottom of the product page.'),
              image('case3', 'Metafield values filled in for a product in the Shopify admin'),
            ],
          },
          {
            heading: 'Collections',
            blocks: [
              text(
                'Automated collections are used in the webshop, and products are included based on specific conditions. For instance, to appear in the Ti Sento Spring/Summer collection, a product must have a “summer” tag and be associated with the vendor Ti Sento. If a product meets these criteria, it is added automatically.',
              ),
              image('case4', 'Conditions of an automated collection in Shopify'),
            ],
          },
        ],
      },
      {
        id: 'liquid',
        title: 'Liquid',
        groups: [
          {
            heading: 'Code',
            blocks: [
              text(
                'To display content on the storefront, the Liquid template language is used. With objects and filters I can target data from the store. For instance, to create product cards on the collection page, I loop through all products in a collection and use properties of the product object, such as its URL, images and price.',
              ),
              image('caseeri5', 'Liquid loop rendering product cards on a collection page'),
              text('Custom data can be accessed in a similar way.'),
              image('caseeri6', 'Product details on the storefront, filled with metafield values'),
              text(
                'Each product page has a details section that varies depending on the product type. In the code, I check whether the product tags contain “watches”, and only then is information about the glass displayed.',
              ),
              image('caseeri7', 'Conditional Liquid code showing watch details'),
            ],
          },
          {
            heading: 'Sections and schema',
            blocks: [
              text(
                'Within the “sections” folder of the theme, code is responsible for rendering a customisable section, thanks to its schema. The schema settings define the content type to be displayed, while blocks make it possible to create reusable content modules. In the “shop the look” example, the settings allow adding two custom images.',
              ),
              image('caseeri1', 'Schema settings of the “shop the look” section'),
              text(
                'Then two types of block are defined, one for each image. This gives the owner a free hand to add a number of products, depending on the image she chooses.',
              ),
              image('caseeri2', 'Image and product pickers of the “shop the look” section in the theme editor'),
              image('caseeri3', 'Block definitions in the schema next to the blocks in the theme editor'),
              text(
                'To display the content, markup is added above the schema, targeting the schema settings and its blocks. Thanks to the schema, the owner can change elements of the webshop and update it with new offers.',
              ),
              image('caseeri4', 'Markup rendering the schema settings and blocks'),
            ],
          },
        ],
      },
      {
        id: 'api-endpoints',
        title: 'API endpoints',
        groups: [
          {
            heading: 'Add to cart',
            blocks: [
              text(
                'The goal was to show an “Added to cart” popup, so users get feedback and can decide whether to continue shopping or go directly to the cart.',
              ),
              image('api1', 'Code adding a product to the cart through the Cart API'),
            ],
          },
          {
            heading: 'Cart page',
            blocks: [
              text(
                'Another goal was to make the cart page more dynamic, so content changes without reloading. When a user changes the quantity of an item or removes it, the content is updated automatically.',
              ),
              image('api2', 'Code updating cart quantities without a page reload'),
              image('api3', 'Code removing an item from the cart'),
            ],
          },
          {
            heading: 'Predictive search',
            blocks: [
              text(
                'The last feature is predictive search. It is considered good practice, as it saves customers time and guides them with alternative suggestions.',
              ),
              image('api4', 'Predictive search implementation'),
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'task-portal',
    name: 'Task Portal',
    role: 'Full Stack Developer',
    disciplines: [{ label: 'Full stack', kind: 'code' }],
    summary: 'A community portal for finding people who can help with small chores and errands, with its own database and user roles.',
    overview:
      'A task portal for a community to find people who can help with little chores and errands. It is a web application with its own database and three different types of users. Additional functions sit behind authorisation, such as adding and deleting tasks, and applying for a job.',
    tools: ['JavaScript', 'Node.js', 'Express', 'MS SQL', 'HTML', 'CSS'],
    cover: 'taskportal',
    coverAlt: 'Task Portal task list displayed on a laptop',
    links: [
      { label: 'Frontend code', href: 'https://github.com/mgradzka/Task-Portal-frontend', icon: 'ph:github-logo' },
      { label: 'Backend code', href: 'https://github.com/mgradzka/Task-Portal-backend', icon: 'ph:github-logo' },
    ],
    sections: [
      {
        id: 'er-diagram',
        title: 'ER diagram',
        groups: [
          {
            heading: 'Entity Relationship Diagram',
            blocks: [
              text(
                'The first step in the project is to create an Entity Relationship Diagram, which is needed to create the SQL database later. The goal is to define the entities and the relationships between them. Creating the ER diagram is an iterative process: it changes a couple of times during development and is adjusted to our needs.',
              ),
              text(
                'Our design choice is that there is no account without a profile: when an account is created, a profile is created automatically as well. Every account has a role, admin or member, with member as the default. An account can post a task, which has to be assigned to a category, indoor or outdoor. A task also has a status, to inform others whether it is still available or expired. As an extra feature, every account can apply for any task that is not their own.',
              ),
              image('erd', 'Entity Relationship Diagram of the Task Portal database'),
            ],
          },
        ],
      },
      {
        id: 'database',
        title: 'Database',
        groups: [
          {
            heading: 'SQL database',
            blocks: [
              text(
                'Based on the ER diagram, a SQL script is created with table definitions for all entities. Each table has its own primary key, except for the application table, which works as a lookup table between account and task. Each column has its own data type, and SQL constraints link the tables through foreign keys.',
              ),
              image('case-study1-sql', 'SQL script with table definitions'),
              text('When the tables are defined, the next step is to populate test data and verify the database.'),
              image('case-study1-sql2', 'SQL script inserting test data'),
              image('case-study1-sql3', 'SQL query joining all tables to verify the database'),
            ],
          },
        ],
      },
      {
        id: 'backend',
        title: 'Backend',
        groups: [
          {
            heading: 'Structure',
            blocks: [
              text(
                'The backend is written in Node.js with the Express framework, which handles routing among other things. The project follows a RESTful architecture: to interact with the database we use CRUD operations (create, read, update and delete) and their equivalent HTTP methods. Endpoints are defined to transfer data between client and server.',
              ),
              image('case-study1-backend1', 'List of the REST API endpoints and their HTTP methods'),
            ],
          },
          {
            heading: 'Authorisation and authentication',
            blocks: [
              text(
                'To access most functions of the portal, a user needs to be logged in. To authenticate them, the JSON Web Token is verified in authenticate.js, which is set in the request pipeline.',
              ),
              image('case-study1-backend2', 'Middleware verifying the JSON Web Token'),
              text(
                'An admin can perform actions that a regular user cannot. To check whether a user has permission, the admin.js and checkauthorisation.js middlewares are also set in the request pipeline.',
              ),
              image('case-study1-backend3', 'Middleware checking whether the account has the admin role'),
              image('case-study1-backend5', 'Delete route protected by the authentication and authorisation middlewares'),
            ],
          },
          {
            heading: 'Connecting with the database',
            blocks: [
              text(
                'The project uses classes, promises and asynchronous programming. To connect with the database, we create methods that query the required data and validate the result.',
              ),
              image('case-study1-backend4', 'Class method querying the database'),
            ],
          },
        ],
      },
      {
        id: 'frontend',
        title: 'Frontend',
        groups: [
          {
            heading: 'URL',
            blocks: [
              text(
                'To render content on the page, we check whether a certain word is included in the URL. Based on this, the right functions are called and new content is shown.',
              ),
              image('case-study1-frontend', 'Code choosing what to render based on the URL'),
            ],
          },
          {
            heading: 'Fetching the data',
            blocks: [
              text('We use the Fetch API to access the data. Markup for the data is created and inserted into the HTML.'),
              image('case-study1-backend7', 'Fetch request rendering a task into an edit form'),
            ],
          },
          {
            heading: 'JWT and session storage',
            blocks: [
              text(
                'To access certain parts of the application, for example the page where users see their own tasks, we check with the JSON Web Token whether they are logged in. The request is sent with the token in a header, and middleware in the backend checks it.',
              ),
              text(
                'The token is kept in session storage, which means that when users end a page session, they have to authenticate again to log in.',
              ),
              image('case-study1-backend6', 'Fetch options adding the token from session storage to the request header'),
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'plant-app',
    name: 'Plant App',
    role: 'Frontend Developer',
    disciplines: [{ label: 'React app', kind: 'code' }],
    summary: 'An ordering app for house plants, built to practise working with React hooks.',
    overview:
      'A project created to practise working with React hooks. It is an ordering app where users can choose which plants should be delivered to their home.',
    tools: ['React', 'Firebase', 'Styled Components', 'Bootstrap'],
    cover: 'botanical-mockup1',
    coverAlt: 'Plant App home page displayed on a laptop',
    links: [
      { label: 'Live demo', href: 'https://botanical-app.netlify.app/', icon: 'ph:arrow-square-out' },
      { label: 'Source code', href: 'https://github.com/mgradzka/Botanical-app', icon: 'ph:github-logo' },
    ],
    sections: [
      {
        id: 'visuals',
        title: 'Visuals',
        groups: [
          {
            heading: 'Screenshots from the project',
            blocks: [
              image('botanical1', 'Plant App home page with a hero banner and plants'),
              image('botanical2', 'Plant list with prices, amount fields and add buttons'),
              image('botanical3', 'Cart modal with chosen plants and the total amount'),
              image('botanical4', 'Order form in the cart with field validation'),
              image('botanical5', 'Order confirmation message'),
            ],
          },
        ],
      },
    ],
  },
]

export const findCaseStudy = (slug: string) => caseStudies.find((item) => item.slug === slug)
