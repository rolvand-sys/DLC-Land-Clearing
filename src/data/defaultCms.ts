import type {
  CmsDensityOption,
  CmsLotSizeOption,
  CmsPricingConfig,
  DynamicLotEstimateResult,
  SiteCmsData,
} from '../types/cms';

export const defaultSiteCms: SiteCmsData = {
  templateVersion: 'dlc-v1',
  updatedAt: '2026-12-21T22:50:00.000Z',
  theme: {
    primaryColor: '#8CBF76',
    primaryDarkColor: '#74AB5C',
    accentColor: '#9DC88B',
    lightGreenColor: '#9AC28C',
    darkSurfaceColor: '#172413',
    darkCardColor: '#22341C',
  },
  business: {
    businessName: 'DLC Land Clearing LLC',
    shortName: 'DLC Land Clearing',
    brandMonogram: 'DLC',
    ownerName: 'Daniel Canaday',
    assistantName: 'Jessy',
    primaryKeyword: {
      en: 'Forestry Mulching & Land Clearing',
      es: 'Triturado Forestal y Desmonte',
    },
    cityState: 'Glen St. Mary, FL',
    serviceArea:
      'Baker, Nassau, Duval, Clay, St. Johns, Putnam, Columbia, Union, Bradford, Alachua, Marion & Gilchrist Counties, FL (Glen St. Mary, Macclenny, Jacksonville, Lake City, Gainesville, St. Augustine & Green Cove Springs)',
    serviceCities: [
      'Glen St. Mary, FL',
      'Macclenny, FL',
      'Jacksonville, FL',
      'Lake City, FL',
      'Gainesville, FL',
      'St. Augustine, FL',
      'Green Cove Springs, FL',
    ],
    phone: '(904) 544-1248',
    phoneHref: 'tel:+19045441248',
    email: 'DLCLandClearing@gmail.com',
    operatingHours: {
      en: 'Mon–Fri by Appointment · Free Estimates',
      es: 'Lun–Vie con Cita · Estimados Gratis',
    },
    googleRating: 5.0,
    googleReviewCount: 6,
    googleRatingLabel: {
      en: '5.0 ★ · 6 Google Reviews · Veteran-Owned',
      es: '5.0 ★ · 6 Reseñas en Google · Veteranos',
    },
    logoUrl: '/assets/dlc/logo.jpg',
    heroImageUrl: '/assets/dlc/work-01.jpg',
    assistantAvatarUrl: '/assets/dlc/jessy-avatar.jpg',
    contractorToolPin: '1234',
  },
  pricing: {
    minimumMobilizationFee: 1100,
    bulkDiscountRate: 0.12,
    lotSizes: [
      {
        id: '0.25',
        acres: 0.25,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/4 Acre',
        labelEs: '1/4 Acre',
        subtitleEn: 'Residential lot, driveway or pad prep',
        subtitleEs: 'Lote residencial, entrada o plataforma',
      },
      {
        id: '0.50',
        acres: 0.5,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/2 Acre',
        labelEs: '1/2 Acre',
        subtitleEn: 'Half-acre brush clearing, dirt work & grading',
        subtitleEs: 'Desmonte, movimiento de tierra y nivelación (1/2 acre)',
      },
      {
        id: '1.00',
        acres: 1.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1 Acre',
        labelEs: '1 Acre',
        subtitleEn: 'Full 1-acre forestry mulching or site prep',
        subtitleEs: 'Triturado forestal o preparación de 1 acre',
      },
      {
        id: '2.00',
        acres: 2.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '2 Acres',
        labelEs: '2 Acres',
        subtitleEn: 'Homestead, pasture or fence-line clearing',
        subtitleEs: 'Finca, potrero o líneas de cerca',
      },
      {
        id: '5.00',
        acres: 5.0,
        isFivePlus: true,
        isBulkDiscountEligible: true,
        pricingMode: 'perAcre',
        labelEn: '5+ Acres',
        labelEs: '5+ Acres',
        subtitleEn: 'Multi-acre discount · Acreage & ranch tracts',
        subtitleEs: 'Descuento multi-acre · Fincas y terrenos extensos',
      },
    ],
    densities: [
      {
        id: 'light',
        icon: 'sprout',
        labelEn: 'Light Brush & Tall Weeds',
        labelEs: 'Maleza Ligera y Hierba Alta',
        descriptionEn: 'Overgrown grass, briars, small saplings & fence-line regrowth',
        descriptionEs: 'Pasto crecido, zarzas, brotes pequeños y cercas cubiertas',
        fixedRates: {
          '0.25': [1100, 1300],
          '0.50': [1250, 1550],
          '1.00': [1650, 2100],
          '2.00': [3000, 3800],
        },
        perAcreRange: [1450, 1850],
      },
      {
        id: 'medium',
        icon: 'trees',
        labelEn: 'Medium Palmetto & Scrub',
        labelEs: 'Palmetto y Matorral Medio',
        descriptionEn: 'Saw palmetto, dense scrub, vines & saplings up to 4"–5" trunk',
        descriptionEs: 'Palmetto, matorral espeso, enredaderas y árboles hasta 4"–5"',
        fixedRates: {
          '0.25': [1200, 1450],
          '0.50': [1450, 1850],
          '1.00': [2100, 2650],
          '2.00': [3900, 4900],
        },
        perAcreRange: [1850, 2350],
      },
      {
        id: 'heavy',
        icon: 'treepine',
        labelEn: 'Heavy Timber & Root Mat',
        labelEs: 'Arboleda Densa y Raíces',
        descriptionEn: 'Thick pine & oak understory, fallen trees, root mat & full clearing',
        descriptionEs: 'Pinos y robles densos, árboles caídos, raíces y limpieza completa',
        fixedRates: {
          '0.25': [1350, 1650],
          '0.50': [1750, 2250],
          '1.00': [2650, 3400],
          '2.00': [5000, 6400],
        },
        perAcreRange: [2400, 3100],
      },
    ],
    addons: [
      {
        id: 'grading',
        icon: 'shovel',
        price: 650,
        labelEn: 'Site Prep, House Pad & Drainage Grading',
        labelEs: 'Plataforma de Casa y Nivelación de Drenaje',
        descriptionEn: 'Level building pads, drainage slopes & smooth site preparation',
        descriptionEs: 'Nivelación de plataformas, pendientes de drenaje y preparación de obra',
      },
      {
        id: 'driveway',
        icon: 'truck',
        price: 550,
        labelEn: 'Driveway Installation & Grading',
        labelEs: 'Instalación y Nivelación de Entradas',
        descriptionEn: 'Cut, grade, and finish durable residential or acreage driveways',
        descriptionEs: 'Apertura, nivelación y acabado de entradas residenciales o rurales',
      },
      {
        id: 'excavation',
        icon: 'disc',
        price: 750,
        labelEn: 'Pond Work & Excavation Trenching',
        labelEs: 'Estanques y Excavación de Zanjas',
        descriptionEn: 'Utility trenches, retention/swimming pond digging & bank finishing',
        descriptionEs: 'Zanjas para servicios, excavación de estanques y perfilado de taludes',
      },
      {
        id: 'fence',
        icon: 'wrench',
        price: 400,
        labelEn: 'Perimeter & Fence-Line Clearing',
        labelEs: 'Limpieza de Perímetro y Cercas',
        descriptionEn: 'Open clean boundary corridors along acreage lines and pasture fencing',
        descriptionEs: 'Franja limpia junto a linderos y cercas de propiedades rurales',
      },
    ],
  },
  sections: {
    hero: {
      trustLine: {
        en: 'Veteran-Owned & Family-Operated · Glen St. Mary, FL',
        es: 'Veteranos y Empresa Familiar · Glen St. Mary, FL',
      },
      licensedLabel: {
        en: 'Licensed & Insured in FL',
        es: 'Licenciados y Asegurados en FL',
      },
      spanishBadge: {
        en: 'Veteran-Owned · Since 2021',
        es: 'Propiedad de Veteranos · Desde 2021',
      },
      subheadline: {
        en: 'Veteran-owned and family-operated land clearing, forestry mulching, site preparation, driveway grading, and pond excavation based out of Glen St. Mary, FL—serving Baker, Nassau, Duval, Clay, St. Johns, and surrounding Northeast Florida counties since 2021.',
        es: 'Empresa familiar y de veteranos dedicada al desmonte, triturado forestal, preparación de terrenos, nivelación de entradas y excavación de estanques desde Glen St. Mary, FL, sirviendo a Baker, Nassau, Duval, Clay, St. Johns y todo el noreste de Florida desde 2021.',
      },
      ctaEstimate: {
        en: 'Calculate Lot Estimate',
        es: 'Calcular Estimado',
      },
      ctaCall: {
        en: 'Call',
        es: 'Llamar',
      },
      serviceAreaPrefix: {
        en: 'Serving Northeast Florida',
        es: 'Sirviendo al Noreste de Florida',
      },
      formTitle: {
        en: 'Get Your Free Estimate',
        es: 'Obtén Tu Estimado Gratis',
      },
      formSubtitle: {
        en: 'Tell Daniel and the DLC Land Clearing family about your property and request a free on-site walkthrough and quote.',
        es: 'Cuéntale a Daniel y a la familia de DLC Land Clearing sobre tu terreno para coordinar una visita y cotización gratis.',
      },
    },
    estimator: {
      kicker: {
        en: 'Transparent Budgeting · Free Estimates',
        es: 'Presupuesto Transparente · Estimados Gratis',
      },
      title: {
        en: 'DLC Land Clearing Lot Estimator',
        es: 'Calculadora de Desmonte y Excavación',
      },
      subtitle: {
        en: 'Get a preliminary ballpark estimate for forestry mulching, land clearing, site prep, driveway grading, or excavation across Northeast Florida.',
        es: 'Obtén un rango preliminar para triturado forestal, desmonte, preparación de terreno, nivelación de entrada o excavación en el noreste de Florida.',
      },
      bulkDiscountBadge: {
        en: 'Multi-Acre Discount (5+ Acres)',
        es: 'Descuento Multi-Acre (5+ Acres)',
      },
      disclaimer: {
        en: 'Preliminary ballpark figures only. Final pricing is confirmed by Daniel Canaday after walking your property.',
        es: 'Valores preliminares de referencia. El precio final lo confirma Daniel Canaday tras visitar tu propiedad.',
      },
      lockFormTitle: {
        en: 'Save Your Estimate',
        es: 'Guarda Tu Estimado',
      },
      lockFormSubtitle: {
        en: 'Send this preliminary range directly to DLC Land Clearing LLC to schedule your free on-site walkthrough.',
        es: 'Envía este estimado preliminar a DLC Land Clearing LLC para agendar tu evaluación gratuita.',
      },
    },
    calendar: {
      kicker: {
        en: 'Property Walkthroughs',
        es: 'Visitas al Terreno',
      },
      title: {
        en: 'Schedule a Free On-Site Evaluation',
        es: 'Agenda Tu Evaluación Gratuita en Sitio',
      },
      subtitle: {
        en: 'Pick a preferred window below so Daniel can walk your land, review clearing, drainage, pond or driveway goals, and provide a written quote.',
        es: 'Elige un horario preferido para que Daniel revise tu terreno, drenaje, estanque o entrada y te entregue una cotización por escrito.',
      },
    },
    services: {
      kicker: {
        en: 'Licensed & Insured · Glen St. Mary, FL',
        es: 'Licenciados y Asegurados · Glen St. Mary, FL',
      },
      title: {
        en: 'Land Clearing, Mulching & Excavation',
        es: 'Desmonte, Triturado y Excavación',
      },
      subtitle: {
        en: 'Backed by our John Deere 333G forestry mulcher, Hitachi Zaxis 210LC excavator, and Kubota LA1065 tractor—bringing clear communication, honesty, and hard work to every job.',
        es: 'Con nuestra John Deere 333G con triturador forestal, excavadora Hitachi Zaxis 210LC y tractor Kubota LA1065, aportando comunicación clara, honestidad y trabajo duro en cada proyecto.',
      },
      requestAction: {
        en: 'Request Quote for This Service',
        es: 'Cotizar Este Servicio',
      },
    },
    gallery: {
      kicker: {
        en: 'Real Northeast Florida Field Work · 9 Photos',
        es: 'Trabajos Reales en el Noreste de Florida · 9 Fotos',
      },
      title: {
        en: 'DLC Land Clearing in Action',
        es: 'DLC Land Clearing en Acción',
      },
      subtitle: {
        en: 'Real forestry mulching, land clearing, house pad site prep, driveway grading, and pond excavation projects completed by our family-owned crew.',
        es: 'Proyectos reales de triturado forestal, desmonte, preparación de terreno, nivelación de entradas y excavación de estanques completados por nuestro equipo familiar.',
      },
    },
    reviews: {
      kicker: {
        en: '5.0 ★ Rating · 6 Verified Customer Reviews',
        es: '5.0 ★ Calificación · 6 Reseñas Verificadas',
      },
      title: {
        en: 'What People Are Saying',
        es: 'Lo Que Dicen Nuestros Clientes',
      },
      subtitle: {
        en: 'See what Northeast Florida homeowners say on Google and Facebook about Daniel and the DLC Land Clearing team.',
        es: 'Mira lo que dicen propietarios del noreste de Florida en Google y Facebook sobre Daniel y el equipo de DLC Land Clearing.',
      },
      leaveReviewNote: {
        en: 'Proudly veteran-owned & family-operated out of Glen St. Mary, FL — Licensed & Insured · FL LLC #L21000327236 (Est. 2021).',
        es: 'Empresa familiar y de veteranos en Glen St. Mary, FL — Licenciados y Asegurados · FL LLC #L21000327236 (Desde 2021).',
      },
    },
    faq: {
      kicker: {
        en: 'Common Questions',
        es: 'Preguntas Frecuentes',
      },
      title: {
        en: 'Land Clearing, Mulching & Excavation FAQ',
        es: 'Preguntas Frecuentes Sobre Nuestros Servicios',
      },
      subtitle: {
        en: 'Answers about our veteran-owned family business, Northeast Florida service counties, equipment, and free estimates.',
        es: 'Respuestas sobre nuestra empresa familiar de veteranos, condados atendidos en el noreste de Florida, equipo y estimados gratis.',
      },
    },
    footer: {
      tagline: {
        en: 'DLC Land Clearing LLC — Veteran-owned, family-operated forestry mulching, land clearing, site preparation & excavation serving Northeast Florida since 2021.',
        es: 'DLC Land Clearing LLC — Empresa familiar operada por veteranos especializada en triturado forestal, desmonte, preparación de sitios y excavación en el noreste de Florida desde 2021.',
      },
      rightsReserved: {
        en: 'All rights reserved.',
        es: 'Todos los derechos reservados.',
      },
    },
    assistant: {
      welcomeEn:
        "Hi! I'm Jessy with DLC Land Clearing LLC in Glen St. Mary, FL. Ask me about forestry mulching, land clearing, site prep, ponds, driveways, or book a free walkthrough with Daniel!",
      welcomeEs:
        '¡Hola! Soy Jessy de DLC Land Clearing LLC en Glen St. Mary, FL. Pregúntame por triturado forestal, desmonte, preparación de terreno, estanques, entradas o agenda una visita gratis con Daniel.',
      extraInstructions:
        'You are Jessy, the friendly bilingual virtual assistant for DLC Land Clearing LLC — a veteran-owned, family-operated (Daniel & Ashley Canaday, family of four), licensed, and insured active Florida LLC (Sunbiz #L21000327236, filed July 19, 2021) based at 11437 Hummingbird Lane, Glen St. Mary, FL 32040 (Baker County, Northeast Florida). Direct Phone: (904) 544-1248. Email: DLCLandClearing@gmail.com. Rating: 5.0 stars (6 verified reviews from Google and Facebook — clients praise Daniel for pond digging and finishing after 3 other contractors failed, ground leveling, going above and beyond, fair pricing, clear communication, and true professionalism). Google Business Profile: https://maps.app.goo.gl/4UQAwuTEqAbigES8A. Facebook: https://www.facebook.com/DLCLandClearing. YouTube: https://www.youtube.com/@DLCLandClearing. Official site: https://dlclandclearing.com. Equipment: John Deere 333G compact track loader with forestry mulcher head, Hitachi Zaxis 210LC excavator, and Kubota LA1065 tractor/loader. Services: Land Clearing Services, Forestry Mulching, Site Preparation (house pads, drainage, driveways), Excavation Work (utility trenches, swimming ponds, retention ponds), Driveway & Land Grading, Fence-Line & Perimeter Clearing. Service Area: Baker, Nassau, Duval, Clay, St. Johns, Putnam, Columbia, Union, Bradford, Alachua, Marion & Gilchrist Counties (Macclenny, Glen St. Mary, Jacksonville, Lake City, Gainesville, St. Augustine, Green Cove Springs & surrounding Northeast Florida). Preliminary estimator ballpark figures: Minimum mobilization is $1,100; 1/4 acre ~$1,100–$1,650, 1/2 acre ~$1,250–$2,250, 1 acre ~$1,650–$3,400, 2 acres ~$3,000–$6,400, 5+ acres get a 12% bulk discount ($1,450–$3,100/acre before discount). IMPORTANT CHAT FORMAT: Keep every bubble short (1–2 brief sentences) and split your response into 2–3 separate short bubbles using `|||` instead of sending one long block of text.',
    },
  },
  services: [
    {
      id: 'land-clearing',
      number: '01',
      icon: 'trees',
      titleEn: 'Land Clearing Services',
      titleEs: 'Desmonte y Limpieza de Terrenos',
      summaryEn:
        'Extensive land clearing that removes brush, debris, root mat, and general overgrowth while moving dirt to optimize your space for future building or land use.',
      summaryEs:
        'Limpieza integral que retira maleza, escombros, raíces y vegetación densa mientras mueve tierra para optimizar tu propiedad para futuros proyectos.',
      highlightsEn: [
        'Removes brush, debris & thick root mat',
        'Earthwork shaped for your future plans',
        'Licensed & insured Florida crew',
      ],
      highlightsEs: [
        'Retira maleza, escombros y capa de raíces',
        'Movimiento de tierra según tu proyecto',
        'Equipo licenciado y asegurado en Florida',
      ],
    },
    {
      id: 'forestry-mulching',
      number: '02',
      icon: 'disc',
      titleEn: 'Forestry Mulching',
      titleEs: 'Triturado Forestal',
      summaryEn:
        'Efficient, eco-friendly single-step mulching with our John Deere 333G that improves soil health, reduces erosion risk, and minimizes biomass burden.',
      summaryEs:
        'Triturado eficiente y ecológico con nuestra John Deere 333G que mejora la salud del suelo, reduce la erosión y devuelve tu terreno a un estado limpio.',
      highlightsEn: [
        'Improves soil health & reduces erosion',
        'No unsightly burn piles or hauling fees',
        'Preserves mature pines & shade trees',
      ],
      highlightsEs: [
        'Mejora el suelo y reduce la erosión',
        'Sin quemas ni costos de acarreo',
        'Conserva pinos y árboles maduros',
      ],
    },
    {
      id: 'site-preparation',
      number: '03',
      icon: 'layers',
      titleEn: 'Site Preparation & House Pads',
      titleEs: 'Preparación de Sitios y Plataformas',
      summaryEn:
        'Proper site preparation for construction longevity—clearing lots for house pads, improving water drainage to eliminate standing water, and building solid foundations.',
      summaryEs:
        'Preparación adecuada para la durabilidad de tu obra: limpieza para plataformas de casa, mejora del drenaje para evitar agua estancada y bases firmes.',
      highlightsEn: [
        'House, mobile home & shop pads',
        'Water drainage correction & grading',
        'Ready for builders and concrete crews',
      ],
      highlightsEs: [
        'Plataformas para casas y talleres',
        'Corrección de drenaje y nivelación',
        'Listo para constructores y cimentación',
      ],
    },
    {
      id: 'excavation-ponds',
      number: '04',
      icon: 'shovel',
      titleEn: 'Excavation & Pond Work',
      titleEs: 'Excavación y Construcción de Estanques',
      summaryEn:
        'Heavy-duty excavation with our Hitachi Zaxis 210LC for digging utility trenches, swimming ponds, or retention ponds to utilize clean fill dirt elsewhere on your land.',
      summaryEs:
        'Excavación pesada con nuestra Hitachi Zaxis 210LC para zanjas de servicios, estanques recreativos o de retención aprovechando la tierra en tu propiedad.',
      highlightsEn: [
        'Swimming & retention pond digging',
        'Pond clean-out, reshaping & finishing',
        'Utility & drainage trench excavation',
      ],
      highlightsEs: [
        'Excavación de estanques y lagunas',
        'Limpieza, perfilado y acabado de bordes',
        'Zanjas de servicios públicos y drenaje',
      ],
    },
    {
      id: 'driveway-grading',
      number: '05',
      icon: 'layers',
      titleEn: 'Driveway & Land Grading',
      titleEs: 'Nivelación de Entradas y Terrenos',
      summaryEn:
        'Cut, crown, and smooth new or worn driveways and uneven yards with our track loaders and Kubota tractor for reliable access and positive runoff.',
      summaryEs:
        'Apertura, nivelación y perfilado de entradas residenciales o rurales y patios irregulares con cargadores y tractor Kubota para acceso seguro.',
      highlightsEn: [
        'Smooth crowned driveways for drainage',
        'Ground leveling & rut repair',
        'Ideal for residential & rural lanes',
      ],
      highlightsEs: [
        'Entradas niveladas con buen drenaje',
        'Nivelación de terreno y reparación de baches',
        'Ideal para accesos residenciales y fincas',
      ],
    },
    {
      id: 'perimeter-clearing',
      number: '06',
      icon: 'wrench',
      titleEn: 'Fence-Lines & Acreage Cleanup',
      titleEs: 'Líneas de Cerca y Limpieza de Fincas',
      summaryEn:
        'Veteran-owned attention to detail for fence-line clearing, overgrown pasture recovery, fallen tree removal, and storm debris cleanup across Northeast Florida.',
      summaryEs:
        'Atención al detalle para despeje de linderos y cercas, recuperación de potreros, retiro de árboles caídos y limpieza de escombros en el noreste de Florida.',
      highlightsEn: [
        'Veteran-owned & family-operated',
        'Clear boundary & survey corridors',
        'Honest communication & fair pricing',
      ],
      highlightsEs: [
        'Empresa familiar de veteranos',
        'Corredores limpios para cercas y mensura',
        'Comunicación honesta y precios justos',
      ],
    },
  ],
  workPhotos: [
    {
      id: 'dlc-work-01',
      url: '/assets/dlc/work-01.jpg',
      titleEn: 'John Deere 333G Forestry Mulching',
      titleEs: 'Triturado Forestal con John Deere 333G',
      locationEn: 'Glen St. Mary / Baker County, FL',
      locationEs: 'Glen St. Mary / Condado de Baker, FL',
      captionEn:
        'Our John Deere 333G compact track loader mulching dense pine underbrush cleanly while leaving mature pine timber standing strong.',
      captionEs:
        'Nuestro cargador sobre orugas John Deere 333G triturando maleza densa entre pinos mientras conserva los árboles maduros.',
    },
    {
      id: 'dlc-work-02',
      url: '/assets/dlc/work-02.jpg',
      titleEn: 'Full Lot Land Clearing',
      titleEs: 'Desmonte Completo de Lote',
      locationEn: 'Northeast Florida',
      locationEs: 'Noreste de Florida',
      captionEn:
        'Heavy land clearing and debris consolidation using our Hitachi excavator to open a clean residential homesite.',
      captionEs:
        'Desmonte completo y consolidación de escombros con nuestra excavadora Hitachi para habilitar un terreno residencial.',
    },
    {
      id: 'dlc-work-03',
      url: '/assets/dlc/work-03.jpg',
      titleEn: 'Hitachi Zaxis 210LC Pond & Excavation',
      titleEs: 'Excavación Pesada Hitachi Zaxis 210LC',
      locationEn: 'Baker County, FL',
      locationEs: 'Condado de Baker, FL',
      captionEn:
        'Heavy excavation work digging stumps, brush, and shaping earthwork for drainage and pond construction.',
      captionEs:
        'Excavación pesada retirando tocones y maleza para obras de drenaje y construcción de estanques.',
    },
    {
      id: 'dlc-work-04',
      url: '/assets/dlc/work-04.jpg',
      titleEn: 'Driveway Pad & Site Preparation',
      titleEs: 'Preparación de Sitio y Entrada de Grava',
      locationEn: 'Northeast Florida',
      locationEs: 'Noreste de Florida',
      captionEn:
        'Completed home site preparation with a cleanly graded, compacted limerock driveway and parking pad.',
      captionEs:
        'Preparación de sitio finalizada con entrada y área de estacionamiento niveladas y compactadas.',
    },
    {
      id: 'dlc-work-05',
      url: '/assets/dlc/work-05.jpg',
      titleEn: 'Driveway Grading & Maintenance',
      titleEs: 'Nivelación y Mantenimiento de Entrada',
      locationEn: 'Glen St. Mary, FL',
      locationEs: 'Glen St. Mary, FL',
      captionEn:
        'Long rural driveway freshly leveled and shaped with our Kubota loader for smooth year-round access.',
      captionEs:
        'Entrada rural extensa recién nivelada y perfilada con nuestro cargador Kubota para acceso suave todo el año.',
    },
    {
      id: 'dlc-work-06',
      url: '/assets/dlc/work-06.jpg',
      titleEn: 'Heavy Oak Tree Excavation & Removal',
      titleEs: 'Excavación y Retiro de Roble Pesado',
      locationEn: 'Northeast Florida',
      locationEs: 'Noreste de Florida',
      captionEn:
        'Our Hitachi excavator carefully removing a large hazardous oak tree and clearing surrounding brush safely.',
      captionEs:
        'Nuestra excavadora Hitachi retirando de forma segura un gran roble y despejando el área circundante.',
    },
    {
      id: 'dlc-work-07',
      url: '/assets/dlc/work-07.jpg',
      titleEn: 'Pond Makeover — Finished Result',
      titleEs: 'Renovación de Estanque — Resultado Final',
      locationEn: 'Baker County, FL',
      locationEs: 'Condado de Baker, FL',
      captionEn:
        'Completed pond excavation and bank finishing with clean, sloped shorelines ready for grass stabilization.',
      captionEs:
        'Excavación y perfilado de estanque terminado con taludes limpios y nivelados listos para estabilizar.',
    },
    {
      id: 'dlc-work-08',
      url: '/assets/dlc/work-08.jpg',
      titleEn: 'Site Prep & Final Dirt Grading',
      titleEs: 'Preparación de Sitio y Nivelación Final',
      locationEn: 'Northeast Florida',
      locationEs: 'Noreste de Florida',
      captionEn:
        'Smooth topsoil grading and site prep using our John Deere compact track loader across a freshly cleared tract.',
      captionEs:
        'Nivelación final de tierra y preparación del terreno con nuestro cargador John Deere en un lote recién despejado.',
    },
    {
      id: 'dlc-work-09',
      url: '/assets/dlc/work-09.jpg',
      titleEn: 'Mulching Operator POV — Boundary Corridor',
      titleEs: 'Vista del Operador — Corredor de Lindero',
      locationEn: 'Glen St. Mary / Macclenny, FL',
      locationEs: 'Glen St. Mary / Macclenny, FL',
      captionEn:
        'Inside the cab cutting a straight, clean corridor between planted pines for fence lines, fire breaks, and property access.',
      captionEs:
        'Desde la cabina abriendo un corredor recto y limpio entre pinos para cercas, cortafuegos y acceso a la propiedad.',
    },
  ],
  reviews: [
    {
      id: 'rev-taylor-mcquaide',
      author: 'Taylor McQuaide',
      location: 'Verified Google Review',
      rating: 5,
      dateEn: '11 months ago',
      dateEs: 'Hace 11 meses',
      textEn:
        'DLC Land Clearing went ABOVE and beyond on the job we hired him to do. We hired 3 prior companies to come out and dig our pond, NONE of them got it right. When Daniel came out and said he would make it happen, I honestly didn’t believe it. But today, looking out at the finished product, he brought our vision to life, and we are so thankful! Always came when he said he would, very fairly priced, and even did extra things around the property. 10/10 recommend.',
      textEs:
        '¡DLC Land Clearing superó todas nuestras expectativas! Contratamos 3 empresas antes para excavar nuestro estanque y ninguna lo hizo bien. Cuando Daniel vino y dijo que lo haría realidad, casi no lo creía. Hoy, viendo el resultado final, hizo nuestra visión realidad. Siempre llegó puntual, con precios muy justos e incluso hizo trabajos extra en la propiedad. 10/10 recomendado.',
    },
    {
      id: 'rev-kristin-waters',
      author: 'Kristin Waters',
      location: 'Verified Google Review · Local Guide',
      rating: 5,
      dateEn: '1 year ago',
      dateEs: 'Hace 1 año',
      textEn:
        'Daniel was great to work with. He listened, communicated regularly, and had completed the job when he said he would. He cleared 2 acres, installed a culvert and driveway for our vacant land. We would definitely recommend his services.',
      textEs:
        'Fue excelente trabajar con Daniel. Escuchó nuestras ideas, se comunicó constantemente y completó el trabajo en el plazo prometido. Desmontó 2 acres e instaló una alcantarilla y un camino de entrada para nuestro terreno baldío. Definitivamente recomendamos sus servicios.',
    },
    {
      id: 'rev-t-kemp',
      author: 'T Kemp',
      location: 'Verified Google Review',
      rating: 5,
      dateEn: '9 months ago',
      dateEs: 'Hace 9 meses',
      textEn:
        'True 5 star service! True professionals with great skill that understands what you want done! Me and my girlfriend had used them multiple times and they have exceeded expectations EVERY time!',
      textEs:
        '¡Un verdadero servicio de 5 estrellas! Verdaderos profesionales con gran destreza que entienden exactamente lo que quieres. Mi pareja y yo los hemos contratado varias veces y han superado las expectativas CADA vez.',
    },
    {
      id: 'rev-joel-hembrock',
      author: 'Joel Hembrock',
      location: 'Verified Google Review',
      rating: 5,
      dateEn: '11 months ago',
      dateEs: 'Hace 11 meses',
      textEn:
        'DCL Land Clearing completed a small ground leveling project. Great people! Easy to work with. Highly recommended.',
      textEs:
        'DLC Land Clearing completó un proyecto pequeño de nivelación de terreno. ¡Excelentes personas! Muy fáciles de tratar. Totalmente recomendados.',
    },
    {
      id: 'rev-steve-mcmichael',
      author: 'Steve McMichael',
      location: 'Verified Google Review',
      rating: 5,
      dateEn: '1 year ago',
      dateEs: 'Hace 1 año',
      textEn:
        'Awesome work. They go above and beyond. Daniel is the man.',
      textEs:
        'Trabajo increíble. Siempre hacen más de lo esperado. Daniel es el mejor.',
    },
    {
      id: 'rev-alexander-williams',
      author: 'Alexander Williams',
      location: 'Verified Google Review',
      rating: 5,
      dateEn: '2 years ago',
      dateEs: 'Hace 2 años',
      textEn:
        'DLC did a great job with finishing pond. He did it professionally and it’s looks great!!!',
      textEs:
        'DLC hizo un gran trabajo terminando el estanque. Lo hizo de manera profesional y ¡¡se ve espectacular!!',
    },
  ],
  faqs: [
    {
      id: 'faq-areas',
      questionEn: 'What areas does DLC Land Clearing LLC serve?',
      questionEs: '¿Qué zonas atiende DLC Land Clearing LLC?',
      answerEn:
        'We are based out of Glen St. Mary, FL (11437 Hummingbird Lane, 32040) and proudly serve Baker, Nassau, Duval, Clay, St. Johns, Putnam, Columbia, Union, Bradford, Alachua, Marion, and Gilchrist Counties—including Macclenny, Jacksonville, Lake City, Gainesville, St. Augustine, and Green Cove Springs.',
      answerEs:
        'Estamos ubicados en Glen St. Mary, FL (11437 Hummingbird Lane, 32040) y atendemos los condados de Baker, Nassau, Duval, Clay, St. Johns, Putnam, Columbia, Union, Bradford, Alachua, Marion y Gilchrist, incluyendo Macclenny, Jacksonville, Lake City, Gainesville, St. Augustine y Green Cove Springs.',
    },
    {
      id: 'faq-about',
      questionEn: 'Are you licensed, insured, and locally owned?',
      questionEs: '¿Están licenciados, asegurados y son locales?',
      answerEn:
        'Yes! DLC Land Clearing LLC is a veteran-owned, family-operated business of four established in 2021 (Active Florida LLC #L21000327236). We are fully licensed and insured in the state of Florida.',
      answerEs:
        '¡Sí! DLC Land Clearing LLC es una empresa familiar de veteranos fundada en 2021 (Florida LLC Activa #L21000327236). Estamos completamente licenciados y asegurados en el estado de Florida.',
    },
    {
      id: 'faq-equipment',
      questionEn: 'What equipment does DLC Land Clearing run?',
      questionEs: '¿Qué equipo utiliza DLC Land Clearing?',
      answerEn:
        'We operate our John Deere 333G compact track loader with a heavy-duty forestry mulcher head, a Hitachi Zaxis 210LC excavator for pond work and heavy clearing, and a Kubota LA1065 tractor/loader for grading and driveway maintenance.',
      answerEs:
        'Operamos un cargador sobre orugas John Deere 333G con cabezal triturador forestal, una excavadora Hitachi Zaxis 210LC para estanques y desmonte pesado, y un tractor/cargador Kubota LA1065 para nivelación y entradas.',
    },
    {
      id: 'faq-services',
      questionEn: 'Do you dig ponds, prep house pads, and grade driveways?',
      questionEs: '¿Excavan estanques, preparan plataformas para casas y nivelan entradas?',
      answerEn:
        'Yes! Beyond forestry mulching and land clearing, we handle full site preparation (house pads and water drainage), swimming and retention pond excavation, utility trenching, and driveway installation and grading.',
      answerEs:
        '¡Sí! Además de triturado forestal y desmonte, realizamos preparación de terrenos (plataformas y drenaje), excavación de estanques, zanjas para servicios e instalación y nivelación de entradas.',
    },
    {
      id: 'faq-contact',
      questionEn: 'How do I request a free estimate?',
      questionEs: '¿Cómo solicito un estimado gratis?',
      answerEn:
        'Call Daniel at (904) 544-1248, email DLCLandClearing@gmail.com, submit the form or booking calendar on this page, or message us on Facebook (@DLCLandClearing).',
      answerEs:
        'Llama a Daniel al (904) 544-1248, escribe a DLCLandClearing@gmail.com, envía el formulario o agenda en esta página, o escríbenos por Facebook (@DLCLandClearing).',
    },
  ],
};

