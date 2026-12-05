export const STUDIO_IMAGES = {
  // Website Editorial Photography (100% exclusive to sections below the scroll film)
  space: '/src/assets/images/studio_space_arch_1796021703043.jpg',
  object: '/src/assets/images/studio_object_craft_1796021704179.jpg',
  textile: '/src/assets/images/studio_textile_loom_1796021705848.jpg',
  art: '/src/assets/images/studio_art_canvas_1796021706765.jpg',
  living: '/src/assets/images/studio_living_greenhouse_1796021707722.jpg',
  openStudio: '/src/assets/images/open_studio_atelier_1796021708489.jpg',
  vizPavilion: '/src/assets/images/site_viz_pavilion_1796027258661.jpg',
  makingAtelier: '/src/assets/images/site_making_atelier_1796027259429.jpg',
  archiveTerracottaBrick: '/src/assets/images/archive_terracotta_brick_1796349336976.jpg',
  archiveVitreousMural: '/src/assets/images/archive_vitreous_mural_1796349339055.jpg',

  // Opening Scroll Experience Plates (100% exclusive to the 8-room scroll tour)
  cinemaThreshold: '/src/assets/images/cinema_01_threshold_1796023616742.jpg',
  cinemaAtrium: '/src/assets/images/cinema_02_atrium_alive_1796023618673.jpg',
  filmSpaceWalk: '/src/assets/images/film_03_space_walk_1796025313350.jpg',
  filmObjectWalk: '/src/assets/images/film_04_object_walk_1796027254791.jpg',
  filmTextileWalk: '/src/assets/images/film_05_textile_walk_1796027256407.jpg',
  filmArtWalk: '/src/assets/images/film_06_art_walk_1796027258474.jpg',
  filmLivingWalk: '/src/assets/images/film_07_living_walk_1796025317818.jpg',
  cinemaUniverse: '/src/assets/images/cinema_08_universe_aerial_1796023619922.jpg',
} as const;

export interface FilmRoomSwatch {
  name: string;
  hex: string;
}

export interface FilmSceneMeta {
  index: number;
  code: string;
  label: string;
  eyebrow: string;
  headline: string;
  subline: string;
  range: [number, number];
  accent: string;
  spatialNote: string;
  distanceMeters: string;
  plate: string;
  /** Subtle directional glide target ('in' = steady forward glide, 'out' = wide overlook pull) */
  glideMode: 'in' | 'out';
  /** Architectural doorway inset rect (%) where the next room portal opens cleanly */
  doorwayInset: [number, number, number, number]; // [top, right, bottom, left]
  /** Scroll-exclusive architectural room telemetry & material specimen notes */
  lightSpec: string;
  activeCraft: string;
  craftDetail: string;
  swatches: FilmRoomSwatch[];
}

