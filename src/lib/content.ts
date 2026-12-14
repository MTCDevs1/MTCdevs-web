// Todo el texto del sitio, en español e inglés.
// Las listas van en el mismo orden en los dos idiomas (los íconos se asignan por posición).

export type Lang = "es" | "en";

const es = {
  langLabel: "ES",
  home: "/",
  legal: { privacy: "/privacy", terms: "/terms" },
  whatsappDefault: "Hola, vi la web de MTCDevs y quiero consultar por mi negocio.",
  nav: {
    links: [
      { href: "#solutions", label: "Servicios" },
      { href: "#portfolio", label: "Trabajos" },
      { href: "#process", label: "Cómo trabajamos" },
      { href: "#faq", label: "Preguntas" },
      { href: "#contact", label: "Contacto" },
    ],
    whatsapp: "Escribinos por WhatsApp",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    switchTo: "Ver en inglés",
  },
  hero: {
    badge: "Desarrollo web y automatización desde Montevideo",
    title: "Más clientes y menos trabajo manual",
    titleAccent: "para tu negocio.",
    subtitle:
      "Hacemos la página web de tu negocio y un asistente de WhatsApp que responde consultas a cualquier hora. Vos te ocupás de atender, nosotros de la parte digital.",
    primary: "Hablemos por WhatsApp",
    secondary: "Ver trabajos realizados",
    micro: "La primera charla es gratis y sin compromiso. Respondemos en menos de 24 horas.",
  },
  problems: {
    label: "¿Te pasa esto?",
    title: "Lo que frena",
    titleAccent: "a muchos negocios",
    items: [
      "Clientes que te buscan en Google o Instagram y no te encuentran",
      "Horas perdidas contestando las mismas preguntas por WhatsApp",
      "Ventas que se pierden porque no podés vender ni tomar pedidos online",
      "Planillas, papeles y tareas a mano para manejar el negocio",
    ],
    closing: "Si te sentiste identificado con alguno,",
    closingAccent: "podemos ayudarte.",
  },
  solutions: {
    label: "Servicios",
    title: "Lo que hacemos",
    titleAccent: "por tu negocio",
    subtitle: "No hacemos de todo. Nos enfocamos en lo que trae clientes y te ahorra tiempo.",
    featuredBadge: "Ideal para empezar",
    idealFor: "Ideal para: ",
    cta: "Consultar por esto",
    monthly: "por mes",
    launchBadge: "Precio de lanzamiento",
    pricesNote:
      "Precios de lanzamiento en dólares. Podés pagar en pesos al cambio del día. La cuota mensual incluye hosting, dominio, cambios chicos y soporte.",
    items: [
      {
        title: "Página web para tu negocio",
        forWho: "Comercios, locales de comida, profesionales y servicios.",
        description:
          "Una web propia, rápida y clara, para que quien te busca te encuentre y te escriba.",
        includes: [
          "Diseño a medida, pensado primero para el celular",
          "Botón de WhatsApp, mapa, horarios y datos de contacto",
          "Preparada para aparecer en Google",
        ],
        price: "USD 300",
        pricePrefix: "",
        priceMonthly: "+ USD 25",
        priceNote: "Catálogo o tienda online: se cotiza aparte.",
        message: "Hola, quiero consultar por una página web para mi negocio.",
        featured: true,
      },
      {
        title: "Página web + chatbot de WhatsApp con IA",
        forWho: "Negocios que reciben muchas consultas repetidas.",
        description:
          "Un asistente que contesta precios, horarios y preguntas frecuentes las 24 horas, y te pasa al cliente cuando hace falta una persona.",
        includes: [
          "Todo lo de la página web",
          "Responde con la información de tu negocio",
          "Toma datos de clientes interesados",
          "Te avisa cuando una consulta necesita que la atiendas vos",
        ],
        price: "USD 700",
        pricePrefix: "",
        priceMonthly: "+ USD 59",
        priceNote: "Los mensajes de WhatsApp que cobra Meta se pagan aparte, según el uso.",
        message: "Hola, quiero consultar por una página web con chatbot de WhatsApp para mi negocio.",
        featured: false,
      },
      {
        title: "Sistemas y automatizaciones a medida",
        forWho: "Negocios que manejan todo con planillas, papeles o a mano.",
        description:
          "Herramientas internas, reservas, stock o reportes, y conexión entre las herramientas que ya usás.",
        includes: [
          "Sistemas de gestión pensados para cómo trabajás",
          "Automatización de tareas repetitivas",
          "Integraciones entre tus herramientas",
        ],
        price: "USD 500",
        pricePrefix: "Desde",
        priceMonthly: "",
        priceNote: "Presupuesto cerrado según lo que necesites.",
        message: "Hola, quiero consultar por un sistema o una automatización para mi negocio.",
        featured: false,
      },
    ],
  },
  portfolio: {
    label: "Trabajos realizados",
    title: "Proyectos que ya están",
    titleAccent: "funcionando",
    subtitle: "Entrá a cada sitio y miralo funcionando, en la compu o en el celular.",
    cta: "Ver el sitio",
    imageAlt: "Vista del sitio de",
    items: [
      {
        kind: "Página web institucional · Montevideo",
        description:
          "Sitio para una panadería tradicional del barrio Millán, pensado para que los vecinos la encuentren y sepan cuándo y dónde ir.",
        features: [
          "Historia y presentación del local",
          "Horarios de atención",
          "Dirección, teléfono y mapa de Google",
        ],
        tags: ["Página web", "Comercio local"],
      },
      {
        kind: "Plataforma web para automotora",
        description:
          "Plataforma para la venta de autos usados, con catálogo y reserva de visitas online sin llamadas ni esperas.",
        features: [
          "Catálogo con precio, kilometraje y ficha de cada auto",
          "Reserva de visitas online, con o sin cuenta",
          "Registro e ingreso de usuarios",
        ],
        tags: ["Aplicación web", "Catálogo", "Reservas"],
      },
    ],
  },
  why: {
    label: "Por qué elegirnos",
    title: "¿Por qué",
    titleAccent: "MTCDevs?",
    items: [
      {
        title: "Hablás con quien lo hace",
        description:
          "Sin intermediarios ni call centers: tratás directo con el desarrollador que construye tu solución.",
      },
      {
        title: "Hecho a tu medida",
        description:
          "Antes de escribir una línea de código, entendemos cómo funciona tu negocio y qué necesitás de verdad.",
      },
      {
        title: "Precios accesibles",
        description:
          "Un trabajo profesional no tiene por qué costar una fortuna. Trabajamos con negocios chicos y en crecimiento.",
      },
    ],
  },
  process: {
    label: "Cómo trabajamos",
    title: "Simple y",
    titleAccent: "sin vueltas",
    steps: [
      {
        title: "Charlamos sobre tu negocio",
        description:
          "Una primera charla gratis, por WhatsApp o por llamada, para entender qué necesitás.",
      },
      {
        title: "Te proponemos una solución",
        description:
          "Te pasamos un plan y un presupuesto claros, sin plantillas genéricas ni extras que no precisás.",
      },
      {
        title: "La construimos y la ponemos en marcha",
        description:
          "Te mostramos avances durante el desarrollo y la publicamos cuando estés conforme.",
      },
      {
        title: "Te acompañamos después",
        description:
          "Después del lanzamiento seguimos disponibles para ajustes y mejoras a medida que tu negocio crece.",
      },
    ],
  },
  beforeAfter: {
    label: "El cambio",
    title: "Antes y",
    titleAccent: "después",
    beforeTitle: "Antes",
    afterTitle: "Después",
    before: [
      "Tareas a mano que te comen el día",
      "Poca o ninguna presencia en internet",
      "Información desordenada en papeles y planillas",
      "Consultas que quedan sin responder",
      "Herramientas que no se hablan entre sí",
    ],
    after: [
      "Tareas repetitivas automatizadas",
      "Una web profesional que te representa",
      "Todo ordenado en un solo lugar",
      "Consultas respondidas a cualquier hora",
      "Herramientas conectadas y funcionando juntas",
    ],
  },
  lead: {
    label: "Gratis",
    title: "Diagnóstico gratis de tu negocio online",
    text: "Mandanos el nombre de tu negocio o tu web actual. Revisamos cómo te encuentran hoy en internet y te decimos qué mejorar, sin costo y sin compromiso.",
    cta: "Pedir mi diagnóstico",
    message: "Hola, quiero el diagnóstico gratis de mi negocio. Mi negocio es: ",
  },
  faq: {
    label: "Preguntas frecuentes",
    title: "Lo que",
    titleAccent: "nos suelen preguntar",
    items: [
      {
        q: "¿Cuánto cuesta?",
        a: "Con los precios de lanzamiento, la página web sale USD 300 y la web con chatbot de WhatsApp USD 700, más una cuota mensual de USD 25 o USD 59 que incluye hosting, dominio, cambios chicos y soporte. Las automatizaciones y sistemas arrancan en USD 500 y te pasamos un presupuesto cerrado antes de empezar. Podés pagar en pesos al cambio del día.",
      },
      {
        q: "¿Necesito saber de tecnología?",
        a: "No. Nosotros nos encargamos de la parte técnica y te explicamos todo en palabras simples. Vos nos contás cómo funciona tu negocio.",
      },
      {
        q: "¿Qué pasa después de que la web o el chatbot están funcionando?",
        a: "Seguimos disponibles para cambios, ajustes y mejoras. Si tu negocio cambia, la solución puede crecer con él.",
      },
      {
        q: "¿Trabajan solo con empresas grandes?",
        a: "Al contrario. Trabajamos sobre todo con negocios chicos y medianos: comercios, locales de comida, profesionales y emprendimientos.",
      },
      {
        q: "¿Cómo empezamos?",
        a: "Escribinos por WhatsApp o completá el formulario de contacto. Te respondemos en menos de 24 horas para coordinar la primera charla.",
      },
    ],
  },
  contact: {
    label: "Contacto",
    title: "Contanos sobre",
    titleAccent: "tu negocio",
    subtitle:
      "Completá el formulario o escribinos directo por WhatsApp. La primera charla es gratis y sin compromiso.",
    sentTitle: "¡Mensaje enviado!",
    sentText: "Gracias. Te respondemos en menos de 24 horas.",
    name: "Nombre",
    namePlaceholder: "Tu nombre",
    email: "Email",
    emailPlaceholder: "tu@email.com",
    phone: "WhatsApp o teléfono (opcional)",
    phonePlaceholder: "09X XXX XXX",
    phoneInMessage: "WhatsApp / teléfono",
    businessType: "Rubro",
    businessTypePlaceholder: "Elegí tu rubro",
    businessTypes: [
      "Comercio / Local a la calle",
      "Restaurante, cafetería o panadería",
      "Servicios profesionales",
      "Salud y bienestar",
      "Tienda online",
      "Inmobiliaria",
      "Educación",
      "Automotora",
      "Tecnología / Startup",
      "Otro",
    ],
    message: "¿Qué necesitás?",
    messagePlaceholder: "Contanos a qué se dedica tu negocio y qué te gustaría resolver...",
    error: "No se pudo enviar. Probá de nuevo o escribinos por WhatsApp.",
    sending: "Enviando...",
    send: "Enviar mensaje",
    whatsappNote: "La forma más rápida de hablar con nosotros",
    responseBefore: "Respondemos en menos de",
    responseTime: "24 horas",
    responseAfter: ". Si es urgente, WhatsApp es la vía más rápida.",
  },
  footer: {
    tagline: "Páginas web, chatbots de WhatsApp y automatizaciones para negocios de Montevideo y todo Uruguay.",
    contact: "Contacto",
    follow: "Seguinos",
    rights: "Todos los derechos reservados.",
    privacy: "Política de privacidad",
    terms: "Términos y condiciones",
  },
  floating: {
    tooltip: "¡Hola! ¿Te ayudamos con tu negocio? Escribinos 👋",
    ariaLabel: "Escribinos por WhatsApp",
    close: "Cerrar",
  },
  email: {
    subject: "Consulta desde la web",
    body: "Hola Martin,\n\nQuería consultar por mi negocio:\n\n",
  },
  privacyPage: {
    title: "Política de privacidad",
    updated: "Última actualización:",
    back: "← Volver al inicio",
    sections: [
      {
        text: "En MTCDevs cuidamos tu privacidad. Esta política explica qué datos recopilamos cuando visitás este sitio o te comunicás con nosotros, y cómo los usamos.",
      },
      {
        heading: "Qué datos recopilamos",
        text: "Los datos que nos das directamente, por ejemplo tu nombre, email, teléfono, rubro y los mensajes que nos enviás por el formulario de contacto, por WhatsApp o por email.",
      },
      {
        heading: "Para qué los usamos",
        text: "Los usamos para responder tus consultas, prestarte nuestros servicios y mejorar este sitio. No vendemos ni compartimos tus datos personales con terceros con fines comerciales.",
      },
    ],
    contactHeading: "Contacto",
    contactText: "Si tenés preguntas sobre esta política, escribinos a",
  },
  termsPage: {
    title: "Términos y condiciones",
    updated: "Última actualización:",
    back: "← Volver al inicio",
    sections: [
      { text: "Al acceder o usar el sitio de MTCDevs, aceptás estos términos y condiciones." },
      {
        heading: "Uso del sitio",
        text: "Te comprometés a usar este sitio solo con fines lícitos y de acuerdo con las leyes aplicables.",
      },
      {
        heading: "Propiedad intelectual",
        text: "Todo el contenido de este sitio, incluidos textos, gráficos y logos, pertenece a MTCDevs y está protegido por las leyes de propiedad intelectual.",
      },
      {
        heading: "Responsabilidad",
        text: "Este sitio se ofrece \"tal cual\". MTCDevs no garantiza que toda la información publicada esté completa o libre de errores.",
      },
    ],
    contactHeading: "Contacto",
    contactText: "Si tenés preguntas sobre estos términos, escribinos a",
  },
};