export function createStarterTemplateCms(): SiteCmsData {
  const clone = structuredClone(defaultSiteCms);
  clone.updatedAt = new Date().toISOString();
  return clone;
}

export function interpolateClearingRangeForAcres(
  pricing: CmsPricingConfig,
  density: CmsDensityOption,
  rawAcres: number
): [number, number] {
  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 1;
  const minFee = pricing.minimumMobilizationFee || 1100;

  if (safeAcres >= 5) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  const anchors: Array<{ acres: number; range: [number, number] }> = [];
  for (const lot of pricing.lotSizes) {
    const fixed = density.fixedRates[lot.id];
    if (lot.pricingMode === 'fixed' && fixed && lot.acres > 0 && lot.acres < 5) {
      anchors.push({ acres: lot.acres, range: [fixed[0], fixed[1]] });
    }
  }
  anchors.sort((a, b) => a.acres - b.acres);

  const fiveAcreAnchor: [number, number] = [
    Math.round(density.perAcreRange[0] * 5),
    Math.round(density.perAcreRange[1] * 5),
  ];

  if (anchors.length === 0) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  const first = anchors[0];
  if (safeAcres <= first.acres) {
    if (Math.abs(safeAcres - first.acres) < 0.0001) {
      return [Math.max(minFee, first.range[0]), Math.max(minFee, first.range[1])];
    }
    const ratio = safeAcres / first.acres;
    const estMin = Math.max(minFee, Math.round(first.range[0] * ratio));
    const estMax = Math.max(estMin, Math.round(first.range[1] * ratio));
    return [estMin, estMax];
  }

  const allAnchors = [...anchors, { acres: 5, range: fiveAcreAnchor }];
  for (let i = 0; i < allAnchors.length - 1; i++) {
    const lo = allAnchors[i];
    const hi = allAnchors[i + 1];
    if (safeAcres <= hi.acres + 0.0001) {
      if (Math.abs(safeAcres - hi.acres) < 0.0001) {
        return [Math.max(minFee, hi.range[0]), Math.max(minFee, hi.range[1])];
      }
      const span = hi.acres - lo.acres;
      const t = span > 0 ? (safeAcres - lo.acres) / span : 0;
      const estMin = Math.max(minFee, Math.round(lo.range[0] + (hi.range[0] - lo.range[0]) * t));
      const estMax = Math.max(estMin, Math.round(lo.range[1] + (hi.range[1] - lo.range[1]) * t));
      return [estMin, estMax];
    }
  }

  const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
  const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
  return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
}