export const FILM_SCENES: FilmSceneMeta[] = [
  {
    index: 0,
    code: '01',
    label: 'The Threshold',
    eyebrow: 'Enter The Open Studio',
    headline: 'The Open Studio',
    subline: 'Every extraordinary creation begins with a thought.',
    range: [0.0, 0.125],
    accent: '#D4B47A',
    spatialNote: 'Arrival Monolith · Axis Entry',
    distanceMeters: '00.0 m',
    plate: STUDIO_IMAGES.cinemaThreshold,
    glideMode: 'in',
    doorwayInset: [16, 36, 12, 36],
    lightSpec: 'Collimated Warm Aperture · 3,200 K',
    activeCraft: 'Spatial Orientation & Silence',
    craftDetail: 'Board-formed basalt entry hall calibrating the eye before entering the central sunlit atrium.',
    swatches: [
      { name: 'Charred Basalt', hex: '#2B2825' },
      { name: 'Honed Limestone', hex: '#C7BFB1' },
      { name: 'Aged Brass', hex: '#C9A875' },
    ],
  },
  {
    index: 1,
    code: '02',
    label: 'Central Atrium',
    eyebrow: 'Architecture in Motion',
    headline: "We don't just imagine things.",
    subline: 'We give them form.',
    range: [0.125, 0.25],
    accent: '#C9A875',
    spatialNote: 'Travertine Atrium · Gallery Spine',
    distanceMeters: '14.5 m',
    plate: STUDIO_IMAGES.cinemaAtrium,
    glideMode: 'in',
    doorwayInset: [18, 34, 14, 34],
    lightSpec: 'Zenithal Sawtooth Skylight · 5,200 K',
    activeCraft: 'Cross-Disciplinary Critique',
    craftDetail: 'A double-height limestone spine connecting five open doors across architecture, craft, fiber, art, and botany.',
    swatches: [
      { name: 'Roman Travertine', hex: '#DDD3C3' },
      { name: 'Quarter-Sawn Oak', hex: '#9E7B56' },
      { name: 'Raw Plaster', hex: '#EAE5DC' },
    ],
  },
  {
    index: 2,
    code: '03',
    label: 'Space Studio',
    eyebrow: 'Room 01 — Space',
    headline: 'Designing the environments in which life happens.',
    subline: 'From basswood scale models to full-scale spatial architecture.',
    range: [0.25, 0.375],
    accent: '#C5A059',
    spatialNote: 'Architectural Model Hall → Brass Doorway',
    distanceMeters: '29.0 m',
    plate: STUDIO_IMAGES.filmSpaceWalk,
    glideMode: 'in',
    doorwayInset: [22, 38, 18, 38],
    lightSpec: 'Directional Equinox Daylight · 4,800 K',
    activeCraft: '1:25 Timber Section Modelling',
    craftDetail: 'Daylight louvers, acoustic massing studies, and structural joinery tested in physical relief before construction.',
    swatches: [
      { name: 'Basswood Sheet', hex: '#DEC8A4' },
      { name: 'Brushed Brass', hex: '#B69156' },
      { name: 'Board Concrete', hex: '#8F8A82' },
    ],
  },
  {
    index: 3,
    code: '04',
    label: 'Object Studio',
    eyebrow: 'Room 02 — Object',
    headline: 'Turning ideas into things you can touch.',
    subline: 'Precision CNC fabrication, solid brass, walnut, and tactile craft.',
    range: [0.375, 0.5],
    accent: '#C97B4B',
    spatialNote: 'Fabrication Floor → Oak Archway',
    distanceMeters: '44.0 m',
    plate: STUDIO_IMAGES.filmObjectWalk,
    glideMode: 'in',
    doorwayInset: [24, 38, 22, 38],
    lightSpec: 'North Truss Skylight + Task Brass · 4,100 K',
    activeCraft: '5-Axis Brass & Walnut Turning',
    craftDetail: 'Solid billet vessels, furniture prototypes, and terracotta maquettes milled and hand-finished side by side.',
    swatches: [
      { name: 'C360 Billet Brass', hex: '#C8A458' },
      { name: 'Kiln Walnut', hex: '#5D402C' },
      { name: 'Raw Terracotta', hex: '#B46444' },
    ],
  },
  {
    index: 4,
    code: '05',
    label: 'Textile & Wear',
    eyebrow: 'Room 03 — Textile & Wear',
    headline: 'Expression, shaped by material.',
    subline: 'Hand-loomed yarns unfolding into sculptural garments and surfaces.',
    range: [0.5, 0.625],
    accent: '#7CA3CC',
    spatialNote: 'Indigo Loom Loft → Limestone Arch',
    distanceMeters: '59.5 m',
    plate: STUDIO_IMAGES.filmTextileWalk,
    glideMode: 'in',
    doorwayInset: [24, 37, 20, 37],
    lightSpec: 'Diffused Courtyard Bounce · 5,400 K',
    activeCraft: '8-Shaft Weaving & Draping',
    craftDetail: 'Belgian flax warped on timber looms, dipped in fermented indigo vats, and pleated directly on the form.',
    swatches: [
      { name: '12-Dip Indigo', hex: '#23446B' },
      { name: 'Unbleached Flax', hex: '#D7CFC2' },
      { name: 'Oiled Oak Loom', hex: '#8E6743' },
    ],
  },
  {
    index: 5,
    code: '06',
    label: 'Art Studio',
    eyebrow: 'Room 04 — Art',
    headline: 'Not everything needs an explanation.',
    subline: 'Some things need expression.',
    range: [0.625, 0.75],
    accent: '#D9734E',
    spatialNote: 'North-Light Hall → Conservatory Portal',
    distanceMeters: '75.0 m',
    plate: STUDIO_IMAGES.filmArtWalk,
    glideMode: 'in',
    doorwayInset: [23, 41, 28, 41],
    lightSpec: 'High Clerestory North Light · 6,000 K',
    activeCraft: 'Mineral Pigment & Gypsum Relief',
    craftDetail: 'Monumental unstretched linen canvases and hand-carved plaster walls framing the threshold into the living conservatory.',
    swatches: [
      { name: 'Burnt Sienna', hex: '#9E472A' },
      { name: 'Raw Ultramarine', hex: '#1D438A' },
      { name: 'Cast Gypsum', hex: '#EFECE6' },
    ],
  },
  {
    index: 6,
    code: '07',
    label: 'Living Systems',
    eyebrow: 'Room 05 — Living Systems',
    headline: 'Bringing nature back into the spaces we create.',
    subline: 'Vertical gardens, biophilic architecture, and living canopies.',
    range: [0.75, 0.875],
    accent: '#78BA97',
    spatialNote: 'Botanical Conservatory → Mezzanine Ascent',
    distanceMeters: '91.5 m',
    plate: STUDIO_IMAGES.filmLivingWalk,
    glideMode: 'in',
    doorwayInset: [18, 34, 16, 34],
    lightSpec: 'Filtered Canopy Glazing · 5,800 K',
    activeCraft: 'Passive Microclimate Ecology',
    craftDetail: 'Cantilevered concrete planters, native ferns, and self-cooling terracotta walls integrated into the building section.',
    swatches: [
      { name: 'Canopy Fern', hex: '#3D6E52' },
      { name: 'Weathered Steel', hex: '#393E3B' },
      { name: 'Porous Clay', hex: '#A76A4E' },
    ],
  },
  {
    index: 7,
    code: '08',
    label: 'The Universe',
    eyebrow: 'Five Disciplines · One Roof',
    headline: 'Five disciplines. One world of possibilities.',
    subline: 'Welcome to The Open Studio.',
    range: [0.875, 1.0],
    accent: '#D4B47A',
    spatialNote: 'Mezzanine Overlook · Complete Floor',
    distanceMeters: '108.0 m',
    plate: STUDIO_IMAGES.cinemaUniverse,
    glideMode: 'out',
    doorwayInset: [0, 0, 0, 0],
    lightSpec: 'Full Golden-Hour Pavilion Panorama',
    activeCraft: 'One Connected Design Laboratory',
    craftDetail: 'Every doorway links back to the central floor—where architecture, object, textile, art, and ecology inform one another.',
    swatches: [
      { name: 'Warm Ivory', hex: '#F7F4EE' },
      { name: 'Studio Brass', hex: '#C5A059' },
      { name: 'Deep Charcoal', hex: '#1A1816' },
    ],
  },
];

export interface IdeaExplorerDiscipline {
  id: 'architecture' | 'fashion' | 'objects' | 'art' | 'nature';
  label: string;
  studioName: string;
  headline: string;
  description: string;
  accent: string;
  surfaceBg: string;
  materials: string[];
  recommendedPath: string;
  image: string;
}

export const IDEA_EXPLORER_ITEMS: IdeaExplorerDiscipline[] = [
  {
    id: 'architecture',
    label: 'Architecture',
    studioName: 'Space Studio',
    headline: 'Shape light, mass, and the choreography of rooms.',
    description:
      'Start with charcoal section studies and 1:50 basswood models, then test daylight, acoustics, and structural joinery in real scale.',
    accent: '#B69156',
    surfaceBg: '#EFEAE0',
    materials: ['Honed Travertine', 'Board-Formed Concrete', 'Quarter-Sawn Oak'],
    recommendedPath: 'Architectural Model Making & Spatial Lighting Intensive',
    image: STUDIO_IMAGES.space,
  },
  {
    id: 'objects',
    label: 'Objects',
    studioName: 'Object Studio',
    headline: 'Turn raw blocks of brass, timber, and clay into enduring tools.',
    description:
      'Move effortlessly between parametric CAD modelling, 5-axis CNC milling, ceramic slip-casting, and hand-finishing on our making floor.',
    accent: '#8F4D2B',
    surfaceBg: '#EFE7E0',
    materials: ['Brushed C360 Brass', 'Kiln-Dried Walnut', 'Iron-Rich Terracotta'],
    recommendedPath: 'From Sketch to Milled Brass — Industrial Prototyping Lab',
    image: STUDIO_IMAGES.object,
  },
  {
    id: 'fashion',
    label: 'Fashion',
    studioName: 'Textile & Wear Studio',
    headline: 'Construct silhouettes that move like architecture on the body.',
    description:
      'Weave custom yardage on hand-looms, carve woodblocks for botanical indigo vats, and drape sculptural garments directly on the form.',
    accent: '#1E3A5F',
    surfaceBg: '#E7ECF1',
    materials: ['Raw Belgian Linen', 'Fermented Natural Indigo', 'Merino Felt'],
    recommendedPath: 'Sculptural Draping & Natural Indigo Block Printing',
    image: STUDIO_IMAGES.textile,
  },
  {
    id: 'art',
    label: 'Art',
    studioName: 'Art Studio',
    headline: 'Work beyond utility where pigment, line, light, and gesture lead.',
    description:
      'Explore monumental unstretched linen canvases, sketching and observational drawing, architectural mural art, translucent glass painting, illustration, and fine arts mentorship.',
    accent: '#9A3412',
    surfaceBg: '#F1E8E4',
    materials: ['Raw Flax Canvas', 'Burnt Sienna & Mineral Pigments', 'Stained Glass & Plaster'],
    recommendedPath: 'Fine Arts, Mural & Glass Painting Studio Intensive',
    image: STUDIO_IMAGES.art,
  },
  {
    id: 'nature',
    label: 'Nature',
    studioName: 'Living Systems Studio',
    headline: 'Design ecosystems that breathe, cool, and evolve with buildings.',
    description:
      'Integrate vertical hydroponic walls, passive microclimates, and urban forest terraces into residences, studios, and public interiors.',
    accent: '#1F4E3D',
    surfaceBg: '#E6EFEA',
    materials: ['Cast Porous Terracotta', 'Living Moss Substrate', 'Galvanized Steel'],
    recommendedPath: 'Biophilic Interiors & Living Wall Engineering',
    image: STUDIO_IMAGES.living,
  },
];

