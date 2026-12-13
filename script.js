/* script.js - robust tab + carousel + i18n handler (use with index.html) */
document.addEventListener("DOMContentLoaded", () => {
  const DEBUG = false; // set true to see console logs

  /* -------------------------
     TRANSLATIONS (FR / EN / ES...)
     ------------------------- */
  const translations = {
    en: {
      menuAbout: "About Us", menuHome: "Home", menuContact: "Contact", menuBlogs : "Blogs", headESP32: "What is the ESP32 ?", descESP32: "The <b>ESP32</b> is a highly popular microcontroller used to create smart and connected electronic devices. Developed by Espressif Systems, it stands out for its built-in Wi-Fi and Bluetooth, allowing easy communication with the Internet or other devices without additional modules. Compact, powerful, and affordable, the <b>ESP32</b> is widely used in Internet of <b>Things (IoT) projects, home automation, robotics, and rapid prototyping</b>. It can read sensors, control actuators, and execute programs in real time, making it an ideal solution for both beginners and experienced engineers.",
      headerCECB: "Preparation for the official building energy assessment certification (Swiss CECB or equivalent to the French DPE).",
      headerFree: "✔ Free section • ✔ No access fees • ✔ Ideal for beginners", linkStartCECB: "https://digitalenergyaudit.com/cecb/physic-building/en",
      headerBases: "📘 Fundamentals", srcBas:"basEN.png", headerKnowledge1: "Objective :", headerKnowledge2: "Understand up to 80% of the core fundamentals of the profession",
      headerMidnight: "Do we really need to break free from centralized systems ? Midnight’s challenge", linkStartMidnight: "https://digitalenergyaudit.com/cardano/beginner/en",
      realisations: "🎬 Our Achievements", titleAdrien: "Adrien, AI Engineer & Energy Auditor ( Geneva, Luxembourg and Madrid )",
      muebles: "New service for the sale and rental of demountable wooden furniture (screwless).",
      widget: "Energy monitoring : We offer a web widget that allows you to visualize a chart displaying your device’s real-time consumption. This component can, of course, be integrated into your web and/or mobile platforms.",
      titleJohn: "John, CEO & Data Analyst (Dublin and Madrid)", launchTrain: "Start the training program", launchESP32: "💳 PAID COURSES",
      office: "( Representative Office )", linkStartESP32: "https://digitalenergyaudit.com/esp32/paid-en", linkConvIFCJSON: "https://3dbimviewer.pages.dev/?lang=en",
      titleDona: "Dona, Marketing Director (Geneva)", headerConvIFCJSON: "Test Our 3D Visualizer",
      titleDiana: "Diana, Marketing Assistant (Geneva)", drone: "Discover our new drone-based construction site monitoring service:<br><br>Drone-based site monitoring provides accurate and regular visual documentation of the progress of a construction project. Using our professional drone, we capture high-definition aerial images that facilitate management, coordination, and communication across your sites among stakeholders: architects, project owners, general contractors, and engineering offices. Each mission includes a customized flight plan, actionable deliverables (photos and videos), as well as seamless integration into your project management platforms.",
      titleNidia: "Nidia, Woodworker (Madrid)", descLocalLM: "Local <b>LLMs</b> (Large Language Models running on your own machine) are rapidly gaining popularity. Thanks to advances in model optimization and the widespread availability of powerful hardware, it is now possible to use powerful artificial intelligence models without relying on a cloud service. This approach offers many advantages: data privacy, no API costs, offline operation, and complete control over the model and its environment. In this section, you will discover the tools, models, and best practices for installing, configuring, and efficiently using local LLMs, whether for software development, automation, or advanced artificial intelligence projects.",
      titlePaola: "Miriam, Marketing Assistant (Madrid)", headLocalLM: "What are local LLMs ?", launchLocalLM: "💳 PAID COURSES",
      titleAmelia: "Amelia, Marketing Assistant (Madrid)", linkStartLocalLM: "https://digitalenergyaudit.com/locallm/paid-en",
      beforeOferta: "Do you like the style of the web site https://digitalenergyaudit.com/ ? Get your own website based on the same model from just ", priceMin: "€ 5 per month !",
      adTitle: "📊 Optimize your systems for maximum energy efficiency.", adFree: "Track your devices’ energy usage with precision and get a summary report !", 
      adPaid: "Boost your performance ! Get our full report with actionable optimization tips.📋",
      aboutTitle: "Who We Are", aboutText: "We are a company specialized in measuring and optimizing electrical energy consumption.",
      about1: "Real-time consumption monitoring", about2: "Detailed energy audit reports",
      about3: "Integration with IoT sensors", about4: "Energy efficiency recommendations", descStat: "A ranking of IPOs listed in Shanghai, Shenzhen, or Beijing between 2020 and 2026 (STAR Market, Main Board, ChiNext, and Beijing Stock Exchange), sorted by default from the largest first-day gain down.",
      sensorTitle: "Sensors & Measurement", sensorText: "We use advanced sensors to monitor energy consumption.",
      itTitle: "IoT Data Management and Analysis", itText: "Our team has strong IT expertise that enables us to efficiently manage, analyze, and leverage data collected from IoT sensors. Using advanced technologies such as the <b>ESPHome and Home Assistant</b> platforms ( see demonstrations below ), we are able to centralize, visualize, and automate data collection processes. We also use programming languages like <b>Python</b>, in a <b>Linux Ubuntu</b> environment, to produce customized and automated audit reports, directly integrated into the final deliverables.<br /><br />In addition, our expertise extends to Microsoft environments, with a solid knowledge of <b>C# .NET, React, Power Automate, PowerApps, and SharePoint Online (Microsoft 365)</b>, ensuring seamless integration within existing ecosystems. Finally, we place great emphasis on clear and impactful reporting, using <b>PowerPoint, Word, and Excel</b> professionally to deliver concise, engaging, and fully tailored results.",
      teamTitle: "Our Team", videosTitle: "Discover Our Projects", infoPartner: 'Our partner <a href="https://find-and-update.company-information.service.gov.uk/company/13753947" target="_blank" rel="noopener noreferrer"><strong>DIGITAL 365 STAKING LTD</strong></a>&nbsp;proposes:',
      nif: "NIF12345678A", address: "Address", rights: "All rights reserved.", linkStat: "https://trad-info.digitalenergyaudit.com/en",
      msgLegal: "This website uses necessary cookies and, with your consent, audience measurement cookies.", moreInfo: "View details", allOK: "Accept all", allNOK: "Reject all", custom: "Customize",
      esp321: "The ESP32 WROOM-32 DevKit V1 is a microcontroller board for IoT prototyping with ESPHome and Home Assistant.",
      esp322: "It features the ESP32 chip and multiple GPIO, ADC, I2C, SPI, and UART pins for connecting sensors and actuators."
    },
    fr: {
      menuAbout: "À propos", menuHome: "Accueil", menuContact: "Contact", menuBlogs : "Blogs", headESP32: "Qu’est-ce que l’ESP32 ?", descESP32: "L’<b>ESP32</b> est un microcontrôleur très populaire utilisé pour créer des objets électroniques intelligents et connectés. Développé par l’entreprise Espressif Systems, il se distingue par l’intégration native du Wi-Fi et du Bluetooth, ce qui permet de communiquer facilement avec Internet ou d’autres appareils sans modules supplémentaires. Compact, puissant et peu coûteux, l’<b>ESP32</b> est largement utilisé dans les projets d’<b>Internet des objets (IoT), la domotique, la robotique et le prototypage rapide</b>. Il peut lire des capteurs, contrôler des actionneurs et exécuter des programmes en temps réel, ce qui en fait une solution idéale aussi bien pour les débutants que pour les ingénieurs expérimentés.",
      headerCECB: "Préparation à la certification officielle d’évaluation énergétique des bâtiments (CECB Suisse ou équivalent du DPE français).",
      headerFree: "✔ Partie gratuite • ✔ Aucun frais d’accès • ✔ Idéal pour débutants", linkStartCECB: "https://digitalenergyaudit.com/cecb/physic-building/fr",
      headerBases: "📘 Bases fondamentales", srcBas:"basFR.png", headerKnowledge1: "Objectif :", headerKnowledge2: "Comprendre jusqu’à 80% des fondamentaux du métier",
      headerMidnight: "Faut-il vraiment s’affranchir des systèmes centralisés ? Le pari de Midnight", linkStartMidnight: "https://digitalenergyaudit.com/cardano/beginner/fr",
      realisations: "🎬 Nos réalisations", titleAdrien: "Adrien, Ingénieur en intelligence artificielle et Auditeur énergétique ( Genève, Luxembourg et Madrid )",
      muebles: "Nouveau service de vente et de location de mobilier en bois démontable (sans vis).",
      widget: "Monitoring énergétique : nous proposons un widget web permettant de visualiser un graphique représentant la consommation en temps réel de votre appareil. Ce composant peut bien sûr être intégré à vos plateformes web et/ou mobiles.",
      titleJohn: "John, PDG & Analyste de Données (Dublin et Madrid)", launchTrain: "Commencer la formation", launchESP32: "💳 COURS PAYANTS",     
      office: "( Bureau de Représentation )", linkStartESP32: "https://digitalenergyaudit.com/esp32/paid-fr", linkConvIFCJSON: "https://3dbimviewer.pages.dev/?lang=fr",
      titleDona: "Dona, Directrice marketing (Genève)", headerConvIFCJSON: "Essayez notre visualiseur 3D",
      titleDiana: "Diana, Assistante marketing (Genève)", drone: "Découvrez notre nouveau service de suivi de chantier par drone :<br><br>Le suivi de chantier par drone permet une documentation visuelle précise et régulière de l’évolution d’un projet de construction. Grâce à notre drone professionnel, nous capturons des images aériennes haute définition qui facilitent la gestion, la coordination et la communication sur vos chantiers entre les différents acteurs : architectes, maîtres d’ouvrage, entreprises générales et bureaux techniques. Chaque mission inclut un plan de vol sur mesure, des livrables exploitables (photos et vidéos) ainsi qu’une intégration fluide dans vos plateformes de gestion de projet.",
      titleNidia: "Nidia, Artisane ébéniste (Madrid)", descLocalLM: "Les <b>LLMs locaux</b> (Large Language Models exécutés sur votre propre machine) connaissent un essor considérable. Grâce aux progrès de l'optimisation des modèles et à la démocratisation du matériel performant, il est désormais possible d'utiliser des intelligences artificielles puissantes sans dépendre d'un service cloud. Cette approche offre de nombreux avantages : confidentialité des données, absence de coûts liés aux API, fonctionnement hors ligne et contrôle total sur le modèle et son environnement. Dans cette section, vous découvrirez les outils, les modèles et les bonnes pratiques pour installer, configurer et exploiter efficacement des LLMs en local, que ce soit pour le développement, l'automatisation ou des projets d'intelligence artificielle avancés.",
      titlePaola: "Miriam, Assistante marketing (Madrid)", headLocalLM: "Que sont les LLM locaux ?", launchLocalLM: "💳 COURS PAYANTS",
      titleAmelia: "Amelia, Assistante marketing (Madrid)", linkStartLocalLM: "https://digitalenergyaudit.com/locallm/paid-fr", 
      beforeOferta: "Vous aimez le style du site web https://digitalenergyaudit.com/ ? Obtenez votre propre site web sur le même modèle dès ", priceMin: "5 € par mois !",
      adTitle: "📊 Améliorez la performance énergétique de vos équipements.", adFree: "Obtenez, pour chaque appareil, une mesure précise de sa consommation et un rapport synthétique.", 
      adPaid: "Besoin d’une analyse approfondie ? Accédez à notre rapport détaillé avec conseils d’optimisation.📋",
      aboutTitle: "Qui sommes-nous ?", aboutText: "Nous sommes spécialisés dans la mesure et l’optimisation de la consommation électrique.",
      about1: "Suivi de la consommation en temps réel", about2: "Rapports d’audit détaillés", descStat: "Un classement des introductions en bourse (IPO) cotées à Shanghai, Shenzhen ou Pékin entre 2020 et 2026 (STAR Market, Main Board, ChiNext et Bourse de Pékin), trié par défaut de la plus forte hausse du premier jour à la plus faible.",
      about3: "Intégration avec capteurs IoT", about4: "Recommandations pour l'efficacité énergétique",
      sensorTitle: "Capteurs & Mesures", sensorText: "Nous utilisons des capteurs avancés pour surveiller la consommation énergétique.",
      itTitle: "Gestion et analyse des données IoT", itText: "Notre équipe dispose d’une solide expertise informatique lui permettant de gérer, analyser et valoriser efficacement les données issues des capteurs IoT. Grâce à des technologies avancées telles que les plateformes <b>ESPHome et Home Assistant</b> ( voir démonstrations ci-dessous ), nous sommes en mesure de centraliser, visualiser et automatiser la collecte d’informations. Nous exploitons également des langages de programmation comme <b>Python</b>, sous environnement <b>Linux Ubuntu</b>, pour produire des reportings d’audit personnalisés et automatisés, intégrés directement dans les comptes rendus finaux.<br /><br />Par ailleurs, notre savoir-faire s’étend aux environnements Microsoft, avec une parfaite maîtrise de <b>C# .NET, React, Power Automate, PowerApps et SharePoint Online (Microsoft 365)</b>, garantissant une intégration fluide dans les écosystèmes existants. Enfin, nous mettons un soin particulier à la présentation et la communication des résultats, en utilisant de manière professionnelle les outils <b>PowerPoint, Word et Excel</b> pour des reportings clairs, impactants et adaptés à vos besoins.",
      teamTitle: "Notre Équipe", videosTitle: "Découvrez Nos Projets", infoPartner: 'Notre partenaire <a href="https://find-and-update.company-information.service.gov.uk/company/13753947" target="_blank" rel="noopener noreferrer"><strong>DIGITAL 365 STAKING LTD</strong></a>&nbsp;propose :',
      nif: "NIF12345678A", address: "Adresse", rights: "Tous droits réservés.", linkStat: "https://trad-info.digitalenergyaudit.com/fr",
      msgLegal: "Ce site utilise des cookies nécessaires et, avec votre accord, des cookies de mesure d’audience.", moreInfo: "En savoir plus", allOK: "Tout accepter", allNOK: "Tout refuser", custom: "Personnaliser",
      esp321: "L’ESP32 WROOM-32 DevKit V1 est 1 carte microcontrôleur pour le prototypage IoT avec ESPHome et Home Assistant.",
      esp322: "Il intègre la puce ESP32 et plusieurs broches GPIO, ADC, I2C, SPI et UART pour connecter des capteurs et des actionneurs."
    },
    es: {
      menuAbout: "Sobre nosotros", menuHome: "Inicio", menuContact: "Contacto", menuBlogs : "Blogs", headESP32: "¿ Qué es el ESP32 ?", descESP32: "El <b>ESP32</b> es un microcontrolador muy popular utilizado para crear dispositivos electrónicos inteligentes y conectados. Desarrollado por la empresa Espressif Systems, se distingue por la integración nativa de Wi-Fi y Bluetooth, lo que permite comunicarse fácilmente con Internet u otros dispositivos sin necesidad de módulos adicionales. Compacto, potente y económico, el <b>ESP32</b> se utiliza ampliamente en proyectos de <b>Internet de las cosas (IoT), domótica, robótica y prototipado rápido</b>. Puede leer sensores, controlar actuadores y ejecutar programas en tiempo real, lo que lo convierte en una solución ideal tanto para principiantes como para ingenieros experimentados.",
      headerCECB: "Preparación para la certificación oficial de evaluación energética de edificios (CECB suizo o equivalente al DPE francés).",
      headerFree: "✔ Sección gratuita • ✔ Sin costes de acceso • ✔ Ideal para principiantes", linkStartCECB: "https://digitalenergyaudit.com/cecb/physic-building/es",
      headerBases: "📘 Bases fundamentales", srcBas:"basES.png", headerKnowledge1: "Objetivo :", headerKnowledge2: "Comprender hasta el 80% de los fundamentos del oficio",
      headerMidnight: "¿ Es realmente necesario liberarse de los sistemas centralizados ? La apuesta de Midnight", linkStartMidnight: "https://digitalenergyaudit.com/cardano/beginner/es",
      realisations: "🎬 Nuestros Logros", titleAdrien: "Adrien, Ingeniero en inteligencia artificial y Auditor energético ( Ginebra, Luxemburgo y Madrid )",
      muebles: "Nuevo servicio de venta y alquiler de muebles de madera desmontables (sin tornillos).",
      widget: "Monitorización energética : Ofrecemos un widget web que permite visualizar un gráfico que muestra el consumo en tiempo real de su dispositivo. Este componente puede, por supuesto, integrarse en sus plataformas web y/o móviles.",
      titleJohn: "John, Director Ejecutivo & Analista de Datos (Dublín y Madrid)", launchTrain: "Iniciar la formación", launchESP32: "💳 CURSOS DE PAGO",      
      office: "( Oficina de Representación )", linkStartESP32: "https://digitalenergyaudit.com/esp32/paid-es", linkConvIFCJSON: "https://3dbimviewer.pages.dev/?lang=es",
      titleDona: "Dona, Directora de marketing (Ginebra)", headerConvIFCJSON: "Prueba nuestro visualizador 3D",
      titleDiana: "Diana, Asistente de marketing (Ginebra)", drone: "Descubra nuestro nuevo servicio de seguimiento de obras mediante drones:<br><br>El seguimiento de obras mediante drones permite una documentación visual precisa y periódica de la evolución de un proyecto de construcción. Gracias a nuestro dron profesional, capturamos imágenes aéreas en alta definición que facilitan la gestión, la coordinación y la comunicación en sus obras entre los distintos actores: arquitectos, promotores, empresas generales y oficinas técnicas. Cada misión incluye un plan de vuelo a medida, entregables utilizables (fotos y vídeos), así como una integración fluida en sus plataformas de gestión de proyectos.",
      titleNidia: "Nidia, Artesana de la madera (Madrid)", descLocalLM: "Los <b>LLM locales</b> (Large Language Models que se ejecutan en su propio equipo) están experimentando un gran crecimiento. Gracias a los avances en la optimización de modelos y a la democratización del hardware de alto rendimiento, ahora es posible utilizar potentes inteligencias artificiales sin depender de un servicio en la nube. Este enfoque ofrece numerosas ventajas: privacidad de los datos, ausencia de costes de API, funcionamiento sin conexión y control total sobre el modelo y su entorno. En esta sección descubrirá las herramientas, los modelos y las mejores prácticas para instalar, configurar y utilizar eficazmente LLM locales, ya sea para desarrollo, automatización o proyectos avanzados de inteligencia artificial.",
      titlePaola: "Miriam, Asistente de marketing (Madrid)", headLocalLM: "¿ Qué son los LLM locales ?", launchLocalLM: "💳 CURSOS DE PAGO",
      titleAmelia: "Amelia, Asistente de marketing (Madrid)", linkStartLocalLM: "https://digitalenergyaudit.com/locallm/paid-es",
      beforeOferta: "¿Te gusta el estilo del sitio web https://digitalenergyaudit.com/ ? ¡Obtén tu propio sitio web con el mismo modelo desde solo ", priceMin: "5 € al mes !",
      adTitle: "📊 Convierta la eficiencia energética en rendimiento.", adFree: "¡ Conozca el consumo exacto de sus dispositivos con un resumen sencillo !", 
      adPaid: "¡ Potencia tu rendimiento ! Obtén nuestro informe completo con consejos prácticos de optimización.📋",
      aboutTitle: "Quiénes somos", aboutText: "Estamos especializados en medición y optimización del consumo eléctrico.",
      about1: "Monitorización en tiempo real", about2: "Informes de auditoría detallados", descStat: "Una clasificación de las salidas a bolsa (OPI) cotizadas en Shanghái, Shenzhen o Pekín entre 2020 y 2026 (STAR Market, Main Board, ChiNext y Bolsa de Pekín), ordenada por defecto de mayor a menor ganancia en el primer día.",
      about3: "Integración con sensores IoT", about4: "Recomendaciones de eficiencia energética",
      sensorTitle: "Sensores y Medición", sensorText: "Utilizamos sensores avanzados para supervisar el consumo energético.",
      itTitle: "Gestión y análisis de datos IoT", itText: "Nuestro equipo cuenta con una sólida experiencia informática que nos permite gestionar, analizar y aprovechar eficazmente los datos procedentes de los sensores IoT. Gracias a tecnologías avanzadas como las plataformas <b>ESPHome y Home Assistant</b> ( ver demostraciónes más abajo ), somos capaces de centralizar, visualizar y automatizar la recopilación de información. También utilizamos lenguajes de programación como <b>Python</b>, en un entorno <b>Linux Ubuntu</b>, para generar informes de auditoría personalizados y automatizados, integrados directamente en los informes finales.<br /><br />Además, nuestra experiencia se extiende a los entornos de Microsoft, con un dominio total de <b>C# .NET, React, Power Automate, PowerApps y SharePoint Online (Microsoft 365)</b>, lo que garantiza una integración fluida en los ecosistemas existentes. Finalmente, prestamos especial atención a la presentación y comunicación de los resultados, utilizando de manera profesional herramientas como <b>PowerPoint, Word y Excel</b> para ofrecer informes claros, impactantes y adaptados a sus necesidades.",
      teamTitle: "Nuestro Equipo", videosTitle: "Descubre Nuestros Proyectos", infoPartner: 'Nuestro socio <a href="https://find-and-update.company-information.service.gov.uk/company/13753947" target="_blank" rel="noopener noreferrer"><strong>DIGITAL 365 STAKING LTD</strong></a>&nbsp;propone:',
      nif: "NIF12345678A", address: "Dirección", rights: "Todos los derechos reservados.", linkStat: "https://trad-info.digitalenergyaudit.com/es",
      msgLegal: "Este sitio utiliza cookies necesarias y, con su consentimiento, cookies de medición de audiencia.", moreInfo: "Más información", allOK: "Aceptar todo", allNOK: "Rechazar todo", custom: "Personalizar",
      esp321: "El ESP32 WROOM-32 DevKit V1 es una placa microcontroladora para prototipos IoT con ESPHome y Home Assistant.",
      esp322: "Integra el chip ESP32 y múltiples pines GPIO, ADC, I2C, SPI y UART para conectar sensores y actuadores."
    },
    de: {
      menuAbout: "Über uns", menuHome: "Startseite", menuContact: "Kontakt", menuBlogs: "Blogs",
      headESP32: "Was ist der ESP32?", descStat: "Eine Rangliste der Börsengänge (IPOs), die zwischen 2020 und 2026 in Shanghai, Shenzhen oder Peking notiert wurden (STAR Market, Main Board, ChiNext und Pekinger Börse), standardmäßig absteigend sortiert nach dem höchsten Kursgewinn am ersten Handelstag.",
      descESP32: "Der <b>ESP32</b> ist ein sehr beliebter Mikrocontroller zur Erstellung intelligenter und vernetzter elektronischer Geräte. Er wurde von Espressif Systems entwickelt und zeichnet sich durch integriertes Wi-Fi und Bluetooth aus, was eine einfache Kommunikation mit dem Internet oder anderen Geräten ohne zusätzliche Module ermöglicht. Kompakt, leistungsstark und erschwinglich, wird der <b>ESP32</b> häufig in Projekten des <b>Internets der Dinge (IoT), der Hausautomation, Robotik und Schnellprototypen</b> eingesetzt. Er kann Sensoren auslesen, Aktoren steuern und Programme in Echtzeit ausführen – eine ideale Lösung für Anfänger und erfahrene Ingenieure gleichermaßen.",
      headerCECB: "Vorbereitung auf die offizielle Gebäudeenergiezertifizierung (Schweizer CECB oder gleichwertig zum französischen DPE).",
      headerFree: "✔ Kostenloser Bereich • ✔ Keine Zugangsgebühren • ✔ Ideal für Einsteiger",
      linkStartCECB: "https://digitalenergyaudit.com/cecb/physic-building/en",
      headerBases: "📘 Grundlagen", srcBas: "basEN.png",
      headerKnowledge1: "Ziel:", headerKnowledge2: "Bis zu 80 % der Grundlagen des Berufs verstehen",
      headerMidnight: "Müssen wir wirklich von zentralisierten Systemen losbrechen? Die Wette von Midnight",
      linkStartMidnight: "https://digitalenergyaudit.com/cardano/beginner/en",
      realisations: "🎬 Unsere Projekte",
      titleAdrien: "Adrien, KI-Ingenieur & Energieauditor (Genf, Luxemburg und Madrid)",
      muebles: "New service for the sale and rental of demountable wooden furniture (screwless).",
      widget: "Energiemonitoring : Wir bieten ein Web-Widget an, das ein Diagramm mit dem Echtzeitverbrauch Ihres Geräts anzeigt. Diese Komponente kann natürlich in Ihre Web- und/oder Mobilplattformen integriert werden.",
      titleJohn: "John, CEO & Datenanalyst (Dublin und Madrid)",
      launchTrain: "Schulungsprogramm starten", launchESP32: "💳 KOSTENPFLICHTIGE KURSE",
      office: "( Repräsentationsbüro )", linkStartESP32: "https://digitalenergyaudit.com/esp32/paid-de", linkConvIFCJSON: "https://3dbimviewer.pages.dev/?lang=de",
      titleDona: "Dona, Marketingleiterin (Genf)", headerConvIFCJSON: "Testen Sie unseren 3D-Viewer",
      titleDiana: "Diana, Marketingassistentin (Genf)", drone: "Entdecken Sie unseren neuen Drohnen-Service zur Baustellenüberwachung:<br><br>Die Drohnen-gestützte Baustellenüberwachung ermöglicht eine präzise und regelmäßige visuelle Dokumentation des Fortschritts eines Bauprojekts. Mit unserer professionellen Drohne erstellen wir hochauflösende Luftaufnahmen, die die Verwaltung, Koordination und Kommunikation auf Ihren Baustellen zwischen den verschiedenen Akteuren erleichtern: Architekten, Bauherren, Generalunternehmen und technische Büros. Jede Mission umfasst einen maßgeschneiderten Flugplan, verwertbare Ergebnisse (Fotos und Videos) sowie eine nahtlose Integration in Ihre Projektmanagement-Plattformen.",
      titleNidia: "Nidia, Woodworker (Madrid)", descLocalLM: "Lokale <b>LLMs</b> (Large Language Models, die auf Ihrem eigenen Rechner ausgeführt werden) gewinnen zunehmend an Bedeutung. Dank Fortschritten bei der Modelloptimierung und der zunehmenden Verfügbarkeit leistungsfähiger Hardware ist es heute möglich, leistungsstarke KI-Modelle ohne Cloud-Dienst zu nutzen. Dieser Ansatz bietet zahlreiche Vorteile: Datenschutz, keine API-Kosten, Offline-Betrieb sowie vollständige Kontrolle über das Modell und seine Umgebung. In diesem Abschnitt lernen Sie die Werkzeuge, Modelle und bewährten Methoden kennen, um lokale LLMs effizient zu installieren, zu konfigurieren und einzusetzen – sei es für Softwareentwicklung, Automatisierung oder anspruchsvolle KI-Projekte.",
      titlePaola: "Miriam, Marketingassistentin (Madrid)", headLocalLM: "Was sind lokale LLMs ?", launchLocalLM: "💳 KOSTENPFLICHTIGE KURSE",
      titleAmelia: "Amelia, Marketingassistentin (Madrid)", linkStartLocalLM: "https://digitalenergyaudit.com/locallm/paid-de",
      beforeOferta: "Gefällt Ihnen der Stil der Website https://digitalenergyaudit.com/? Erhalten Sie Ihre eigene Website nach demselben Modell ab nur ", priceMin: "5 € pro Monat!",
      adTitle: "📊 Optimieren Sie Ihre Systeme für maximale Energieeffizienz.",
      adFree: "Verfolgen Sie den Energieverbrauch Ihrer Geräte präzise und erhalten Sie einen Zusammenfassungsbericht!",
      adPaid: "Steigern Sie Ihre Leistung! Holen Sie sich unseren vollständigen Bericht mit umsetzbaren Optimierungstipps.📋",
      aboutTitle: "Wer wir sind", aboutText: "Wir sind spezialisiert auf die Messung und Optimierung des Stromverbrauchs.",
      about1: "Echtzeitüberwachung des Verbrauchs", about2: "Detaillierte Energieauditberichte",
      about3: "Integration mit IoT-Sensoren", about4: "Empfehlungen zur Energieeffizienz",
      sensorTitle: "Sensoren & Messung", sensorText: "Wir verwenden fortschrittliche Sensoren zur Überwachung des Energieverbrauchs.",
      itTitle: "IoT-Datenverwaltung und -analyse", infoPartner: 'Unser Partner <a href="https://find-and-update.company-information.service.gov.uk/company/13753947" target="_blank" rel="noopener noreferrer"><strong>DIGITAL 365 STAKING LTD</strong></a>&nbsp;bietet:',
      itText: "Unser Team verfügt über fundierte IT-Kenntnisse, um Daten aus IoT-Sensoren effizient zu verwalten, zu analysieren und nutzbar zu machen. Mit fortschrittlichen Technologien wie den Plattformen <b>ESPHome und Home Assistant</b> (siehe Demonstrationen unten) zentralisieren, visualisieren und automatisieren wir die Datenerfassung. Wir setzen auch Programmiersprachen wie <b>Python</b> in einer <b>Linux Ubuntu</b>-Umgebung ein, um maßgeschneiderte Auditberichte zu erstellen.<br /><br />Darüber hinaus erstreckt sich unser Know-how auf Microsoft-Umgebungen mit fundiertem Wissen in <b>C# .NET, React, Power Automate, PowerApps und SharePoint Online (Microsoft 365)</b>. Abschließend legen wir großen Wert auf klare und wirkungsvolle Berichterstattung mit <b>PowerPoint, Word und Excel</b>.",
      teamTitle: "Unser Team", videosTitle: "Entdecken Sie unsere Projekte",
      nif: "NIF12345678A", address: "Adresse", rights: "Alle Rechte vorbehalten.", linkStat: "https://trad-info.digitalenergyaudit.com/de",
      msgLegal: "Diese Website verwendet notwendige Cookies und, mit Ihrer Zustimmung, Cookies zur Reichweitenmessung.",
      moreInfo: "Mehr erfahren", allOK: "Alle akzeptieren", allNOK: "Alle ablehnen", custom: "Anpassen",
      esp321: "Das ESP32 WROOM-32 DevKit V1 ist ein Mikrocontroller-Board für IoT-Prototyping mit ESPHome und Home Assistant.",
      esp322: "Es enthält den ESP32-Chip und mehrere GPIO-, ADC-, I2C-, SPI- und UART-Pins zum Anschluss von Sensoren und Aktoren."
    },
    pt: {
      menuAbout: "Sobre nós", menuHome: "Início", menuContact: "Contato", menuBlogs: "Blogs",
      headESP32: "O que é o ESP32?", descStat: "Um ranking de IPOs listados em Xangai, Shenzhen ou Pequim entre 2020 e 2026 (STAR Market, Main Board, ChiNext e Bolsa de Valores de Pequim), ordenado por padrão do maior ganho no primeiro dia para o menor.",
      descESP32: "O <b>ESP32</b> é um microcontrolador muito popular usado para criar dispositivos eletrônicos inteligentes e conectados. Desenvolvido pela Espressif Systems, ele se destaca pelo Wi-Fi e Bluetooth integrados, permitindo comunicação fácil com a Internet ou outros dispositivos sem módulos adicionais. Compacto, poderoso e acessível, o <b>ESP32</b> é amplamente utilizado em projetos de <b>Internet das Coisas (IoT), automação residencial, robótica e prototipagem rápida</b>. Ele pode ler sensores, controlar atuadores e executar programas em tempo real, tornando-se uma solução ideal tanto para iniciantes quanto para engenheiros experientes.",
      headerCECB: "Preparação para a certificação oficial de avaliação energética de edifícios (CECB suíço ou equivalente ao DPE francês).",
      headerFree: "✔ Seção gratuita • ✔ Sem taxas de acesso • ✔ Ideal para iniciantes",
      linkStartCECB: "https://digitalenergyaudit.com/cecb/physic-building/en",
      headerBases: "📘 Fundamentos", srcBas: "basEN.png",
      headerKnowledge1: "Objetivo:", headerKnowledge2: "Compreender até 80% dos fundamentos da profissão",
      headerMidnight: "Precisamos mesmo nos libertar dos sistemas centralizados? O desafio do Midnight",
      linkStartMidnight: "https://digitalenergyaudit.com/cardano/beginner/en", linkStat: "https://trad-info.digitalenergyaudit.com/pt",
      realisations: "🎬 Nossas Realizações",
      titleAdrien: "Adrien, Engenheiro de IA & Auditor Energético (Genebra, Luxemburgo e Madrid)",
      muebles: "New service for the sale and rental of demountable wooden furniture (screwless).",
      widget: "Monitoramento de energia : Oferecemos um widget web que permite visualizar um gráfico com o consumo em tempo real do seu dispositivo. Este componente pode ser integrado às suas plataformas web e/ou móveis.",
      titleJohn: "John, CEO & Analista de Dados (Dublin e Madrid)",
      launchTrain: "Iniciar o programa de treinamento", launchESP32: "💳 CURSOS PAGOS",
      office: "( Escritório de Representação )", linkStartESP32: "https://digitalenergyaudit.com/esp32/paid-pt", linkConvIFCJSON: "https://3dbimviewer.pages.dev/?lang=pt",
      titleDona: "Dona, Diretora de Marketing (Genebra)", headerConvIFCJSON: "Experimente nosso visualizador 3D",
      titleDiana: "Diana, Assistente de Marketing (Genebra)", drone: "Descubra o nosso novo serviço de monitorização de obras com drones:<br><br>A monitorização de obras com drones permite uma documentação visual precisa e regular da evolução de um projeto de construção. Com o nosso drone profissional, captamos imagens aéreas em alta definição que facilitam a gestão, coordenação e comunicação nas suas obras entre os diferentes intervenientes: arquitetos, donos de obra, empreiteiros gerais e gabinetes técnicos. Cada missão inclui um plano de voo personalizado, entregáveis utilizáveis (fotografias e vídeos), bem como uma integração fluida nas suas plataformas de gestão de projetos.",
      titleNidia: "Nidia, Woodworker (Madrid)", descLocalLM: "Os <b>LLMs locais</b> (Large Language Models executados no seu próprio computador) estão a ganhar cada vez mais popularidade. Graças aos avanços na otimização dos modelos e à democratização do hardware de elevado desempenho, tornou-se possível utilizar poderosos modelos de inteligência artificial sem depender de serviços na nuvem. Esta abordagem oferece inúmeras vantagens: privacidade dos dados, ausência de custos com APIs, funcionamento offline e controlo total sobre o modelo e o seu ambiente. Nesta secção irá descobrir as ferramentas, os modelos e as melhores práticas para instalar, configurar e utilizar LLMs locais de forma eficiente, seja para desenvolvimento, automação ou projetos avançados de inteligência artificial.",
      titlePaola: "Miriam, Assistente de Marketing (Madrid)", headLocalLM: "O que são os LLMs locais ?", launchLocalLM: "💳 CURSOS PAGOS",
      titleAmelia: "Amelia, Assistente de Marketing (Madrid)", linkStartLocalLM: "https://digitalenergyaudit.com/locallm/paid-pt",
      beforeOferta: "Gostou do estilo do site https://digitalenergyaudit.com/? Tenha seu próprio site no mesmo modelo a partir de apenas ", priceMin: "€ 5 por mês!",
      adTitle: "📊 Otimize seus sistemas para máxima eficiência energética.",
      adFree: "Acompanhe com precisão o consumo de energia dos seus dispositivos e receba um relatório resumido !",
      adPaid: "Impulsione seu desempenho! Obtenha nosso relatório completo com dicas práticas de otimização.📋",
      aboutTitle: "Quem somos", aboutText: "Somos especializados em medição e otimização do consumo de energia elétrica.",
      about1: "Monitoramento em tempo real", about2: "Relatórios detalhados de auditoria energética",
      about3: "Integração com sensores IoT", about4: "Recomendações de eficiência energética",
      sensorTitle: "Sensores & Medição", sensorText: "Usamos sensores avançados para monitorar o consumo de energia.",
      itTitle: "Gestão e análise de dados IoT", infoPartner: 'Nosso parceiro <a href="https://find-and-update.company-information.service.gov.uk/company/13753947" target="_blank" rel="noopener noreferrer"><strong>DIGITAL 365 STAKING LTD</strong></a>&nbsp;propõe:',
      itText: "Nossa equipe possui sólida expertise em TI para gerenciar, analisar e aproveitar os dados coletados pelos sensores IoT. Com tecnologias avançadas como as plataformas <b>ESPHome e Home Assistant</b> (veja as demonstrações abaixo), centralizamos, visualizamos e automatizamos a coleta de dados. Também utilizamos linguagens de programação como <b>Python</b> em ambiente <b>Linux Ubuntu</b> para produzir relatórios de auditoria personalizados.<br /><br />Além disso, nossa expertise se estende aos ambientes Microsoft, com domínio de <b>C# .NET, React, Power Automate, PowerApps e SharePoint Online (Microsoft 365)</b>. Por fim, valorizamos relatórios claros e impactantes, usando <b>PowerPoint, Word e Excel</b> profissionalmente.",
      teamTitle: "Nossa Equipe", videosTitle: "Descubra Nossos Projetos",
      nif: "NIF12345678A", address: "Endereço", rights: "Todos os direitos reservados.",
      msgLegal: "Este site usa cookies necessários e, com seu consentimento, cookies de medição de audiência.",
      moreInfo: "Saiba mais", allOK: "Aceitar tudo", allNOK: "Rejeitar tudo", custom: "Personalizar",
      esp321: "O ESP32 WROOM-32 DevKit V1 é uma placa microcontroladora para prototipagem IoT com ESPHome e Home Assistant.",
      esp322: "Ele integra o chip ESP32 e múltiplos pinos GPIO, ADC, I2C, SPI e UART para conectar sensores e atuadores."
    },
    nl: {
      menuAbout: "Over ons",
      menuHome: "Home",
      menuContact: "Contact",
      menuBlogs: "Blogs", descStat: "Een ranglijst van beursgangen (IPO's) die tussen 2020 en 2026 zijn genoteerd in Shanghai, Shenzhen of Peking (STAR Market, Main Board, ChiNext en de Beurs van Peking), standaard gesorteerd van de grootste koerswinst op de eerste dag naar beneden.",
      headESP32: "Wat is de ESP32?",
      descESP32: "De ESP32 is een zeer populaire microcontroller die wordt gebruikt om slimme en verbonden elektronische apparaten te maken. Ontwikkeld door Espressif Systems, onderscheidt hij zich door ingebouwde Wi‑Fi en Bluetooth, waardoor eenvoudige communicatie met internet of andere apparaten mogelijk is zonder extra modules. Compact, krachtig en betaalbaar, wordt de ESP32 veel gebruikt in Internet of Things‑projecten, huisautomatisering, robotica en snelle prototyping. Hij kan sensoren uitlezen, actuatoren aansturen en programma’s in realtime uitvoeren, wat hem ideaal maakt voor zowel beginners als ervaren ingenieurs.",
      headerCECB: "Voorbereiding op de officiële energiecertificering van gebouwen, de Zwitserse CECB of het Franse DPE-equivalent.",
      headerFree: "Gratis gedeelte",
      linkStartCECB: "https://digitalenergyaudit.com/cecbphysic-buildingnl",
      headerBases: "Basisbeginselen",
      srcBas: "basbasEN.png",
      headerKnowledge1: "Doel",
      headerKnowledge2: "Begrijp tot 80% van de kern van het vak",
      headerMidnight: "Moeten we ons echt losmaken van gecentraliseerde systemen? De uitdaging van Midnight",
      linkStartMidnight: "https://digitalenergyaudit.com/cardanobeginneren",
      realisations: "Onze realisaties",
      titleAdrien: "Adrien, AI-ingenieur en energie-auditor, Genève, Luxemburg en Madrid",
      muebles: "New service for the sale and rental of demountable wooden furniture (screwless).",
      widget: "Energiemonitoring : Wij bieden een webwidget waarmee u een grafiek kunt bekijken die het realtimeverbruik van uw apparaat weergeeft. Deze component kan uiteraard worden geïntegreerd in uw web- en/of mobiele platforms.",
      titleJohn: "John, CEO en data-analist, Dublin en Madrid",
      launchTrain: "Start het trainingsprogramma",
      launchESP32: "💳 BETAALDE CURSUSSEN",
      office: "Vertegenwoordiging", linkStat: "https://trad-info.digitalenergyaudit.com/nl",
      linkStartESP32: "https://digitalenergyaudit.com/esp32/paid-nl", linkConvIFCJSON: "https://3dbimviewer.pages.dev/?lang=nl",
      titleDona: "Dona, marketingdirecteur, Genève", headerConvIFCJSON: "Probeer onze 3D-visualizer",
      titleDiana: "Diana, marketingassistent, Genève", drone: "Ontdek onze nieuwe drone-service voor bouwplaatsmonitoring:<br><br>Drone-monitoring van bouwplaatsen biedt een nauwkeurige en regelmatige visuele documentatie van de voortgang van een bouwproject. Met onze professionele drone maken wij luchtbeelden in hoge resolutie die het beheer, de coördinatie en communicatie op uw bouwplaatsen tussen de verschillende betrokkenen vergemakkelijken: architecten, opdrachtgevers, aannemers en technische bureaus. Elke opdracht omvat een op maat gemaakt vluchtplan, bruikbare deliverables (foto’s en video’s) en een naadloze integratie in uw projectmanagementplatforms.",
      titleNidia: "Nidia, Woodworker, Madrid", descLocalLM: "Lokale <b>LLM's</b> (Large Language Models die op uw eigen computer draaien) winnen snel aan populariteit. Dankzij verbeteringen in modeloptimalisatie en de brede beschikbaarheid van krachtige hardware is het nu mogelijk om krachtige AI-modellen te gebruiken zonder afhankelijk te zijn van een clouddienst. Deze aanpak biedt tal van voordelen: gegevensprivacy, geen API-kosten, offline gebruik en volledige controle over het model en zijn omgeving. In deze sectie ontdekt u de hulpmiddelen, modellen en best practices om lokale LLM's efficiënt te installeren, configureren en gebruiken voor ontwikkeling, automatisering of geavanceerde AI-projecten.",
      titlePaola: "Miriam, marketingassistent, Madrid", headLocalLM: "Wat zijn lokale LLM's ?", launchLocalLM: "💳 BETAALDE CURSUSSEN",
      titleAmelia: "Amelia, marketingassistent, Madrid", linkStartLocalLM: "https://digitalenergyaudit.com/locallm/paid-nl",
      beforeOferta: "Vind je de stijl van de website https://digitalenergyaudit.com leuk? Krijg je eigen website gebaseerd op hetzelfde model vanaf slechts",
      priceMin: "5 per maand!",
      adTitle: "Optimaliseer uw systemen voor maximale energie-efficiëntie.",
      adFree: "Volg het energieverbruik van uw apparaten nauwkeurig en ontvang een samenvattend rapport!",
      adPaid: "Boost uw prestaties! Ontvang ons volledige rapport met bruikbare optimalisatietips.",
      aboutTitle: "Wie we zijn",
      aboutText: "Wij zijn gespecialiseerd in het meten en optimaliseren van het elektriciteitsverbruik.",
      about1: "Realtime verbruiksmonitoring",
      about2: "Gedetailleerde energie-auditrapporten",
      about3: "Integratie met IoT-sensoren",
      about4: "Aanbevelingen voor energie-efficiëntie",
      sensorTitle: "Sensoren en metingen",
      sensorText: "Wij gebruiken geavanceerde sensoren om het energieverbruik te monitoren.",
      itTitle: "IoT-gegevensbeheer en analyse",
      itText: "Ons team heeft sterke IT-expertise waarmee we gegevens van IoT-sensoren efficiënt kunnen beheren, analyseren en benutten. Met geavanceerde technologieën zoals ESPHome en Home Assistant, en met programmeertalen zoals Python in een Linux Ubuntu-omgeving, leveren we gepersonaliseerde en geautomatiseerde auditrapporten. Bovendien hebben we uitgebreide kennis van Microsoft-omgevingen zoals C# .NET, React, Power Automate, PowerApps en SharePoint Online / Microsoft 365. Tot slot hechten we veel belang aan heldere en impactvolle rapportage met PowerPoint, Word en Excel.",
      teamTitle: "Ons team", infoPartner: 'Onze partner <a href="https://find-and-update.company-information.service.gov.uk/company/13753947" target="_blank" rel="noopener noreferrer"><strong>DIGITAL 365 STAKING LTD</strong></a>&nbsp;stelt voor:',
      videosTitle: "Ontdek onze projecten",
      nif: "NIF12345678A",
      address: "Adres",
      rights: "Alle rechten voorbehouden.",
      msgLegal: "Deze website gebruikt noodzakelijke cookies en, met uw toestemming, cookies voor publieksmeting.",
      moreInfo: "Meer informatie",
      allOK: "Alles accepteren",
      allNOK: "Alles weigeren",
      custom: "Aanpassen",
      esp321: "De ESP32 WROOM-32 DevKit V1 is een microcontrollerbord voor IoT-prototyping met ESPHome en Home Assistant.",
      esp322: "Het bevat de ESP32-chip en meerdere GPIO-, ADC-, I2C-, SPI- en UART-pinnen voor het aansluiten van sensoren en actuatoren."
    },
    da: {
      menuAbout: "Om os",
      menuHome: "Hjem",
      menuContact: "Kontakt",
      menuBlogs: "Blogs", descStat: "En rangliste over børsnoteringer (IPO'er) noteret i Shanghai, Shenzhen eller Beijing mellem 2020 og 2026 (STAR Market, Main Board, ChiNext og Beijing-børsen), som standard sorteret fra den største stigning på førstedagen og nedefter.",
      headESP32: "Hvad er ESP32?",
      descESP32: "ESP32 er en meget populær mikrocontroller, der bruges til at skabe smarte og forbundne elektroniske enheder. Den er udviklet af Espressif Systems og skiller sig ud med indbygget Wi‑Fi og Bluetooth, som gør det let at kommunikere med internettet eller andre enheder uden ekstra moduler. Den er kompakt, kraftfuld og prisvenlig og bruges bredt i Internet of Things-projekter, hjemautomatisering, robotteknik og hurtig prototyping. Den kan aflæse sensorer, styre aktuatorer og køre programmer i realtid, hvilket gør den ideel både for begyndere og erfarne ingeniører.",
      headerCECB: "Forberedelse til den officielle bygningsenergi-certificering, schweiziske CECB eller et fransk DPE-ækvivalent.",
      headerFree: "Gratis sektion",
      linkStartCECB: "https://digitalenergyaudit.com/cecbphysic-buildingda",
      headerBases: "Grundlæggende",
      srcBas: "basbasEN.png",
      headerKnowledge1: "Mål",
      headerKnowledge2: "Forstå op til 80% af fagets kernefundamenter",
      headerMidnight: "Skal vi virkelig bryde fri fra centraliserede systemer? Midnights udfordring",
      linkStartMidnight: "https://digitalenergyaudit.com/cardanobeginneren",
      realisations: "Vores resultater",
      titleAdrien: "Adrien, AI-ingeniør og energi-revisor, Genève, Luxembourg og Madrid",
      muebles: "New service for the sale and rental of demountable wooden furniture (screwless).",
      widget: "Energiovervågning : Vi tilbyder en webwidget, der gør det muligt at vise et diagram over enhedens forbrug i realtid. Denne komponent kan naturligvis integreres i dine web- og/eller mobilplatforme.",
      titleJohn: "John, CEO og dataanalytiker, Dublin og Madrid",
      launchTrain: "Start træningsprogrammet",
      launchESP32: "💳 BETALTE KURSER",
      office: "Repræsentationskontor", linkStat: "https://trad-info.digitalenergyaudit.com/da",
      linkStartESP32: "https://digitalenergyaudit.com/esp32/paid-da", linkConvIFCJSON: "https://3dbimviewer.pages.dev/?lang=da",
      titleDona: "Dona, marketingdirektør, Genève", headerConvIFCJSON: "Prøv vores 3D-visualizer",
      titleDiana: "Diana, marketingassistent, Genève", drone: "Oplev vores nye dronebaserede byggepladsopfølgningsservice:<br><br>Dronebaseret opfølgning af byggepladser giver en præcis og regelmæssig visuel dokumentation af udviklingen i et byggeprojekt. Med vores professionelle drone optager vi luftbilleder i høj opløsning, som letter styring, koordinering og kommunikation på dine byggepladser mellem de forskellige aktører: arkitekter, bygherrer, totalentreprenører og ingeniørfirmaer. Hver mission inkluderer en skræddersyet flyveplan, anvendelige leverancer (fotos og videoer) samt en gnidningsfri integration i dine projektstyringsplatforme.",
      titleNidia: "Nidia, Woodworker, Madrid", descLocalLM: "Lokale <b>LLM'er</b> (Large Language Models, der kører på din egen computer) bliver stadig mere populære. Takket være fremskridt inden for modeloptimering og den brede tilgængelighed af kraftfuld hardware er det nu muligt at anvende avancerede AI-modeller uden at være afhængig af en cloudtjeneste. Denne tilgang giver mange fordele: databeskyttelse, ingen API-omkostninger, offline drift og fuld kontrol over modellen og dens miljø. I dette afsnit finder du værktøjer, modeller og bedste praksis til at installere, konfigurere og udnytte lokale LLM'er effektivt, hvad enten det er til udvikling, automatisering eller avancerede AI-projekter.",
      titlePaola: "Miriam, marketingassistent, Madrid", headLocalLM: "Hvad er lokale LLM'er ?", launchLocalLM: "💳 BETALTE KURSER",
      titleAmelia: "Amelia, marketingassistent, Madrid", linkStartLocalLM: "https://digitalenergyaudit.com/locallm/paid-da",
      beforeOferta: "Kan du lide stilen på webstedet https://digitalenergyaudit.com? Få dit eget websted baseret på samme model fra kun",
      priceMin: "5 pr. måned!",
      adTitle: "Optimer dine systemer for maksimal energieffektivitet.",
      adFree: "Følg dine enheders energiforbrug præcist og få en opsummeringsrapport!",
      adPaid: "Boost din ydeevne! Få vores fulde rapport med konkrete optimeringstips.",
      aboutTitle: "Hvem vi er",
      aboutText: "Vi er specialiserede i måling og optimering af elforbrug.",
      about1: "Overvågning af forbrug i realtid",
      about2: "Detaljerede energi-auditrapporter",
      about3: "Integration med IoT-sensorer",
      about4: "Anbefalinger til energieffektivitet",
      sensorTitle: "Sensorer og måling",
      sensorText: "Vi bruger avancerede sensorer til at overvåge energiforbruget.",
      itTitle: "IoT-datahåndtering og analyse",
      itText: "Vores team har stærk IT-ekspertise, som gør os i stand til effektivt at administrere, analysere og udnytte data fra IoT-sensorer. Med avancerede teknologier som ESPHome og Home Assistant samt programmeringssprog som Python i et Linux Ubuntu-miljø leverer vi skræddersyede og automatiserede auditrapporter. Derudover har vi solid erfaring med Microsoft-miljøer som C# .NET, React, Power Automate, PowerApps og SharePoint Online / Microsoft 365. Endelig lægger vi stor vægt på klar og virkningsfuld rapportering med PowerPoint, Word og Excel.",
      teamTitle: "Vores team",
      videosTitle: "Se vores projekter",
      nif: "NIF12345678A", infoPartner: 'Vores partner <a href="https://find-and-update.company-information.service.gov.uk/company/13753947" target="_blank" rel="noopener noreferrer"><strong>DIGITAL 365 STAKING LTD</strong></a>&nbsp;foreslår:',
      address: "Adresse",
      rights: "Alle rettigheder forbeholdes.",
      msgLegal: "Dette websted bruger nødvendige cookies og, med dit samtykke, cookies til publikumsmåling.",
      moreInfo: "Se detaljer",
      allOK: "Accepter alle",
      allNOK: "Afvis alle",
      custom: "Tilpas",
      esp321: "ESP32 WROOM-32 DevKit V1 er et mikrocontrollerkort til IoT-prototyping med ESPHome og Home Assistant.",
      esp322: "Det har ESP32-chippen og flere GPIO-, ADC-, I2C-, SPI- og UART-ben til tilslutning af sensorer og aktuatorer."
    },
    sv: {
      menuAbout: "Om oss",
      menuHome: "Hem",
      menuContact: "Kontakt",
      menuBlogs: "Bloggar",
      headESP32: "Vad är ESP32?",
      descESP32: "ESP32 är en mycket populär mikrokontroller som används för att skapa smarta och uppkopplade elektroniska enheter. Den utvecklades av Espressif Systems och utmärker sig med inbyggd Wi‑Fi och Bluetooth, vilket gör det enkelt att kommunicera med internet eller andra enheter utan extra moduler. Den är kompakt, kraftfull och prisvärd och används ofta i Internet of Things-projekt, hemautomation, robotik och snabb prototypframtagning. Den kan läsa sensorer, styra aktuatorer och köra program i realtid, vilket gör den idealisk för både nybörjare och erfarna ingenjörer.",
      headerCECB: "Förberedelse för den officiella energideklarationen för byggnader, schweiziska CECB eller motsvarande franska DPE.",
      headerFree: "Gratis avsnitt",
      linkStartCECB: "https://digitalenergyaudit.com/cecbphysic-buildingsv",
      headerBases: "Grundläggande",
      srcBas: "basbasEN.png", descStat: "En rankning av börsnoteringar (IPO:er) noterade i Shanghai, Shenzhen eller Peking mellan 2020 och 2026 (STAR Market, Main Board, ChiNext och Pekingbörsen), som standard sorterad från den största uppgången första dagen och nedåt.",
      headerKnowledge1: "Mål",
      headerKnowledge2: "Förstå upp till 80% av yrkets kärnfundament",
      headerMidnight: "Behöver vi verkligen bryta oss loss från centraliserade system? Midnights utmaning",
      linkStartMidnight: "https://digitalenergyaudit.com/cardanobeginneren",
      realisations: "Våra resultat",
      titleAdrien: "Adrien, AI-ingenjör och energiutvärderare, Genève, Luxemburg och Madrid",
      muebles: "New service for the sale and rental of demountable wooden furniture (screwless).",
      widget: "Energiövervakning : Vi erbjuder en webbwidget som låter dig visa ett diagram över enhetens förbrukning i realtid. Denna komponent kan naturligtvis integreras i dina webb- och/eller mobilplattformar.",
      titleJohn: "John, VD och dataanalytiker, Dublin och Madrid",
      launchTrain: "Starta utbildningsprogrammet",
      launchESP32: "💳 BETALDA KURSER",
      office: "Representationskontor", linkStat: "https://trad-info.digitalenergyaudit.com/sv",
      linkStartESP32: "https://digitalenergyaudit.com/esp32/paid-sv", linkConvIFCJSON: "https://3dbimviewer.pages.dev/?lang=sv",
      titleDona: "Dona, marknadschef, Genève", headerConvIFCJSON: "Testa vår 3D-visualiserare",
      titleDiana: "Diana, marknadsassistent, Genève", drone: "Upptäck vår nya drönartjänst för byggplatsövervakning:<br><br>Drönarbaserad övervakning av byggplatser möjliggör en exakt och regelbunden visuell dokumentation av utvecklingen i ett byggprojekt. Med vår professionella drönare fångar vi högupplösta flygbilder som underlättar styrning, samordning och kommunikation på dina byggarbetsplatser mellan olika aktörer: arkitekter, byggherrar, totalentreprenörer och tekniska konsulter. Varje uppdrag inkluderar en skräddarsydd flygplanering, användbara leverabler (bilder och videor) samt en smidig integration i dina projektledningsplattformar.",
      titleNidia: "Nidia, Woodworker, Madrid", descLocalLM: "Lokala <b>LLM:er</b> (Large Language Models som körs på din egen dator) blir allt mer populära. Tack vare framsteg inom modelloptimering och den ökade tillgången till kraftfull hårdvara är det nu möjligt att använda kraftfull artificiell intelligens utan att vara beroende av en molntjänst. Denna metod erbjuder många fördelar: datasekretess, inga API-kostnader, offlineanvändning och fullständig kontroll över modellen och dess miljö. I detta avsnitt får du lära dig om verktyg, modeller och bästa praxis för att installera, konfigurera och använda lokala LLM:er effektivt, oavsett om det gäller utveckling, automatisering eller avancerade AI-projekt.",
      titlePaola: "Miriam, marknadsassistent, Madrid", headLocalLM: "Vad är lokala LLM:er ?", launchLocalLM: "💳 BETALDA KURSER",
      titleAmelia: "Amelia, marknadsassistent, Madrid", linkStartLocalLM: "https://digitalenergyaudit.com/locallm/paid-sv",
      beforeOferta: "Gillar du stilen på webbplatsen https://digitalenergyaudit.com? Få din egen webbplats baserad på samma modell från bara",
      priceMin: "5 per månad!",
      adTitle: "Optimera dina system för maximal energieffektivitet.",
      adFree: "Följ dina enheters energiförbrukning noggrant och få en sammanfattningsrapport!",
      adPaid: "Öka din prestanda! Få vår fullständiga rapport med praktiska optimeringstips.",
      aboutTitle: "Vem vi är", infoPartner: 'Vår partner <a href="https://find-and-update.company-information.service.gov.uk/company/13753947" target="_blank" rel="noopener noreferrer"><strong>DIGITAL 365 STAKING LTD</strong></a>&nbsp;föreslår:',
      aboutText: "Vi är specialiserade på mätning och optimering av elförbrukning.",
      about1: "Övervakning av förbrukning i realtid",
      about2: "Detaljerade energiutredningsrapporter",
      about3: "Integration med IoT-sensorer",
      about4: "Rekommendationer för energieffektivitet",
      sensorTitle: "Sensorer och mätning",
      sensorText: "Vi använder avancerade sensorer för att övervaka energiförbrukningen.",
      itTitle: "IoT-datahantering och analys",
      itText: "Vårt team har stark IT-expertis som gör att vi effektivt kan hantera, analysera och använda data från IoT-sensorer. Med avancerade tekniker som ESPHome och Home Assistant samt programmeringsspråk som Python i en Linux Ubuntu-miljö producerar vi skräddarsydda och automatiserade rapporter. Dessutom har vi gedigen erfarenhet av Microsoft-miljöer som C# .NET, React, Power Automate, PowerApps och SharePoint Online / Microsoft 365. Slutligen lägger vi stor vikt vid tydlig och slagkraftig rapportering med PowerPoint, Word och Excel.",
      teamTitle: "Vårt team",
      videosTitle: "Upptäck våra projekt",
      nif: "NIF12345678A",
      address: "Adress",
      rights: "Alla rättigheter förbehållna.",
      msgLegal: "Denna webbplats använder nödvändiga cookies och, med ditt samtycke, cookies för publikmätning.",
      moreInfo: "Mer information",
      allOK: "Acceptera alla",
      allNOK: "Neka alla",
      custom: "Anpassa",
      esp321: "ESP32 WROOM-32 DevKit V1 är ett mikrocontrollerkort för IoT-prototypning med ESPHome och Home Assistant.",
      esp322: "Det har ESP32-chippet och flera GPIO-, ADC-, I2C-, SPI- och UART-pinnar för att ansluta sensorer och aktuatorer."
    },
    no: {
      menuAbout: "Om oss",
      menuHome: "Hjem",
      menuContact: "Kontakt",
      menuBlogs: "Blogger",
      headESP32: "Hva er ESP32?",
      descESP32: "ESP32 er en svært populær mikrokontroller som brukes til å lage smarte og tilkoblede elektroniske enheter. Den er utviklet av Espressif Systems og skiller seg ut med innebygd Wi‑Fi og Bluetooth, som gjør det enkelt å kommunisere med internett eller andre enheter uten ekstra moduler. Den er kompakt, kraftig og rimelig, og brukes mye i Internet of Things-prosjekter, hjemmeautomasjon, robotikk og rask prototyping. Den kan lese sensorer, styre aktuatorer og kjøre programmer i sanntid, noe som gjør den ideell for både nybegynnere og erfarne ingeniører.",
      headerCECB: "Forberedelse til den offisielle bygningsenergi-sertifiseringen, sveitsiske CECB eller tilsvarende franske DPE.",
      headerFree: "Gratis seksjon",
      linkStartCECB: "https://digitalenergyaudit.com/cecbphysic-buildingno",
      headerBases: "Grunnleggende",
      srcBas: "basbasEN.png",
      headerKnowledge1: "Mål",
      headerKnowledge2: "Forstå opptil 80% av kjernene i faget",
      headerMidnight: "Må vi virkelig bryte oss løs fra sentraliserte systemer? Midnights utfordring",
      linkStartMidnight: "https://digitalenergyaudit.com/cardanobeginneren",
      realisations: "Våre resultater",
      titleAdrien: "Adrien, AI-ingeniør og energiutreder, Genève, Luxembourg og Madrid",
      muebles: "New service for the sale and rental of demountable wooden furniture (screwless).",
      widget: "Energiovervåking : Vi tilbyr en nettwidget som lar deg vise et diagram over enhetens sanntidsforbruk. Denne komponenten kan selvsagt integreres i dine web- og/eller mobilplattformer.",
      titleJohn: "John, administrerende direktør og dataanalytiker, Dublin og Madrid",
      launchTrain: "Start opplæringsprogrammet",
      launchESP32: "💳 BETALTE KURS",
      office: "Representasjonskontor", linkStat: "https://trad-info.digitalenergyaudit.com/no",
      linkStartESP32: "https://digitalenergyaudit.com/esp32/paid-no", linkConvIFCJSON: "https://3dbimviewer.pages.dev/?lang=no",
      titleDona: "Dona, markedsdirektør, Genève", headerConvIFCJSON: "Prøv vår 3D-visualisering",
      titleDiana: "Diana, markedsassistent, Genève", drone: "Oppdag vår nye dronebaserte tjeneste for byggeplassovervåking:<br><br>Dronebasert overvåking av byggeplasser gir presis og regelmessig visuell dokumentasjon av utviklingen i et byggeprosjekt. Med vår profesjonelle drone tar vi høyoppløselige luftbilder som gjør det enklere med styring, koordinering og kommunikasjon på byggeplassene dine mellom ulike aktører: arkitekter, byggherrer, totalentreprenører og tekniske kontorer. Hver oppdrag inkluderer en skreddersydd flyplan, brukbare leveranser (bilder og videoer) samt sømløs integrasjon i dine prosjektstyringsplattformer.",
      titleNidia: "Nidia, Woodworker, Madrid", descLocalLM: "Lokale <b>LLM-er</b> (Large Language Models som kjører på din egen datamaskin) blir stadig mer populære. Takket være fremskritt innen modelloptimalisering og den økende tilgjengeligheten av kraftig maskinvare er det nå mulig å bruke avanserte KI-modeller uten å være avhengig av en skytjeneste. Denne tilnærmingen gir mange fordeler: personvern for data, ingen API-kostnader, offline drift og full kontroll over modellen og dens miljø. I denne delen vil du oppdage verktøyene, modellene og beste praksis for å installere, konfigurere og bruke lokale LLM-er effektivt, enten det gjelder utvikling, automatisering eller avanserte kunstig intelligens-prosjekter.",
      titlePaola: "Miriam, markedsassistent, Madrid", headLocalLM: "Hva er lokale LLM-er ?", launchLocalLM: "💳 BETALTE KURS",
      titleAmelia: "Amelia, markedsassistent, Madrid", linkStartLocalLM: "https://digitalenergyaudit.com/locallm/paid-no",
      beforeOferta: "Liker du stilen på nettstedet https://digitalenergyaudit.com? Få ditt eget nettsted basert på samme modell fra bare",
      priceMin: "5 per måned!",
      adTitle: "Optimaliser systemene dine for maksimal energieffektivitet.",
      adFree: "Følg enhetenes energiforbruk nøyaktig og få en oppsummeringsrapport!",
      adPaid: "Øk ytelsen din! Få vår fullstendige rapport med konkrete optimaliseringstips.",
      aboutTitle: "Hvem vi er",
      aboutText: "Vi er spesialisert på måling og optimalisering av strømforbruk.",
      about1: "Overvåking av forbruk i sanntid",
      about2: "Detaljerte energi-auditrapporter",
      about3: "Integrasjon med IoT-sensorer",
      about4: "Anbefalinger for energieffektivitet",
      sensorTitle: "Sensorer og måling",
      sensorText: "Vi bruker avanserte sensorer for å overvåke energiforbruket.",
      itTitle: "IoT-datahåndtering og analyse",
      itText: "Teamet vårt har sterk IT-kompetanse som gjør oss i stand til å administrere, analysere og utnytte data fra IoT-sensorer effektivt. Med avanserte teknologier som ESPHome og Home Assistant, samt programmeringsspråk som Python i et Linux Ubuntu-miljø, produserer vi skreddersydde og automatiserte rapporter. I tillegg har vi solid erfaring med Microsoft-miljøer som C# .NET, React, Power Automate, PowerApps og SharePoint Online / Microsoft 365. Til slutt legger vi stor vekt på tydelig og virkningsfull rapportering med PowerPoint, Word og Excel.",
      teamTitle: "Vårt team",
      videosTitle: "Oppdag prosjektene våre",
      nif: "NIF12345678A", infoPartner: 'Vår partner <a href="https://find-and-update.company-information.service.gov.uk/company/13753947" target="_blank" rel="noopener noreferrer"><strong>DIGITAL 365 STAKING LTD</strong></a>&nbsp;foreslår:',
      address: "Adresse",
      rights: "Alle rettigheter forbeholdt.",
      msgLegal: "Dette nettstedet bruker nødvendige informasjonskapsler og, med ditt samtykke, informasjonskapsler for publikumsmåling.",
      moreInfo: "Mer informasjon",
      allOK: "Godta alle",
      allNOK: "Avslå alle",
      custom: "Tilpass", descStat: "En rangering av børsnoteringer (IPO-er) notert i Shanghai, Shenzhen eller Beijing mellom 2020 og 2026 (STAR Market, Main Board, ChiNext og Beijing-børsen), som standard sortert fra den største oppgangen første dag og nedover.",
      esp321: "ESP32 WROOM-32 DevKit V1 er et mikrokontrollerkort for IoT-prototyping med ESPHome og Home Assistant.",
      esp322: "Det har ESP32-brikken og flere GPIO-, ADC-, I2C-, SPI- og UART-pinner for tilkobling av sensorer og aktuatorer."
    },
    fi: {
      menuAbout: "Tietoa meistä",
      menuHome: "Koti",
      menuContact: "Yhteystiedot",
      menuBlogs: "Blogit",
      headESP32: "Mikä on ESP32?",
      descESP32: "ESP32 on erittäin suosittu mikrokontrolleri, jota käytetään älykkäiden ja verkottuneiden elektronisten laitteiden luomiseen. Espressif Systemsin kehittämä laite erottuu sisäänrakennetulla Wi‑Fi- ja Bluetooth-tuella, mikä mahdollistaa helpon viestinnän internetin tai muiden laitteiden kanssa ilman lisämoduuleja. Se on kompakti, tehokas ja edullinen, ja sitä käytetään laajalti Internet of Things -projekteissa, kodin automaatiossa, robotiikassa ja nopeassa prototypoinnissa. Se voi lukea antureita, ohjata toimilaitteita ja suorittaa ohjelmia reaaliajassa, mikä tekee siitä ihanteellisen ratkaisun sekä aloittelijoille että kokeneille insinööreille.",
      headerCECB: "Valmistautuminen viralliseen rakennusten energiatodistukseen, sveitsiläiseen CECB-sertifiointiin tai vastaavaan ranskalaiseen DPE:hen.",
      headerFree: "Ilmainen osio",
      linkStartCECB: "https://digitalenergyaudit.com/cecbphysic-buildingfi",
      headerBases: "Perusteet",
      srcBas: "basbasEN.png",
      headerKnowledge1: "Tavoite",
      headerKnowledge2: "Ymmärrä jopa 80% ammatin ydinasioista",
      headerMidnight: "Tarvitsemmeko todella irtautua keskitetystä järjestelmästä? Midnightin haaste",
      linkStartMidnight: "https://digitalenergyaudit.com/cardanobeginneren",
      realisations: "Saavutuksemme",
      titleAdrien: "Adrien, tekoälyinsinööri ja energia-auditoija, Geneve, Luxemburg ja Madrid",
      muebles: "New service for the sale and rental of demountable wooden furniture (screwless).",
      widget: "Energiaseuranta : Tarjoamme verkkovidgetin, jonka avulla voit näyttää kaavion laitteesi reaaliaikaisesta kulutuksesta. Tämä komponentti voidaan luonnollisesti integroida verkko- ja/tai mobiilialustoihisi.",
      titleJohn: "John, toimitusjohtaja ja data-analyytikko, Dublin ja Madrid",
      launchTrain: "Aloita koulutusohjelma",
      launchESP32: "💳 MAKSULLISET KURSSIT",
      office: "Edustusto", linkStat: "https://trad-info.digitalenergyaudit.com/fi",
      linkStartESP32: "https://digitalenergyaudit.com/esp32/paid-fi", linkConvIFCJSON: "https://3dbimviewer.pages.dev/?lang=fi",
      titleDona: "Dona, markkinointijohtaja, Geneve", headerConvIFCJSON: "Kokeile 3D-visualisointityökaluamme",
      titleDiana: "Diana, markkinointiassistentti, Geneve", drone: "Tutustu uuteen dronepohjaiseen työmaaseurannan palveluumme:<br><br>Dronepohjainen työmaaseuranta mahdollistaa rakennusprojektin etenemisen tarkan ja säännöllisen visuaalisen dokumentoinnin. Ammattimaisella dronellamme kuvaamme korkearesoluutioisia ilmakuvia, jotka helpottavat hallintaa, koordinointia ja viestintää työmaillasi eri toimijoiden välillä: arkkitehdit, rakennuttajat, pääurakoitsijat ja suunnittelutoimistot. Jokainen toimeksianto sisältää räätälöidyn lentosuunnitelman, hyödynnettävät toimitukset (valokuvat ja videot) sekä sujuvan integraation projektinhallinta-alustoihisi.",
      titleNidia: "Nidia, Woodworker, Madrid", descLocalLM: "Paikalliset <b>LLM:t</b> (Large Language Models, jotka toimivat omalla tietokoneellasi) ovat kasvattaneet suosiotaan merkittävästi. Mallien optimoinnin kehityksen ja tehokkaan laitteiston yleistymisen ansiosta on nykyään mahdollista käyttää tehokkaita tekoälymalleja ilman riippuvuutta pilvipalveluista. Tämä lähestymistapa tarjoaa monia etuja: tietojen yksityisyys, ei API-kustannuksia, offline-käyttö sekä täydellinen hallinta mallista ja sen ympäristöstä. Tässä osiossa tutustut työkaluihin, malleihin ja parhaisiin käytäntöihin paikallisten LLM-mallien asentamiseen, määrittämiseen ja tehokkaaseen hyödyntämiseen ohjelmistokehityksessä, automaatiossa ja edistyneissä tekoälyprojekteissa.",
      titlePaola: "Miriam, markkinointiassistentti, Madrid", headLocalLM: "Mitä ovat paikalliset LLM:t ?", launchLocalLM: "💳 MAKSULLISET KURSSIT",
      titleAmelia: "Amelia, markkinointiassistentti, Madrid", linkStartLocalLM: "https://digitalenergyaudit.com/locallm/paid-fi",
      beforeOferta: "Pidätkö verkkosivuston https://digitalenergyaudit.com tyylistä? Saat oman saman mallin mukaisen verkkosivuston alkaen vain",
      priceMin: "5 kuukaudessa!",
      adTitle: "Optimoi järjestelmäsi maksimaaliseen energiatehokkuuteen.",
      adFree: "Seuraa laitteidesi energiankulutusta tarkasti ja saa yhteenvetoraportti!",
      adPaid: "Tehosta suorituskykyäsi! Hanki täydellinen raporttimme käytännön optimointivinkeillä.",
      aboutTitle: "Keitä olemme",
      aboutText: "Olemme erikoistuneet sähkönkulutuksen mittaamiseen ja optimointiin.",
      about1: "Reaaliaikainen kulutuksen seuranta",
      about2: "Yksityiskohtaiset energia-auditointiraportit",
      about3: "Integraatio IoT-antureihin",
      about4: "Suositukset energiatehokkuuteen",
      sensorTitle: "Sensorit ja mittaus",
      sensorText: "Käytämme edistyneitä antureita energian kulutuksen seuraamiseen.",
      itTitle: "IoT-datan hallinta ja analyysi",
      itText: "Tiimillämme on vahva IT-osaaminen, jonka avulla hallitsemme, analysoimme ja hyödynnämme IoT-antureista kerättyä dataa tehokkaasti. Hyödynnämme kehittyneitä teknologioita, kuten ESPHomea ja Home Assistanta, sekä ohjelmointikieliä kuten Python Linux Ubuntu -ympäristössä, tuottaaksemme räätälöityjä ja automatisoituja auditointiraportteja. Lisäksi hallitsemme Microsoft-ympäristöt kuten C# .NET, React, Power Automate, PowerApps ja SharePoint Online / Microsoft 365. Panostamme myös selkeään ja vaikuttavaan raportointiin PowerPointilla, Wordilla ja Excelillä.",
      teamTitle: "Tiimimme",
      videosTitle: "Tutustu projekteihimme",
      nif: "NIF12345678A",
      address: "Osoite",
      rights: "Kaikki oikeudet pidätetään.",
      msgLegal: "Tämä sivusto käyttää välttämättömiä evästeitä ja suostumuksellasi yleisömittauksen evästeitä.",
      moreInfo: "Lisätietoja",
      allOK: "Hyväksy kaikki",
      allNOK: "Hylkää kaikki", infoPartner: 'Kumppanimme <a href="https://find-and-update.company-information.service.gov.uk/company/13753947" target="_blank" rel="noopener noreferrer"><strong>DIGITAL 365 STAKING LTD</strong></a>&nbsp;ehdottaa:',
      custom: "Mukauta", descStat: "Luettelo Shanghaissa, Shenzhenissä tai Pekingissä vuosina 2020–2026 listatuista listautumisanneista (STAR Market, Main Board, ChiNext ja Pekingin pörssi), lajiteltuna oletuksena suurimmasta ensimmäisen päivän noususta alaspäin.",
      esp321: "ESP32 WROOM-32 DevKit V1 on mikrokontrollerikortti IoT-prototyyppaukseen ESPHome- ja Home Assistant -käyttöön.",
      esp322: "Siinä on ESP32-siru sekä useita GPIO-, ADC-, I2C-, SPI- ja UART-nastoja antureiden ja toimilaitteiden liittämiseen."
    }
  };

  /* -------------------------
     LANGUAGE: detect / init
     ------------------------- */
  const supported = ['en','fr','es','de','pt','nl','da','sv','no','fi'];
  const browserLang = (navigator.language || "en").substring(0,2);
  const stored = localStorage.getItem("dga-lang");
  const defaultLang = stored && supported.includes(stored)
    ? stored
    : (supported.includes(browserLang) ? browserLang : "en");

  const langSelector = document.querySelector(
    '#languageSelect, #language-select, .lang-selector select, .lang-switcher select, select.lang-select, select[name="language"]'
  );

  setLanguage(defaultLang);
  if (langSelector) {
    langSelector.value = defaultLang;
    langSelector.addEventListener("change", (e) => {
      const v = e.target.value;
      setLanguage(v);
      localStorage.setItem("dga-lang", v);
    });
  }

  function setLanguage(lang) {    

    // console.log("msgLegal",translations[lang]["msgLegal"]);
    if (!translations[lang]){ 
      console.log("Translation not found !!!");
      return;    
    }
    
    document.querySelectorAll("[data-key]").forEach(el => {
      const key = el.dataset.key;
      const val = translations[lang]?.[key];
    
      if (val == null) {
        console.warn(`Missing translation: lang="${lang}" key="${key}"`);
        return;
      }
    
      // FIX: check tag name explicitly instead of "src" in el —
      // every element inherits src from the prototype, making
      // the original check always true
      const tag = el.tagName.toLowerCase();
      if (key.startsWith("urlYTB") || key === "srcBas") {
        if (tag === "iframe" || tag === "img" || tag === "video" || tag === "audio") {
          el.src = val;
        }
        return;
      }

      
    
      // FIX: tighten the HTML detection regex to require a proper closing
      // bracket immediately after the tag name/attributes, reducing false
      // positives on strings with stray < or > characters
      const isHTML = /<[a-z][^>]*>/i.test(val);
      if (isHTML) {
        el.innerHTML = val;
      } else {
        const tag = el.tagName.toLowerCase();
        // -----------------------------
        // 2. LINK SUPPORT (NEW)
        // -----------------------------
        if (tag === "a" && (key.startsWith("link") || key.startsWith("url") || el.dataset.href === "true")) {
          el.href = val;
          return;
        }else{
          el.textContent = val;
        }        
      }
    });

    setTimeout(() => {
      const el = document.querySelector("span[data-key='msgLegal']");
      if (el) {
        el.textContent = translations[currentLang].msgLegal;
      }
    }, 200);
    
    if (DEBUG) console.log("Language set:", lang);
  }

  /* -------------------------
     TAB NAVIGATION HANDLER
     ------------------------- */
  document.addEventListener("click", (ev) => {
    const tab = ev.target.closest(".tab-link");
    if (tab) {
      if (tab.tagName.toLowerCase() === "a") ev.preventDefault();
      const targetId = tab.dataset.tab;
      if (!targetId) return;

      document.querySelectorAll(".tab-link").forEach(t => t.classList.toggle("active", t === tab));
      document.querySelectorAll("main section, section").forEach(sec => {
        sec.classList.toggle("active", sec.id === targetId);
      });
    
      window.scrollTo({ top: 0, behavior: "smooth" });
      if (DEBUG) console.log("Switched to tab:", targetId);
      return;
    }

    /* -------------------------
       CAROUSEL BUTTON HANDLER
       ------------------------- */
    const btn = ev.target.closest(".carousel .prev, .carousel .next");
    if (btn) {
      const carousel = btn.closest(".carousel");
      if (!carousel) return;
      const track = carousel.querySelector(".carousel-track");
      const items = carousel.querySelectorAll(".carousel-item");
      let currentIndex = parseInt(carousel.dataset.index || "0", 10);

      if (btn.classList.contains("prev") && currentIndex > 0) currentIndex--;
      else if (btn.classList.contains("next") && currentIndex < items.length - 1) currentIndex++;

      carousel.dataset.index = currentIndex;
      track.style.transform = `translateX(-${currentIndex * 100}%)`;

      const prevBtn = carousel.querySelector(".prev");
      const nextBtn = carousel.querySelector(".next");
      if (prevBtn) prevBtn.disabled = currentIndex === 0;
      if (nextBtn) nextBtn.disabled = currentIndex === items.length - 1;

      if (DEBUG) console.log("Carousel moved to", currentIndex);
      return;
    }

    const btnOferta = ev.target.closest(".offer-button");
    if (btnOferta) {
      const targetId = "contact";
      document.querySelectorAll(".tab-link").forEach(t => t.classList.toggle("active", t.dataset.tab === targetId));
      document.querySelectorAll("main section, section").forEach(sec => {
        sec.classList.toggle("active", sec.id === targetId);
      });
      window.scrollTo({ top: 0, behavior: "smooth" });
      if (DEBUG) console.log("Switched to tab:", targetId);
      return;
    }
  }, { passive: true });

  /* -------------------------
     CAROUSEL INITIALIZATION + SWIPE SUPPORT
     ------------------------- */
  document.querySelectorAll(".carousel").forEach(carousel => {
    const track = carousel.querySelector(".carousel-track");
    const items = carousel.querySelectorAll(".carousel-item");
    if (!track || items.length === 0) return;

    carousel.dataset.index = carousel.dataset.index || "0";
    let currentIndex = parseInt(carousel.dataset.index, 10);
    track.style.transition = "transform 0.4s ease-in-out";
    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    const prevBtn = carousel.querySelector(".prev");
    const nextBtn = carousel.querySelector(".next");
    if (prevBtn) prevBtn.disabled = currentIndex === 0;
    if (nextBtn) nextBtn.disabled = currentIndex === items.length - 1;

    // Swipe detection
    let startX = 0, endX = 0;
    track.addEventListener("touchstart", (e) => {
      startX = e.touches[0].clientX;
    }, { passive: true });

    track.addEventListener("touchmove", (e) => {
      endX = e.touches[0].clientX;
    }, { passive: true });

    track.addEventListener("touchend", () => {
      const dx = startX - endX;
      if (Math.abs(dx) > 50) {
        if (dx > 0 && currentIndex < items.length - 1) currentIndex++; // swipe left
        else if (dx < 0 && currentIndex > 0) currentIndex--; // swipe right
        carousel.dataset.index = currentIndex;
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
      }
      if (prevBtn) prevBtn.disabled = currentIndex === 0;
      if (nextBtn) nextBtn.disabled = currentIndex === items.length - 1;
      if (DEBUG) console.log("Swipe →", currentIndex);
    }, { passive: true });
  });

  /* -------------------------
     DEBUG HELPERS
     ------------------------- */
  if (DEBUG) {
    console.log("script initialized");
    console.log("Lang selector:", !!langSelector);
    console.log("Tabs:", document.querySelectorAll(".tab-link").length);
    console.log("Carousels:", document.querySelectorAll(".carousel").length);
  }
});
