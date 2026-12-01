export type Language = 'en' | 'es';

export interface ProjectItem {
  id: string;
  index: string;
  year: string;
  title: string;
  category: string;
  summary: string;
  details: string;
  highlights: string[];
  role: string;
  tags: string[];
  visualVariant: 'screenshot';
  imageUrl?: string;
  secondaryImageUrl?: string;
  imageAlt: string;
  liveUrl?: string;
  repoUrl?: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  summary: string;
}

export interface DisciplineItem {
  title: string;
  description: string;
}

export interface EthosStep {
  term: string;
  meaning: string;
}

export interface PortfolioProfile {
  name: string;
  subname: string;
  fullName: string;
  monogram: string;
  email: string;
  socials: {
    label: string;
    href: string;
  }[];
}

export interface LocaleContent {
  metaTitle: string;
  nav: {
    work: string;
    about: string;
    experience: string;
    contact: string;
    menuOpen: string;
    menuClose: string;
    switchThemeToDark: string;
    switchThemeToLight: string;
  };
  hero: {
    availability: string;
    headlinePrefix: string;
    headlineAccent: string;
    subtitle: string;
    primaryCta: string;
    facts: {
      mottoLabel: string;
      mottoValue: string;
      focusLabel: string;
      focusValue: string;
      languagesLabel: string;
      languagesValue: string;
      emailLabel: string;
    };
  };
  work: {
    index: string;
    title: string;
    intro: string;
    viewCaseLabel: string;
    closeModalLabel: string;
    roleLabel: string;
    yearLabel: string;
    highlightsLabel: string;
    liveLinkLabel: string;
    repoLinkLabel: string;
    items: ProjectItem[];
  };
  about: {
    index: string;
    title: string;
    lead: string;
    paragraphs: string[];
    visionStatement: string;
    mottoLatin: string;
    mottoTranslation: string;
    ethosSteps: EthosStep[];
    disciplinesHeading: string;
    disciplines: DisciplineItem[];
  };
  experience: {
    index: string;
    title: string;
    intro: string;
    items: ExperienceItem[];
  };
  contact: {
    index: string;
    title: string;
    description: string;
    directLabel: string;
    copyEmail: string;
    copied: string;
    sendEmail: string;
    tagline: string;
    socialsLabel: string;
    backToTop: string;
    rights: string;
  };
}

/**
 * SINGLE SOURCE OF TRUTH — VICREA Digital Labs official identity and contact details.
 */
export const PROFILE: PortfolioProfile = {
  name: 'VICREA',
  subname: 'Digital Labs',
  fullName: 'VICREA Digital Labs',
  monogram: 'VC',
  email: 'vicrea.digitallabs@yahoo.com',
  socials: [],
};

/**
 * BILINGUAL CONTENT — English (`en`) is the default language.
 */