export interface StudioProject {
  title: string;
  year: string;
  location: string;
  summary: string;
  spec: string;
}

export interface StudioDefinition {
  id: 'space' | 'object' | 'textile' | 'art' | 'living';
  number: string;
  name: string;
  tagline: string;
  accent: string;
  description: string;
  philosophy: string;
  image: string;
  capabilities: string[];
  projects: StudioProject[];
}

export const FIVE_STUDIOS: StudioDefinition[] = [
  {
    id: 'space',
    number: '01',
    name: 'Space Studio',
    tagline: 'Designing the environments in which life happens.',
    accent: '#B69156',
    description:
      'Architecture, interior architecture, spatial installations, and masterplanning approached through physical model-making and poetic daylight calibration.',
    philosophy:
      'Every room is an instrument for light and quiet human ritual. Before a single beam is poured, we build it in timber, plaster, and 1:25 shadow studies.',
    image: STUDIO_IMAGES.space,
    capabilities: [
      'Experimental Architecture',
      'Interior Environments',
      'Physical Scale Modelling',
      'Landscape & Masterplanning',
      'Spatial Exhibitions',
    ],
    projects: [
      {
        title: 'Solstice Travertine Pavilion',
        year: '2026',
        location: 'Kyoto / Zurich',
        summary: 'A 420 m² gallery residence carved around a central oak-louvered light well.',
        spec: '420 m² · Travertine & White Oak',
      },
      {
        title: 'Khora Acoustic Library',
        year: '2025',
        location: 'Copenhagen',
        summary: 'Board-formed concrete reading chambers tuned with fluted cedar acoustic baffles.',
        spec: '1,180 m² · Raw Concrete & Cedar',
      },
      {
        title: 'Monolith Courtyard House',
        year: '2025',
        location: 'Alibaug',
        summary: 'Passive-cooled limestone sanctuary woven around mature rain trees.',
        spec: '680 m² · Honed Limestone',
      },
    ],
  },
  {
    id: 'object',
    number: '02',
    name: 'Object Studio',
    tagline: 'Turning ideas into things you can touch.',
    accent: '#8F4D2B',
    description:
      'Industrial design, sculptural furniture, bespoke hardware, and limited-edition artifacts shaped through CNC machining, hand-turning, and material research.',
    philosophy:
      'We obsess over weight in the palm, the cooling rate of cast bronze, and how a joinery seam ages over thirty years of daily touch.',
    image: STUDIO_IMAGES.object,
    capabilities: [
      'Industrial Product Design',
      '5-Axis CNC & Brass Milling',
      'Sculptural Furniture',
      'Ceramic & Metal Casting',
      'Functional Prototyping',
    ],
    projects: [
      {
        title: 'Fluted C360 Brass Vessel Series',
        year: '2026',
        location: 'Edition of 24',
        summary: 'Solid billet brass vessels milled with acoustic-inspired radial flutes and waxed by hand.',
        spec: '4.2 kg · Milled Solid Brass',
      },
      {
        title: 'Cantilever Reading Luminaire',
        year: '2025',
        location: 'Permanent Collection',
        summary: 'Counterbalanced walnut and blackened steel desk lamp with optical glass diffuser.',
        spec: '620 mm · Walnut & Optical Glass',
      },
      {
        title: 'Tactile Espresso Ritual Set',
        year: '2025',
        location: 'Studio Edition',
        summary: 'Slip-cast stoneware cups nested into a precision laser-cut travertine serving tray.',
        spec: '6-Piece · Unglazed Stoneware',
      },
    ],
  },
  {
    id: 'textile',
    number: '03',
    name: 'Textile & Wear Studio',
    tagline: 'Expression, shaped by material.',
    accent: '#1E3A5F',
    description:
      'Experimental apparel, hand-woven architectural textiles, woodblock printing, and sculptural garment construction rooted in natural fibers and botanical dyes.',
    philosophy:
      'Cloth is the closest architecture we inhabit. By starting at the single warp thread, we invent garments and spatial drapery that hold structure without stiffness.',
    image: STUDIO_IMAGES.textile,
    capabilities: [
      'Hand-Loom Textile Weaving',
      'Sculptural Garment Draping',
      'Woodblock & Resist Printing',
      'Natural Botanical Dyeing',
      'Acoustic Architectural Drapery',
    ],
    projects: [
      {
        title: 'Indigo Pleated Atelier Coat',
        year: '2026',
        location: 'Capsule 04',
        summary: 'Zero-waste origami pleated outer coat cut from 380 gsm Belgian flax and twelve-dip indigo.',
        spec: '380 gsm Linen · Natural Indigo',
      },
      {
        title: 'Suspended Acoustic Tapestries',
        year: '2025',
        location: 'Oslo Concert Foyer',
        summary: 'Double-weave raw wool architectural panels dampening reverberation by 42%.',
        spec: '8.5 m × 3.2 m · Raw Wool',
      },
      {
        title: 'Carved Teak Block Archive',
        year: '2025',
        location: 'Research Series',
        summary: 'Forty-eight geometric botanical relief blocks cut in reclaimed teak for small-batch editions.',
        spec: '48 Blocks · Reclaimed Teak',
      },
    ],
  },
  {
    id: 'art',
    number: '04',
    name: 'Art Studio',
    tagline: 'Not everything needs an explanation. Some things need expression.',
    accent: '#9A3412',
    description:
      'A dedicated fine arts and visual expression sanctuary spanning painting, observational sketching, editorial illustration, site-specific mural art, translucent glass painting, cast plaster reliefs, and structured mentorship for aspiring artists and design students.',
    philosophy:
      'Within a multidisciplinary design laboratory, pure fine art keeps every other discipline honest—training the eye to observe light, proportion, texture, and emotion before any tool or screen intervenes.',
    image: STUDIO_IMAGES.art,
    capabilities: [
      'Fine Arts & Canvas Painting',
      'Observational Sketching',
      'Illustration & Visual Design',
      'Site-Specific Mural Art',
      'Glass Painting & Light Craft',
      'Cast Plaster Reliefs',
      'NID · UID · NIFT · CEPT Mentorship',
    ],
    projects: [
      {
        title: 'Ochre & Ultramarine Study IX',
        year: '2026',
        location: 'Studio Exhibition',
        summary: 'Unstretched 3.4-meter raw linen diptych built with marble dust, burnt sienna, and hand-mulled ultramarine pigment.',
        spec: '340 × 260 cm · Mineral Pigment',
      },
      {
        title: 'Luminous Glass & Light Panels',
        year: '2026',
        location: 'Conservatory Glazing',
        summary: 'Hand-painted architectural glass panels layering translucent mineral glazes that shift wall reflections from morning to dusk.',
        spec: '6 Panels · Vitreous Glass Paint',
      },
      {
        title: 'Courtyard Narrative Mural Series',
        year: '2025',
        location: 'Ahmedabad Atelier',
        summary: 'Large-format hand-drawn line and earth-pigment wall mural weaving architectural geometry with expressive human gesture.',
        spec: '7.2 × 3.4 m · Lime Wash & Pigment',
      },
      {
        title: 'Botanical Charcoal & Portfolio Plates',
        year: '2025',
        location: 'Mentorship Archive',
        summary: 'Eighteen willow-charcoal observational drawings and ink illustrations created during fine arts and entrance studio sessions.',
        spec: '18 Plates · Cotton Rag Paper',
      },
    ],
  },
  {
    id: 'living',
    number: '05',
    name: 'Living Systems Studio',
    tagline: 'Bringing nature back into the spaces we create.',
    accent: '#1F4E3D',
    description:
      'Biophilic architectural interiors, engineered vertical gardens, indoor micro-forests, edible urban landscapes, and regenerative material ecologies.',
    philosophy:
      'Plants are not post-construction decoration. We engineer sunlight, airflow, soil volume, and irrigation directly into the architectural section.',
    image: STUDIO_IMAGES.living,
    capabilities: [
      'Vertical Living Architecture',
      'Biophilic Workplace Design',
      'Architectural Conservatories',
      'Urban Farming Systems',
      'Passive Microclimate Ecology',
    ],
    projects: [
      {
        title: 'Terraced Conservatory Headquarters',
        year: '2026',
        location: 'Singapore / Bengaluru',
        summary: 'Cantilevered concrete planters weaving 1,400 native ferns and olive canopies across three floors.',
        spec: '1,400 Species Units · Passive Mist',
      },
      {
        title: 'Mycelium & Moss Acoustic Wall',
        year: '2025',
        location: 'Design Biennale',
        summary: 'Self-irrigating porous terracotta tiles colonized with living bryophytes for natural air purification.',
        spec: '38 m² · Living Terracotta',
      },
      {
        title: 'Rooftop Culinary Canopy',
        year: '2025',
        location: 'Studio Terrace',
        summary: 'Closed-loop rainwater-fed culinary herb garden supplying the studio kitchen year-round.',
        spec: '240 m² · Closed-Loop Hydro',
      },
    ],
  },
];

