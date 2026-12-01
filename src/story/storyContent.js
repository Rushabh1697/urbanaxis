/**
 * All story text. Edit here; layout lives in chapters.jsx.
 *
 * Order matters: step 1 pairs with the first drawing stage in houseModel.js, and so on.
 * `id` is the address of the step (e.g. /#practice).
 * `nav` is which top bar link lights up while the step is on screen.
 *
 * Every block is optional. A step renders, in this order:
 * eyebrow, title, quoteBy, paragraphs, features, services, image, founders, action.
 *
 * Not written yet, add as a paragraph when you have them:
 *   - step 1: the studio's founding story
 *   - step 6: the studio's intended impact
 */
export const STORY = [
  {
    id: 'narrative',
    nav: 'narrative',
    stage: 'The plot',
    theme: 'The idea',
    eyebrow: 'The Narrative',
    title: '“The spatial quality of a room is its most profound conversation with the human spirit.”',
    titleItalic: true,
    paragraphs: [
      'In an era of relentless visual noise and disposable trends, URBANAXIS STUDIO crafts an architecture of deliberate stillness. We seek permanence over novelty, raw authenticity over surface veneer, and volumetric silence over ornamental clutter.',
    ],
    features: [
      {
        title: 'The Resonance of Void',
        text: 'We treat unoccupied space not as empty leftover volume, but as the central protagonist of the experience. How air circulates, how shadows stretch along unadorned surfaces, and how room transitions decelerate human hurriedness.',
      },
    ],
  },
  {
    id: 'purpose',
    nav: 'narrative',
    stage: 'The foundation',
    theme: 'Our purpose',
    eyebrow: 'Atelier of Architecture',
    title: 'Creating spaces of quiet permanence, volumetric clarity, and enduring stillness.',
    paragraphs: [
      'Based across the Mumbai Metropolitan Region, URBANAXIS STUDIO crafts bespoke residential, institutional, and spatial environments rooted in climatic discipline and honest materiality.',
    ],
    features: [
      {
        title: 'Spatial Poetics for Contemporary Living',
        text: 'We believe in the resonance of architectural volume. Our studio is dedicated to the pursuit of spatial permanence—creating environments that bridge structural discipline with the quiet poetry of lived experience.',
      },
    ],
  },
  {
    id: 'approach',
    nav: 'narrative',
    stage: 'The structure',
    theme: 'Our approach',
    eyebrow: 'Studio Methodology',
    title: 'Disciplined execution from concept to sanction to site.',
    paragraphs: ['Architecture at the intersection of discipline and quietude.'],
    features: [
      {
        title: 'Material Permanence',
        text: 'Selecting authentic materials—exposed concrete, tactile lime plaster, solid timber, stone—that weather gracefully with age.',
      },
      {
        title: 'Tectonic Honesty',
        text: 'Materials must confess their true nature. Concrete retains the grain of formwork; lime plaster breathes with ambient moisture; brass acquires the patina of contact; and native stone stays anchored to the geologic memory of the site.',
      },
      {
        title: 'Regulatory Precision',
        text: 'Mastery over municipal sanctioning and Unified Development Control and Promotion Regulations (UDCPR) to protect the purity of the design.',
      },
    ],
  },
  {
    id: 'practice',
    nav: 'practice',
    stage: 'The rooms',
    theme: 'What we offer',
    eyebrow: 'Our Practice',
    title: 'Scope of Architecture',
    services: [
      {
        title: 'Residential Architecture',
        text: 'Bespoke private villas, weekend retreats, and multi-family residences tuned to natural cross-ventilation, climatic orientation, and quiet family sanctuary.',
      },
      {
        title: 'Commercial & Institutional',
        text: 'Workshops, boutique commercial highrises, and civic venues designed with functional clarity, enduring materials, and human scale.',
      },
      {
        title: 'UDCPR & Municipal Liaisoning',
        text: 'Deep expertise in Maharashtra Unified Development Control Regulations, municipal drafting, and sanctioning coordination across MMR, KDMC, and TMC.',
      },
      {
        title: 'Interior Architecture',
        text: 'Spatial reconfiguration, bespoke joinery, acoustic balance, and customized lighting plans that harmonize seamlessly with the building envelope.',
      },
    ],
    image: { src: '/images/banglore-main.jpg', alt: 'URBANAXIS Studio Architectural Space' },
    action: 'Inquire About a Project',
  },
  {
    id: 'about',
    nav: 'about',
    stage: 'The details',
    theme: 'Our craft and team',
    eyebrow: 'Leadership & Principles',
    title: 'About Us',
    features: [
      {
        title: 'Volumetric Intent',
        text: 'Every void is considered as intentionally as the solid envelope. We sculpt natural air currents and sunlight to create spaces that breathe.',
      },
      {
        title: 'Sculpted Light',
        text: 'Sunlight is our primary structural material. By choreographing deep-set reveals, clerestory slits, and rhythmic louvers, daylight animates the interior from dawn to twilight without generating thermal discomfort.',
      },
    ],
    founders: [
      {
        name: 'Viren Makwana',
        role: 'Principal Architect',
        photo: '/images/virenmakwana.jpeg',
        bio: 'An architecturally driven professional with refined expertise across residential and institutional typologies. Dedicated to meticulous spatial proportion, comprehensive construction documentation, and rigorous consultant synchronization. Adept at navigating intricate compliance frameworks to guarantee effortless translation from initial sketch to enduring built form.',
        facts: [
          { label: 'Core Focus', text: 'Residential Master Planning, Volumetric Composition & Site Execution.' },
          { label: 'Philosophy', text: 'Order, material restraint, and enduring spatial permanence.' },
        ],
      },
      {
        name: 'Sameer Pashte',
        role: 'Principal Architect',
        photo: '/images/sameer-pashte.jpg',
        bio: 'Architecture graduate from Lokmanya Tilak Institute of Architecture and Design Studies. Combines deep technical proficiency in municipal sanction drawings and UDCPR guidelines with contemporary spatial visualization. Focused on housing, urban workshops, and crafting buildings with tactile permanence.',
        facts: [
          { label: 'Education & Practice', text: 'B.Arch, LTADS Navi Mumbai. Background in drafting, municipal liaisoning, and UDCPR compliance.' },
          { label: 'Location', text: 'Mumbai Metropolitan Region & Thane, Maharashtra.' },
        ],
        toolsLabel: 'Disciplines & Technical Tools',
        tools: ['AutoCAD', 'SketchUp', 'Lumion', 'Enscape', 'UDCPR Liaisoning', '3D Computational Modeling'],
      },
    ],
  },
  {
    id: 'impact',
    nav: 'about',
    stage: 'The completed house',
    theme: 'Our impact',
    title: '“True luxury in contemporary architecture is not excess of finish, but the presence of proportion, stillness, and enduring daylight.”',
    titleItalic: true,
    quoteBy: 'URBANAXIS Studio Manifesto',
    action: 'Initiate Consultation',
  },
];