export type Content = typeof es;

const en: Content = {
  langLabel: "EN",
  home: "/en",
  legal: { privacy: "/en/privacy", terms: "/en/terms" },
  whatsappDefault: "Hi, I saw the MTCDevs website and I'd like to ask about my business.",
  nav: {
    links: [
      { href: "#solutions", label: "Services" },
      { href: "#portfolio", label: "Work" },
      { href: "#process", label: "How we work" },
      { href: "#faq", label: "FAQ" },
      { href: "#contact", label: "Contact" },
    ],
    whatsapp: "Message us on WhatsApp",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    switchTo: "Ver en español",
  },
  hero: {
    badge: "Web development and automation from Montevideo, Uruguay",
    title: "More customers and less manual work",
    titleAccent: "for your business.",
    subtitle:
      "We build your business website and an AI WhatsApp assistant that answers questions around the clock. You focus on your customers, we handle the digital side.",
    primary: "Chat with us on WhatsApp",
    secondary: "See our work",
    micro: "The first call is free, with no commitment. We reply within 24 hours.",
  },
  problems: {
    label: "Sound familiar?",
    title: "What holds",
    titleAccent: "many businesses back",
    items: [
      "Customers look for you on Google or Instagram and can't find you",
      "Hours lost answering the same questions on WhatsApp",
      "Sales slip away because you can't sell or take orders online",
      "Spreadsheets, paperwork and manual tasks to run the business",
    ],
    closing: "If any of these sound familiar,",
    closingAccent: "we can help.",
  },
  solutions: {
    label: "Services",
    title: "What we do",
    titleAccent: "for your business",
    subtitle: "We don't do everything. We focus on what brings in customers and saves you time.",
    featuredBadge: "Best place to start",
    idealFor: "Ideal for: ",
    cta: "Ask about this",
    monthly: "per month",
    launchBadge: "Launch price",
    pricesNote:
      "Launch prices in US dollars. The monthly fee covers hosting, domain, small changes and support.",
    items: [
      {
        title: "A website for your business",
        forWho: "Shops, restaurants and cafés, professionals and service businesses.",
        description:
          "A fast, clear website of your own, so people looking for you find you and get in touch.",
        includes: [
          "Custom design, built mobile-first",
          "WhatsApp button, map, opening hours and contact details",
          "Ready to show up on Google",
        ],
        price: "USD 300",
        pricePrefix: "",
        priceMonthly: "+ USD 25",
        priceNote: "Catalog or online store: quoted separately.",
        message: "Hi, I'd like to ask about a website for my business.",
        featured: true,
      },
      {
        title: "Website + AI WhatsApp chatbot",
        forWho: "Businesses that get lots of repeat questions.",
        description:
          "An assistant that answers prices, opening hours and common questions 24/7, and hands the customer over to you when a person is needed.",
        includes: [
          "Everything in the website package",
          "Answers with your business's own information",
          "Collects details from interested customers",
          "Lets you know when a conversation needs you",
        ],
        price: "USD 700",
        pricePrefix: "",
        priceMonthly: "+ USD 59",
        priceNote: "WhatsApp message fees charged by Meta are billed separately, based on usage.",
        message: "Hi, I'd like to ask about a website with a WhatsApp chatbot for my business.",
        featured: false,
      },
      {
        title: "Custom systems and automation",
        forWho: "Businesses that run on spreadsheets, paperwork or manual work.",
        description:
          "Internal tools, bookings, inventory or reports, plus connections between the tools you already use.",
        includes: [
          "Management systems built around how you work",
          "Automation of repetitive tasks",
          "Integrations between your tools",
        ],
        price: "USD 500",
        pricePrefix: "From",
        priceMonthly: "",
        priceNote: "Fixed quote based on what you need.",
        message: "Hi, I'd like to ask about a custom system or automation for my business.",
        featured: false,
      },
    ],
  },
  portfolio: {
    label: "Our work",
    title: "Projects that are",
    titleAccent: "already live",
    subtitle: "Open each site and see it working, on desktop or on your phone. Both sites are in Spanish.",
    cta: "Visit the site",
    imageAlt: "Screenshot of the website for",
    items: [
      {
        kind: "Business website · Montevideo, Uruguay",
        description:
          "Website for a traditional neighborhood bakery in Montevideo, built so locals can find it and know when and where to go.",
        features: [
          "The shop's story and presentation",
          "Opening hours",
          "Address, phone number and Google map",
        ],
        tags: ["Website", "Local business"],
      },
      {
        kind: "Web platform for a car dealership",
        description:
          "Platform for selling used cars, with a catalog and online visit booking, no calls or waiting.",
        features: [
          "Catalog with price, mileage and a detail page for each car",
          "Online visit booking, with or without an account",
          "User sign-up and login",
        ],
        tags: ["Web app", "Catalog", "Bookings"],
      },
    ],
  },
  why: {
    label: "Why us",
    title: "Why",
    titleAccent: "MTCDevs?",
    items: [
      {
        title: "You talk to the person building it",
        description:
          "No middlemen or call centers: you deal directly with the developer who builds your solution.",
      },
      {
        title: "Built around your business",
        description:
          "Before writing a line of code, we learn how your business works and what you actually need.",
      },
      {
        title: "Affordable",
        description:
          "Professional work doesn't have to cost a fortune. We work with small and growing businesses.",
      },
    ],
  },
  process: {
    label: "How we work",
    title: "Simple and",
    titleAccent: "straightforward",
    steps: [
      {
        title: "We talk about your business",
        description:
          "A free first conversation, on WhatsApp or a call, to understand what you need.",
      },
      {
        title: "We propose a solution",
        description:
          "You get a clear plan and quote, with no generic templates or extras you don't need.",
      },
      {
        title: "We build it and launch it",
        description:
          "We show you progress along the way and launch when you're happy with it.",
      },
      {
        title: "We stay with you",
        description:
          "After launch we're still around for tweaks and improvements as your business grows.",
      },
    ],
  },
  beforeAfter: {
    label: "The change",
    title: "Before and",
    titleAccent: "after",
    beforeTitle: "Before",
    afterTitle: "After",
    before: [
      "Manual tasks that eat up your day",
      "Little or no online presence",
      "Information scattered across paper and spreadsheets",
      "Questions that go unanswered",
      "Tools that don't talk to each other",
    ],
    after: [
      "Repetitive tasks automated",
      "A professional website that represents you",
      "Everything organized in one place",
      "Questions answered at any hour",
      "Tools connected and working together",
    ],
  },
  lead: {
    label: "Free",
    title: "Free review of your business online",
    text: "Send us your business name or your current website. We'll look at how people find you online today and tell you what to improve, free and with no commitment.",
    cta: "Get my free review",
    message: "Hi, I'd like the free review of my business. My business is: ",
  },
  faq: {
    label: "FAQ",
    title: "What people",
    titleAccent: "usually ask us",
    items: [
      {
        q: "How much does it cost?",
        a: "At our launch prices, a website is USD 300 and a website with a WhatsApp chatbot is USD 700, plus a monthly fee of USD 25 or USD 59 that covers hosting, domain, small changes and support. Automation and custom systems start at USD 500, and you get a fixed quote before we start.",
      },
      {
        q: "Do I need to know anything about technology?",
        a: "No. We handle the technical side and explain everything in plain language. You tell us how your business works.",
      },
      {
        q: "What happens once the website or chatbot is live?",
        a: "We're still around for changes, tweaks and improvements. If your business changes, the solution can grow with it.",
      },
      {
        q: "Do you only work with big companies?",
        a: "Quite the opposite. We mostly work with small and medium businesses: shops, restaurants, professionals and startups.",
      },
      {
        q: "How do we get started?",
        a: "Message us on WhatsApp or fill out the contact form. We reply within 24 hours to set up the first call.",
      },
    ],
  },
  contact: {
    label: "Contact",
    title: "Tell us about",
    titleAccent: "your business",
    subtitle:
      "Fill out the form or message us directly on WhatsApp. The first call is free, with no commitment.",
    sentTitle: "Message sent!",
    sentText: "Thanks. We'll reply within 24 hours.",
    name: "Name",
    namePlaceholder: "Your name",
    email: "Email",
    emailPlaceholder: "you@company.com",
    phone: "WhatsApp or phone (optional)",
    phonePlaceholder: "Include your country code",
    phoneInMessage: "WhatsApp / phone",
    businessType: "Industry",
    businessTypePlaceholder: "Select your industry",
    businessTypes: [
      "Retail / Physical store",
      "Restaurant, café or bakery",
      "Professional services",
      "Health and wellness",
      "Online store",
      "Real estate",
      "Education",
      "Car dealership",
      "Technology / Startup",
      "Other",
    ],
    message: "What do you need?",
    messagePlaceholder: "Tell us what your business does and what you'd like to solve...",
    error: "Something went wrong. Please try again or message us on WhatsApp.",
    sending: "Sending...",
    send: "Send message",
    whatsappNote: "The fastest way to reach us",
    responseBefore: "We reply within",
    responseTime: "24 hours",
    responseAfter: ". If it's urgent, WhatsApp is the fastest way.",
  },
  footer: {
    tagline: "Websites, WhatsApp chatbots and automation for small businesses. Based in Montevideo, Uruguay.",
    contact: "Contact",
    follow: "Follow us",
    rights: "All rights reserved.",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
  },
  floating: {
    tooltip: "Hi! Can we help with your business? Message us 👋",
    ariaLabel: "Message us on WhatsApp",
    close: "Close",
  },
  email: {
    subject: "Inquiry from the website",
    body: "Hi Martin,\n\nI'd like to ask about my business:\n\n",
  },
  privacyPage: {
    title: "Privacy Policy",
    updated: "Last updated:",
    back: "← Back to home",
    sections: [
      {
        text: "MTCDevs cares about your privacy. This policy explains what information we collect when you visit this site or contact us, and how we use it.",
      },
      {
        heading: "Information we collect",
        text: "Information you give us directly, such as your name, email, phone number, industry and the messages you send through the contact form, WhatsApp or email.",
      },
      {
        heading: "How we use it",
        text: "We use it to reply to your inquiries, provide our services and improve this site. We do not sell or share your personal information with third parties for marketing purposes.",
      },
    ],
    contactHeading: "Contact",
    contactText: "If you have any questions about this policy, email us at",
  },
  termsPage: {
    title: "Terms of Service",
    updated: "Last updated:",
    back: "← Back to home",
    sections: [
      { text: "By accessing or using the MTCDevs website, you agree to these Terms of Service." },
      {
        heading: "Use of the website",
        text: "You agree to use this website only for lawful purposes and in line with applicable laws.",
      },
      {
        heading: "Intellectual property",
        text: "All content on this website, including text, graphics and logos, belongs to MTCDevs and is protected by intellectual property laws.",
      },
      {
        heading: "Disclaimer",
        text: "This website is provided \"as is\". MTCDevs makes no guarantee that all information on it is complete or error-free.",
      },
    ],
    contactHeading: "Contact",
    contactText: "If you have any questions about these terms, email us at",
  },
};

export const content: Record<Lang, Content> = { es, en };