export interface MakingStation {
  id: string;
  name: string;
  zone: string;
  equipment: string;
  materials: string;
  description: string;
  position: [number, number, number];
  cameraOffset: [number, number, number];
  color: string;
}

export const MAKING_FLOOR_STATIONS: MakingStation[] = [
  {
    id: 'cnc',
    name: '5-Axis CNC Mill',
    zone: 'Bay 01 · Subtractive Fabrication',
    equipment: 'Precision 5-Axis Gantry Router & Indexing Rotary Bed',
    materials: 'Hardwood, C360 Brass, Aluminum, Architectural Foam',
    description:
      'Carves complex doubly-curved architectural shells, furniture joinery, and solid billet brass vessels directly from parametric NURBS surfaces.',
    position: [-4.2, 0, -2.5],
    cameraOffset: [-1.5, 3.6, 3.8],
    color: '#B69156',
  },
  {
    id: 'print',
    name: '3D Print & Clay Extrusion',
    zone: 'Bay 02 · Additive Prototyping',
    equipment: 'Large-Format Ceramic Extruder + SLA Resin Precision Array',
    materials: 'Porcelain Clay, Bio-Resins, Matte Nylon, Carbon Filament',
    description:
      'Produces iterative scale architectural massing models overnight alongside full-height extruded ceramic vessels and lighting diffusers.',
    position: [0, 0, -3.2],
    cameraOffset: [0, 3.2, 3.8],
    color: '#A8613B',
  },
  {
    id: 'laser',
    name: 'Laser Cutting Table',
    zone: 'Bay 03 · Sheet Precision',
    equipment: '150W Large-Bed CO2 Optical Cutter & Etcher',
    materials: 'Basswood, Walnut Veneer, Wool Felt, Acrylic, Rag Board',
    description:
      'Slices razor-crisp architectural contour topographies, textile stencil patterns, and intricate marquetry inlays within 0.05 mm tolerance.',
    position: [4.2, 0, -2.5],
    cameraOffset: [1.6, 3.5, 3.8],
    color: '#8C6A4A',
  },
  {
    id: 'sculpt',
    name: 'Sculpting & Casting Bench',
    zone: 'Bay 04 · Tactile Craft',
    equipment: 'Plaster Casting Tables, Kiln & Hand-Carving Armatures',
    materials: 'Hydrocal Plaster, Terracotta, Raw Wax, Mineral Pigments',
    description:
      'A dedicated wet workshop for hand-sculpted maquettes, silicone mold-making, architectural relief tiles, and tactile surface studies.',
    position: [-4.0, 0, 2.6],
    cameraOffset: [-1.8, 3.2, 6.8],
    color: '#9A3412',
  },
  {
    id: 'loom',
    name: 'Textile Loom & Dye Bar',
    zone: 'Bay 05 · Fiber & Wear',
    equipment: '8-Shaft Timber Floor Looms & Natural Indigo Vats',
    materials: 'Belgian Linen, Raw Silk, Merino Wool, Organic Cotton',
    description:
      'Where warp tension, hand-carved printing blocks, and sculptural pattern-draping transform raw natural yarns into architectural garments.',
    position: [0, 0, 2.9],
    cameraOffset: [0, 3.4, 7.6],
    color: '#1E3A5F',
  },
  {
    id: 'greenhouse',
    name: 'Botanical Lab & Conservatory',
    zone: 'Bay 06 · Living Systems',
    equipment: 'Microclimate Propagation Benches & Vertical Wall Rigs',
    materials: 'Native Ferns, Porous Clay Modules, Hydro-Substrates',
    description:
      'A glass-roofed testing ground for living walls, biophilic architectural mockups, and light-response studies across living botanical species.',
    position: [4.2, 0, 2.6],
    cameraOffset: [2.2, 3.5, 6.8],
    color: '#1F4E3D',
  },
];