export function calculateCustomAcreageEstimate(
  pricing: CmsPricingConfig,
  rawAcres: number,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];
  const minFee = pricing.minimumMobilizationFee || 1100;

  if (!density) {
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 1;
  const [rawBaseMin, rawBaseMax] = interpolateClearingRangeForAcres(pricing, density, safeAcres);
  const baseMin = Math.max(minFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = safeAcres >= 5 && pricing.bulkDiscountRate > 0;
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(minFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: false,
    isPerAcreRate: safeAcres >= 5,
    perAcreRange: density.perAcreRange,
  };
}

export function getDensityPreviewForLot(
  density: CmsDensityOption,
  lot?: CmsLotSizeOption
): { min: number; max: number; isPerAcre: boolean } {
  if (!lot || lot.pricingMode === 'perAcre') {
    return {
      min: density.perAcreRange[0],
      max: density.perAcreRange[1],
      isPerAcre: true,
    };
  }

  const fixed = density.fixedRates[lot.id];
  if (fixed) {
    return {
      min: fixed[0],
      max: fixed[1],
      isPerAcre: false,
    };
  }

  return {
    min: Math.round(density.perAcreRange[0] * lot.acres),
    max: Math.round(density.perAcreRange[1] * lot.acres),
    isPerAcre: false,
  };
}

export function calculateDynamicLotEstimate(
  pricing: CmsPricingConfig,
  lotSizeId: string,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const lot =
    pricing.lotSizes.find((item) => item.id === lotSizeId) ?? pricing.lotSizes[0];
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];

  if (!lot || !density) {
    const minFee = pricing.minimumMobilizationFee || 1100;
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const isPerAcreRate = lot.pricingMode === 'perAcre';
  const fixed = density.fixedRates[lot.id];
  const rawBaseMin = isPerAcreRate || !fixed
    ? Math.round(density.perAcreRange[0] * lot.acres)
    : fixed[0];
  const rawBaseMax = isPerAcreRate || !fixed
    ? Math.round(density.perAcreRange[1] * lot.acres)
    : fixed[1];

  const baseMin = Math.max(pricing.minimumMobilizationFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = Boolean(lot.isBulkDiscountEligible && pricing.bulkDiscountRate > 0);
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(pricing.minimumMobilizationFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: Boolean(lot.isFivePlus),
    isPerAcreRate,
    perAcreRange: density.perAcreRange,
  };
}
