export type Language = 'en' | 'de';

export const translations = {
  en: {
    nav: {
      about: 'About',
      services: 'Services',
      projects: 'Projects',
      contact: 'Contact',
      cta: 'Start a QA Audit',
    },
    hero: {
      badge: 'Available for Freelance Projects',
      headline: 'I Help Teams Ship Reliable AI and Bug-Free Software at Scale',
      subheadline: 'AI Failures and Software Defects Are Expensive. I Prevent Them Before Production.',
      description: 'Senior QA Automation Engineer & AI Testing Specialist. I design and execute validation frameworks for LLMs, APIs, microservices, and UI systems — catching AI hallucinations, model drift, and critical defects before they reach users.',
      cta1: 'Review My QA & AI Testing Work',
      cta2: 'Book a 15-Min Consultation',
      experience: 'Years Experience',
      testingEffort: 'Testing Effort Cut',
      promptTests: 'AI Prompt Tests',
    },
    about: {
      badge: 'About',
      heading1: 'I turn release uncertainty into',
      heading2: 'measurable confidence',
      p1: 'I am Pankaj Trigunait, a Senior QA Automation Engineer and AI Testing Specialist with 8.5+ years of experience helping teams ship faster without gambling on quality.',
      p2: 'I partner closely with engineering and product leadership to build robust automation architecture, validate AI behavior beyond happy paths, and create a release process that is predictable under real-world pressure.',
      principleLabel: 'Operating Principle',
      principleText: 'Quality is not a gate at the end. It is a system designed from day one.',
      pillars: [
        { title: 'Risk-First Quality', detail: 'I prioritize failure paths and business-critical journeys before they become production incidents.' },
        { title: 'Automation That Scales', detail: 'From UI to API to CI/CD, I build maintainable systems that teams can trust release after release.' },
        { title: 'AI Systems Validation', detail: 'I test prompts, outputs, hallucination behavior, and RAG flows to keep AI products reliable in real-world use.' },
      ],
      metrics: ['Years in QA', 'Manual effort reduced', 'AI prompt tests'],
    },
    projects: {
      badge: 'Case Studies',
      heading: 'Proof Over Promises, Real Outcomes',
      subheading: 'Selected client work where quality strategy translated directly into faster releases, safer AI behavior, and measurable business impact.',
      problemLabel: 'Problem',
      solutionLabel: 'Solution',
      resultLabel: 'Result',
    },
    expertise: {
      badge: 'Capability Matrix',
      heading: 'Core Expertise',
      subheading: 'Staff-level capabilities in test automation architecture, AI model validation, API contract testing, and production quality gates. Every capability designed to catch failures before users do.',
      expertiseOutcomes: [
        { category: 'Automation & Functional Testing', outcome: 'Catches regressions & edge cases before users do' },
        { category: 'API & Microservices Testing', outcome: 'Prevents silent backend failures & data corruption' },
        { category: 'AI & GenAI Testing', outcome: 'Prevents hallucinations & unsafe outputs reaching production' },
        { category: 'CI/CD & Cloud', outcome: 'Enables continuous quality gates → Ship daily safely' },
        { category: 'Performance & Observability', outcome: 'Identifies bottlenecks before launch day' },
        { category: 'Compliance & Quality', outcome: 'Ensures regulatory & security standards met' },
      ],
    },
    services: {
      badge: 'What I Do',
      heading: 'Services That Deliver Results',
      cta: 'Get Custom Plan →',
      serviceOutcomes: [
        { title: 'Test Automation Framework Development', outcome: 'Catch regressions faster → Ship releases 3 weeks earlier', bestFor: 'Startups & teams scaling fast' },
        { title: 'API & Microservices Testing', outcome: 'Catch silent backend failures → Prevent production incidents', bestFor: 'Modern backend systems & distributed teams' },
        { title: 'AI / LLM Testing & Validation', outcome: 'Prevent hallucinations in production → Release AI with confidence', bestFor: 'AI-driven products & LLM platforms' },
        { title: 'Performance & Load Testing', outcome: 'Identify bottlenecks early → Launch without outages', bestFor: 'High-traffic apps & launch-ready products' },
        { title: 'CI/CD Pipeline Automation', outcome: 'Continuous quality gates → Ship daily with zero breakages', bestFor: 'DevOps teams & rapid release cycles' },
      ],
    },
    process: {
      badge: 'How It Works',
      heading: 'Simple Process, Guaranteed Results',
      subheading: 'Every engagement is scoped to your exact needs — no rigid packages, no surprises. Just quality work, delivered on time.',
      ctaHeading: 'Ready to discuss your project?',
      ctaText: 'Most clients see ROI within the first sprint. Let\'s find out what\'s possible for your team.',
      ctaButton: 'Book a Free Discovery Call',
      steps: [
        { title: 'Free Discovery Call', description: 'We discuss your testing challenges, tech stack, team size, and goals. Zero obligation — just a focused 30-minute conversation.' },
        { title: 'Custom Proposal', description: 'I send a tailored scope of work with clear deliverables, timelines, and investment — built around your project, not a generic template.' },
        { title: 'We Build & Deliver', description: 'Execution begins with daily/weekly updates, transparent progress, and zero guesswork. You stay in control at every step.' },
        { title: 'Handover & Scale', description: 'Full documentation, knowledge transfer, and post-delivery support. Your team is empowered to own the solution going forward.' },
      ],
    },
    contact: {
      badge: 'Contact',
      heading: 'Ready to Ship with Confidence?',
      description: 'Let\'s identify risks, stabilize your releases, and make your software production-ready. Schedule a free, no-pressure consultation to discuss your QA and AI testing needs.',
      highlight: 'Want this Multi-Agent AI Testing MVP adapted to your stack in 2 to 4 weeks? Let\'s scope it.',
      email: 'Email',
      linkedin: 'LinkedIn',
      whatsapp: 'WhatsApp',
      formButton: 'Schedule My Free Consultation',
    },
    faq: {
      badge: 'FAQ',
      heading: 'Common Questions',
      subheading: 'Answers to questions I hear most from teams considering QA automation and AI testing.',
      faqs: [
        {
          question: 'How long before we see results?',
          answer: 'Most teams see measurable improvements within 2-3 weeks in the initial audit phase. Test coverage increases, defect detection improves, and release cycles shorten immediately as automation infrastructure gets built.'
        },
        {
          question: 'Will this work for our tech stack?',
          answer: 'I work with most modern tech stacks: Playwright, Selenium, Appium for UI; REST Assured, Postman for APIs; Python, Node.js, Java for backend; and cloud platforms like AWS, Azure, GCP. If your stack isn\'t listed, we can discuss it in the free audit call.'
        },
        {
          question: 'What if we\'re mid-project with tight deadlines?',
          answer: 'No problem. We integrate immediately without disrupting active development. I can parallelize testing work while your team focuses on feature delivery. We\'ve successfully ramped into high-pressure projects before.'
        },
        {
          question: 'How does the AI Testing MVP work?',
          answer: 'It\'s a production-ready framework built in 2-4 weeks that validates your LLM/RAG system against bias, hallucinations, prompt injection, and jailbreak attempts. You get a repeatable system, documentation, and knowledge transfer to own it going forward.'
        },
        {
          question: 'Do you offer ongoing support after delivery?',
          answer: 'Yes. Post-delivery includes documentation, knowledge transfer, and 2 weeks of support calls. After that, I\'m available for retainer work, maintenance, and scaling as your team grows.'
        },
        {
          question: 'How is this different from hiring a QA team?',
          answer: 'You get staff-level expertise without the overhead. I design scalable systems your existing team can own and maintain. Most clients see faster time-to-value and lower total cost vs hiring internally.'
        },
      ]
    },
    footer: {
      tagline: 'Engineering-grade QA automation, AI validation, and release intelligence for teams shipping high-stakes software.',
      availability: 'Open to contract, consulting, and long-term roles | Remote-friendly | Timezone flexible',
      navLabel: 'Navigation',
      copyright: 'All rights reserved.',
      credentialsHeading: 'Credentials & Expertise',
      badges: [
        'Playwright Expert',
        'ISTQB Certified',
        'AWS QA Partner',
        'Python | JavaScript | TypeScript',
        '8.5+ Years Quality Expertise',
      ],
    },
  },
  de: {
    nav: {
      about: 'Über mich',
      services: 'Leistungen',
      projects: 'Projekte',
      contact: 'Kontakt',
      cta: 'QA-Audit starten',
    },
    hero: {
      badge: 'Verfügbar für freiberufliche Projekte',
      headline: 'Ich helfe Teams, zuverlässige KI und fehlerfreie Software in großem Maßstab bereitzustellen',
      subheadline: 'KI-Fehler und Softwaremängel sind teuer. Ich verhindere sie vor der Produktion.',
      description: 'Senior QA Automation Engineer & KI-Testing-Spezialist. Ich entwerfe und führe Validierungsrahmen für LLMs, APIs, Microservices und UI-Systeme aus – um KI-Halluzinationen, Modellabweichungen und kritische Mängel zu erkennen, bevor sie die Benutzer erreichen.',
      cta1: 'Meine QA- und KI-Testing-Arbeiten überprüfen',
      cta2: 'Ein 15-Minuten-Gespräch buchen',
      experience: 'Jahre Erfahrung',
      testingEffort: 'Testaufwand reduziert',
      promptTests: 'KI-Prompt-Tests',
    },
    about: {
      badge: 'Über mich',
      heading1: 'Ich verwandle Release-Unsicherheit in',
      heading2: 'messbare Zuversicht',
      p1: 'Ich bin Pankaj Trigunait, Senior QA Automation Engineer und KI-Testing-Spezialist mit 8,5+ Jahren Erfahrung. Ich helfe Teams, schneller zu liefern, ohne Kompromisse bei der Qualität.',
      p2: 'Ich arbeite eng mit Technik- und Produktleitern zusammen, um robuste Automatisierungsarchitektur zu bauen, KI-Verhalten über einfache Pfade hinaus zu validieren und einen vorhersehbaren Release-Prozess zu schaffen.',
      principleLabel: 'Leitprinzip',
      principleText: 'Qualität ist kein Gate am Ende. Sie ist ein System, das von Tag eins an entworfen wird.',
      pillars: [
        { title: 'Risiko-zuerst-Qualität', detail: 'Ich priorisiere Fehlerpfade und geschäftskritische Prozesse, bevor sie zu Produktionsvorfällen werden.' },
        { title: 'Automatisierung, die skaliert', detail: 'Von UI über API bis CI/CD baue ich wartbare Systeme, denen Teams Release für Release vertrauen können.' },
        { title: 'KI-Systemvalidierung', detail: 'Ich teste Prompts, Ausgaben, Halluzinationsverhalten und RAG-Flows, um KI-Produkte im echten Einsatz zuverlässig zu halten.' },
      ],
      metrics: ['Jahre im QA', 'Manueller Aufwand reduziert', 'KI-Prompt-Tests'],
    },
    projects: {
      badge: 'Fallstudien',
      heading: 'Beweise statt Versprechen – echte Ergebnisse',
      subheading: 'Ausgewählte Kundenprojekte, bei denen Qualitätsstrategie direkt in schnellere Releases, sichereres KI-Verhalten und messbaren Geschäftserfolg umgesetzt wurde.',
      problemLabel: 'Problem',
      solutionLabel: 'Lösung',
      resultLabel: 'Ergebnis',
    },
    expertise: {
      badge: 'Kompetenzmatrix',
      heading: 'Kernkompetenzen',
      subheading: 'Kompetenzen auf Staff-Niveau in Test-Automatisierungsarchitektur, KI-Modellvalidierung, API-Contract-Testing und Produktions-Quality-Gates.',
      expertiseOutcomes: [
        { category: 'Automatisierung & Funktionstests', outcome: 'Erkennt Regressionen & Edge-Cases, bevor Benutzer sie sehen' },
        { category: 'API & Microservices Testing', outcome: 'Verhindert stille Backend-Fehler & Datenkorruption' },
        { category: 'KI & GenAI Testing', outcome: 'Verhindert Halluzinationen & unsichere Ausgaben in der Produktion' },
        { category: 'CI/CD & Cloud', outcome: 'Ermöglicht kontinuierliche Quality-Gates → Täglich sicher releasen' },
        { category: 'Performance & Observability', outcome: 'Identifiziert Engpässe vor dem Launch-Tag' },
        { category: 'Compliance & Qualität', outcome: 'Gewährleistet Einhaltung regulatorischer Standards & Sicherheit' },
      ],
    },
    services: {
      badge: 'Was ich tue',
      heading: 'Leistungen, die Ergebnisse liefern',
      cta: 'Individuellen Plan anfragen →',
      serviceOutcomes: [
        { title: 'Test Automation Framework Entwicklung', outcome: 'Erfasse Regressionen schneller → Releases 3 Wochen früher', bestFor: 'Startups & schnell wachsende Teams' },
        { title: 'API & Microservices Testing', outcome: 'Erfasse stille Backend-Fehler → Verhindere Produktionsvorfälle', bestFor: 'Moderne Backend-Systeme & verteilte Teams' },
        { title: 'AI / LLM Testing & Validierung', outcome: 'Verhindere Halluzinationen in der Produktion → Veröffentliche KI mit Sicherheit', bestFor: 'KI-getriebene Produkte & LLM-Plattformen' },
        { title: 'Performance & Load Testing', outcome: 'Identifiziere Engpässe früh → Starte ohne Ausfallzeiten', bestFor: 'Hochfrequenz-Apps & Launch-bereite Produkte' },
        { title: 'CI/CD Pipeline Automatisierung', outcome: 'Kontinuierliche Quality Gates → Täglich releasen ohne Fehler', bestFor: 'DevOps-Teams & schnelle Release-Zyklen' },
      ],
    },
    process: {
      badge: 'So funktioniert es',
      heading: 'Einfacher Prozess, garantierte Ergebnisse',
      subheading: 'Jede Zusammenarbeit wird genau auf Ihre Bedürfnisse abgestimmt – keine starren Pakete, keine Überraschungen. Nur Qualitätsarbeit, pünktlich geliefert.',
      ctaHeading: 'Bereit, Ihr Projekt zu besprechen?',
      ctaText: 'Die meisten Kunden sehen ihren ROI bereits im ersten Sprint. Lassen Sie uns herausfinden, was für Ihr Team möglich ist.',
      ctaButton: 'Kostenloses Erstgespräch buchen',
      steps: [
        { title: 'Kostenloses Erstgespräch', description: 'Wir besprechen Ihre Testing-Herausforderungen, Tech-Stack, Teamgröße und Ziele. Null Verpflichtung – nur ein fokussiertes 30-Minuten-Gespräch.' },
        { title: 'Maßgeschneidertes Angebot', description: 'Ich sende Ihnen einen individuellen Leistungsumfang mit klaren Ergebnissen, Zeitplänen und Investitionen – auf Ihr Projekt zugeschnitten.' },
        { title: 'Wir bauen & liefern', description: 'Die Umsetzung beginnt mit täglichen/wöchentlichen Updates, transparentem Fortschritt und null Rätseln. Sie behalten jederzeit die Kontrolle.' },
        { title: 'Übergabe & Skalierung', description: 'Vollständige Dokumentation, Wissenstransfer und Support nach der Lieferung. Ihr Team wird befähigt, die Lösung eigenständig weiterzuführen.' },
      ],
    },
    contact: {
      badge: 'Kontakt',
      heading: 'Bereit, mit Sicherheit zu liefern?',
      description: 'Lassen Sie uns Risiken identifizieren, Ihre Releases stabilisieren und Ihre Software produktionsreif machen. Vereinbaren Sie ein kostenloses, unverbindliches Beratungsgespräch.',
      highlight: 'Möchten Sie diesen Multi-Agent-KI-Testing-MVP in 2 bis 4 Wochen an Ihren Stack angepasst bekommen? Lassen Sie uns das Scope definieren.',
      email: 'E-Mail',
      linkedin: 'LinkedIn',
      whatsapp: 'WhatsApp',
      formButton: 'Mein kostenloses Beratungsgespräch vereinbaren',
    },
    faq: {
      badge: 'FAQ',
      heading: 'Häufig gestellte Fragen',
      subheading: 'Antworten auf Fragen, die ich von Teams am häufigsten bei der Überlegung zu QA-Automatisierung und KI-Testing höre.',
      faqs: [
        {
          question: 'Wie lange dauert es, bis wir Ergebnisse sehen?',
          answer: 'Die meisten Teams sehen messbare Verbesserungen innerhalb von 2-3 Wochen in der ersten Audit-Phase. Die Testabdeckung nimmt zu, die Fehlererkennung verbessert sich, und Release-Zyklen verkürzen sich sofort, während die Automatisierungsinfrastruktur aufgebaut wird.'
        },
        {
          question: 'Funktioniert das mit unserem Tech-Stack?',
          answer: 'Ich arbeite mit den meisten modernen Tech-Stacks: Playwright, Selenium, Appium für UI; REST Assured, Postman für APIs; Python, Node.js, Java für Backend; und Cloud-Plattformen wie AWS, Azure, GCP. Wenn Ihr Stack nicht aufgeführt ist, können wir es im kostenlosen Audit-Call besprechen.'
        },
        {
          question: 'Was ist, wenn wir gerade mitten in einem Projekt mit engen Terminen sind?',
          answer: 'Kein Problem. Wir integrieren sofort ohne die aktive Entwicklung zu unterbrechen. Ich kann Testarbeiten parallelisieren, während sich Ihr Team auf die Feature-Bereitstellung konzentriert. Wir haben bereits erfolgreich in hochbelastete Projekte integriert.'
        },
        {
          question: 'Wie funktioniert das AI Testing MVP?',
          answer: 'Es ist ein produktionsreifes Framework, das in 2-4 Wochen entwickelt wird und Ihr LLM/RAG-System gegen Bias, Halluzinationen, Prompt-Injection und Jailbreak-Versuche validiert. Sie erhalten ein wiederholbares System, Dokumentation und Wissenstransfer zum eigenständigen Betrieb.'
        },
        {
          question: 'Bietet ihr Support nach der Lieferung?',
          answer: 'Ja. Nach der Lieferung werden Dokumentation, Wissenstransfer und 2 Wochen Support-Calls bereitgestellt. Danach bin ich für Retainer-Arbeiten, Wartung und Skalierung verfügbar, wenn Ihr Team wächst.'
        },
        {
          question: 'Wie unterscheidet sich das vom Einstellen eines QA-Teams?',
          answer: 'Sie erhalten Expertise auf Staff-Niveau ohne die Overhead-Kosten. Ich entwerfe skalierbare Systeme, die Ihr bestehendes Team übernehmen und pflegen kann. Die meisten Kunden sehen schnellere Time-to-Value und niedrigere Gesamtkosten im Vergleich zur internen Einstellung.'
        },
      ]
    },
    footer: {
      tagline: 'Professionelle QA-Automatisierung, KI-Validierung und Release-Intelligence für Teams, die geschäftskritische Software liefern.',
      availability: 'Offen für Verträge, Beratung und langfristige Rollen | Remote-freundlich | Zeitzone flexibel',
      navLabel: 'Navigation',
      copyright: 'Alle Rechte vorbehalten.',
      credentialsHeading: 'Zertifikate & Fachkompetenz',
      badges: [
        'Playwright Expert',
        'ISTQB Zertifiziert',
        'AWS QA Partner',
        'Python | JavaScript | TypeScript',
        '8,5+ Jahre Qualitätskompetenz',
      ],
    },
  },
};