export interface MaterialSpecimen {
  id: 'wood' | 'metal' | 'concrete' | 'glass' | 'fabric' | 'clay' | 'paper';
  name: string;
  origin: string;
  density: string;
  finish: string;
  studioUse: string;
  notes: string;
  swatchHex: string;
}

export const MATERIAL_SPECIMENS: MaterialSpecimen[] = [
  {
    id: 'wood',
    name: 'Kiln-Dried Walnut',
    origin: 'Quarter-Sawn Hardwood',
    density: '640 kg/m³',
    finish: 'Hand-Rubbed Linseed Oil',
    studioUse: 'Space & Object',
    notes: 'Warm chocolate grain milled with crisp architectural chamfers that deepen to amber under raking studio daylight.',
    swatchHex: '#6E4F35',
  },
  {
    id: 'metal',
    name: 'Brushed C360 Brass',
    origin: 'Solid Architectural Billet',
    density: '8,490 kg/m³',
    finish: 'Orbital Micro-Brushed',
    studioUse: 'Object & Architecture',
    notes: 'Anisotropic satin sheen with substantial thermal weight; left unlacquered to record human touch over decades.',
    swatchHex: '#C5A059',
  },
  {
    id: 'concrete',
    name: 'Board-Formed Concrete',
    origin: 'White Portland + Limestone Aggregate',
    density: '2,380 kg/m³',
    finish: 'Cedar Shuttering Imprint',
    studioUse: 'Space & Living Systems',
    notes: 'Monolithic thermal mass carrying the delicate negative grain of timber planks and calibrated formwork tie points.',
    swatchHex: '#9C968D',
  },
  {
    id: 'glass',
    name: 'Fluted Optical Glass',
    origin: 'Low-Iron Borosilicate',
    density: '2,230 kg/m³',
    finish: 'Cast Ribbed Refraction',
    studioUse: 'Space & Lighting',
    notes: 'Softens direct glare into luminous architectural bands while preserving crisp vertical refraction across rooms.',
    swatchHex: '#D9E4E5',
  },
  {
    id: 'fabric',
    name: 'Indigo Woven Linen',
    origin: '380 gsm Belgian Flax',
    density: '380 g/m²',
    finish: '12-Dip Botanical Indigo Vat',
    studioUse: 'Textile & Wear',
    notes: 'Heavy plain-weave drapery with luminous chalky undertones, structured drape, and acoustic warmth.',
    swatchHex: '#1E3A5F',
  },
  {
    id: 'clay',
    name: 'Unglazed Terracotta',
    origin: 'High-Iron Stoneware Clay',
    density: '1,920 kg/m³',
    finish: 'Raw Grog / 1,180°C Fired',
    studioUse: 'Object & Living Systems',
    notes: 'Breathable mineral ceramic suited equally to hand-thrown vessels, sculpted wall reliefs, and self-cooling living planters.',
    swatchHex: '#B36A4C',
  },
  {
    id: 'paper',
    name: 'Cotton Rag Board',
    origin: '600 gsm Archival Mould-Made',
    density: '600 g/m²',
    finish: 'Cold-Pressed Deckle Edge',
    studioUse: 'Art & Spatial Models',
    notes: 'Luminous tactile tooth for charcoal studies, folded origami architectural prototypes, and museum exhibition plates.',
    swatchHex: '#EDE7DC',
  },
];

export interface LearnProgramme {
  id: string;
  category: string;
  title: string;
  duration: string;
  format: string;
  summary: string;
  outcome: string;
}

export const LEARN_PROGRAMMES: LearnProgramme[] = [
  {
    id: 'workshops',
    category: 'Workshops',
    title: 'Weekend Material Intensives',
    duration: '2 Days · Small Cohort (10)',
    format: 'Hands-On Fabrication',
    summary:
      'Dive directly into brass turning, architectural model building, natural indigo dyeing, or plaster relief casting alongside resident studio leads.',
    outcome: 'Leave with a finished physical artifact and material process book.',
  },
  {
    id: 'camps',
    category: 'Creative Camps',
    title: 'Multidisciplinary Making Residencies',
    duration: '5 Days · Studio Immersion',
    format: 'Cross-Studio Lab',
    summary:
      'Move across all five studios at The Open Studio in a single week—connecting spatial drawing, CNC fabrication, textile manipulation, and living systems.',
    outcome: 'Produce a cohesive cross-disciplinary exhibition piece.',
  },
  {
    id: 'courses',
    category: 'Short Courses',
    title: 'Architectural & Industrial Foundations',
    duration: '6 Weeks · Evening & Saturday',
    format: 'Project-Based Studio',
    summary:
      'Rigorous evening modules covering Rhino/Blender 3D modelling, physical prototyping, architectural lighting, and garment construction.',
    outcome: 'Build portfolio-grade physical and digital documentation.',
  },
  {
    id: 'professional',
    category: 'Professional Learning',
    title: 'Executive & Studio Practice Labs',
    duration: '3–4 Days · Custom Cohort',
    format: 'Applied Design Research',
    summary:
      'Designed for practicing architects, industrial designers, and creative teams expanding into 3D visualisation, biophilic systems, or digital fabrication.',
    outcome: 'Production workflows and bespoke material libraries.',
  },
  {
    id: 'pathfinder',
    category: 'Pathfinder Programme',
    title: 'Pathfinder Career-Clarity Residency',
    duration: '4 Weeks · Guided Exploration',
    format: 'Portfolio & Direction',
    summary:
      'Our flagship exploratory programme for emerging thinkers deciding where their creative instincts belong—testing Space, Object, Textile, Art, and Ecology before committing to a degree or practice.',
    outcome: 'Personal creative compass, mentor review, and curated portfolio.',
  },
  {
    id: 'mentorship',
    category: 'Fine Arts & Mentorship',
    title: 'Fine Arts & Design Entrance Mentorship (NID · UID · NIFT · CEPT)',
    duration: 'Flexible · Portfolio & Studio Critiques',
    format: 'Faculty-Led Fine Arts & Design Prep',
    summary:
      'Work directly with practicing fine artists and design educators across observational sketching, painting, illustration, mural art, glass painting, and visual storytelling—whether refining an independent art practice or preparing for NID, UID, NIFT, and CEPT entrance examinations.',
    outcome: 'Disciplined drawing fluency, original creative portfolio, and exhibition readiness.',
  },
];

