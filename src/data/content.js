export const emotionalSigns = [
  {
    id: 'no-sabe',
    title: 'No sabe por dónde empezar',
    text: 'y evita el tema cada vez que le preguntas qué quiere estudiar.',
    icon: 'compass-off',
  },
  {
    id: 'duda-carreras',
    title: 'Duda entre dos o tres carreras',
    text: 'completamente distintas y no tiene criterios claros para compararlas.',
    icon: 'split',
  },
  {
    id: 'duda-si-mismo',
    title: 'Tiene una idea en mente, pero duda de sí mismo',
    text: '—en el fondo teme no ser «suficientemente inteligente» o equivocarse frente a todos.',
    icon: 'shield-question',
  },
  {
    id: 'presion',
    title: 'Siente presión',
    text: 'por elegir «algo que dé dinero» o por seguir lo que hacen sus amigos.',
    icon: 'weight',
  },
];

export const methodSteps = [
  {
    step: '01',
    label: 'Vocación',
    question: '¿Quién soy?',
    title: 'Primero, la Vocación',
    body: 'Antes de hablar de universidades, tu hijo descubre sus ',
    highlights: [
      { bold: 'verbos', text: ' (las acciones que disfruta hacer) y sus ' },
      { bold: 'sustantivos', text: ' (los temas que le interesan). ' },
    ],
    example:
      'Por ejemplo: que le gusten los animales no significa automáticamente que deba estudiar Veterinaria; podría querer curarlos, entrenarlos o investigarlos.',
    accent: 'turquoise',
  },
  {
    step: '02',
    label: 'Ocupación',
    question: '¿Qué lugar quiero ocupar en el mundo?',
    title: 'Segundo, la Ocupación',
    body: 'Visualiza su gran sueño, el estilo de vida y la contribución que quiere hacer.',
    highlights: [],
    example: null,
    accent: 'mixed',
  },
  {
    step: '03',
    label: 'Profesión',
    question: '¿Qué llave me acerca a ese sueño?',
    title: 'Tercero, la Profesión',
    body: 'Recién aquí usamos el test vocacional (modelo RIASEC) y herramientas reales de investigación para comparar carreras, mallas curriculares e instituciones.',
    highlights: [],
    example: null,
    accent: 'gold',
  },
];

export const missions = [
  {
    id: 'bienvenida',
    badge: 'Inicio',
    title: 'Bienvenida',
    description:
      'Preparación para la aventura y cómo usar su Ruta Vocacional Personal.',
    image: '/images/portada-inicio.jpg',
    alt: 'Portada de Inicio: Bienvenida — Decide tu futuro',
  },
  {
    id: 'mision-1',
    badge: 'Misión 1',
    title: 'Vocación',
    description:
      'Descubre sus intereses naturales combinando sus verbos y los cuatro mundos de sustantivos.',
    image: '/images/portada-vocacion.jpg',
    alt: 'Portada de Misión 1: Vocación',
  },
  {
    id: 'mision-2',
    badge: 'Misión 2',
    title: 'Ocupación',
    description:
      'Explora territorios ocupacionales y conecta con su visión de futuro.',
    image: '/images/portada-ocupacion.jpg',
    alt: 'Portada de Misión 2: Ocupación',
  },
  {
    id: 'mision-3',
    badge: 'Misión 3',
    title: 'Profesión',
    description:
      'Realiza el test vocacional interactivo (modelo RIASEC), aprende a interpretar sus resultados e investiga carreras, mallas y dónde estudiar.',
    image: '/images/portada-profesion.jpg',
    alt: 'Portada de Misión 3: Profesión',
  },
  {
    id: 'mision-4',
    badge: 'Misión 4',
    title: 'Miedos y limitantes',
    description:
      'Identifica y cuestiona las creencias que lo paralizan («no soy capaz», «esa carrera no da dinero»).',
    image: '/images/portada-miedos.jpg',
    alt: 'Portada de Misión 4: Miedos y limitantes',
  },
  {
    id: 'mision-5',
    badge: 'Misión 5',
    title: 'Decisión',
    description:
      'Aprende a comunicar sus opciones a la familia, conoce alternativas responsables si necesita tiempo («La puerta falsa») y arma su plan de acción.',
    image: '/images/portada-decision.jpg',
    alt: 'Portada de Misión 5: Decisión',
  },
  {
    id: 'cierre',
    badge: 'Cierre',
    title: 'Cierre',
    description:
      'Comprende que su vida es mucho más que una carrera y que su crecimiento apenas comienza.',
    image: '/images/portada-cierre.jpg',
    alt: 'Portada de Cierre: Mucho más que una carrera',
  },
];

export const offerIncludes = [
  '15 videoclases prácticas (5 misiones centrales) + sesiones de bienvenida y cierre',
  'Acceso al test vocacional interactivo (modelo RIASEC)',
  'Actividades prácticas de autoconocimiento y reflexión',
  'Plantilla de texto para construir su Ruta Vocacional Personal',
  '12 meses de acceso ilimitado desde cualquier dispositivo',
];

export const faqItems = [
  {
    id: 'ya-tiene-carrera',
    question: '¿Sirve si mi hijo ya tiene una carrera en mente?',
    answer:
      'Sí. Le ayudará a validar si esa opción nace de su verdadera vocación o de una presión externa, y a investigar la malla curricular con criterio antes de dar el paso.',
  },
  {
    id: 'carrera-definitiva',
    question: '¿Tiene que salir con una carrera definitiva al terminar?',
    answer:
      'No prometemos una fórmula mágica. El objetivo es que salga con criterios claros, 2 o 3 alternativas bien investigadas y un próximo paso concreto —o una elección fundamentada— sin la parálisis inicial.',
  },
  {
    id: 'sentarme-con-el',
    question: '¿Necesito sentarme con él en todas las clases?',
    answer:
      'No. El curso está diseñado para que lo haga a su ritmo y en privado. Sin embargo, conversar con él al final de cada misión potencia muchísimo el proceso.',
  },
  {
    id: 'como-recibo-acceso',
    question: '¿Cómo recibo el acceso?',
    answer:
      'Inmediatamente después de realizar el pago en Hotmart, recibirás un correo con los datos de ingreso a la plataforma.',
  },
  {
    id: 'duda-antes-de-comprar',
    question: '¿Tengo alguna duda antes de comprar?',
    answer:
      'Puedes escribirme directamente por WhatsApp y te ayudo a resolverla',
    hasWhatsAppLink: true,
  },
];