export const CONTENT: Record<Language, LocaleContent> = {
  en: {
    metaTitle: 'VICREA Digital Labs — Veni. Vidi. Creavi.',
    nav: {
      work: 'Work',
      about: 'About Us',
      experience: 'Mission & Vision',
      contact: 'Contact',
      menuOpen: 'Menu',
      menuClose: 'Close',
      switchThemeToDark: 'Switch to dark theme',
      switchThemeToLight: 'Switch to light theme',
    },
    hero: {
      availability: 'Veni. Vidi. Creavi.',
      headlinePrefix: 'We turn ideas into ',
      headlineAccent: 'digital experiences.',
      subtitle:
        'Ideas imagined. Technology created. From modern websites and custom software applications to immersive virtual experiences, VICREA Digital Labs builds solutions tailored to real-world needs.',
      primaryCta: 'Start a project',
      facts: {
        mottoLabel: 'Motto',
        mottoValue: 'We came. We saw. We created.',
        focusLabel: 'Services',
        focusValue: 'Web, Software & Virtual Experiences',
        languagesLabel: 'Languages',
        languagesValue: 'English & Spanish',
        emailLabel: 'Direct',
      },
    },
    work: {
      index: '01',
      title: 'Selected Work',
      intro:
        'Six flagship projects spanning enterprise ERP architecture, 3D WebXR virtual tours, production mobile software, clinical inventory management, and full-stack e-commerce.',
      viewCaseLabel: 'View case notes',
      closeModalLabel: 'Close',
      roleLabel: 'Discipline',
      yearLabel: 'Year',
      highlightsLabel: 'Technical highlights',
      liveLinkLabel: 'Live preview',
      repoLinkLabel: 'Repository',
      items: [
        {
          id: 'erp-general',
          index: '01',
          year: '2026',
          title: 'ERP General — Multi-Module Enterprise System',
          category: 'Software Development',
          summary:
            'A multi-module business operations platform covering electronic invoicing (SAT FEL), accounts receivable and payable, multi-warehouse inventory, field collectors, and custom D3.js analytics.',
          details:
            'Built with a layered Node.js and Express backend connected to Oracle Database alongside a modular React + Vite client. Includes custom D3.js chart components, PDF/Excel document exports, guided onboarding tours, and Cypress end-to-end verification.',
          highlights: [
            'Layered API architecture (routes, controllers, services, repositories, and mappers) over Oracle DB.',
            'Custom responsive D3.js chart library, SAT FEL invoice workflows, and PDF/XLSX export pipelines.',
            'Automated end-to-end test suite with Cypress across core operational modules.',
          ],
          role: 'Full-Stack Architecture & Frontend Engineering',
          tags: ['React', 'Node.js', 'Oracle DB', 'D3.js', 'Cypress'],
          visualVariant: 'screenshot',
          imageUrl: '/projects/erp-workspace.png',
          secondaryImageUrl: '/projects/erp-graficos.png',
          imageAlt: 'ERP General workspace interface and operations dashboard',
        },
        {
          id: 'proyecto-360',
          index: '02',
          year: '2026',
          title: 'Mirador del Sol — 360° Virtual Tour & WebXR',
          category: 'Immersive Virtual Experiences',
          summary:
            'An interactive architectural walkthrough rendering panoramic interiors in real time with Three.js, spatial 3D portals, an elevator floor selector, and WebXR headset support.',
          details:
            'Engineered around a lightweight ES-module Three.js engine with JSON-driven property definitions, interactive 2D glassmorphism HUD overlays, zoom and auto-rotation controls, and automatic transition into immersive VR mode.',
          highlights: [
            'Real-time equirectangular 360° rendering with smooth camera interpolation via Three.js and WebGL.',
            'JSON-driven multi-building loader with interactive 3D room portals and floor-by-floor elevator modal.',
            'Dual 2D HUD and WebXR VR interface that adapts cleanly across desktop, mobile, and headsets.',
          ],
          role: '3D Engine & Interface Development',
          tags: ['Three.js', 'WebGL', 'WebXR', 'Tailwind CSS'],
          visualVariant: 'screenshot',
          imageUrl: '/projects/proyecto360.png',
          imageAlt: 'Mirador del Sol 360 virtual tour lobby and elevator HUD',
        },
        {
          id: 'fc-fitness',
          index: '03',
          year: '2026',
          title: 'FC Fitness — Gym Operations Mobile App',
          category: 'Software Development',
          summary:
            'A production React Native and Expo application built to manage gym memberships, member status tracking, monthly revenue analytics, payment history, and direct WhatsApp renewals.',
          details:
            'Backed by Supabase with offline-friendly AsyncStorage caching, scheduled expiration reminders, SVG revenue charts, multi-theme support, EAS live updates, and an illustrated operator manual.',
          highlights: [
            'Cross-platform React Native (Expo New Architecture) connected to Supabase PostgreSQL.',
            'Real-time membership status indicators, expiration alerts, and one-tap WhatsApp member outreach.',
            'Custom SVG circular progress and sparkline charts with selectable light and dark themes.',
          ],
          role: 'Mobile Engineering & Product Design',
          tags: ['React Native', 'Expo', 'Supabase', 'WhatsApp API'],
          visualVariant: 'screenshot',
          imageUrl: '/projects/fc-fitness.png',
          imageAlt:
            'FC Fitness mobile application dashboard and member management screens',
        },
        {
          id: 'vision-2020',
          index: '04',
          year: '2026',
          title: 'Visión 20/20 — Optical Inventory System',
          category: 'Software Development',
          summary:
            'A clinical optical inventory platform built with React, TypeScript, Tailwind CSS, Express, and Prisma ORM over serverless PostgreSQL for frames, lenses, contact lenses, and low-stock alerts.',
          details:
            'Engineered end-to-end with strict TypeScript across frontend and backend, Zod schema validation, Helmet security headers, real-time stock adjustments, dual table/card views, and a product specification drawer.',
          highlights: [
            'Typed Express + Zod REST API backed by Prisma ORM and PostgreSQL (Neon Serverless).',
            'Clinical KPI strip tracking inventory value, projected margin, catalog health, and low-stock alerts.',
            'Keyboard-accessible search, category filtering, inline stock controls, and product detail drawer.',
          ],
          role: 'Full-Stack TypeScript & Database Design',
          tags: ['React 19', 'TypeScript', 'Express', 'Prisma', 'PostgreSQL'],
          visualVariant: 'screenshot',
          imageUrl: '/projects/vision-2020.png',
          imageAlt: 'Visión 20/20 optical inventory management interface',
        },
        {
          id: 'casa-los-robles',
          index: '05',
          year: '2026',
          title: 'Casa Los Robles — 360° Residential Tour & WebXR',
          category: 'Immersive Virtual Experiences',
          summary:
            'A multi-level residential virtual tour covering basement lounge & cinema, ground floor living areas, double garage, garden patio, and upper-level suites in real-time 360°.',
          details:
            'Built on the modular Three.js + WebXR architecture with a live property switcher, floor-level navigation across basement (S1), ground floor (N1), and upper floor (N2), spatial room hotspots, and interactive area/status indicators.',
          highlights: [
            'Full 3-level residential navigation (S1 Basement Lounge, N1 Ground Floor, N2 Upper Suites) via interactive 3D portals.',
            'Integrated multi-property catalog selector and bottom room switcher with square-meter metadata.',
            'Real-time Three.js equirectangular rendering with zoom, auto-rotation, and WebXR headset compatibility.',
          ],
          role: '3D Engine & Spatial Architecture',
          tags: ['Three.js', 'WebGL', 'WebXR', 'JSON Schema'],
          visualVariant: 'screenshot',
          imageUrl: '/projects/casa-los-robles.png',
          imageAlt:
            'Casa Los Robles 360 virtual residential living room and floor HUD',
        },
        {
          id: 'tienda-online',
          index: '06',
          year: '2026',
          title: 'Tienda Online — Full-Stack E-Commerce & REST API',
          category: 'Web Development',
          summary:
            'A full-stack online storefront and management platform pairing a redesigned React + Vite client with a Node.js, Express, Sequelize, and SQL Server REST API.',
          details:
            'Features role-based JWT authentication (admin and customer flows), account email verification via Nodemailer, category filtering, live inventory stock validation, persistent shopping cart, and multi-item order processing.',
          highlights: [
            'Node.js + Express REST API backed by Sequelize ORM and SQL Server with JWT role protection.',
            'Editorial storefront catalog with category filters, stock status indicators, quantity steppers, and cart checkout.',
            'Full administrative modules for products, categories, clients, users, and active order tracking.',
          ],
          role: 'Full-Stack Engineering & Visual Redesign',
          tags: ['React', 'Node.js', 'Express', 'Sequelize', 'SQL Server', 'JWT'],
          visualVariant: 'screenshot',
          imageUrl: '/projects/tienda-online.png',
          secondaryImageUrl: '/projects/tienda-login.png',
          imageAlt:
            'Tienda Online redesigned product catalog and checkout interface',
        },
      ],
    },
    about: {
      index: '02',
      title: 'About Us',
      lead: 'We turn ideas into digital experiences.',
      paragraphs: [
        'At VICREA Digital Labs, we believe every great idea deserves the right technology to become reality. We are a technology-driven team focused on designing, developing, and delivering digital solutions that help businesses grow, innovate, and adapt to an ever-evolving digital world.',
        'From modern websites and custom software applications to immersive virtual experiences, we combine technical expertise, creativity, and a passion for innovation to build solutions tailored to real-world needs.',
        "We don't just build digital products — we create experiences, solve problems, and bring ideas to life.",
      ],
      visionStatement:
        'Our vision is to transform ideas into technology that makes a difference.',
      mottoLatin: 'Veni. Vidi. Creavi.',
      mottoTranslation: 'We came. We saw. We created.',
      ethosSteps: [
        { term: 'Veni', meaning: 'We arrive with an idea.' },
        { term: 'Vidi', meaning: 'We envision what is possible.' },
        { term: 'Creavi', meaning: 'We build it.' },
      ],
      disciplinesHeading: 'Our Services',
      disciplines: [
        {
          title: 'Web Development',
          description:
            'We design and develop modern, responsive, and high-performance websites tailored to your business goals and digital presence.',
        },
        {
          title: 'Software Development',
          description:
            'We build custom software solutions, business applications, and digital platforms designed to streamline processes and solve complex challenges.',
        },
        {
          title: 'Immersive Virtual Experiences',
          description:
            'We create interactive virtual tours and immersive digital experiences that allow people to explore spaces and environments in new ways.',
        },
        {
          title: 'Digital Innovation',
          description:
            'We explore and integrate emerging technologies to create innovative solutions that enhance experiences, improve efficiency, and unlock new possibilities.',
        },
      ],
    },
    experience: {
      index: '03',
      title: 'Mission & Vision',
      intro:
        'The principles guiding every product, platform, and digital experience built at VICREA Digital Labs.',
      items: [
        {
          period: 'Our Mission',
          role: 'Purposeful Engineering',
          organization: 'Technology · Creativity · Execution',
          summary:
            'To develop innovative digital solutions that empower businesses and individuals through technology, creativity, and purposeful engineering.',
        },
        {
          period: 'Our Vision',
          role: 'Shaping Digital Interaction',
          organization: 'Products · Experiences · Impact',
          summary:
            'To become a technology company recognized for creating innovative digital products and experiences that shape the way people and businesses interact with technology.',
        },
        {
          period: 'Veni. Vidi. Creavi.',
          role: 'We came. We saw. We created.',
          organization: 'Ideas imagined. Technology created.',
          summary:
            'Veni — We arrive with an idea. Vidi — We envision what is possible. Creavi — We build it.',
        },
      ],
    },
    contact: {
      index: '04',
      title: 'Start a conversation',
      description:
        'Have an idea, business platform, or immersive experience in mind? Reach out to VICREA Digital Labs directly by email.',
      directLabel: 'Direct inquiry',
      copyEmail: 'Copy email',
      copied: 'Copied',
      sendEmail: 'Send email',
      tagline: 'Ideas imagined. Technology created.',
      socialsLabel: 'Links',
      backToTop: 'Back to top',
      rights: 'All rights reserved.',
    },
  },

  es: {
    metaTitle: 'VICREA Digital Labs — Veni. Vidi. Creavi.',
    nav: {
      work: 'Proyectos',
      about: 'Nosotros',
      experience: 'Misión y Visión',
      contact: 'Contacto',
      menuOpen: 'Menú',
      menuClose: 'Cerrar',
      switchThemeToDark: 'Cambiar a modo oscuro',
      switchThemeToLight: 'Cambiar a modo claro',
    },
    hero: {
      availability: 'Veni. Vidi. Creavi.',
      headlinePrefix: 'Transformamos ideas en ',
      headlineAccent: 'experiencias digitales.',
      subtitle:
        'Ideas imaginadas. Tecnología creada. Desde sitios web modernos y software a medida hasta experiencias virtuales inmersivas, en VICREA Digital Labs construimos soluciones para necesidades reales.',
      primaryCta: 'Iniciar proyecto',
      facts: {
        mottoLabel: 'Lema',
        mottoValue: 'Vinimos. Vimos. Creamos.',
        focusLabel: 'Servicios',
        focusValue: 'Web, Software y Experiencias 3D',
        languagesLabel: 'Idiomas',
        languagesValue: 'Inglés y Español',
        emailLabel: 'Directo',
      },
    },
    work: {
      index: '01',
      title: 'Proyectos Selectos',
      intro:
        'Seis proyectos representativos que abarcan arquitectura ERP empresarial, recorridos virtuales WebXR, aplicaciones móviles en producción, inventario clínico y comercio electrónico full-stack.',
      viewCaseLabel: 'Ver detalles',
      closeModalLabel: 'Cerrar',
      roleLabel: 'Disciplina',
      yearLabel: 'Año',
      highlightsLabel: 'Puntos clave',
      liveLinkLabel: 'Vista previa',
      repoLinkLabel: 'Repositorio',
      items: [
        {
          id: 'erp-general',
          index: '01',
          year: '2026',
          title: 'ERP General — Sistema Empresarial Multi-Módulo',
          category: 'Desarrollo de Software',
          summary:
            'Plataforma de operaciones empresariales que integra facturación electrónica (SAT FEL), cuentas por cobrar y pagar, inventario multi-bodega, cobradores en ruta y analítica con D3.js.',
          details:
            'Construido con backend por capas en Node.js y Express sobre Oracle Database junto a un cliente modular en React + Vite. Incluye librería propia de gráficos en D3.js, exportación a PDF y Excel, tutoriales guiados y pruebas E2E en Cypress.',
          highlights: [
            'Arquitectura limpia por capas (rutas, controladores, servicios, repositorios y mappers) sobre Oracle DB.',
            'Galería propia de gráficos responsivos con D3.js, flujos de facturación FEL y exportación a PDF/XLSX.',
            'Suite automatizada de pruebas de extremo a extremo con Cypress en los módulos principales.',
          ],
          role: 'Arquitectura Full-Stack e Ingeniería Frontend',
          tags: ['React', 'Node.js', 'Oracle DB', 'D3.js', 'Cypress'],
          visualVariant: 'screenshot',
          imageUrl: '/projects/erp-workspace.png',
          secondaryImageUrl: '/projects/erp-graficos.png',
          imageAlt: 'Panel principal y módulos del sistema ERP General',
        },
        {
          id: 'proyecto-360',
          index: '02',
          year: '2026',
          title: 'Mirador del Sol — Recorrido Virtual 360° & WebXR',
          category: 'Experiencias Virtuales Inmersivas',
          summary:
            'Recorrido arquitectónico interactivo que renderiza interiores panorámicos en tiempo real con Three.js, portales 3D entre ambientes, selector de niveles tipo elevador y soporte WebXR.',
          details:
            'Desarrollado sobre un motor modular en Three.js con carga dinámica de propiedades desde JSON, interfaz 2D estilo glassmorphism, controles de zoom y auto-rotación, y transición inmersiva a realidad virtual.',
          highlights: [
            'Renderizado equirectangular 360° en tiempo real con interpolación fluida de cámara en Three.js y WebGL.',
            'Cargador multipropiedad basado en JSON con portales 3D entre habitaciones y selector por pisos.',
            'Interfaz dual 2D y WebXR que se adapta con fluidez entre escritorio, móvil y visores VR.',
          ],
          role: 'Motor 3D y Desarrollo de Interfaz',
          tags: ['Three.js', 'WebGL', 'WebXR', 'Tailwind CSS'],
          visualVariant: 'screenshot',
          imageUrl: '/projects/proyecto360.png',
          imageAlt:
            'Lobby principal en 360 grados de Mirador del Sol con HUD y elevador',
        },
        {
          id: 'fc-fitness',
          index: '03',
          year: '2026',
          title: 'FC Fitness — App Móvil para Gestión de Gimnasio',
          category: 'Desarrollo de Software',
          summary:
            'Aplicación en producción desarrollada con React Native y Expo para gestionar socios, estados de membresía, métricas mensuales de ingresos, historial de pagos y contacto directo por WhatsApp.',
          details:
            'Conectada a Supabase con almacenamiento local en AsyncStorage, alertas de vencimiento, gráficas SVG de ingresos, selector de temas, actualizaciones OTA mediante EAS y manual de usuario ilustrado.',
          highlights: [
            'App multiplataforma en React Native (Expo New Architecture) integrada con Supabase PostgreSQL.',
            'Indicadores visuales de vigencia, alertas diarias de vencimiento y recordatorios directos por WhatsApp.',
            'Gráficas personalizadas en SVG y soporte de temas claro y oscuro para operación diaria en recepción.',
          ],
          role: 'Ingeniería Móvil y Diseño de Producto',
          tags: ['React Native', 'Expo', 'Supabase', 'WhatsApp API'],
          visualVariant: 'screenshot',
          imageUrl: '/projects/fc-fitness.png',
          imageAlt:
            'Pantallas de panel de control y gestión de socios de la app móvil FC Fitness',
        },
        {
          id: 'vision-2020',
          index: '04',
          year: '2026',
          title: 'Visión 20/20 — Sistema de Inventario Óptico',
          category: 'Desarrollo de Software',
          summary:
            'Plataforma clínica de inventario óptico construida con React, TypeScript, Tailwind CSS, Express y Prisma ORM sobre PostgreSQL serverless para monturas, cristales, lentes de contacto y alertas de stock.',
          details:
            'Desarrollada de punta a punta con TypeScript estricto, validación de esquemas con Zod, cabeceras de seguridad con Helmet, ajustes de stock en tiempo real, vista dual de tabla/tarjetas y panel de especificaciones técnicas.',
          highlights: [
            'API REST tipada con Express + Zod respaldada por Prisma ORM y PostgreSQL (Neon Serverless).',
            'Barra de KPIs clínicos con valor de inventario, utilidad proyectada, salud del catálogo y alertas de reposición.',
            'Búsqueda con atajos de teclado, filtros por categoría, control rápido de stock y detalle lateral del producto.',
          ],
          role: 'Full-Stack TypeScript y Diseño de Base de Datos',
          tags: ['React 19', 'TypeScript', 'Express', 'Prisma', 'PostgreSQL'],
          visualVariant: 'screenshot',
          imageUrl: '/projects/vision-2020.png',
          imageAlt: 'Interfaz de gestión de inventario óptico Visión 20/20',
        },
        {
          id: 'casa-los-robles',
          index: '05',
          year: '2026',
          title: 'Casa Los Robles — Recorrido Residencial 360° & WebXR',
          category: 'Experiencias Virtuales Inmersivas',
          summary:
            'Recorrido virtual residencial multinivel que integra sótano lounge y cine, planta baja, garage doble, patio con pérgola y planta alta en 360° en tiempo real.',
          details:
            'Construido sobre el motor modular Three.js + WebXR con selector de propiedades en vivo, navegación por niveles entre sótano (S1), planta baja (N1) y planta alta (N2), portales espaciales entre habitaciones e indicadores de área y disponibilidad.',
          highlights: [
            'Navegación residencial de 3 niveles (S1 Sótano, N1 Planta Baja, N2 Planta Alta) mediante portales 3D interactivos.',
            'Selector multipropiedad integrado y barra inferior de ambientes con metraje y estado de disponibilidad.',
            'Renderizado equirectangular en tiempo real con Three.js, zoom, auto-rotación y soporte WebXR.',
          ],
          role: 'Motor 3D y Arquitectura Espacial',
          tags: ['Three.js', 'WebGL', 'WebXR', 'JSON Schema'],
          visualVariant: 'screenshot',
          imageUrl: '/projects/casa-los-robles.png',
          imageAlt:
            'Sala y comedor principal en 360 grados de Casa Los Robles con selector de niveles',
        },
        {
          id: 'tienda-online',
          index: '06',
          year: '2026',
          title: 'Tienda Online — E-Commerce Full-Stack & API REST',
          category: 'Desarrollo Web',
          summary:
            'Plataforma completa de tienda en línea que combina un frontend rediseñado en React + Vite con una API REST en Node.js, Express, Sequelize y SQL Server.',
          details:
            'Incluye autenticación JWT basada en roles (administrador y cliente), verificación de cuentas por correo con Nodemailer, filtrado por categorías, validación de stock en tiempo real, carrito persistente y generación de órdenes con detalle.',
          highlights: [
            'API REST en Node.js + Express con Sequelize ORM sobre SQL Server y protección de rutas por JWT y roles.',
            'Catálogo editorial con filtros por categoría, indicadores de stock, controles de cantidad y flujo de carrito.',
            'Módulos administrativos para gestión de productos, categorías, clientes, usuarios y pedidos activos.',
          ],
          role: 'Ingeniería Full-Stack y Rediseño Visual',
          tags: ['React', 'Node.js', 'Express', 'Sequelize', 'SQL Server', 'JWT'],
          visualVariant: 'screenshot',
          imageUrl: '/projects/tienda-online.png',
          secondaryImageUrl: '/projects/tienda-login.png',
          imageAlt:
            'Catálogo rediseñado y pantalla de acceso de Tienda Online',
        },
      ],
    },
    about: {
      index: '02',
      title: 'Sobre nosotros',
      lead: 'Transformamos ideas en experiencias digitales.',
      paragraphs: [
        'En VICREA Digital Labs creemos que toda gran idea merece la tecnología adecuada para hacerse realidad. Somos un equipo impulsado por la tecnología, enfocado en diseñar, desarrollar y entregar soluciones digitales que ayudan a los negocios a crecer, innovar y adaptarse a un entorno digital en constante evolución.',
        'Desde sitios web modernos y aplicaciones de software a medida hasta experiencias virtuales inmersivas, combinamos experiencia técnica, creatividad y pasión por la innovación para construir soluciones pensadas para necesidades reales.',
        'No solo construimos productos digitales: creamos experiencias, resolvemos problemas y damos vida a las ideas.',
      ],
      visionStatement:
        'Nuestra visión es transformar ideas en tecnología que marque la diferencia.',
      mottoLatin: 'Veni. Vidi. Creavi.',
      mottoTranslation: 'Vinimos. Vimos. Creamos.',
      ethosSteps: [
        { term: 'Veni', meaning: 'Llegamos con una idea.' },
        { term: 'Vidi', meaning: 'Visualizamos lo que es posible.' },
        { term: 'Creavi', meaning: 'Lo construimos.' },
      ],
      disciplinesHeading: 'Nuestros Servicios',
      disciplines: [
        {
          title: 'Desarrollo Web',
          description:
            'Diseñamos y desarrollamos sitios web modernos, responsivos y de alto rendimiento adaptados a los objetivos y presencia digital de cada negocio.',
        },
        {
          title: 'Desarrollo de Software',
          description:
            'Construimos soluciones de software a medida, aplicaciones empresariales y plataformas digitales diseñadas para optimizar procesos y resolver retos complejos.',
        },
        {
          title: 'Experiencias Virtuales Inmersivas',
          description:
            'Creamos recorridos virtuales interactivos y experiencias digitales inmersivas que permiten explorar espacios y entornos de nuevas maneras.',
        },
        {
          title: 'Innovación Digital',
          description:
            'Exploramos e integramos tecnologías emergentes para crear soluciones innovadoras que mejoran experiencias, elevan la eficiencia y abren nuevas posibilidades.',
        },
      ],
    },
    experience: {
      index: '03',
      title: 'Misión y Visión',
      intro:
        'Los principios que guían cada producto, plataforma y experiencia digital creada en VICREA Digital Labs.',
      items: [
        {
          period: 'Nuestra Misión',
          role: 'Ingeniería con Propósito',
          organization: 'Tecnología · Creatividad · Ejecución',
          summary:
            'Desarrollar soluciones digitales innovadoras que impulsen a empresas e individuos mediante tecnología, creatividad e ingeniería con propósito.',
        },
        {
          period: 'Nuestra Visión',
          role: 'Redefinir la Interacción Digital',
          organization: 'Productos · Experiencias · Impacto',
          summary:
            'Consolidarnos como una empresa tecnológica reconocida por crear productos y experiencias digitales innovadoras que transforman la forma en que personas y negocios interactúan con la tecnología.',
        },
        {
          period: 'Veni. Vidi. Creavi.',
          role: 'Vinimos. Vimos. Creamos.',
          organization: 'Ideas imaginadas. Tecnología creada.',
          summary:
            'Veni — Llegamos con una idea. Vidi — Visualizamos lo que es posible. Creavi — Lo construimos.',
        },
      ],
    },
    contact: {
      index: '04',
      title: 'Iniciemos una conversación',
      description:
        '¿Tienen una idea, plataforma empresarial o experiencia inmersiva en mente? Escríbannos directamente por correo a VICREA Digital Labs.',
      directLabel: 'Contacto directo',
      copyEmail: 'Copiar correo',
      copied: 'Copiado',
      sendEmail: 'Enviar correo',
      tagline: 'Ideas imaginadas. Tecnología creada.',
      socialsLabel: 'Enlaces',
      backToTop: 'Volver arriba',
      rights: 'Todos los derechos reservados.',
    },
  },
};