export interface ArtPracticeDiscipline {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  mediums: string;
  sessionOutcome: string;
}

export const ART_STUDIO_PRACTICES: ArtPracticeDiscipline[] = [
  {
    id: 'painting-sketching',
    code: '01',
    title: 'Painting & Sketching',
    subtitle: 'Observation, Gesture & Pigment',
    description:
      'Build lasting visual fluency from the ground up—moving from live charcoal and graphite sketching through acrylic impasto, mineral earth oils, and expressive colour-temperature studies on raw linen and heavyweight rag paper.',
    mediums: 'Willow Charcoal · Graphite · Mineral Oils · Acrylics · Raw Flax Linen',
    sessionOutcome: 'Master proportion, shadow structure, brushwork rhythm, and personal chromatic voice.',
  },
  {
    id: 'mural-art',
    code: '02',
    title: 'Mural Art & Spatial Narratives',
    subtitle: 'Architecture as Canvas',
    description:
      'Translate small studio sketches to full architectural scale. Explore grid projection, surface preparation on lime plaster and brick, and bold site-specific compositions that shift how people inhabit a room.',
    mediums: 'Mineral Lime Wash · Exterior Acrylics · Earth Oxides · Masonry & Plaster',
    sessionOutcome: 'Design and execute cohesive large-scale wall artworks rooted in architectural proportion.',
  },
  {
    id: 'glass-painting',
    code: '03',
    title: 'Glass Painting & Light Craft',
    subtitle: 'Translucent Colour & Refraction',
    description:
      'Paint with light itself using transparent vitreous pigments, relief outliners, and layered colour washes on architectural glass—turning daylight windows, screens, and decorative panels into shifting chromatic instruments.',
    mediums: 'Vitreous Glass Pigments · Relief Lead Liners · Low-Iron Architectural Glass',
    sessionOutcome: 'Produce luminous glass artworks calibrated to natural daylight and interior shadow play.',
  },
  {
    id: 'illustration-visual',
    code: '04',
    title: 'Illustration & Visual Design',
    subtitle: 'Storytelling & Graphic Composition',
    description:
      'Bridge hand-drawn craft with contemporary visual communication—developing editorial illustrations, narrative zines, typographic posters, and cohesive visual systems where human line work meets sharp design thinking.',
    mediums: 'Archival Ink · Gouache · Mixed Media · Digital Composition',
    sessionOutcome: 'Craft distinct visual stories, editorial plates, and expressive graphic identities.',
  },
  {
    id: 'art-education',
    code: '05',
    title: 'Art Education & Design Mentorship',
    subtitle: 'NID · UID · NIFT · CEPT Preparation',
    description:
      'Structured creative mentorship led by experienced fine arts faculty for aspiring designers and young makers—combining rapid ideation sketching, perspective mastery, material exploration, and authentic portfolio curation.',
    mediums: 'Sketchbooks · Mixed-Media Studies · Portfolio Monographs · Critique Sessions',
    sessionOutcome: 'Develop original design thinking and a standout portfolio for leading design institutes.',
  },
];

export interface TeamMemberProfile {
  id: string;
  index: string;
  name: string;
  role: string;
  credentials: string;
  portrait: string;
  highlightQuote: string;
  paragraphs: string[];
  expertise: string[];
}

export const ABOUT_TEAM_MEMBERS: TeamMemberProfile[] = [
  {
    id: 'jayesh-joshi',
    index: '01',
    name: 'Jayesh Joshi',
    role: 'Visual Artist · Fine Arts Educator · Creative Professional',
    credentials: 'Ahmedabad · BFA, Hemchandracharya North Gujarat University (2020)',
    portrait: '/assets/aistudio/image_34826386.png',
    highlightQuote:
      'A creative journey rooted in artistic expression, innovation, design education, and continuous learning.',
    paragraphs: [
      'Jayesh Joshi is an Ahmedabad-based Visual Artist and Fine Arts Educator with a Bachelor’s Degree in Fine Arts from Hemchandracharya North Gujarat University (2020).',
      'With experience spanning fine arts education, creative mentorship, and freelance art projects, he has developed deep expertise across painting, sketching, illustration, mural art, glass painting, and visual design.',
      'He has served as an Art & Craft Teacher at Shree Swaminarayan Gurukul International School and as a Full-time Faculty Member at Bhanwar Rathore Design Studio, mentoring aspiring designers for competitive entrance examinations at NID, UID, NIFT, and CEPT.',
    ],
    expertise: [
      'Fine Arts',
      'Painting',
      'Sketching',
      'Illustration',
      'Mural Art',
      'Glass Painting',
      'Visual Design',
      'Creative Mentorship',
      'Art Education',
    ],
  },
  {
    id: 'sonakshi-barjatya',
    index: '02',
    name: 'Sonakshi Barjatya',
    role: 'Interior Designer · Artist · Creative Explorer',
    credentials: 'B.Des Interior Design, Amity University, Noida (2021)',
    portrait: '/assets/aistudio/image_b3f6ed98.png',
    highlightQuote:
      'Good design should make sense, make you think, and preferably make you smile too.',
    paragraphs: [
      'I’m Sonakshi Barjatya — a designer, artist, and an endlessly curious mind with a soft spot for experimenting, exploring new ideas, and occasionally picking up hobbies along the way.',
      'I graduated with a Bachelor’s degree in Interior Design from Amity University, Noida, in 2021. My journey in design has since taken me across different creative avenues, from designing marketing campaigns and conceptualising workshops to working on freelance projects and exploring new possibilities.',
      'Turning design into thoughtful solutions that not only look good but serve a purpose. Art & Design influence how we live, think, interact, and build our everyday habits. They have the power to shape lifestyles, sometimes for the better and occasionally for the worse! Let’s explore, experiment, solve problems, and create things that make a difference.',
    ],
    expertise: [
      'Interior Design',
      'Workshop Conceptualisation',
      'Marketing Campaigns',
      'Art & Lifestyle Design',
      'Creative Exploration',
    ],
  },
  {
    id: 'kamal-bhatt',
    index: '03',
    name: 'Kamal Bhatt',
    role: 'Investor & Co-Founder, The Open Studio · Founder & CEO, HealthEdge Communication',
    credentials: '22+ Years in Business, Entrepreneurship & Strategic Leadership',
    portrait: '/assets/aistudio/image_906618bc.png',
    highlightQuote:
      'Building organisations that combine innovation, meaningful relationships, and long-term value.',
    paragraphs: [
      'With over 22 years of experience in business, entrepreneurship, and strategic leadership, Kamal Bhatt brings extensive industry knowledge and a strong vision for building businesses that create meaningful impact.',
      'As the Founder & CEO of HealthEdge Communication, he leads the company’s vision, business strategy, and growth, driving innovative approaches to healthcare communication and brand development.',
      'Beyond HealthEdge Communication, he is also an Investor and Co-Founder of The Open Studio, contributing his entrepreneurial perspective, business expertise, and strategic insight to the development of creative ventures.',
    ],
    expertise: [
      'Strategic Leadership',
      'Entrepreneurship',
      'Brand Development',
      'Healthcare Communication',
      'Creative Ventures',
    ],
  },
  {
    id: 'kanj-bhatt',
    index: '04',
    name: 'Kanj Bhatt',
    role: 'Founder, The Open Studio · Design, Technology & Prototyping',
    credentials: 'Digital Experiences · Software & AI · Mechanical Engineering · Robotics & Motorsport',
    portrait: '/assets/aistudio/image_72bfb2d4.png',
    highlightQuote:
      'Explore, experiment, build, fail, learn, and build again — because there is always an idea worth bringing to life.',
    paragraphs: [
      'I’m a curious mind driven by design, technology, and the endless possibilities of creating something new. I enjoy exploring ideas, experimenting with different disciplines, and turning thoughts into things that exist beyond imagination.',
      'I’m the founder of The Open Studio, a creative space built around exploration, experimentation, and bringing ideas to life. My journey revolves around bringing creativity and technology together — from designing digital experiences and building software to exploring artificial intelligence, mechanical engineering, robotics, and motorsport technologies.',
      'I believe the most interesting ideas often emerge at the intersection of different fields. Whether it’s developing an application, working on a physical prototype, conducting independent research, or building something from the ground up, I enjoy the entire process — from the first sketch to the final execution. For me, design is more than aesthetics, and technology is more than functionality. Both are tools to challenge conventional thinking, solve meaningful problems, and create experiences that can make a difference.',
    ],
    expertise: [
      'Creative Direction',
      'Digital Experiences',
      'Software & AI',
      'Mechanical Prototyping',
      'Robotics & Motorsport Tech',
    ],
  },
  {
    id: 'himalay-zaveri',
    index: '05',
    name: 'Himalay Zaveri',
    role: 'Multidisciplinary Designer · Entrepreneur · Educator',
    credentials: 'Urban Design · Founder, Zaveri Space Planners Pvt. Ltd. · Former HOD Interior Design, NIF Global',
    portrait: '/assets/aistudio/image_78d7c430.png',
    highlightQuote:
      'Design extends far beyond physical spaces — it is a mindset, a process of exploration, and a tool for creating meaningful change.',
    paragraphs: [
      'Himalay Zaveri is a multidisciplinary designer, entrepreneur, and educator with a passion for exploring the intersection of creativity, design, and innovation. With an academic background in Urban Design and professional experience in architecture and interior design, he believes that design extends far beyond physical spaces — it is a mindset, a process of exploration, and a tool for creating meaningful change.',
      'As the Founder of Zaveri Space Planners Pvt. Ltd. and former Head of Department for Interior Design at NIF Global, Himalay has experienced design from both professional and educational perspectives.',
      'His journey has involved creating spatial experiences, mentoring aspiring designers, and encouraging individuals to approach problems with curiosity, imagination, and critical thinking.',
    ],
    expertise: [
      'Urban Design',
      'Architecture & Interiors',
      'Spatial Planning',
      'Design Education',
      'Creative Mentorship',
    ],
  },
];

export interface VisualisationCompareItem {
  id: string;
  title: string;
  discipline: string;
  renderEngine: string;
  deliverables: string;
  image: string;
  beforeCaption: string;
  afterCaption: string;
}

export const VISUALISATION_SHOWCASE: VisualisationCompareItem[] = [
  {
    id: 'pavilion',
    title: 'Solstice Travertine Pavilion',
    discipline: 'Architectural Visualisation',
    renderEngine: 'Physically Based Daylight & Travertine Shaders',
    deliverables: '8K Stills · Sun-Path Film · Material Boards',
    image: STUDIO_IMAGES.vizPavilion,
    beforeCaption: 'Clay Massing & Daylight Wireframe',
    afterCaption: 'Final Physically Calibrated Render',
  },
  {
    id: 'conservatory',
    title: 'Cantilevered Biophilic Conservatory',
    discipline: 'Environmental & Landscape Visualisation',
    renderEngine: 'Subsurface Foliage Scattering & Steel Glazing',
    deliverables: 'Seasonal Lighting Studies · 360° Walk-Through',
    image: STUDIO_IMAGES.living,
    beforeCaption: 'Structural Steel & Concrete Geometry Pass',
    afterCaption: 'Atmospheric Biophilic Final Render',
  },
  {
    id: 'vessel',
    title: 'C360 Milled Brass & Walnut Study',
    discipline: 'Product & Tactile Visualisation',
    renderEngine: 'Anisotropic Brushed Metal & Micro-Grain Maps',
    deliverables: 'Look-Dev Turntable · Packaging & Print Plates',
    image: STUDIO_IMAGES.object,
    beforeCaption: 'CAD Surface Topology & Caliper Study',
    afterCaption: 'Photorealistic Studio Material Render',
  },
];

export interface ArchiveItem {
  id: string;
  accession: string;
  title: string;
  discipline: 'Space' | 'Object' | 'Textile' | 'Art' | 'Living Systems' | 'Experiment';
  year: string;
  medium: string;
  dimensions: string;
  summary: string;
  processNotes: string;
  image?: string;
  plateTheme: {
    bg: string;
    fg: string;
    accent: string;
    motif: 'arch' | 'vessel' | 'weave' | 'brush' | 'botany' | 'grid';
  };
}

export const WONDER_ARCHIVE: ArchiveItem[] = [
  {
    id: 'arc-01',
    accession: 'OS-2026-014',
    title: 'Daylight Louver Section 1:25',
    discipline: 'Space',
    year: '2026',
    medium: 'Basswood, Honed Travertine Base, Graphite',
    dimensions: '110 × 75 × 32 cm',
    summary: 'Physical solar-angle study testing late-afternoon louver shadow geometry across a double-height reading room.',
    processNotes: 'Laser-cut 1.5 mm basswood fins calibrated to 34° equinox solar altitude and photographed under collimated tungsten light.',
    image: STUDIO_IMAGES.space,
    plateTheme: { bg: '#221F1B', fg: '#F7F4EE', accent: '#B69156', motif: 'arch' },
  },
  {
    id: 'arc-02',
    accession: 'OS-2026-021',
    title: 'Radial Flute Billet Vessel',
    discipline: 'Object',
    year: '2026',
    medium: 'C360 Solid Brass, Walnut Prototype, Terracotta Maquette',
    dimensions: 'Ø 18.5 × 24.0 cm',
    summary: 'Three-stage material translation comparing hand-pinched terracotta, lathe-turned walnut, and 5-axis CNC milled solid brass.',
    processNotes: 'Toolpath step-over intentionally preserved at 0.35 mm to register micro-machined light rings around the vessel belly.',
    image: STUDIO_IMAGES.object,
    plateTheme: { bg: '#2B211A', fg: '#F7F4EE', accent: '#C5A059', motif: 'vessel' },
  },
  {
    id: 'arc-03',
    accession: 'OS-2026-029',
    title: 'Twelve-Dip Indigo Pleated Drape',
    discipline: 'Textile',
    year: '2026',
    medium: 'Unbleached Belgian Flax, Fermented Indigo, Carved Teak',
    dimensions: '280 × 145 cm',
    summary: 'Suspended architectural garment study investigating how gravity and radial pleating create self-supporting volume.',
    processNotes: 'Woven on an 8-shaft timber loom, pleated with wet steam clamping, and dipped across twelve consecutive oxidation cycles.',
    image: STUDIO_IMAGES.textile,
    plateTheme: { bg: '#162436', fg: '#F7F4EE', accent: '#5B84B1', motif: 'weave' },
  },
  {
    id: 'arc-04',
    accession: 'OS-2026-034',
    title: 'Sienna & Ultramarine Wall Study',
    discipline: 'Art',
    year: '2026',
    medium: 'Raw Earth Pigments, Cold Wax, Unstretched Linen',
    dimensions: '310 × 240 cm',
    summary: 'Large-format gestural study developed alongside cast plaster reliefs to examine chromatic temperature against raw concrete.',
    processNotes: 'Pigments hand-mulled with linseed oil and marble dust; applied with architectural trowels and horsehair brushes.',
    image: STUDIO_IMAGES.art,
    plateTheme: { bg: '#2B1B17', fg: '#F7F4EE', accent: '#C95B35', motif: 'brush' },
  },
  {
    id: 'arc-05',
    accession: 'OS-2026-042',
    title: 'Cantilevered Fern & Mist Terrace',
    discipline: 'Living Systems',
    year: '2026',
    medium: 'Board-Formed Concrete, Blackened Steel, Native Epiphytes',
    dimensions: '14.2 × 4.8 × 6.5 m',
    summary: 'Full-scale conservatory bay pairing passive rainwater collection with multi-strata shade tolerant ferns and olive trees.',
    processNotes: 'Measured 4.2°C ambient cooling reduction across adjacent studio worktables during peak summer afternoons.',
    image: STUDIO_IMAGES.living,
    plateTheme: { bg: '#162620', fg: '#F7F4EE', accent: '#5A9E7D', motif: 'botany' },
  },
  {
    id: 'arc-06',
    accession: 'OS-2025-088',
    title: 'Interlocking Timber Joinery Atlas',
    discipline: 'Experiment',
    year: '2025',
    medium: 'CNC-Milled White Oak, No Mechanical Fasteners',
    dimensions: '42 × 42 × 18 cm',
    summary: 'Twelve demountable dry-fit wooden architectural joints inspired by Japanese sashimono carpentry and parametric milling.',
    processNotes: 'Toleranced to 0.12 mm interference fit allowing entire exhibition pavilions to assemble and pack flat in four hours.',
    image: STUDIO_IMAGES.makingAtelier,
    plateTheme: { bg: '#EBE6DF', fg: '#1A1816', accent: '#8C6A4A', motif: 'grid' },
  },
  {
    id: 'arc-07',
    accession: 'OS-2025-094',
    title: 'Acoustic Felt & Cedar Baffle Prototype',
    discipline: 'Experiment',
    year: '2025',
    medium: 'Compressed Merino Felt, Steam-Bent Cedar Ribs',
    dimensions: '180 × 60 × 14 cm',
    summary: 'Cross-studio collaboration between Textile and Space teams creating modular ceiling clouds that absorb speech frequencies.',
    processNotes: 'Tested in our timber hall achieving 0.85 NRC absorption while diffusing overhead skylight glow softly downward.',
    image: STUDIO_IMAGES.openStudio,
    plateTheme: { bg: '#201E1C', fg: '#F7F4EE', accent: '#B69156', motif: 'weave' },
  },
  {
    id: 'arc-08',
    accession: 'OS-2025-103',
    title: 'Porous Terracotta Evaporative Brick',
    discipline: 'Experiment',
    year: '2025',
    medium: '3D-Extruded Red Stoneware, Living Bryophyte Moss',
    dimensions: '28 × 14 × 14 cm',
    summary: 'Hollow fluted ceramic facade module extruded in the Making Floor that wicks rainwater upward to sustain living moss skins.',
    processNotes: 'Fired at low 980°C bisque temperature to retain 16% micro-porosity for capillary moisture distribution.',
    image: STUDIO_IMAGES.archiveTerracottaBrick,
    plateTheme: { bg: '#EAE2D8', fg: '#1A1816', accent: '#9A3412', motif: 'vessel' },
  },
  {
    id: 'arc-09',
    accession: 'OS-2026-047',
    title: 'Vitreous Glass & Mural Study IV',
    discipline: 'Art',
    year: '2026',
    medium: 'Translucent Glass Pigments, Mineral Lime Wash, Graphite',
    dimensions: '180 × 120 cm',
    summary: 'Fine arts investigation pairing hand-painted translucent glass panels with site-specific mural line studies to explore moving daylight.',
    processNotes: 'Layered cobalt, ochre, and burnt sienna vitreous glazes painted directly onto low-iron glass beside charcoal wall elevations.',
    image: STUDIO_IMAGES.archiveVitreousMural,
    plateTheme: { bg: '#231916', fg: '#F7F4EE', accent: '#D9734E', motif: 'brush' },
  },
];
