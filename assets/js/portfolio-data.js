/* ==========================================================================
   Filippo Barbagelata — Portfolio Data (Single Source of Truth · IT / EN)
   --------------------------------------------------------------------------
   To add or edit a project, experience, or certification in the future,
   edit this file once: both Italian and English pages update automatically.
   ========================================================================== */

window.PORTFOLIO_DATA = {
  profile: {
    firstName: "Filippo",
    lastName: "Barbagelata",
    email: "filippobarbagelata07@gmail.com",
    linkedin: "https://www.linkedin.com/in/filippo-barbagelata/",
    photo: "assets/img/profile.jpg",
    cvPdf: {
      it: "assets/cv/CV_Filippo_Barbagelata_IT.pdf",
      en: "assets/cv/CV_Filippo_Barbagelata_EN.pdf"
    },
    location: {
      it: "Roma, Italia",
      en: "Rome, Italy"
    },
    role: {
      it: "Ingegnere Meccanico · Simulazione FEM/CFD, Ottimizzazione & Manifattura Additiva",
      en: "Mechanical Engineer · FEM/CFD Simulation, Structural Optimization & Additive Manufacturing"
    },
    degreeBadge: {
      it: "Laurea Magistrale in Ingegneria Meccanica · 110/110 e lode · Università di Roma Tor Vergata",
      en: "MSc in Mechanical Engineering · 110/110 summa cum laude · Tor Vergata University of Rome"
    },
    pitch: {
      it: "Progetto, ottimizzo e valido sistemi meccanici complessi unendo simulazione termo-strutturale e fluidodinamica (ANSYS, nTopology, modeFRONTIER, MATLAB, Python) alla prototipazione rapida 3D. Dalla progettazione di metamateriali per reattori a fusione Tokamak all'ottimizzazione di componenti automotive e turbomacchine, fino a sistemi elettromeccanici ed edge-AI costruiti da zero.",
      en: "I design, optimize, and validate complex mechanical systems by combining thermo-structural & CFD simulation (ANSYS, nTopology, modeFRONTIER, MATLAB, Python) with hands-on 3D prototyping. From spinodal metamaterials for Tokamak fusion reactors to automotive piston & cryogenic turbine optimization, alongside custom mechatronic and edge-AI hardware prototypes."
    },
    heroTags: [
      "FEM & Optimization",
      "Spinodal Metamaterials",
      "nTopology",
      "ANSYS Workbench",
      "CFD & Turbomachinery",
      "MATLAB & Python",
      "Additive Manufacturing",
      "IELTS Band 8 (C1)"
    ]
  },

  ui: {
    it: {
      pageTitle: "Filippo Barbagelata — Ingegnere Meccanico · Portfolio",
      projectPageTitle: "Caso Studio — Filippo Barbagelata",
      cvPageTitle: "Curriculum Vitae — Filippo Barbagelata",
      nav: {
        thesis: "Tesi",
        experience: "Esperienze",
        projects: "Progetti",
        certifications: "Certificazioni",
        profile: "Percorso & Skill",
        contact: "Contatti"
      },
      cta: {
        viewProjects: "Esplora i progetti",
        downloadCv: "Scarica CV (PDF)",
        linkedin: "LinkedIn",
        emailMe: "Scrivimi una mail",
        readCaseStudy: "Leggi il caso studio →",
        allProjects: "← Tutti i progetti",
        contactMe: "Contattami →",
        openPdf: "Apri certificato PDF ↗",
        zoomHint: "Clicca per ingrandire",
        printCv: "Stampa / Salva PDF",
        backPortfolio: "← Torna al portfolio",
        themeToDark: "Attiva tema scuro",
        themeToLight: "Attiva tema chiaro"
      },
      sections: {
        featuredEyebrow: "Tesi Magistrale 2026 · Progetto in evidenza",
        expEyebrow: "Esperienze & Collaborazioni",
        expTitle: "Esperienza professionale, team e ricerca applicata",
        expSub: "Esperienza aziendale nella progettazione strutturale, attività sul campo in Formula SAE e progetti di ricerca applicata sviluppati con partner industriali e laboratori universitari.",
        projEyebrow: "Portfolio Tecnico",
        projTitle: "Progetti accademici e personali",
        projSub: "Una selezione dei lavori più significativi tra tesi, collaborazioni aziendali, simulazione computazionale e prototipazione 3D personale. Clicca su ogni scheda per aprire il caso studio completo.",
        certEyebrow: "Credenziali Verificate & Lingue",
        certTitle: "Certificazioni software e linguistiche",
        certSub: "Certificazioni ufficiali Dassault Systèmes, micro-credenziali Rome Technopole / Tor Vergata, MathWorks e IELTS Academic C1.",
        bgEyebrow: "Formazione & Competenze",
        bgTitle: "Percorso accademico e competenze tecniche",
        bgSub: "Solida preparazione in costruzione di macchine, meccanica computazionale e progettazione assistita, integrata da strumenti di programmazione e manifattura additiva.",
        timelineTitle: "Formazione & Tappe principali",
        skillsTitle: "Software & Competenze tecniche",
        softTitle: "Competenze trasversali & Lingue",
        contactTitle: "Contatti",
        contactLead: "Per informazioni sui progetti presentati, scambi tecnici o contatti professionali.",
        contactAvailability: "Appartenente alle Categorie Protette (ex L. 68/99)",
        contactPrivacyNote: "Roma, Italia · Contatti diretti via email e LinkedIn."
      },
      filters: {
        all: "Tutti",
        "fem-opt": "Ottimizzazione & FEM",
        "thermo-cfd": "Termica & CFD",
        "cad-mbd": "CAD & Meccanismi",
        "maker-am": "Hobbistici & Maker",
        originAll: "Tutti",
        originAcademic: "Accademici",
        originHobby: "Hobbistici",
        certAll: "Tutte",
        certCad: "CAD & Additive",
        certSim: "Simulazione & Coding",
        certLang: "Lingue",
        showingCount: (n, total) => `Visualizzati ${n} di ${total} progetti`,
        noMatch: "Nessun progetto corrisponde alla combinazione di filtri selezionata.",
        badgeAcademic: "Accademico",
        badgeHobby: "Hobbistico"
      },
      caseLabels: {
        reportsTitle: "Relazione PDF",
        metaTitle: "Dettagli progetto",
        context: "Contesto",
        period: "Periodo",
        partner: "Relatori / Partner",
        role: "Ruolo & Contributo",
        tools: "Strumenti & Software",
        tocTitle: "In questa pagina",
        notFoundTitle: "Progetto non trovato",
        notFoundText: "Il caso studio richiesto non è disponibile. Torna alla galleria per esplorare tutti i progetti."
      },
      cv: {
        note: "Versione web-safe del CV (senza numero di telefono né indirizzo di casa). Usa il pulsante per salvare un PDF pulito.",
        about: "Profilo",
        education: "Formazione",
        experience: "Esperienze",
        projects: "Progetti Principali",
        certifications: "Certificazioni & Lingue",
        skills: "Software & Strumenti",
        legalNote: "Appartenente alle categorie protette ex L. 68/99 · Patente A, B"
      },
      footer: "© 2026 Filippo Barbagelata · Portfolio di Ingegneria Meccanica"
    },

    en: {
      pageTitle: "Filippo Barbagelata — Mechanical Engineer · Portfolio",
      projectPageTitle: "Case Study — Filippo Barbagelata",
      cvPageTitle: "Curriculum Vitae — Filippo Barbagelata",
      nav: {
        thesis: "Thesis",
        experience: "Experience",
        projects: "Projects",
        certifications: "Certifications",
        profile: "Background & Skills",
        contact: "Contact"
      },
      cta: {
        viewProjects: "Explore projects",
        downloadCv: "Download CV (PDF)",
        linkedin: "LinkedIn",
        emailMe: "Send me an email",
        readCaseStudy: "Read full case study →",
        allProjects: "← All projects",
        contactMe: "Contact me →",
        openPdf: "Open PDF certificate ↗",
        zoomHint: "Click to zoom",
        printCv: "Print / Save PDF",
        backPortfolio: "← Back to portfolio",
        themeToDark: "Switch to dark mode",
        themeToLight: "Switch to light mode"
      },
      sections: {
        featuredEyebrow: "Master's Thesis 2026 · Featured Project",
        expEyebrow: "Experience & Industry Collaborations",
        expTitle: "Professional experience, teamwork & applied research",
        expSub: "Structural engineering experience in the energy sector alongside hands-on Formula SAE chassis engineering and applied research collaborations with industrial partners.",
        projEyebrow: "Engineering Portfolio",
        projTitle: "Academic & Personal Projects",
        projSub: "Selected work spanning MSc & BSc theses, industry collaborations, computational mechanics, and personal 3D/embedded engineering prototypes. Click any card for the full case study.",
        certEyebrow: "Verified Credentials & Languages",
        certTitle: "Software & Language Certifications",
        certSub: "Official Dassault Systèmes SolidWorks certifications, Rome Technopole / Tor Vergata FEM micro-credential, MathWorks certificates, and IELTS Academic Band 8 (C1).",
        bgEyebrow: "Education & Skills",
        bgTitle: "Academic background & technical skills",
        bgSub: "Strong foundation in machine design, computational mechanics, and CAE workflows, backed by scripting and additive manufacturing experience.",
        timelineTitle: "Education & Milestones",
        skillsTitle: "Software & Technical Skills",
        softTitle: "Soft Skills & Languages",
        contactTitle: "Contact",
        contactLead: "For inquiries regarding the projects presented, technical discussions, or professional networking.",
        contactAvailability: "",
        contactPrivacyNote: "Rome, Italy · Direct professional contact details."
      },
      filters: {
        all: "All",
        "fem-opt": "Optimization & FEM",
        "thermo-cfd": "Thermal & CFD",
        "cad-mbd": "CAD & Mechanisms",
        "maker-am": "Personal & Maker",
        originAll: "All",
        originAcademic: "Academic",
        originHobby: "Personal",
        certAll: "All",
        certCad: "CAD & Additive",
        certSim: "Simulation & Coding",
        certLang: "Languages",
        showingCount: (n, total) => `Showing ${n} of ${total} projects`,
        noMatch: "No projects match the selected filter combination.",
        badgeAcademic: "Academic",
        badgeHobby: "Personal"
      },
      caseLabels: {
        reportsTitle: "Technical Report",
        metaTitle: "Project details",
        context: "Context",
        period: "Period",
        partner: "Supervisors / Partner",
        role: "My role",
        tools: "Tools & Stack",
        tocTitle: "On this page",
        notFoundTitle: "Project not found",
        notFoundText: "The requested case study could not be found. Return to the gallery to browse all projects."
      },
      cv: {
        note: "Privacy-safe web CV (no personal phone number or home street address). Use Print / Save PDF to export cleanly.",
        about: "Profile",
        education: "Education",
        experience: "Experience",
        projects: "Selected Projects",
        certifications: "Certifications & Languages",
        skills: "Software & Engineering Stack",
        legalNote: "Driving licence: A, B · EU citizen"
      },
      footer: "© 2026 Filippo Barbagelata · Mechanical Engineering Portfolio"
    }
  },

  /* ========================================================================
     Experiences & Applied Collaborations
     (Tip: To add a future job role, simply add an object to this array!)
     ======================================================================== */
  experiences: [
    {
      icon: "EGP",
      period: { it: "Ott 2026 – Presente", en: "Oct 2026 – Present" },
      role: {
        it: "Progettista Strutturale — Engineering & Construction",
        en: "Structural Design Engineer — Engineering & Construction"
      },
      org: {
        it: "Enel Green Power · Roma",
        en: "Enel Green Power · Rome, Italy"
      },
      desc: {
        it: "Progettazione, predimensionamento e verifica strutturale di opere in acciaio per impianti rinnovabili (solare, eolico, BESS) secondo Eurocodici e NTC 2018, modellazione e calcolo agli elementi finiti (FEM), analisi dei carichi dinamici del vento su tracker solari e revisione tecnica di relazioni di calcolo ed elaborati di fornitori.",
        en: "Structural design, sizing, and verification of steel structures for utility-scale renewable plants (Solar, Wind, BESS) under Eurocodes and NTC 2018, finite element modeling (FEA), wind dynamic load assessment for solar trackers, and technical design review of supplier calculation reports and engineering drawings."
      },
      tools: ["Structural FEA", "Steel Structures", "Eurocodes & NTC 2018", "Wind Dynamics", "Design Review"]
    },
    {
      icon: "R&D",
      logoImg: "assets/img/logos/torvergata.png",
      period: { it: "2024 – 2026", en: "2024 – 2026" },
      role: { it: "Progetti di ricerca applicata e collaborazioni industriali", en: "Applied Research & Industry Collaborations" },
      org: { it: "Università di Roma Tor Vergata · Piaggio · OMIQ srl", en: "Tor Vergata University of Rome · Piaggio · OMIQ srl" },
      desc: {
        it: "Sviluppo della tesi magistrale su componenti in-vessel per reattori Tokamak (normativa ITER SDC-IC) e progetti applicativi ad alto contenuto computazionale in collaborazione con Piaggio (ottimizzazione pistone 150cc) e OMIQ srl (turbina radiale criogenica per elio).",
        en: "Developed an MSc thesis on Tokamak fusion in-vessel components (ITER SDC-IC framework) alongside computationally intensive engineering projects in collaboration with Piaggio (150cc piston optimization) and OMIQ srl (cryogenic helium radial turbine)."
      },
      tools: ["nTopology", "modeFRONTIER", "ANSYS CFX / APDL", "RBF Morph", "MATLAB", "Python"]
    },
    {
      icon: "FSAE",
      logoImg: "assets/img/logos/stv.png",
      period: { it: "2022 – 2023", en: "2022 – 2023" },
      role: { it: "Reparto Telaio — Membro del team tecnico", en: "Chassis Department — Technical Team Member" },
      org: { it: "Scuderia Tor Vergata · Formula SAE", en: "Scuderia Tor Vergata · Formula SAE" },
      desc: {
        it: "Analisi della resistenza strutturale degli attacchi delle sospensioni sul telaio tramite modellazione CAD e simulazioni FEM, seguendo poi direttamente in officina le fasi operative di realizzazione e assemblaggio del telaio.",
        en: "Performed structural strength assessments of chassis suspension mounting points using CAD modeling and FEA, and followed the hands-on fabrication and assembly of the chassis directly in the workshop."
      },
      tools: ["ANSYS Workbench", "SolidWorks", "Structural FEA", "Workshop Fabrication"]
    }
  ],

  /* ========================================================================
     Education & Milestones Timeline
     ======================================================================== */
  timeline: [
    {
      date: { it: "Ott 2026 – Presente", en: "Oct 2026 – Present" },
      title: { it: "Progettista Strutturale — Enel Green Power", en: "Structural Design Engineer — Enel Green Power" },
      sub: { it: "Engineering & Construction · Roma", en: "Engineering & Construction · Rome, Italy" },
      desc: {
        it: "Progettazione e verifica strutturale FEM di opere metalliche per impianti rinnovabili (Solar, Wind, BESS) secondo Eurocodici e NTC 2018, valutazione carichi dinamici del vento su tracker solari e validazione tecnica di progetti fornitori.",
        en: "Structural design and FEA verification of steel structures for renewable plants (Solar, Wind, BESS) under Eurocodes and NTC 2018, solar-tracker wind dynamic loads, and technical validation of supplier designs."
      }
    },
    {
      date: { it: "Aprile 2026", en: "April 2026" },
      title: { it: "Certificazione IELTS Academic — Band 8 (Livello C1)", en: "IELTS Academic Certification — Band 8 (CEFR C1)" },
      sub: { it: "Competenze linguistiche accademiche e tecniche avanzate", en: "Advanced academic & technical English proficiency" },
      desc: {
        it: "Punteggio complessivo Band 8, idoneo a contesti internazionali R&D e programmi di dottorato all'estero.",
        en: "Overall Band 8 score, exceeding English proficiency benchmarks for international R&D teams and PhD programs."
      }
    },
    {
      date: { it: "2023 – Mar 2026", en: "2023 – Mar 2026" },
      title: { it: "Laurea Magistrale in Ingegneria Meccanica — 110/110 e lode", en: "MSc in Mechanical Engineering — 110/110 summa cum laude" },
      sub: { it: "Università degli Studi di Roma \"Tor Vergata\" · 120 CFU", en: "Tor Vergata University of Rome · 120 ECTS" },
      desc: {
        it: "30 e lode in Prototipazione Virtuale, Metodi Avanzati CAD e Ingegneria delle Strutture Meccaniche; 30/30 in Additive Manufacturing for Aerospace, Fluid Machinery Design e Robotics Lab. Tesi in Costruzione di Macchine sui PFC Tokamak con metamateriali spinodali.",
        en: "30 cum laude in Virtual Prototyping, Advanced CAD Methods, and Mechanical Structure Engineering; 30/30 in Additive Manufacturing for Aerospace, Fluid Machinery Design, and Robotics Lab. MSc thesis on spinodal metamaterials for Tokamak PFCs."
      }
    },
    {
      date: { it: "Luglio 2024", en: "July 2024" },
      title: { it: "Tripla Certificazione SolidWorks Associate", en: "Triple SolidWorks Associate Certification" },
      sub: { it: "Dassault Systèmes · CSWA · CSWA-S · CSWA-AM", en: "Dassault Systèmes · CSWA · CSWA-S · CSWA-AM" },
      desc: {
        it: "Conseguite le certificazioni ufficiali CAD Design, Simulation e Additive Manufacturing Associate.",
        en: "Earned official Associate credentials across CAD Design, Structural Simulation, and Additive Manufacturing."
      }
    },
    {
      date: { it: "2022 – 2023", en: "2022 – 2023" },
      title: { it: "Scuderia Tor Vergata — Formula SAE (Reparto Telaio)", en: "Scuderia Tor Vergata — Formula SAE (Chassis Dept.)" },
      sub: { it: "Verifica strutturale attacchi sospensioni & costruzione in officina", en: "Suspension mount FEA & hands-on chassis fabrication" },
      desc: {
        it: "Analisi strutturale FEM degli attacchi sospensioni in ANSYS/SolidWorks e supporto diretto alla realizzazione del telaio.",
        en: "Evaluated suspension bracket strength via ANSYS/SolidWorks FEA and participated directly in workshop chassis manufacturing."
      }
    },
    {
      date: { it: "2019 – Feb 2023", en: "2019 – Feb 2023" },
      title: { it: "Laurea Triennale in Ingegneria Meccanica — 109/110", en: "BSc in Mechanical Engineering — 109/110" },
      sub: { it: "Università degli Studi di Roma \"Tor Vergata\" · 180 CFU", en: "Tor Vergata University of Rome · 180 ECTS" },
      desc: {
        it: "30 e lode in Disegno Meccanico e Scienza dei Materiali/Metallurgia; 30/30 in Vibrazioni Meccaniche e Impianti Industriali. Tesi in MATLAB sul dimensionamento termo-idraulico rapido di una RPU.",
        en: "30 cum laude in Mechanical Drawing and Materials Science & Metallurgy; 30/30 in Mechanical Vibrations and Manufacturing Systems. BSc thesis on MATLAB rapid thermo-hydraulic sizing of an RPU."
      }
    }
  ],

  /* ========================================================================
     Technical & Soft Skills
     ======================================================================== */
  skills: [
    { name: "SolidWorks (CAD · Simulation · AM)", logo: "assets/img/logos/solidworks.png", pct: 95, label: { it: "Avanzato · 3× Certificato", en: "Advanced · 3× Certified" } },
    { name: "Fusion 360", logo: "assets/img/logos/fusion360.png", pct: 86, label: { it: "Avanzato", en: "Advanced" } },
    { name: "ANSYS Workbench (Mechanical · APDL · CFX)", logo: "assets/img/logos/ansys.png", pct: 84, label: { it: "Avanzato", en: "Advanced" } },
    { name: "PrusaSlicer & Slicing FDM / SLA", logo: "assets/img/logos/prusaslicer.png", pct: 84, label: { it: "Avanzato", en: "Advanced" } },
    { name: "nTopology (Implicit · Homogenization)", logo: "assets/img/logos/ntopology.png", pct: 80, label: { it: "Avanzato", en: "Advanced" } },
    { name: "MATLAB & Simulink", logo: "assets/img/logos/matlab.png", pct: 78, label: { it: "Intermedio-Avanzato · Certificato", en: "Upper-Intermediate · Certified" } },
    { name: "Python (NumPy · Trimesh · Automation)", logo: "assets/img/logos/python.png", pct: 72, label: { it: "Intermedio-Avanzato", en: "Upper-Intermediate" } },
    { name: "modeFRONTIER", logo: "assets/img/logos/modefrontier.png", pct: 68, label: { it: "Intermedio", en: "Intermediate" } },
    { name: "CFturbo", logo: "assets/img/logos/cfturbo.png", pct: 66, label: { it: "Intermedio", en: "Intermediate" } },
    { name: "Simerics MP+", logo: "assets/img/logos/simerics.png", pct: 64, label: { it: "Intermedio", en: "Intermediate" } },
    { name: "COMSOL Multiphysics", logo: "assets/img/logos/comsol.png", pct: 60, label: { it: "Intermedio", en: "Intermediate" } },
    { name: "RecurDyn (Flex-Multibody)", logo: "assets/img/logos/recurdyn.png", pct: 60, label: { it: "Intermedio", en: "Intermediate" } },
    { name: "Arduino & Embedded Systems", logo: "assets/img/logos/arduino.png", pct: 60, label: { it: "Intermedio", en: "Intermediate" } }
  ],

  softSkills: {
    it: [
      "Italiano (Madrelingua C2)",
      "Inglese (IELTS Band 8 · C1)",
      "Problem solving analitico",
      "Prototipazione rapida FDM / SLA",
      "Scrittura scientifica LaTeX",
      "Lavoro in team multidisciplinari",
      "Apprendimento autonomo rapido"
    ],
    en: [
      "Italian (Native C2)",
      "English (IELTS Band 8 · C1)",
      "Analytical problem solving",
      "FDM / SLA rapid prototyping",
      "Scientific writing (LaTeX)",
      "Multidisciplinary teamwork",
      "Fast self-directed learning"
    ]
  },

  /* ========================================================================
     Certifications (Dedicated Filterable Grid)
     ======================================================================== */
  certifications: [
    {
      id: "ielts-c1",
      category: "lang",
      logoClass: "ielts",
      logoText: "IELTS",
      logoImg: "assets/img/logos/ielts.png",
      issuer: "British Council · IDP · Cambridge",
      date: { it: "18 Aprile 2026 · TRF 26IT500007BARF759A", en: "April 18, 2026 · TRF 26IT500007BARF759A" },
      title: {
        it: "IELTS Academic — Overall Band 8.0 (Livello CEFR C1)",
        en: "IELTS Academic — Overall Band 8.0 (CEFR C1 Level)"
      },
      desc: {
        it: "Punteggio complessivo Band 8.0 (Listening 9.0 · Reading 8.0 · Speaking 7.5 · Writing 7.0), pienamente idoneo per dottorati di ricerca all'estero e team R&D internazionali.",
        en: "Overall Band 8.0 score (Listening 9.0 · Reading 8.0 · Speaking 7.5 · Writing 7.0), exceeding requirements for international PhD programs and R&D engineering teams."
      },
      badge: { it: "Band 8.0 · C1", en: "Band 8.0 · C1" },
      pdf: "assets/certs/ielts-academic-c1.pdf"
    },
    {
      id: "cswa-cad",
      category: "cad",
      logoClass: "solidworks",
      logoText: "SW",
      logoImg: "assets/img/logos/solidworks.png",
      issuer: "Dassault Systèmes",
      date: { it: "25 Luglio 2024 · ID C-7W5JTLHM4P", en: "July 25, 2024 · ID C-7W5JTLHM4P" },
      title: {
        it: "SOLIDWORKS Design Associate (CSWA)",
        en: "SOLIDWORKS Design Associate (CSWA)"
      },
      desc: {
        it: "Attesta la padronanza nella modellazione parametrica 3D di parti e assiemi complessi, messa in tavola tecnica e principi di progettazione meccanica in SolidWorks.",
        en: "Certifies proficiency in parametric 3D part and assembly modeling, engineering drawings, and mechanical design fundamentals in SolidWorks."
      },
      badge: { it: "CAD 3D", en: "3D CAD" },
      pdf: "assets/certs/solidworks-cswa-design.pdf"
    },
    {
      id: "cswa-sim",
      category: "sim",
      logoClass: "solidworks",
      logoText: "SW",
      logoImg: "assets/img/logos/solidworks.png",
      issuer: "Dassault Systèmes",
      date: { it: "27 Luglio 2024 · ID C-2M45FQWGE8", en: "July 27, 2024 · ID C-2M45FQWGE8" },
      title: {
        it: "SOLIDWORKS Simulation Associate (CSWA-S)",
        en: "SOLIDWORKS Simulation Associate (CSWA-S)"
      },
      desc: {
        it: "Valida competenze teoriche e pratiche nell'analisi agli elementi finiti (FEA): impostazione mesh, condizioni al contorno, contatti e interpretazione degli stati tensionali.",
        en: "Validates theoretical and practical Finite Element Analysis (FEA) skills including meshing, boundary conditions, contacts, and stress interpretation."
      },
      badge: { it: "FEA / Simulation", en: "FEA / Simulation" },
      pdf: "assets/certs/solidworks-cswa-simulation.pdf"
    },
    {
      id: "cswa-am",
      category: "cad",
      logoClass: "solidworks",
      logoText: "SW",
      logoImg: "assets/img/logos/solidworks.png",
      issuer: "Dassault Systèmes",
      date: { it: "27 Luglio 2024 · ID C-3ZJSXEY9P5", en: "July 27, 2024 · ID C-3ZJSXEY9P5" },
      title: {
        it: "SOLIDWORKS Additive Manufacturing Associate (CSWA-AM)",
        en: "SOLIDWORKS Additive Manufacturing Associate (CSWA-AM)"
      },
      desc: {
        it: "Certifica la conoscenza delle tecnologie di manifattura additiva (FDM, SLA, LPBF/polveri), regole DfAM, orientamento di stampa, supporti e selezione dei materiali.",
        en: "Certifies knowledge of additive manufacturing processes (FDM, SLA, powder-bed fusion), DfAM rules, build orientation, supports, and material selection."
      },
      badge: { it: "Additive / DfAM", en: "Additive / DfAM" },
      pdf: "assets/certs/solidworks-cswa-additive.pdf"
    },
    {
      id: "rome-technopole-apd-fem",
      category: "sim",
      logoClass: "technopole",
      logoText: "UTV",
      logoImg: "assets/img/logos/torvergata.png",
      issuer: "Rome Technopole · Univ. Tor Vergata",
      date: { it: "Micro-Credenziale · 14 ore", en: "Micro-Credential · 14 hours" },
      title: {
        it: "Advanced Product Design and Optimization using FEM (APD_FEM)",
        en: "Advanced Product Design and Optimization using FEM (APD_FEM)"
      },
      desc: {
        it: "Micro-credenziale sul trasferimento tecnologico (NextGenerationEU · Scuola IaD, Resp. Scientifico Prof. M. E. Biancolini) dedicata alla progettazione avanzata di prodotto e all'ottimizzazione strutturale mediante analisi FEM.",
        en: "Technology-transfer micro-credential (NextGenerationEU · Tor Vergata University of Rome, Scientific Lead Prof. M. E. Biancolini) focused on advanced mechanical product design and structural optimization via Finite Element Analysis."
      },
      badge: { it: "FEM & Optimization", en: "FEM & Optimization" },
      pdf: "assets/certs/rome-technopole-apd-fem.pdf"
    },
    {
      id: "rome-technopole-process-tech",
      category: "cad",
      logoClass: "technopole",
      logoText: "UTV",
      logoImg: "assets/img/logos/torvergata.png",
      issuer: "Rome Technopole · Univ. Tor Vergata",
      date: { it: "12 Novembre 2025 · 14 ore", en: "November 12, 2025 · 14 hours" },
      title: {
        it: "Tecnologie Innovative di Processo — Micro-Credenziale",
        en: "Innovative Manufacturing Process Technologies — Micro-Credential"
      },
      desc: {
        it: "Micro-credenziale sul trasferimento tecnologico (NextGenerationEU · Scuola IaD, Resp. Scientifica Prof.ssa F. Trovalusci) dedicata ai processi produttivi avanzati e alle tecnologie manifatturiere innovative.",
        en: "Technology-transfer micro-credential (NextGenerationEU · Tor Vergata University of Rome, Scientific Lead Prof. F. Trovalusci) covering advanced manufacturing processes and innovative production technologies."
      },
      badge: { it: "Processi & Manifattura", en: "Manufacturing Processes" },
      pdf: "assets/certs/rome-technopole-process-tech.pdf"
    },
    {
      id: "matlab-fund",
      category: "sim",
      logoClass: "mathworks",
      logoText: "ML",
      logoImg: "assets/img/logos/matlab.png",
      issuer: "MathWorks Training Services",
      date: { it: "Marzo 2023", en: "March 2023" },
      title: {
        it: "MATLAB Fundamentals (100% Completato)",
        en: "MATLAB Fundamentals (100% Completed)"
      },
      desc: {
        it: "Percorso completo su calcolo numerico, analisi dati, visualizzazione scientifica, scrittura di script/funzioni vettorizzate e modellazione ingegneristica in MATLAB.",
        en: "Comprehensive course covering numerical computing, data analysis, scientific visualization, vectorized scripting, and engineering modeling in MATLAB."
      },
      badge: { it: "Calcolo Numerico", en: "Numerical Computing" },
      pdf: "assets/certs/matlab-fundamentals.pdf"
    },
    {
      id: "simulink-onramp",
      category: "sim",
      logoClass: "mathworks",
      logoText: "SL",
      logoImg: "assets/img/logos/matlab.png",
      issuer: "MathWorks Training Services",
      date: { it: "Marzo 2023", en: "March 2023" },
      title: {
        it: "Simulink Onramp (100% Completato)",
        en: "Simulink Onramp (100% Completed)"
      },
      desc: {
        it: "Modellazione a blocchi, simulazione dinamica nel dominio del tempo e verifica di sistemi fisici e di controllo in ambiente Simulink.",
        en: "Block-diagram modeling, time-domain dynamic simulation, and verification of physical and control systems in Simulink."
      },
      badge: { it: "Simulazione Dinamica", en: "Dynamic Simulation" },
      pdf: "assets/certs/simulink-onramp.pdf"
    }
  ],

  /* ========================================================================
     16 Engineering Projects & Complete Bilingual Case Studies
     (13 Academic Projects first, followed by 3 Personal/Maker Projects)
     ======================================================================== */
  projects: [
    /* 1. MASTER'S THESIS — TOKAMAK PFCs (FEATURED) */
    {
      id: "tesi-tokamak",
      featured: true,
      year: "2026",
      category: "fem-opt",
      origin: "academic",
      thesisBadge: { it: "Tesi Magistrale", en: "Master's Thesis" },
      thumb: "assets/img/tesi/spinodale_thermal.png",
      thumbContain: true,
      reports: [
        {
          label: { it: "Apri Tesi Magistrale (PDF)", en: "Open MSc Thesis (PDF · IT)" },
          file: "assets/reports/Tesi_Magistrale_Tokamak_Barbagelata.pdf"
        }
      ],
      domainLabel: { it: "Tesi Magistrale · Ottimizzazione & FEM", en: "Master's Thesis · Optimization & FEM" },
      title: {
        it: "Metamateriali spinodali in tungsteno per i componenti affacciati al plasma di un reattore Tokamak",
        en: "Tungsten spinodal metamaterials for plasma-facing components of a Tokamak reactor"
      },
      short: {
        it: "Tesi di Laurea Magistrale (110/110 e lode): pipeline automatica per ridurre la conduttività termica di celle spinodali in tungsteno e verifica strutturale secondo ITER SDC-IC.",
        en: "Master's Thesis (110/110 cum laude): automated pipeline to lower the thermal conductivity of tungsten spinodal cells, with structural verification to ITER SDC-IC."
      },
      lead: {
        it: "Un sottile strato di tungsteno poroso può proteggere il dissipatore in rame di un reattore a fusione dal calore del plasma. Ho costruito una pipeline automatica che progetta celle spinodali con la minima conduttività termica e ho verificato il componente completo secondo le norme ITER.",
        en: "A thin layer of porous tungsten can shield the copper heat sink of a fusion reactor from plasma heat. I built an automated pipeline that designs spinodal cells with minimum thermal conductivity and verified the full component against ITER design rules."
      },
      tags: ["MATLAB", "nTopology", "Python", "ANSYS APDL", "modeFRONTIER"],
      kpis: [
        { val: { it: "fino a −84%", en: "up to −84%" }, lbl: { it: "conduttività termica rispetto alla cella di Kelvin", en: "thermal conductivity vs. the Kelvin cell" } },
        { val: { it: "11,3–45,3", en: "11.3–45.3" }, lbl: { it: "W/(m·K) ottenibili alla stessa densità relativa", en: "W/(m·K) achievable at the same relative density" } },
        { val: { it: "K3 = 0,965", en: "K3 = 0.965" }, lbl: { it: "verifiche ITER SDC-IC superate (limite 1)", en: "ITER SDC-IC checks passed (limit 1)" } }
      ],
      meta: {
        context: { it: "Tesi di Laurea Magistrale in Ingegneria Meccanica, Costruzione di Macchine", en: "MSc Thesis in Mechanical Engineering, Machine Design" },
        period: { it: "2025 – Marzo 2026", en: "2025 – March 2026" },
        partner: { it: "Relatore Ing. Valerio Belardi · Correlatori Ing. Barbara Mandolesi, Prof. Francesco Vivio (Tor Vergata)", en: "Supervisor Eng. Valerio Belardi · Co-supervisors Eng. Barbara Mandolesi, Prof. Francesco Vivio (Tor Vergata)" },
        partnerShort: { it: "Università di Roma Tor Vergata", en: "University of Rome Tor Vergata" },
        role: { it: "Lavoro individuale: generazione delle celle, omogenizzazione, integrazione tra i software, ottimizzazione e verifiche FEM", en: "Individual work: cell generation, homogenization, software integration, optimization and FE verification" }
      },
      sections: [
        {
          id: "problema",
          title: { it: "Il problema", en: "The problem" },
          paragraphs: {
            it: [
              "Nei reattori a fusione di tipo Tokamak, come ITER ed EU-DEMO, i componenti affacciati al plasma (PFC) ricevono flussi termici estremi. Un'armatura in tungsteno pieno protegge un dissipatore in lega di rame (CuCrZr) raffreddato ad acqua, che però deve restare sotto la sua temperatura limite.",
              "Uno strato intermedio di tungsteno poroso, stampabile in LPBF, può fare da barriera termica controllata. La tesi confronta due famiglie di celle per questo strato: la cella di Kelvin, già studiata in letteratura, e le celle spinodali, la cui geometria si può rendere anisotropa per ostacolare il calore proprio nella direzione del flusso."
            ],
            en: [
              "In Tokamak fusion reactors such as ITER and EU-DEMO, plasma-facing components (PFCs) take extreme heat fluxes. A dense tungsten armour protects a water-cooled copper-alloy heat sink (CuCrZr), which must however stay below its temperature limit.",
              "An interlayer of porous tungsten, printable by LPBF, can act as a controlled thermal barrier. The thesis compares two cell families for this layer: the Kelvin cell, already studied in the literature, and spinodal cells, whose geometry can be made anisotropic to hinder heat precisely along the flux direction."
            ]
          },
          figures: [
            {
              src: "assets/img/tesi/pfc_schema.png",
              caption: {
                it: "Struttura del PFC analizzato: armatura in tungsteno pieno, strato poroso e dissipatore in CuCrZr con canale di raffreddamento da 12 mm.",
                en: "Layout of the analysed PFC: dense tungsten armour, porous layer and CuCrZr heat sink with a 12 mm cooling channel."
              }
            }
          ]
        },
        {
          id: "metodologia",
          title: { it: "Una pipeline automatica tra cinque software", en: "An automated pipeline across five tools" },
          paragraphs: {
            it: [
              "Per esplorare in modo sistematico le geometrie possibili, con densità relativa tra 0,3 e 0,7, ho costruito un ciclo di ottimizzazione gestito da modeFRONTIER. A ogni iterazione MATLAB genera una cella spinodale risolvendo l'equazione di Cahn-Hilliard: quattro parametri ne controllano forma e anisotropia.",
              "La cella passa in nTopology, dove un blocco personalizzato calcola la conduttività termica equivalente nelle tre direzioni al variare della temperatura. Uno script Python legge questi valori e scrive i comandi APDL per l'analisi termica in ANSYS. Come riferimento ho ripetuto lo stesso schema su una cella di Kelvin parametrica modellata in SolidWorks."
            ],
            en: [
              "To explore the possible geometries systematically, with relative density between 0.3 and 0.7, I built an optimization loop driven by modeFRONTIER. At each iteration MATLAB generates a spinodal cell by solving the Cahn-Hilliard equation: four parameters control its shape and anisotropy.",
              "The cell moves to nTopology, where a custom block computes the equivalent thermal conductivity in the three directions as a function of temperature. A Python script reads these values and writes the APDL commands for the thermal analysis in ANSYS. As a benchmark I repeated the same loop on a parametric Kelvin cell modelled in SolidWorks."
            ]
          },
          bullets: {
            it: [
              "L'omogenizzazione è stata validata confrontando il modello equivalente con simulazioni sulla geometria completa.",
              "La mesh di volume del PFC con il reticolo esplicito è stata generata direttamente in nTopology, con dimensione degli elementi controllata da un campo scalare.",
              "In ANSYS uno script APDL assegna automaticamente tungsteno e CuCrZr agli elementi in base alla loro posizione."
            ],
            en: [
              "Homogenization was validated by comparing the equivalent model with simulations on the full geometry.",
              "The PFC volume mesh with the explicit lattice was generated directly in nTopology, with element size driven by a scalar field.",
              "In ANSYS an APDL script automatically assigns tungsten and CuCrZr to elements based on their position."
            ]
          },
          figures: [
            {
              src: "assets/img/tesi/ntop_homog.jpg",
              caption: {
                it: "Omogenizzazione termica di una cella spinodale in nTopology: mesh di volume e conduttività nelle tre direzioni.",
                en: "Thermal homogenization of a spinodal cell in nTopology: volume mesh and conductivity in the three directions."
              }
            },
            {
              src: "assets/img/tesi/modefrontier_history.png",
              caption: {
                it: "Storia delle 250 iterazioni in modeFRONTIER: conduttività, densità relativa e parametri geometrici.",
                en: "History of the 250 modeFRONTIER iterations: conductivity, relative density and geometric parameters."
              }
            }
          ]
        },
        {
          id: "risultati",
          title: { it: "Risultati", en: "Results" },
          paragraphs: {
            it: [
              "Su tutto l'intervallo di densità studiato, le celle spinodali ottimizzate conducono nella direzione del flusso dal 29% all'84% in meno della cella di Kelvin ottimizzata. Inoltre, a parità di densità relativa (0,5), la conduttività si può scegliere tra 11,3 e 45,3 W/(m·K) cambiando solo la forma della cella, mentre la cella di Kelvin è legata a un unico valore (40,5 W/(m·K)).",
              "Le simulazioni termo-strutturali del componente completo, con 5 MPa di pressione del refrigerante e le dilatazioni termiche differenziali, sono state verificate secondo ITER SDC-IC linearizzando le tensioni lungo cinque percorsi. Strati isolanti da 6 mm o più fanno superare il limite sulle tensioni secondarie (K3 > 1). Con uno strato spinodale da 5 mm tutti i coefficienti rientrano: K1 = 0,130, K2 = 0,105, K3 = 0,965. La cella spinodale evita anche i legamenti sotto i 100 μm della cella di Kelvin, critici da stampare in LPBF."
            ],
            en: [
              "Across the whole density range studied, optimized spinodal cells conduct 29% to 84% less along the flux direction than the optimized Kelvin cell. Moreover, at the same relative density (0.5), conductivity can be chosen between 11.3 and 45.3 W/(m·K) just by changing the cell shape, whereas the Kelvin cell is tied to a single value (40.5 W/(m·K)).",
              "Thermo-structural simulations of the full component, with 5 MPa coolant pressure and differential thermal expansion, were checked against ITER SDC-IC by linearizing stresses along five paths. Insulating layers of 6 mm or more exceed the secondary stress limit (K3 > 1). With a 5 mm spinodal layer all ratios pass: K1 = 0.130, K2 = 0.105, K3 = 0.965. The spinodal cell also avoids the sub-100 μm ligaments of the Kelvin cell, which are critical to print by LPBF."
            ]
          },
          figures: [
            {
              src: "assets/img/tesi/conductivity_plot.png",
              caption: {
                it: "Conduttività adimensionale nella direzione del flusso al variare della densità relativa: la cella spinodale resta sotto la cella di Kelvin su tutto l'intervallo.",
                en: "Normalized conductivity along the flux direction versus relative density: the spinodal cell stays below the Kelvin cell over the whole range."
              }
            },
            {
              src: "assets/img/tesi/spinodale_thermal.png",
              caption: {
                it: "Temperatura stazionaria nel PFC completo con strato spinodale da 5 mm (densità relativa 0,5).",
                en: "Steady-state temperature in the full PFC with a 5 mm spinodal layer (relative density 0.5)."
              }
            },
            {
              src: "assets/img/tesi/spinodale_cell.png",
              caption: {
                it: "Cella spinodale ottimizzata: i vuoti sono orientati per ostacolare la conduzione lungo la direzione del flusso.",
                en: "Optimized spinodal cell: voids are oriented to hinder conduction along the flux direction."
              }
            }
          ]
        },
        {
          id: "lezioni",
          title: { it: "Cosa ho imparato", en: "What I learned" },
          paragraphs: {
            it: [
              "Collegare generazione geometrica, omogenizzazione, simulazione e ottimizzazione in un unico ciclo automatico mi ha insegnato a progettare un flusso di lavoro, non solo un componente. E a tenere insieme tre vincoli che spesso tirano in direzioni diverse: prestazione termica, norme strutturali nucleari e fattibilità della stampa in tungsteno."
            ],
            en: [
              "Linking geometry generation, homogenization, simulation and optimization in a single automated loop taught me to design a workflow, not just a component. And to balance three constraints that often pull in different directions: thermal performance, nuclear structural rules and the feasibility of printing tungsten."
            ]
          }
        }
      ]
    },

    /* 2. CRYOGENIC RADIAL HELIUM TURBINE — OMIQ SRL */
    {
      id: "turbina-elio",
      featured: false,
      year: "2025",
      category: "thermo-cfd",
      origin: "academic",
      thumb: "assets/img/turbina/velocity_cfd.png",
      thumbContain: true,
      reports: [
        {
          label: { it: "Apri Relazione Tecnica (PDF)", en: "Open Technical Report (PDF)" },
          file: "assets/reports/Relazione_Turbina_Elio_OMIQ.pdf"
        }
      ],
      domainLabel: { it: "Termica & CFD · Turbomacchine", en: "Thermal & CFD · Turbomachinery" },
      title: {
        it: "Turbina radiale criogenica a elio per la liquefazione dell'idrogeno",
        en: "Cryogenic radial helium turbine for hydrogen liquefaction"
      },
      short: {
        it: "Dimensionamento 1D in MATLAB e CFD 3D (CFturbo, ANSYS CFX, Simerics MP+) di un turboespansore a 150.000 giri/min, con apice palare modificato contro i trafilamenti.",
        en: "1D MATLAB sizing and 3D CFD (CFturbo, ANSYS CFX, Simerics MP+) of a 150,000 rpm turboexpander, with a modified blade tip against leakage."
      },
      lead: {
        it: "Nei piccoli impianti di liquefazione dell'idrogeno, il turboespansore a elio è il cuore del ciclo e i trafilamenti all'apice delle pale pesano per circa il 40% delle perdite. Con OMIQ srl abbiamo dimensionato la turbina in MATLAB, l'abbiamo ottimizzata in CFD e abbiamo provato un apice palare con cavità e winglet.",
        en: "In small hydrogen liquefaction plants the helium turboexpander is the heart of the cycle, and leakage over the blade tips accounts for about 40% of the losses. With OMIQ srl we sized the turbine in MATLAB, optimized it with CFD and tested a blade tip with a cavity and winglets."
      },
      tags: ["MATLAB", "CFturbo", "ANSYS CFX", "Simerics MP+", "Fusion 360"],
      kpis: [
        { val: { it: "91,0%", en: "91.0%" }, lbl: { it: "rendimento isentropico total-to-total in CFD", en: "total-to-total isentropic efficiency in CFD" } },
        { val: { it: "150.000", en: "150,000" }, lbl: { it: "giri/min, 8,65 kW all'albero", en: "rpm, 8.65 kW shaft power" } },
        { val: { it: "−1,4%", en: "−1.4%" }, lbl: { it: "coefficiente di perdita con l'apice modificato", en: "loss coefficient with the modified tip" } }
      ],
      meta: {
        context: { it: "Corso di Fluid Machinery Design & Modeling, progetto di gruppo (3 studenti)", en: "Fluid Machinery Design & Modeling course, group project (3 students)" },
        period: { it: "Giugno 2025", en: "June 2025" },
        partner: { it: "OMIQ srl · Università di Roma Tor Vergata", en: "OMIQ srl · University of Rome Tor Vergata" },
        partnerShort: { it: "con OMIQ srl", en: "with OMIQ srl" },
        role: { it: "Codice di dimensionamento 1D, geometria in CFturbo, modifica dell'apice in Fusion 360, simulazioni CFD", en: "1D sizing code, CFturbo geometry, tip modification in Fusion 360, CFD simulations" }
      },
      sections: [
        {
          id: "problema",
          title: { it: "Il problema", en: "The problem" },
          paragraphs: {
            it: [
              "Liquefare l'idrogeno costa molta energia, fino a 13,8 kWh per kg. In un impianto domestico da 100 L/h senza azoto liquido esterno, il freddo viene prodotto espandendo elio in turbine radiali. In queste macchine il gioco tra apice delle pale e cassa lascia passare una parte del flusso senza fare lavoro: circa il 40% delle perdite totali.",
              "Il progetto, svolto con OMIQ srl, riguarda il primo dei due stadi di espansione: elio a 79,4 K, da 0,80 a 0,46 MPa, con una portata di 0,127 kg/s. Gli obiettivi erano due: confrontare diversi approcci di dimensionamento e provare una geometria dell'apice che riduca il trafilamento."
            ],
            en: [
              "Liquefying hydrogen takes a lot of energy, up to 13.8 kWh per kg. In a 100 L/h domestic plant without external liquid nitrogen, cold is produced by expanding helium in radial turbines. In these machines the clearance between blade tips and casing lets part of the flow through without doing work: about 40% of the total losses.",
              "The project, carried out with OMIQ srl, covers the first of the two expansion stages: helium at 79.4 K, from 0.80 to 0.46 MPa, with a mass flow of 0.127 kg/s. There were two goals: compare different sizing approaches and test a tip geometry that reduces leakage."
            ]
          }
        },
        {
          id: "metodologia",
          title: { it: "Dal dimensionamento 1D alla CFD", en: "From 1D sizing to CFD" },
          paragraphs: {
            it: [
              "Abbiamo scritto un codice iterativo in MATLAB basato sul diagramma di Baljé e sui modelli di perdita di Rodgers, Wasserbauer-Glassman, Baines e Meroni. Il punto di progetto scelto è 150.000 giri/min, con 8,89 kW e un diametro di ingresso rotore di 37,8 mm.",
              "Abbiamo poi confrontato tre geometrie 3D: quella proposta da CFturbo, quella guidata dal codice MATLAB e una variante con un numero ottimizzato di pale statoriche. Le mesh strutturate (circa 4 milioni di elementi per canale) sono state create in ANSYS TurboGrid e risolte in ANSYS CFX con proprietà di gas reale per l'elio e modello di turbolenza SST k-ω.",
              "Per ridurre il trafilamento abbiamo modellato in Fusion 360 una cavità centrale sull'apice con due winglet laterali, larghe rispettivamente il 3% e l'1,85% dell'altezza media della pala. La geometria è stata verificata in Simerics MP+, in stazionario e in transitorio."
            ],
            en: [
              "We wrote an iterative MATLAB code based on Baljé's chart and on the loss models of Rodgers, Wasserbauer-Glassman, Baines and Meroni. The chosen design point is 150,000 rpm, with 8.89 kW and a rotor inlet diameter of 37.8 mm.",
              "We then compared three 3D geometries: the one proposed by CFturbo, the one driven by the MATLAB code, and a variant with an optimized number of stator blades. Structured meshes (about 4 million elements per passage) were built in ANSYS TurboGrid and solved in ANSYS CFX with real-gas helium properties and the SST k-ω turbulence model.",
              "To reduce leakage we modelled in Fusion 360 a central cavity on the tip with two side winglets, 3% and 1.85% of the mean blade height wide respectively. The geometry was checked in Simerics MP+, both steady and transient."
            ]
          },
          figures: [
            {
              src: "assets/img/turbina/rotor_cad.png",
              caption: {
                it: "Dominio fluido del rotore in Simerics MP+ per l'analisi del trafilamento all'apice.",
                en: "Rotor fluid domain in Simerics MP+ for the tip leakage analysis."
              }
            },
            {
              src: "assets/img/turbina/pressure_cfd.png",
              caption: {
                it: "Pressione statica nel piano meridiano in ANSYS CFX, da 8,2 a 4,6 bar attraverso statore e rotore.",
                en: "Static pressure on the meridional plane in ANSYS CFX, from 8.2 to 4.6 bar through stator and rotor."
              }
            }
          ]
        },
        {
          id: "risultati",
          title: { it: "Risultati", en: "Results" },
          paragraphs: {
            it: [
              "La configurazione migliore unisce le dimensioni principali del codice MATLAB al numero di pale ottimizzato: in ANSYS CFX raggiunge un rendimento isentropico del 91,0% total-to-total e dell'88,2% total-to-static, con 8,65 kW all'albero.",
              "In Simerics MP+ l'apice con cavità e winglet riduce il coefficiente medio di perdita di pressione totale dell'1,4% (da 2,007 a 1,978) e l'entropia media di 21 J/(kg·K). Le linee di flusso mostrano vortici stabili dentro la cavità, che fanno da barriera al flusso che scavalca la pala."
            ],
            en: [
              "The best configuration combines the main dimensions from the MATLAB code with the optimized blade count: in ANSYS CFX it reaches 91.0% total-to-total and 88.2% total-to-static isentropic efficiency, with 8.65 kW shaft power.",
              "In Simerics MP+ the tip with cavity and winglets reduces the mean total pressure loss coefficient by 1.4% (from 2.007 to 1.978) and mean entropy by 21 J/(kg·K). Streamlines show stable vortices inside the cavity, acting as a barrier to the flow crossing over the blade."
            ]
          },
          figures: [
            {
              src: "assets/img/turbina/velocity_cfd.png",
              caption: {
                it: "Velocità nel piano interpalare in ANSYS CFX.",
                en: "Blade-to-blade velocity in ANSYS CFX."
              }
            },
            {
              src: "assets/img/turbina/entropy_cfd.png",
              caption: {
                it: "Entropia specifica: espansione quasi isentropica nello statore, perdite concentrate sul lato in depressione del rotore.",
                en: "Specific entropy: nearly isentropic expansion in the stator, losses concentrated on the rotor suction side."
              }
            }
          ]
        },
        {
          id: "lezioni",
          title: { it: "Cosa ho imparato", en: "What I learned" },
          paragraphs: {
            it: [
              "Il codice 1D prevedeva un rendimento dell'84,6%, la CFD circa il 90–91%. Capire da dove viene la differenza, per esempio il trafilamento sul mozzo che la CFD non includeva, mi ha insegnato che conoscere le ipotesi di un modello conta quanto farlo convergere."
            ],
            en: [
              "The 1D code predicted 84.6% efficiency, CFD about 90–91%. Understanding where the gap comes from, for example hub leakage that the CFD did not include, taught me that knowing a model's assumptions matters as much as making it converge."
            ]
          }
        }
      ]
    },

    /* 3. PIAGGIO 150CC PISTON OPTIMIZATION */
    {
      id: "pistone-piaggio",
      featured: false,
      year: "2025",
      category: "fem-opt",
      origin: "academic",
      thumb: "assets/img/piaggio/piston_assembly.jpg",
      thumbContain: false,
      reports: [
        {
          label: { it: "Apri Relazione Fatica & MATLAB (PDF)", en: "Open Fatigue & MATLAB Report (PDF · IT)" },
          file: "assets/reports/Relazione_Fatica_Pistone_Piaggio.pdf"
        }
      ],
      domainLabel: { it: "Ottimizzazione & FEM · Automotive", en: "Optimization & FEM · Automotive" },
      title: {
        it: "Ottimizzazione a fatica del pistone di un motore Piaggio 150cc",
        en: "Fatigue-driven optimization of a Piaggio 150cc engine piston"
      },
      short: {
        it: "Confronto tra ottimizzazione topologica, di forma e mesh morphing RBF Morph (BGM) su un pistone in lega di alluminio Piaggio, con codice MATLAB custom per verifica a fatica multi-loadcase secondo Goodman e normativa FKM.",
        en: "Benchmark of topology, shape, and RBF Morph (BGM) optimization on a Piaggio 150cc aluminum piston, paired with custom MATLAB multi-loadcase fatigue verification (Goodman, Wöhler, FKM)."
      },
      lead: {
        it: "Il pistone del Liberty 150cc lavora a fatica sotto pressione dei gas e forze d'inerzia fino a 9000 giri/min. Abbiamo scritto un codice MATLAB per verificarlo su tutto il ciclo motore e confrontato tre metodi di ottimizzazione: il migliore ha dimezzato il picco di tensione senza cambiare la massa.",
        en: "The Liberty 150cc piston is fatigue-loaded by gas pressure and inertia forces up to 9000 rpm. We wrote a MATLAB code to check it over the full engine cycle and compared three optimization methods: the best one halved the peak stress without changing the mass."
      },
      tags: ["ANSYS Mechanical", "APDL", "RBF Morph / BGM", "MATLAB"],
      kpis: [
        { val: { it: "−52%", en: "−52%" }, lbl: { it: "picco di tensione (da 40,4 a 19,5 MPa)", en: "peak stress (40.4 → 19.5 MPa)" } },
        { val: { it: "1,70 → 2,92", en: "1.70 → 2.92" }, lbl: { it: "coefficiente di sicurezza a fatica minimo", en: "minimum fatigue safety factor" } },
        { val: { it: "−14%", en: "−14%" }, lbl: { it: "massa nella variante alleggerita", en: "mass in the lightweight variant" } }
      ],
      meta: {
        context: { it: "Corso di Tecnica delle Costruzioni Meccaniche, progetto di gruppo (5 studenti)", en: "Machine Design course, group project (5 students)" },
        period: { it: "Dicembre 2024 – Gennaio 2025", en: "December 2024 – January 2025" },
        partner: { it: "Piaggio & C. · Prof. Marco Evangelos Biancolini (Tor Vergata)", en: "Piaggio & C. · Prof. Marco Evangelos Biancolini (Tor Vergata)" },
        partnerShort: { it: "con Piaggio & C.", en: "with Piaggio & C." },
        role: { it: "Gestione delle singolarità di contatto, codice MATLAB per la verifica a fatica, confronto finale tra le configurazioni", en: "Contact singularity handling, MATLAB fatigue code, final comparison of the configurations" }
      },
      sections: [
        {
          id: "problema",
          title: { it: "Il problema", en: "The problem" },
          paragraphs: {
            it: [
              "Il pistone del Piaggio Liberty 150cc 3V è in lega di alluminio e pesa 82,2 g. Ad ogni ciclo riceve la spinta dei gas sul cielo e le forze d'inerzia del manovellismo: a 6500–9000 giri/min sono decine di milioni di cicli, quindi il dimensionamento è governato dalla fatica ad alto numero di cicli.",
              "Partendo dai risultati della simulazione multibody forniti da Piaggio, abbiamo costruito in ANSYS Mechanical il modello dell'assieme pistone, spinotto e biella. Le forze d'inerzia sono state applicate con comandi APDL e i contatti sono stati modellati direttamente tra le mesh. Questa scelta genera picchi di tensione fittizi al bordo del contatto spinotto-pistone, che non spariscono infittendo la mesh: li abbiamo corretti estrapolando linearmente le tensioni dalla zona affidabile, lungo un'ascissa curvilinea."
            ],
            en: [
              "The Piaggio Liberty 150cc 3V piston is made of aluminum alloy and weighs 82.2 g. Every cycle it takes the gas pressure on the crown and the inertia forces of the crank mechanism: at 6500–9000 rpm that means tens of millions of cycles, so the design is driven by high-cycle fatigue.",
              "Starting from the multibody results provided by Piaggio, we built the piston, pin and connecting-rod assembly in ANSYS Mechanical. Inertia forces were applied through APDL commands and contacts were modeled directly between meshes. This creates spurious stress peaks at the edge of the pin contact that do not go away with mesh refinement: we corrected them by linearly extrapolating stresses from the reliable region along a curvilinear path."
            ]
          },
          figures: [
            {
              src: "assets/img/piaggio/piston_assembly.jpg",
              caption: {
                it: "Modello FEM dell'assieme pistone, spinotto e biella in ANSYS Mechanical, con pressione sul cielo e forze d'inerzia applicate via APDL.",
                en: "FE model of the piston, pin and connecting-rod assembly in ANSYS Mechanical, with crown pressure and inertia forces applied via APDL."
              }
            }
          ]
        },
        {
          id: "fatica",
          title: { it: "Un codice MATLAB per la verifica a fatica", en: "A MATLAB code for the fatigue check" },
          paragraphs: {
            it: [
              "Abbiamo individuato cinque condizioni di carico critiche lungo il ciclo di 720°: accelerazione massima e minima del pistone, reazione massima e minima del cilindro e pressione massima dei gas. Il Fatigue Tool di ANSYS però accetta solo due condizioni di carico, che devono anche condividere la stessa geometria. Non si può quindi aggiornare l'angolo di biella, e la coppia di casi scelta non è detto che rappresenti il ciclo reale di ogni nodo.",
              "Per questo abbiamo scritto un codice MATLAB che legge le tensioni di Von Mises con segno dalle cinque simulazioni, ciascuna con il proprio angolo di biella, e ricava per ogni nodo la tensione massima e minima del ciclo. Da queste calcola tensione media e alternata, porta il punto sul diagramma di Goodman (trascurando a favore di sicurezza la tensione media di compressione) e ottiene coefficiente di sicurezza e vita dalla curva di Wöhler della lega.",
              "Il limite di fatica è corretto secondo la normativa FKM per tensioni locali. Il gradiente di tensione che serve al fattore di supporto è stato estratto lungo un percorso ortogonale alla superficie nel punto più sollecitato."
            ],
            en: [
              "We identified five critical load cases along the 720° cycle: maximum and minimum piston acceleration, maximum and minimum cylinder reaction, and peak gas pressure. ANSYS's Fatigue Tool, however, accepts only two load cases, which must also share the same geometry. The connecting-rod angle therefore cannot be updated, and the chosen pair of cases may not represent the real cycle at every node.",
              "So we wrote a MATLAB code that reads signed Von Mises stresses from the five simulations, each with its own connecting-rod angle, and extracts the maximum and minimum stress of the cycle at every node. From these it computes mean and alternating stress, places the point on the Goodman diagram (conservatively neglecting compressive mean stress) and derives safety factor and life from the alloy's Wöhler curve.",
              "The endurance limit is corrected with the FKM guideline for local stresses. The stress gradient needed for the support factor was extracted along a path normal to the surface at the most stressed point."
            ]
          },
          figures: [
            {
              src: "assets/img/piaggio/loadcase_envelope.png",
              caption: {
                it: "Tensione di Von Mises con segno nelle cinque condizioni di carico lungo un ciclo completo (720° di manovella).",
                en: "Signed Von Mises stress in the five load cases over a full cycle (720° of crank angle)."
              }
            },
            {
              src: "assets/img/piaggio/fkm_path.jpg",
              caption: {
                it: "Percorso ortogonale alla superficie usato per estrarre il gradiente di tensione richiesto dalla normativa FKM.",
                en: "Path normal to the surface used to extract the stress gradient required by the FKM guideline."
              }
            }
          ]
        },
        {
          id: "ottimizzazione",
          title: { it: "Tre metodi di ottimizzazione a confronto", en: "Three optimization methods compared" },
          paragraphs: {
            it: [
              "Con lo stesso modello e lo stesso codice di verifica abbiamo confrontato tre approcci. L'ottimizzazione topologica toglie materiale dove serve meno, ma restituisce forme irregolari da ricostruire in CAD. L'ottimizzazione di forma modifica localmente la superficie esistente. Il mesh morphing con RBF Morph, guidato dal Biological Growth Method (BGM), sposta direttamente i nodi della mesh imitando il modo in cui ossa e alberi rinforzano le zone più sollecitate.",
              "Il morphing ha un vantaggio pratico: la mesh modificata sostituisce quella originale mantenendo carichi e vincoli, senza ricostruire la geometria. Lo abbiamo usato con due obiettivi diversi, uno per ridurre il picco di tensione e uno per ridurre la massa a parità di picco."
            ],
            en: [
              "With the same model and the same fatigue code we compared three approaches. Topology optimization removes material where it is least needed, but returns irregular shapes that have to be rebuilt in CAD. Shape optimization locally modifies the existing surface. Mesh morphing with RBF Morph, driven by the Biological Growth Method (BGM), moves the mesh nodes directly, mimicking how bones and trees reinforce their most stressed regions.",
              "Morphing has a practical advantage: the modified mesh replaces the original one while keeping loads and constraints, with no geometry rebuild. We used it with two different goals, one to reduce peak stress and one to reduce mass at the same peak stress."
            ]
          },
          figures: [
            {
              src: "assets/img/piaggio/bgm_morphing.jpg",
              caption: {
                it: "RBF Morph con Biological Growth Method applicato direttamente alla mesh del pistone.",
                en: "RBF Morph with the Biological Growth Method applied directly to the piston mesh."
              }
            }
          ]
        },
        {
          id: "risultati",
          title: { it: "Risultati", en: "Results" },
          paragraphs: {
            it: [
              "La soluzione migliore è il morphing orientato alla tensione. Con una massa quasi invariata (81,0 g contro 82,2 g) il picco di Von Mises scende da 40,4 a 19,5 MPa e il coefficiente di sicurezza minimo a fatica sotto il cielo sale da 1,70 a 2,92. Sul cielo il coefficiente cala leggermente ma resta sopra 2.",
              "La variante orientata alla massa arriva a 71,1 g (−14%) con un picco di tensione praticamente invariato. I coefficienti di sicurezza scendono, a 1,28 sotto il cielo e 2,24 sul cielo, ma restano sopra l'unità. Per confronto, l'ottimizzazione topologica ha dato 80,2 g con coefficiente 1,40, mentre quella di forma 85,7 g con coefficiente 0,83, cioè una zona non verificata."
            ],
            en: [
              "The best solution is stress-driven morphing. With almost the same mass (81.0 g versus 82.2 g), peak Von Mises stress drops from 40.4 to 19.5 MPa and the minimum fatigue safety factor under the crown rises from 1.70 to 2.92. On the crown the factor drops slightly but stays above 2.",
              "The mass-driven variant reaches 71.1 g (−14%) with practically unchanged peak stress. Safety factors decrease, to 1.28 under the crown and 2.24 on the crown, but stay above one. For comparison, topology optimization gave 80.2 g with a factor of 1.40, while shape optimization gave 85.7 g with a factor of 0.83, i.e. a region that fails the check."
            ]
          },
          figures: [
            {
              src: "assets/img/piaggio/rbf_stress_sf.png",
              caption: {
                it: "Coefficiente di sicurezza a fatica calcolato in MATLAB, morphing orientato alla tensione.",
                en: "Fatigue safety factor computed in MATLAB, stress-driven morphing."
              }
            },
            {
              src: "assets/img/piaggio/rbf_mass_sf.png",
              caption: {
                it: "Coefficiente di sicurezza a fatica sotto il cielo, variante alleggerita (−14% di massa).",
                en: "Fatigue safety factor under the crown, lightweight variant (−14% mass)."
              }
            }
          ]
        },
        {
          id: "lezioni",
          title: { it: "Cosa ho imparato", en: "What I learned" },
          paragraphs: {
            it: [
              "Gli strumenti commerciali hanno limiti precisi, e conoscerli conta quanto saperli usare: una verifica a fatica affidabile su più condizioni di carico ha richiesto di uscire dal software e scrivere il proprio post-processore. Il confronto ha mostrato anche che, su un componente esistente, piccole modifiche mirate alla superficie possono valere più di una riprogettazione completa."
            ],
            en: [
              "Commercial tools have precise limits, and knowing them matters as much as knowing how to use them: a reliable fatigue check across several load cases required stepping outside the software and writing our own post-processor. The comparison also showed that, on an existing part, small targeted surface changes can be worth more than a full redesign."
            ]
          }
        }
      ]
    },

    /* 4. CUBESAT 1U PRINT-IN-PLACE SOLAR PANEL DEPLOYMENT HINGE */
    {
      id: "cubesat-hinge",
      featured: false,
      year: "2025",
      category: "cad-mbd",
      origin: "academic",
      thumb: "assets/img/cubesat/loadcell_test.jpg",
      thumbContain: false,
      reports: [
        {
          label: { it: "Apri Relazione Tecnica (PDF)", en: "Open Technical Report (PDF · IT)" },
          file: "assets/reports/Relazione_CubeSat_1U_AM_Spazio.pdf"
        }
      ],
      domainLabel: { it: "Additive Manufacturing · Spazio", en: "Additive Manufacturing · Aerospace" },
      title: {
        it: "Cerniera stampata già assemblata per i pannelli solari di un CubeSat 1U",
        en: "Print-in-place hinge for the solar panels of a 1U CubeSat"
      },
      short: {
        it: "Cerniera parametrica stampata in FDM in un unico pezzo già assemblato, con molla a torsione inserita durante la stampa, provata con cella di carico e con un rilascio a memoria di forma.",
        en: "Parametric hinge printed by FDM as a single pre-assembled part, with a torsion spring inserted mid-print, tested with a load cell and a shape-memory release."
      },
      lead: {
        it: "Una cerniera che esce dalla stampante già montata, con la molla al suo interno, e che quando è chiusa non sporge dal volume di un CubeSat 1U. L'abbiamo progettata in SolidWorks, stampata senza supporti interni e provata fino al dispiegamento del pannello solare.",
        en: "A hinge that comes out of the printer already assembled, with the spring inside, and that does not stick out of a 1U CubeSat when closed. We designed it in SolidWorks, printed it with no internal supports and tested it up to the deployment of the solar panel."
      },
      tags: ["SolidWorks", "PrusaSlicer", "DfAM / Print-in-Place", "Lab Testing"],
      kpis: [
        { val: { it: "0,2 mm", en: "0.2 mm" }, lbl: { it: "gioco radiale trovato con prove di stampa", en: "radial clearance found through print trials" } },
        { val: { it: "≈ 500 N·mm", en: "≈ 500 N·mm" }, lbl: { it: "momento della molla misurato con cella di carico", en: "spring torque measured with a load cell" } },
        { val: { it: "30/30", en: "30/30" }, lbl: { it: "voto all'esame", en: "exam grade" } }
      ],
      meta: {
        context: { it: "Corso di Tecniche di Additive Manufacturing per lo Spazio, progetto in coppia", en: "Additive Manufacturing for Space course, project in pairs" },
        period: { it: "Luglio 2025", en: "July 2025" },
        partner: { it: "Con Alessandro Ulfi Di Giovenale · Università di Roma Tor Vergata", en: "With Alessandro Ulfi Di Giovenale · University of Rome Tor Vergata" },
        partnerShort: { it: "Università di Roma Tor Vergata", en: "University of Rome Tor Vergata" },
        role: { it: "CAD parametrico, progettazione per la stampa senza supporti, prototipi su Prusa MK3S, prove in laboratorio", en: "Parametric CAD, support-free design for printing, prototypes on a Prusa MK3S, lab tests" }
      },
      sections: [
        {
          id: "vincoli",
          title: { it: "Requisiti e soluzione cinematica", en: "Requirements and kinematic solution" },
          paragraphs: {
            it: [
              "Il sottosistema doveva rispettare quattro requisiti: nessun ingombro fuori dal CubeSat a pannello chiuso, molla di attuazione interamente dentro la cerniera, produzione in un'unica stampa già assemblata (print-in-place) e il minimo possibile di supporti e attriti.",
              "Una cerniera semplice è compatta ma non permette al pannello di chiudere a filo la faccia del CubeSat. Invece di passare a un quadrilatero articolato, più ingombrante, abbiamo introdotto un accoppiamento scorrevole ad asola tra braccio della cerniera e pannello: durante i 90° di apertura uno smusso guida il pannello nella posizione finale."
            ],
            en: [
              "The subsystem had four requirements: no protrusion outside the CubeSat with the panel closed, actuation spring entirely inside the hinge, production as a single pre-assembled print (print-in-place), and as few supports and as little friction as possible.",
              "A simple hinge is compact but does not let the panel close flush with the CubeSat face. Rather than switching to a bulkier four-bar linkage, we added a slotted sliding joint between hinge arm and panel: during the 90° opening a chamfer guides the panel into its final position."
            ]
          },
          figures: [
            {
              src: "assets/img/cubesat/cubesat_cad.jpg",
              caption: {
                it: "Modello del CubeSat 1U con il pannello solare aperto.",
                en: "Model of the 1U CubeSat with the solar panel deployed."
              }
            },
            {
              src: "assets/img/cubesat/hinge_panel_cad.jpg",
              caption: {
                it: "Cerniera e pannello in trasparenza: guida ad asola e rotazione di 90° contenute nel profilo.",
                en: "Hinge and panel in transparency: slotted guide and 90° rotation kept within the profile."
              }
            }
          ]
        },
        {
          id: "dfam",
          title: { it: "Progettare per la stampa", en: "Designing for printing" },
          paragraphs: {
            it: [
              "Il modello è guidato da 13 quote parametriche, tra cui diametro esterno, sedi della molla e giochi. Con prove di stampa successive su una Prusa MK3S in PLA (ugello 0,4 mm, layer 0,2 mm, riempimento 100% per non deformarsi sotto il precarico della molla) abbiamo trovato il gioco radiale ottimale: 0,2 mm, con l'asse della cerniera verticale per avere perno e foro il più possibile cilindrici.",
              "La prima versione aveva superfici interne orizzontali che tendevano a saldarsi tra parte fissa e parte mobile, ed è stata scartata. Nella versione finale la stampa si ferma al layer 176 (30,4 mm) per inserire la molla precaricata prima di chiudere il vano. Un intaglio inclinato a 45° lascia ruotare liberamente la gamba della molla e si stampa senza supporti interni."
            ],
            en: [
              "The model is driven by 13 parametric dimensions, including outer diameter, spring pockets and clearances. Through successive print trials on a Prusa MK3S in PLA (0.4 mm nozzle, 0.2 mm layers, 100% infill so it does not deform under spring preload) we found the optimal radial clearance: 0.2 mm, with the hinge axis vertical to keep pin and bore as round as possible.",
              "The first version had horizontal internal faces that tended to fuse fixed and moving parts together, so it was discarded. In the final version the print pauses at layer 176 (30.4 mm) to insert the preloaded spring before the pocket is closed. A 45° sloped cut lets the spring leg rotate freely and prints with no internal supports."
            ]
          },
          figures: [
            {
              src: "assets/img/cubesat/hinge_section_vert.jpg",
              caption: {
                it: "Sezione dell'accoppiamento perno-foro finale, con gioco radiale di 0,2 mm e senza superfici orizzontali critiche.",
                en: "Section of the final pin-bore joint, with 0.2 mm radial clearance and no critical horizontal faces."
              }
            },
            {
              src: "assets/img/cubesat/spring_housing_section.jpg",
              caption: {
                it: "Sede della molla a torsione, con le gambe allineate all'asse di rotazione.",
                en: "Torsion spring pocket, with the legs aligned to the rotation axis."
              }
            },
            {
              src: "assets/img/cubesat/pause_slicer.jpg",
              caption: {
                it: "Pausa programmata in PrusaSlicer al layer 176 per inserire la molla.",
                en: "Scheduled pause in PrusaSlicer at layer 176 to insert the spring."
              }
            },
            {
              src: "assets/img/cubesat/chute_45deg.jpg",
              caption: {
                it: "Intaglio a 45° sulla parte rotante: 90° di corsa per la molla, stampabile senza supporti.",
                en: "45° cut on the rotating part: 90° of travel for the spring, printable without supports."
              }
            }
          ]
        },
        {
          id: "test",
          title: { it: "Prove in laboratorio", en: "Lab tests" },
          paragraphs: {
            it: [
              "Abbiamo misurato la forza della molla con una cella di carico a 24 mm dall'asse: 20,8 N, cioè un momento massimo di circa 500 N·mm. È più che sufficiente a vincere gli attriti della cerniera stampata, e indica che una molla dedicata, meno rigida, darebbe un'apertura più dolce e una cerniera ancora più piccola.",
              "Infine abbiamo provato il prototipo completo in una sequenza reale di ritenzione e rilascio: il pannello è trattenuto da un lamierino a L in composito a memoria di forma, che un riscaldatore elettrico fa rilasciare. Il pannello si è aperto correttamente."
            ],
            en: [
              "We measured the spring force with a load cell 24 mm from the axis: 20.8 N, i.e. a peak torque of about 500 N·mm. That is more than enough to overcome the friction of the printed hinge, and suggests that a dedicated, softer spring would give a smoother opening and an even smaller hinge.",
              "Finally we tested the complete prototype in a real hold-and-release sequence: the panel is held by an L-shaped shape-memory composite strip, which an electric heater releases. The panel deployed correctly."
            ]
          },
          figures: [
            {
              src: "assets/img/cubesat/loadcell_test.jpg",
              caption: {
                it: "Misura con cella di carico a 24 mm dall'asse: 20,8 N, circa 500 N·mm.",
                en: "Load-cell measurement 24 mm from the axis: 20.8 N, about 500 N·mm."
              }
            },
            {
              src: "assets/img/cubesat/cubesat_test_setup.jpg",
              caption: {
                it: "Prova di rilascio sul prototipo: lamierino a memoria di forma e riscaldatore elettrico.",
                en: "Release test on the prototype: shape-memory strip and electric heater."
              }
            }
          ]
        }
      ]
    },

    /* 5. BACHELOR'S THESIS — RPU THERMO-HYDRAULIC SIZING (MATLAB + COMSOL 3D) */
    {
      id: "tesi-triennale-rpu",
      featured: false,
      year: "2023",
      category: "thermo-cfd",
      origin: "academic",
      thesisBadge: { it: "Tesi Triennale", en: "Bachelor's Thesis" },
      thumb: "assets/img/rpu/comsol_mesh_quality.jpg",
      thumbContain: true,
      reports: [
        {
          label: { it: "Apri Tesi Triennale (PDF)", en: "Open BSc Thesis (PDF · IT)" },
          file: "assets/reports/Tesi_Triennale_RPU_MATLAB_Barbagelata.pdf"
        }
      ],
      domainLabel: { it: "Termica & CFD · Avionica · Tesi Triennale", en: "Thermal & CFD · Avionics · BSc Thesis" },
      title: {
        it: "Dimensionamento rapido del dissipatore di un'unità avionica, in MATLAB e COMSOL",
        en: "Fast heat sink sizing for an avionics unit, in MATLAB and COMSOL"
      },
      short: {
        it: "Tesi Triennale (109/110): codice MATLAB per dimensionare le alette di raffreddamento di una Receiver Processing Unit aeronautica da 0 a 11.000 m, validato con simulazioni 3D in COMSOL.",
        en: "BSc Thesis (109/110): MATLAB code to size the cooling fins of an airborne Receiver Processing Unit from 0 to 11,000 m, validated with 3D COMSOL simulations."
      },
      lead: {
        it: "Un'unità elettronica di bordo dissipa 175 W e va raffreddata ad aria a qualunque quota, dove l'aria è sempre più rarefatta. Ho scritto un codice MATLAB che in pochi secondi trova le alette e il ventilatore adatti, e l'ho validato con un modello 3D in COMSOL: le temperature coincidono entro pochi gradi.",
        en: "An on-board electronics unit dissipates 175 W and must be air-cooled at any altitude, where the air gets thinner and thinner. I wrote a MATLAB code that finds suitable fins and fan in seconds, and validated it with a 3D COMSOL model: temperatures agree within a few degrees."
      },
      tags: ["MATLAB", "COMSOL Multiphysics"],
      kpis: [
        { val: { it: "0,5 °C", en: "0.5 °C" }, lbl: { it: "scarto massimo tra MATLAB e COMSOL nel primo caso", en: "maximum gap between MATLAB and COMSOL in the first case" } },
        { val: { it: "0–11.000 m", en: "0–11,000 m" }, lbl: { it: "quote coperte, con 4 ventilatori da catalogo", en: "altitudes covered, with 4 catalogue fans" } },
        { val: "109/110", lbl: { it: "voto di laurea", en: "degree grade" } }
      ],
      meta: {
        context: { it: "Tesi di Laurea Triennale in Ingegneria Meccanica", en: "BSc Thesis in Mechanical Engineering" },
        period: { it: "2022 · Laurea a Febbraio 2023", en: "2022 · Graduated February 2023" },
        partner: { it: "Relatore Ing. Ivano Petracci · Correlatore Ing. Michele Potenza (Tor Vergata)", en: "Supervisor Eng. Ivano Petracci · Co-supervisor Eng. Michele Potenza (Tor Vergata)" },
        partnerShort: { it: "Università di Roma Tor Vergata", en: "University of Rome Tor Vergata" },
        role: { it: "Lavoro individuale: modello termo-idraulico, codici MATLAB, simulazioni COMSOL e confronto", en: "Individual work: thermo-hydraulic model, MATLAB codes, COMSOL simulations and comparison" }
      },
      sections: [
        {
          id: "problema",
          title: { it: "Il problema", en: "The problem" },
          paragraphs: {
            it: [
              "Dopo una panoramica delle tecniche di raffreddamento per elettronica ad alta densità, la tesi affronta un caso reale: il raffreddamento ad aria forzata di una Receiver Processing Unit (RPU) installata a bordo di un velivolo.",
              "Lo chassis in alluminio ospita 8 moduli elettronici che dissipano in tutto 175 W, 87,5 W su ciascuno dei due lati alettati. Il bordo di ogni scheda deve restare sotto 85–95 °C su tutte le quote da 0 a 11.000 m, secondo l'atmosfera standard ISA, oppure con temperature dell'aria imposte tra −40 e +70 °C."
            ],
            en: [
              "After an overview of cooling techniques for high-density electronics, the thesis tackles a real case: forced-air cooling of a Receiver Processing Unit (RPU) installed on board an aircraft.",
              "The aluminium chassis houses 8 electronic modules dissipating 175 W in total, 87.5 W on each of the two finned sides. The edge of every card must stay below 85–95 °C at all altitudes from 0 to 11,000 m, following the ISA standard atmosphere, or with imposed air temperatures between −40 and +70 °C."
            ]
          },
          figures: [
            {
              src: "assets/img/rpu/rpu_chassis.jpg",
              caption: {
                it: "Chassis in alluminio della RPU con il sistema di riferimento usato nel modello.",
                en: "Aluminium RPU chassis with the reference frame used in the model."
              }
            },
            {
              src: "assets/img/rpu/fin_params.jpg",
              caption: {
                it: "Parametri dell'alettatura: spessore, spaziatura, passo, altezza e spessore di base.",
                en: "Fin parameters: thickness, spacing, pitch, height and base thickness."
              }
            },
            {
              src: "assets/img/rpu/modules_layout.jpg",
              caption: {
                it: "Disposizione degli 8 moduli, nodi di temperatura e direzione del flusso d'aria.",
                en: "Layout of the 8 modules, temperature nodes and airflow direction."
              }
            },
            {
              src: "assets/img/rpu/thermal_network.png",
              caption: {
                it: "Rete di resistenze termiche a 8 nodi risolta in MATLAB, con resistenze di contatto, di conduzione e di convezione.",
                en: "8-node thermal resistance network solved in MATLAB, with contact, conduction and convection resistances."
              }
            }
          ]
        },
        {
          id: "solver-matlab",
          title: { it: "Il codice MATLAB", en: "The MATLAB code" },
          paragraphs: {
            it: [
              "Il codice unisce il bilancio idraulico del canale alettato e la rete termica dei moduli. Le proprietà dell'aria vengono ricalcolate alla quota e alla temperatura media reali. Le curve pressione-portata di 4 ventilatori da catalogo sono state digitalizzate e vengono corrette per la densità dell'aria in quota.",
              "Per ogni spaziatura tra le alette, da 1,2 a 5,0 mm, il codice trova il punto di funzionamento in cui le perdite del circuito eguagliano la prevalenza del ventilatore, passando automaticamente tra regime laminare e turbolento. Poi risolve la rete termica e restituisce le temperature ai nodi, quella al bordo delle schede e se il progetto è accettabile.",
              "Tre script aggiuntivi esplorano altezza (10–50 mm) e spessore (0,8–3,0 mm) delle alette. Così si recuperano anche i casi più severi: nel Caso 3 (8.000 m, aria a 60 °C) le alette da 10 mm superano il limite di 90 °C, mentre da 20 mm in su il progetto torna accettabile."
            ],
            en: [
              "The code combines the hydraulic balance of the finned channel with the thermal network of the modules. Air properties are recomputed at the real altitude and mean temperature. The pressure-flow curves of 4 catalogue fans were digitized and are corrected for air density at altitude.",
              "For every fin spacing from 1.2 to 5.0 mm, the code finds the operating point where circuit losses match fan pressure, switching automatically between laminar and turbulent flow. It then solves the thermal network and returns node temperatures, card-edge temperature and whether the design is acceptable.",
              "Three additional scripts explore fin height (10–50 mm) and thickness (0.8–3.0 mm). This also rescues the toughest cases: in Case 3 (8,000 m, air at 60 °C) 10 mm fins exceed the 90 °C limit, while from 20 mm upwards the design is acceptable again."
            ]
          },
          figures: [
            {
              src: "assets/img/rpu/operating_point.png",
              caption: {
                it: "Punto di funzionamento: curva del ventilatore corretta per la densità a 6.000 m e perdite del canale alettato (Caso 2).",
                en: "Operating point: fan curve corrected for density at 6,000 m and finned-channel losses (Case 2)."
              }
            },
            {
              src: "assets/img/rpu/opt_3d_surface.png",
              caption: {
                it: "Caso 3 (8.000 m, aria a 60 °C): temperatura massima al bordo delle schede in funzione di spaziatura e altezza delle alette, confrontata con il limite di 90 °C.",
                en: "Case 3 (8,000 m, air at 60 °C): peak card-edge temperature versus fin spacing and height, compared with the 90 °C limit."
              }
            },
            {
              src: "assets/img/rpu/opt_2d_spacing.png",
              caption: {
                it: "Caso 3: passando da alette alte 10 mm a 25 mm la temperatura scende sotto i 90 °C.",
                en: "Case 3: going from 10 mm to 25 mm tall fins brings the temperature below 90 °C."
              }
            }
          ]
        },
        {
          id: "comsol",
          title: { it: "Il modello 3D in COMSOL", en: "The 3D model in COMSOL" },
          paragraphs: {
            it: [
              "Per validare il codice ho costruito in COMSOL Multiphysics un modello 3D che risolve insieme conduzione nel metallo e flusso dell'aria, su una porzione simmetrica del dissipatore: due mezze alette e il canale tra di esse. Il calore entra nella base solo nei tratti corrispondenti ai moduli, come nel modello analitico.",
              "Ho confrontato quattro mesh, da 83.000 a 430.000 elementi. Temperatura lungo il canale e velocità al centro non cambiano più oltre i 100.000 elementi, e ho scelto la mesh intermedia da 255.000."
            ],
            en: [
              "To validate the code I built a 3D model in COMSOL Multiphysics that solves conduction in the metal and airflow together, on a symmetric slice of the heat sink: two half-fins and the channel between them. Heat enters the base only where the modules sit, as in the analytical model.",
              "I compared four meshes, from 83,000 to 430,000 elements. Temperature along the channel and centreline velocity stop changing beyond 100,000 elements, and I chose the intermediate 255,000-element mesh."
            ]
          },
          figures: [
            {
              src: "assets/img/rpu/comsol_mesh_quality.jpg",
              caption: {
                it: "Qualità della mesh ibrida da 255.000 elementi, con strato limite nel canale d'aria.",
                en: "Quality of the 255,000-element hybrid mesh, with a boundary layer in the air channel."
              }
            },
            {
              src: "assets/img/rpu/mesh_convergence.png",
              caption: {
                it: "Indipendenza dalla mesh: le curve da 100.000 elementi in su si sovrappongono.",
                en: "Mesh independence: the curves from 100,000 elements upwards overlap."
              }
            }
          ]
        },
        {
          id: "validazione",
          title: { it: "Risultati", en: "Results" },
          paragraphs: {
            it: [
              "Nel Caso 1 (4.000 m, aria a −11 °C, spaziatura ottimale 1,5 mm) le temperature ai nodi di MATLAB e COMSOL sono praticamente sovrapposte, con uno scarto massimo di circa 0,5 °C.",
              "Nel Caso 2 (6.000 m, aria a 20 °C, spaziatura ottimale 1,8 mm) lo scarto resta tra 1 e 3 °C, al massimo l'8%, e il codice MATLAB stima sempre temperature un po' più alte di COMSOL. Il codice è quindi leggermente conservativo: adatto al predimensionamento rapido, dove risponde in pochi secondi invece delle ore di una simulazione 3D."
            ],
            en: [
              "In Case 1 (4,000 m, air at −11 °C, optimal spacing 1.5 mm) node temperatures from MATLAB and COMSOL practically overlap, with a maximum gap of about 0.5 °C.",
              "In Case 2 (6,000 m, air at 20 °C, optimal spacing 1.8 mm) the gap stays between 1 and 3 °C, at most 8%, and the MATLAB code always predicts slightly higher temperatures than COMSOL. The code is therefore slightly conservative: suitable for fast preliminary sizing, where it answers in seconds instead of the hours of a 3D simulation."
            ]
          },
          figures: [
            {
              src: "assets/img/rpu/matlab_vs_comsol_c1.png",
              caption: {
                it: "Caso 1: MATLAB (verde) e COMSOL (nero) quasi coincidenti, scarto massimo circa 0,5 °C.",
                en: "Case 1: MATLAB (green) and COMSOL (black) almost coincide, maximum gap about 0.5 °C."
              }
            },
            {
              src: "assets/img/rpu/matlab_vs_comsol_c2.png",
              caption: {
                it: "Caso 2: scarto tra 1 e 3 °C su tutti gli 8 nodi, sempre a favore di sicurezza.",
                en: "Case 2: gap of 1 to 3 °C on all 8 nodes, always on the safe side."
              }
            }
          ]
        }
      ]
    },

    /* 6. KAWASAKI TD-18 BRUSHCUTTER — REVERSE ENGINEERING, GD&T, 40 kHz CLUTCH DYNAMICS & RENDER */
    {
      id: "kawasaki-td18",
      featured: false,
      year: "2024",
      category: "cad-mbd",
      origin: "academic",
      thumb: "assets/img/kawasaki/render_engine.jpg",
      thumbContain: false,
      reports: [
        {
          label: { it: "Apri Relazione Tecnica (PDF)", en: "Open Technical Report (PDF · IT)" },
          file: "assets/reports/Relazione_Kawasaki_TD18_PV.pdf"
        }
      ],
      domainLabel: { it: "CAD & Meccanismi · Reverse Engineering", en: "CAD & Mechanisms · Reverse Engineering" },
      title: {
        it: "Reverse engineering di un decespugliatore Kawasaki TD-18",
        en: "Reverse engineering of a Kawasaki TD-18 brushcutter"
      },
      short: {
        it: "Smontaggio e ricostruzione in SolidWorks di un decespugliatore 2 tempi degli anni '80, tavole con tolleranze UNI ISO e SKF, simulazione dell'innesto della frizione centrifuga e rendering.",
        en: "Teardown and SolidWorks reconstruction of a 1980s two-stroke brushcutter, drawings with UNI ISO and SKF tolerances, centrifugal clutch engagement simulation and rendering."
      },
      lead: {
        it: "Abbiamo smontato pezzo per pezzo un vero decespugliatore degli anni '80, l'abbiamo misurato e ricostruito in SolidWorks. Dal modello abbiamo ricavato le tavole costruttive con le tolleranze, simulato l'innesto della frizione centrifuga e realizzato i rendering.",
        en: "We took a real 1980s brushcutter apart piece by piece, measured it and rebuilt it in SolidWorks. From the model we produced toleranced manufacturing drawings, simulated the centrifugal clutch engagement and made the renderings."
      },
      tags: ["SolidWorks 2022", "SolidWorks Motion", "MATLAB", "GD&T / UNI ISO"],
      kpis: [
        { val: { it: "30 e lode", en: "30 cum laude" }, lbl: { it: "voto all'esame", en: "exam grade" } },
        { val: { it: "0,2 s", en: "0.2 s" }, lbl: { it: "inizio dell'innesto della frizione nella simulazione", en: "start of clutch engagement in the simulation" } },
        { val: "js5", lbl: { it: "tolleranza della sede cuscinetto da catalogo SKF", en: "bearing seat tolerance from the SKF catalogue" } }
      ],
      meta: {
        context: { it: "Corso di Prototipazione Virtuale e Simulazione dei Sistemi Meccanici, progetto di gruppo (3 studenti)", en: "Virtual Prototyping and Simulation of Mechanical Systems course, group project (3 students)" },
        period: { it: "Gennaio 2024", en: "January 2024" },
        partner: { it: "Con Federico De Angelis e Mirko Musardo · Università di Roma Tor Vergata", en: "With Federico De Angelis and Mirko Musardo · University of Rome Tor Vergata" },
        partnerShort: { it: "Università di Roma Tor Vergata", en: "University of Rome Tor Vergata" },
        role: { it: "Rilievo e modellazione di motore e trasmissione, tavole con GD&T, simulazione della frizione, grafici MATLAB e rendering", en: "Measuring and modelling engine and transmission, GD&T drawings, clutch simulation, MATLAB plots and rendering" }
      },
      sections: [
        {
          id: "reverse",
          title: { it: "Dal pezzo reale al modello CAD", en: "From the real part to the CAD model" },
          paragraphs: {
            it: [
              "Il decespugliatore, un Kawasaki TD-18 degli anni '80, è stato smontato completamente, misurato e ricostruito in SolidWorks 2022 parte per parte: motore 2 tempi (albero a gomiti scomponibile, biella, pistone, cilindro alettato, testata, carburatore, volano), frizione centrifuga, avviamento a strappo, serbatoio, asta di trasmissione e coppia conica di uscita.",
              "Ogni sottogruppo è stato controllato per le interferenze e confrontato con il pezzo reale, comprese le geometrie più difficili come le alette del cilindro, le fusioni del carter e i ceppi della frizione."
            ],
            en: [
              "The brushcutter, a 1980s Kawasaki TD-18, was fully dismantled, measured and rebuilt part by part in SolidWorks 2022: two-stroke engine (split crankshaft, connecting rod, piston, finned cylinder, head, carburettor, flywheel), centrifugal clutch, recoil starter, fuel tank, drive shaft and output bevel gear.",
              "Every subassembly was checked for interference and compared with the real part, including the hardest geometries such as the cylinder fins, the crankcase castings and the clutch shoes."
            ]
          },
          figures: [
            {
              src: "assets/img/kawasaki/cad_full.jpg",
              caption: {
                it: "Assieme completo ricostruito in SolidWorks 2022.",
                en: "Complete assembly rebuilt in SolidWorks 2022."
              }
            },
            {
              src: "assets/img/kawasaki/crank_real.jpg",
              cover: true,
              caption: {
                it: "Albero a gomiti, biella e pistone reali dopo lo smontaggio.",
                en: "Real crankshaft, connecting rod and piston after teardown."
              }
            },
            {
              src: "assets/img/kawasaki/crank_cad.jpg",
              caption: {
                it: "Lo stesso manovellismo ricostruito in CAD.",
                en: "The same crank mechanism rebuilt in CAD."
              }
            },
            {
              src: "assets/img/kawasaki/cylinder_real.jpg",
              caption: {
                it: "Cilindro alettato reale.",
                en: "Real finned cylinder."
              }
            },
            {
              src: "assets/img/kawasaki/cylinder_cad.jpg",
              caption: {
                it: "Cilindro alettato in CAD, con travasi e luci di aspirazione e scarico.",
                en: "Finned cylinder in CAD, with transfer, intake and exhaust ports."
              }
            },
            {
              src: "assets/img/kawasaki/clutch_real.jpg",
              caption: {
                it: "Frizione centrifuga reale: due ceppi e una molla di richiamo.",
                en: "Real centrifugal clutch: two shoes and a return spring."
              }
            },
            {
              src: "assets/img/kawasaki/clutch_cad.jpg",
              caption: {
                it: "Frizione centrifuga in CAD.",
                en: "Centrifugal clutch in CAD."
              }
            }
          ]
        },
        {
          id: "tavole",
          title: { it: "Tavole costruttive e tolleranze", en: "Manufacturing drawings and tolerances" },
          paragraphs: {
            it: [
              "Per la tavola di parte abbiamo scelto il semi-albero motore, con due viste e due sezioni. La sede della chiavetta Woodruff sul tratto conico è quotata pensando alla lavorazione, compreso il posizionamento della fresa, e sulla filettatura M6 è prescritta una gola di scarico secondo UNI ISO 4755.",
              "La sede del cuscinetto ha tolleranza js5, presa dal catalogo SKF, con tolleranze geometriche riferite all'asse di rotazione: rettilineità dell'asse, oscillazione totale sulla sede del cuscinetto e parallelismo del foro del perno di manovella, per garantire l'allineamento della biella. La tavola di assieme documenta il gruppo motore con vista dall'alto, due sezioni e una vista isometrica."
            ],
            en: [
              "For the part drawing we chose the crankshaft half, with two views and two sections. The Woodruff key seat on the tapered end is dimensioned with machining in mind, including cutter positioning, and the M6 thread has a relief groove to UNI ISO 4755.",
              "The bearing seat has a js5 tolerance from the SKF catalogue, with geometric tolerances referenced to the rotation axis: axis straightness, total runout on the bearing seat and parallelism of the crankpin bore, to keep the connecting rod aligned. The assembly drawing documents the engine group with a top view, two sections and an isometric view."
            ]
          }
        },
        {
          id: "dinamica",
          title: { it: "Simulazione dell'innesto della frizione", en: "Clutch engagement simulation" },
          paragraphs: {
            it: [
              "In SolidWorks Motion abbiamo simulato l'innesto della frizione centrifuga. I due ceppi, incernierati al volano, sono trattenuti da una molla di cui abbiamo calcolato la rigidezza dalle misure reali (filo da 1,6 mm, diametro medio 10 mm, 6 spire): circa 11 N/mm.",
              "Il motore accelera da 0 a 6000 giri/min in un secondo. Per avere più punti per giro anche alla velocità massima serve un campionamento a 40.000 Hz. I risultati, esportati ed elaborati in MATLAB, confermano la corsa del pistone di 28 mm (tra 46 e 74 mm, coerente con il raggio di manovella di 14 mm). Mostrano anche l'innesto della frizione poco dopo 0,2 s, quando la forza centrifuga vince la molla e trascina il cestello, e l'aumento della coppia dopo l'aggancio."
            ],
            en: [
              "In SolidWorks Motion we simulated the engagement of the centrifugal clutch. The two shoes, hinged to the flywheel, are held by a spring whose stiffness we computed from the real measurements (1.6 mm wire, 10 mm mean diameter, 6 coils): about 11 N/mm.",
              "The engine accelerates from 0 to 6000 rpm in one second. Getting several points per revolution even at top speed requires 40,000 Hz sampling. The results, exported and processed in MATLAB, confirm the 28 mm piston stroke (between 46 and 74 mm, consistent with the 14 mm crank radius). They also show clutch engagement just after 0.2 s, when centrifugal force overcomes the spring and drags the drum, and the torque rise after lock-up."
            ]
          },
          figures: [
            {
              src: "assets/img/kawasaki/piston_stroke.png",
              caption: {
                it: "Posizione del pistone: oscilla tra 46 e 74 mm, corsa di 28 mm.",
                en: "Piston position: it oscillates between 46 and 74 mm, a 28 mm stroke."
              }
            },
            {
              src: "assets/img/kawasaki/clutch_engagement.png",
              caption: {
                it: "Velocità del volano (blu) e del cestello (rosso): l'innesto inizia poco dopo 0,2 s.",
                en: "Flywheel (blue) and drum (red) speed: engagement starts just after 0.2 s."
              }
            },
            {
              src: "assets/img/kawasaki/crankpin_reaction.png",
              caption: {
                it: "Reazione verticale sul perno di manovella, che cresce con la velocità.",
                en: "Vertical reaction on the crankpin, growing with speed."
              }
            },
            {
              src: "assets/img/kawasaki/clutch_torque.png",
              caption: {
                it: "Coppia sull'albero motore: oscillazioni iniziali e forte aumento dopo l'innesto.",
                en: "Crankshaft torque: initial ripple and a sharp rise after engagement."
              }
            }
          ]
        },
        {
          id: "render",
          title: { it: "Rendering", en: "Rendering" },
          paragraphs: {
            it: [
              "Infine abbiamo realizzato i rendering in SolidWorks, curando materiali, profondità di campo e ombre, e sostituendo le luci predefinite con un'unica sorgente direzionale coerente con il sole dello sfondo. Ai due render realistici abbiamo affiancato un'immagine ispirata alla grafica giapponese degli anni '80."
            ],
            en: [
              "Finally we produced the renderings in SolidWorks, working on materials, depth of field and shadows, and replacing the default lights with a single directional source matching the sun in the background. Alongside the two realistic renders we made an image inspired by 1980s Japanese graphics."
            ]
          },
          figures: [
            {
              src: "assets/img/kawasaki/render_full.jpg",
              cover: true,
              caption: {
                it: "Rendering d'insieme.",
                en: "Full render."
              }
            },
            {
              src: "assets/img/kawasaki/render_closeup.jpg",
              cover: true,
              caption: {
                it: "Dettaglio di motore, serbatoio, carburatore e frizione.",
                en: "Close-up of engine, fuel tank, carburettor and clutch."
              }
            },
            {
              src: "assets/img/kawasaki/render_pop.jpg",
              cover: true,
              caption: {
                it: "Rendering ispirato alle origini giapponesi del decespugliatore.",
                en: "Render inspired by the brushcutter's Japanese origins."
              }
            }
          ]
        }
      ]
    },

    /* 7. BOLTED JOINT M10 DETAILED THREAD FEA — TAPAC 6 (NEW!) */
    {
      id: "vite-serrata-fem",
      featured: false,
      year: "2024",
      category: "fem-opt",
      origin: "academic",
      thumb: "assets/img/vite/thread_stress_detail.jpg",
      thumbContain: true,
      reports: [
        {
          label: { it: "Apri Relazione Tecnica (PDF)", en: "Open Technical Report (PDF · IT)" },
          file: "assets/reports/Relazione_TAPAC6_Analisi_FEM_Vite_Serrata.pdf"
        }
      ],
      domainLabel: { it: "Ottimizzazione & FEM · Giunti Bullonati", en: "Optimization & FEM · Bolted Joints" },
      title: {
        it: "Giunto bullonato M10: connettore semplificato o filetto reale?",
        en: "M10 bolted joint: simplified connector or real thread?"
      },
      short: {
        it: "Tre modelli FEM dello stesso giunto M10 serrato a 20 N·m: connettore vite, connettore con rosetta e filettatura 3D completa con precarico ottenuto per contrazione termica.",
        en: "Three FE models of the same M10 joint tightened to 20 N·m: bolt connector, connector with washer, and full 3D thread with preload from thermal contraction."
      },
      lead: {
        it: "Nelle simulazioni i bulloni si modellano quasi sempre con un connettore semplificato. Ho confrontato questo approccio con un modello che riproduce davvero la filettatura M10: il connettore descrive bene le piastre, ma non vede il picco di tensione sui primi filetti in presa.",
        en: "In simulations bolts are almost always modelled with a simplified connector. I compared this approach with a model that actually reproduces the M10 thread: the connector describes the plates well, but misses the stress peak on the first engaged threads."
      },
      tags: ["SolidWorks Simulation", "Contact FEA", "Bolted Joints"],
      kpis: [
        { val: { it: "3 modelli", en: "3 models" }, lbl: { it: "dello stesso giunto, dal più semplice al filetto completo", en: "of the same joint, from simplest to full thread" } },
        { val: { it: "20 N·m", en: "20 N·m" }, lbl: { it: "coppia di serraggio, resa con un ΔT di −525 K", en: "tightening torque, applied as a ΔT of −525 K" } },
        { val: { it: "30 e lode", en: "30 cum laude" }, lbl: { it: "voto all'esame", en: "exam grade" } }
      ],
      meta: {
        context: { it: "Corso di Tecniche Avanzate di Progettazione Assistita dal Calcolatore (TAPAC), esercitazione 6", en: "Advanced Computer-Aided Design course (TAPAC), assignment 6" },
        period: { it: "2024", en: "2024" },
        partner: { it: "Università di Roma Tor Vergata", en: "University of Rome Tor Vergata" },
        role: { it: "Lavoro individuale: profilo del filetto, calcolo del precarico, modelli FEM e confronto", en: "Individual work: thread profile, preload calculation, FE models and comparison" }
      },
      sections: [
        {
          id: "modellazione",
          title: { it: "Tre modi di modellare lo stesso bullone", en: "Three ways to model the same bolt" },
          paragraphs: {
            it: [
              "Il giunto è composto da due piastre in acciaio unite da una vite M10, serrata con una coppia di 20 N·m e caricata da una forza di 300 N che tende a separare le piastre. Ho costruito tre modelli: un connettore vite semplificato, lo stesso connettore con rosetta sottotesta, e un modello completo con la filettatura elicoidale reale su vite e madrevite.",
              "Il profilo del filetto metrico (passo 1,25 mm, angolo 60°, raggio di fondo 0,18 mm) è parametrico e include il gioco minimo previsto dalla tolleranza g. Per serrare la vite nel modello 3D senza vincoli artificiali ho calcolato il precarico dalla coppia e l'ho trasformato in una contrazione termica equivalente della vite: un ΔT di −525 K. Sui filetti in presa la mesh è raffinata fino a 0,15–0,20 mm."
            ],
            en: [
              "The joint consists of two steel plates held by an M10 screw, tightened to 20 N·m and loaded by a 300 N force pulling the plates apart. I built three models: a simplified bolt connector, the same connector with an under-head washer, and a full model with the real helical thread on screw and tapped hole.",
              "The metric thread profile (1.25 mm pitch, 60° angle, 0.18 mm root radius) is parametric and includes the minimum clearance of the g tolerance. To tighten the screw in the 3D model without artificial constraints I computed the preload from the torque and converted it into an equivalent thermal contraction of the screw: a ΔT of −525 K. On the engaged threads the mesh is refined down to 0.15–0.20 mm."
            ]
          },
          figures: [
            {
              src: "assets/img/vite/thread_sketch.jpg",
              caption: {
                it: "Profilo parametrico del filetto M10, con il gioco della tolleranza g.",
                en: "Parametric M10 thread profile, with the g tolerance clearance."
              }
            },
            {
              src: "assets/img/vite/joint_bc.jpg",
              caption: {
                it: "Vincoli e carichi: piastra filettata incastrata e 300 N sulla piastra superiore.",
                en: "Constraints and loads: tapped plate fixed and 300 N on the upper plate."
              }
            },
            {
              src: "assets/img/vite/thermal_preload.jpg",
              caption: {
                it: "Contrazione termica di −525 K applicata alla vite per ottenere il precarico.",
                en: "Thermal contraction of −525 K applied to the screw to create the preload."
              }
            },
            {
              src: "assets/img/vite/thread_mesh.jpg",
              caption: {
                it: "Mesh raffinata sui filetti in presa.",
                en: "Refined mesh on the engaged threads."
              }
            }
          ]
        },
        {
          id: "risultati",
          title: { it: "Risultati", en: "Results" },
          paragraphs: {
            it: [
              "I due modelli a connettore descrivono bene le tensioni nelle piastre, che restano ben sotto lo snervamento del materiale (620 MPa). Con la rosetta le tensioni si attenuano più rapidamente allontanandosi dal foro.",
              "Il modello con la filettatura reale mostra invece quello che dice la teoria dei collegamenti filettati: i filetti liberi sono scarichi, il gambo lavora a trazione uniforme e il carico si concentra sui primi filetti in presa. La tensione passa da circa 900 MPa sul primo filetto a circa 425 MPa sul quinto, con plasticizzazioni locali sottotesta e sul primo filetto. Il connettore semplificato non può vedere questi picchi."
            ],
            en: [
              "Both connector models describe the plate stresses well, and these stay well below the material's yield strength (620 MPa). With the washer, stresses fade faster moving away from the hole.",
              "The real-thread model instead shows what threaded-joint theory predicts: free threads carry no load, the shank is in uniform tension and the load concentrates on the first engaged threads. Stress goes from about 900 MPa on the first thread to about 425 MPa on the fifth, with local yielding under the head and on the first thread. The simplified connector cannot capture these peaks."
            ]
          },
          figures: [
            {
              src: "assets/img/vite/washer_stress.jpg",
              caption: {
                it: "Von Mises nel modello con connettore e rosetta.",
                en: "Von Mises stress in the connector-with-washer model."
              }
            },
            {
              src: "assets/img/vite/detail_stress.jpg",
              caption: {
                it: "Von Mises nel modello con filettatura reale: picchi sottotesta e sui primi filetti.",
                en: "Von Mises stress in the real-thread model: peaks under the head and on the first threads."
              }
            },
            {
              src: "assets/img/vite/thread_stress_detail.jpg",
              caption: {
                it: "Dettaglio dei primi filetti in presa: la tensione cala rapidamente da un filetto al successivo.",
                en: "Close-up of the first engaged threads: stress drops quickly from one thread to the next."
              }
            },
            {
              src: "assets/img/vite/detail_strain.jpg",
              caption: {
                it: "Deformazione equivalente nella sezione assiale del modello filettato.",
                en: "Equivalent strain on the axial section of the threaded model."
              }
            }
          ]
        }
      ]
    },

    /* 8. PARAMETRIC OPTIMIZATION & MODAL ANALYSIS — TAPAC 7 (NEW!) */
    {
      id: "ottimizzazione-parametrica",
      featured: false,
      year: "2024",
      category: "fem-opt",
      origin: "academic",
      thumb: "assets/img/optparam/von_mises.jpg",
      thumbContain: true,
      reports: [
        {
          label: { it: "Apri Relazione Tecnica (PDF)", en: "Open Technical Report (PDF · IT)" },
          file: "assets/reports/Relazione_TAPAC7_Ottimizzazione_Parametrica.pdf"
        }
      ],
      domainLabel: { it: "Ottimizzazione & FEM · Analisi Modale", en: "Optimization & FEM · Modal Analysis" },
      title: {
        it: "Ottimizzazione parametrica e analisi modale di una struttura ad arco",
        en: "Parametric optimization and modal analysis of an arch structure"
      },
      short: {
        it: "Tre studi di ottimizzazione in SolidWorks, sempre più fini, su una struttura ad arco in ABS-PC caricata a 500 N: massa da 138,4 a 95,8 g, con verifica statica e frequenze proprie.",
        en: "Three increasingly fine optimization studies in SolidWorks on an ABS-PC arch structure loaded at 500 N: mass from 138.4 to 95.8 g, with static check and natural frequencies."
      },
      lead: {
        it: "Una struttura ad arco in plastica deve reggere 500 N pesando il meno possibile. Ho descritto il suo profilo con tre parametri e li ho ottimizzati in tre passaggi, dal più grossolano al più fine: la massa scende del 31% e le prime frequenze proprie restano sopra i 790 Hz.",
        en: "A plastic arch structure must carry 500 N while weighing as little as possible. I described its profile with three parameters and optimized them in three passes, from coarse to fine: mass drops by 31% and the first natural frequencies stay above 790 Hz."
      },
      tags: ["SolidWorks Design Study", "SolidWorks Simulation"],
      kpis: [
        { val: { it: "−31%", en: "−31%" }, lbl: { it: "massa, da 138,4 a 95,8 g", en: "mass, from 138.4 to 95.8 g" } },
        { val: { it: "8,0 MPa", en: "8.0 MPa" }, lbl: { it: "tensione massima finale sotto 500 N", en: "final peak stress under 500 N" } },
        { val: "797 Hz", lbl: { it: "prima frequenza propria", en: "first natural frequency" } }
      ],
      meta: {
        context: { it: "Corso di Tecniche Avanzate di Progettazione Assistita dal Calcolatore (TAPAC), esercitazione 7", en: "Advanced Computer-Aided Design course (TAPAC), assignment 7" },
        period: { it: "2024", en: "2024" },
        partner: { it: "Università di Roma Tor Vergata", en: "University of Rome Tor Vergata" },
        role: { it: "Lavoro individuale: modello parametrico, studi di ottimizzazione, verifica statica e analisi modale", en: "Individual work: parametric model, optimization studies, static check and modal analysis" }
      },
      sections: [
        {
          id: "studio",
          title: { it: "Tre parametri, tre passaggi", en: "Three parameters, three passes" },
          paragraphs: {
            it: [
              "La struttura in ABS-PC appoggia su quattro piedi e porta 500 N distribuiti sulla faccia superiore. Il profilo dell'arco è definito da due schizzi simmetrici, governati da tre variabili: l'angolo di tangenza della spline e le coordinate x e y del suo punto di controllo.",
              "Partendo dalla geometria iniziale (40°, punto in 40 e 10 mm, 138,4 g) ho minimizzato la massa con un vincolo sulla tensione massima, restringendo a ogni studio l'intervallo e il passo delle variabili:"
            ],
            en: [
              "The ABS-PC structure stands on four feet and carries 500 N distributed on its top face. The arch profile is defined by two symmetric sketches, driven by three variables: the spline tangency angle and the x and y coordinates of its control point.",
              "Starting from the initial geometry (40°, point at 40 and 10 mm, 138.4 g) I minimized mass with a constraint on peak stress, narrowing range and step of the variables at each study:"
            ]
          },
          bullets: {
            it: [
              "Primo studio, esplorazione ampia (angolo a passi di 5°, coordinate a passi di 2–5 mm): 25°, punto in 40 e 16 mm, 98,1 g.",
              "Secondo studio, passi di 1° e 1 mm: 28°, punto in 41 e 17 mm, 96,1 g.",
              "Terzo studio, passi di 0,2° e 0,2 mm: 29°, punto in 40,8 e 17 mm, 95,8 g, il 31% in meno della geometria iniziale. Il guadagno rispetto al secondo studio è ormai piccolo, segno che si è vicini all'ottimo."
            ],
            en: [
              "First study, broad sweep (angle in 5° steps, coordinates in 2–5 mm steps): 25°, point at 40 and 16 mm, 98.1 g.",
              "Second study, 1° and 1 mm steps: 28°, point at 41 and 17 mm, 96.1 g.",
              "Third study, 0.2° and 0.2 mm steps: 29°, point at 40.8 and 17 mm, 95.8 g, 31% less than the initial geometry. The gain over the second study is now small, a sign that the optimum is close."
            ]
          },
          figures: [
            {
              src: "assets/img/optparam/param_sketch.jpg",
              caption: {
                it: "Profilo parametrico con i valori ottimi delle tre variabili.",
                en: "Parametric profile with the optimal values of the three variables."
              }
            },
            {
              src: "assets/img/optparam/static_bc.jpg",
              caption: {
                it: "Analisi statica: ABS-PC, quattro appoggi incastrati, 500 N verso il basso.",
                en: "Static analysis: ABS-PC, four fixed supports, 500 N downwards."
              }
            }
          ]
        },
        {
          id: "modale",
          title: { it: "Verifica statica e frequenze proprie", en: "Static check and natural frequencies" },
          paragraphs: {
            it: [
              "Sulla geometria finale da 95,8 g la tensione massima di Von Mises è di 8,0 MPa, in mezzeria dell'arco, con una deformazione massima di 2,2 × 10⁻³.",
              "Poiché alleggerire una struttura ne riduce anche la rigidezza, ho calcolato le prime tre frequenze proprie: 797 Hz (flessione antisimmetrica), 996 Hz (torsione) e 1278 Hz (flessione verticale simmetrica). Restano ben lontane dalle eccitazioni a bassa frequenza."
            ],
            en: [
              "On the final 95.8 g geometry the peak Von Mises stress is 8.0 MPa, at mid-span, with a maximum strain of 2.2 × 10⁻³.",
              "Since lightening a structure also lowers its stiffness, I computed the first three natural frequencies: 797 Hz (antisymmetric bending), 996 Hz (torsion) and 1278 Hz (symmetric vertical bending). They remain well away from low-frequency excitation."
            ]
          },
          figures: [
            {
              src: "assets/img/optparam/von_mises.jpg",
              caption: {
                it: "Von Mises sulla geometria ottimizzata: massimo di 8,0 MPa al centro.",
                en: "Von Mises stress on the optimized geometry: 8.0 MPa peak at the centre."
              }
            },
            {
              src: "assets/img/optparam/mode1.jpg",
              caption: {
                it: "Primo modo, 797 Hz: flessione antisimmetrica.",
                en: "First mode, 797 Hz: antisymmetric bending."
              }
            },
            {
              src: "assets/img/optparam/mode2.jpg",
              caption: {
                it: "Secondo modo, 996 Hz: torsione.",
                en: "Second mode, 996 Hz: torsion."
              }
            },
            {
              src: "assets/img/optparam/mode3.jpg",
              caption: {
                it: "Terzo modo, 1278 Hz: flessione verticale simmetrica.",
                en: "Third mode, 1278 Hz: symmetric vertical bending."
              }
            }
          ]
        }
      ]
    },

    /* 9. PARAMETRIC TPMS LATTICE & GIBSON-ASHBY FEA — TAPAC 3 + 5 */
    {
      id: "lattice-tpms-fea",
      featured: false,
      year: "2024",
      category: "fem-opt",
      origin: "academic",
      thumb: "assets/img/tpms/lattice_3d.jpg",
      thumbContain: true,
      reports: [
        {
          label: { it: "Relazione Modellazione TPMS (PDF)", en: "TPMS CAD Modeling Report (PDF · IT)" },
          file: "assets/reports/Relazione_TAPAC3_Strutture_Lattiginose.pdf"
        },
        {
          label: { it: "Relazione Analisi FEM & Gibson-Ashby (PDF)", en: "FEA & Gibson-Ashby Report (PDF · IT)" },
          file: "assets/reports/Relazione_TAPAC5_Analisi_FEM_Lattiginose.pdf"
        }
      ],
      domainLabel: { it: "Ottimizzazione & FEM · Metamateriali", en: "Optimization & FEM · Metamaterials" },
      title: {
        it: "Struttura reticolare TPMS: dal modello CAD alla legge di Gibson-Ashby",
        en: "TPMS lattice: from the CAD model to the Gibson-Ashby law"
      },
      short: {
        it: "Ricostruzione in SolidWorks di una superficie minima triplamente periodica definita da un'equazione, e prove FEM di compressione su 5 spessori di parete per ricavare i parametri di Gibson-Ashby.",
        en: "SolidWorks reconstruction of a triply periodic minimal surface defined by an equation, and FE compression tests on 5 wall thicknesses to extract the Gibson-Ashby parameters."
      },
      lead: {
        it: "Una superficie minima triplamente periodica (TPMS) è definita da un'equazione, non da uno schizzo. L'ho ricostruita in SolidWorks con superfici a curvatura controllata, ne ho fatto un reticolo e l'ho caratterizzato a compressione: il rapporto tra peso e rigidezza migliora nettamente oltre 0,4 mm di spessore.",
        en: "A triply periodic minimal surface (TPMS) is defined by an equation, not a sketch. I rebuilt it in SolidWorks with curvature-controlled surfaces, turned it into a lattice and characterized it in compression: the weight-to-stiffness ratio improves sharply above 0.4 mm wall thickness."
      },
      tags: ["MATLAB", "SolidWorks", "SolidWorks Simulation"],
      kpis: [
        { val: { it: "312 → 2042", en: "312 → 2042" }, lbl: { it: "N/mm di rigidezza, da 0,2 a 1,0 mm di spessore", en: "N/mm stiffness, from 0.2 to 1.0 mm wall" } },
        { val: { it: "1,3–2,8", en: "1.3–2.8" }, lbl: { it: "costante C1 di Gibson-Ashby tra 0,4 e 1,0 mm", en: "Gibson-Ashby constant C1 between 0.4 and 1.0 mm" } },
        { val: { it: "5 spessori", en: "5 thicknesses" }, lbl: { it: "simulati a compressione", en: "simulated in compression" } }
      ],
      meta: {
        context: { it: "Corso di Tecniche Avanzate di Progettazione Assistita dal Calcolatore (TAPAC), esercitazioni 3 e 5", en: "Advanced Computer-Aided Design course (TAPAC), assignments 3 and 5" },
        period: { it: "2024", en: "2024" },
        partner: { it: "Università di Roma Tor Vergata", en: "University of Rome Tor Vergata" },
        role: { it: "Lavoro individuale: campionamento in MATLAB, superfici CAD, simulazioni FEM e analisi di Gibson-Ashby", en: "Individual work: MATLAB sampling, CAD surfaces, FE simulations and Gibson-Ashby analysis" }
      },
      sections: [
        {
          id: "modellazione",
          title: { it: "Dall'equazione al CAD", en: "From the equation to CAD" },
          paragraphs: {
            it: [
              "La cella parte da un'equazione implicita, visualizzata in MATLAB. Sfruttando la sua simmetria ho ricostruito in SolidWorks solo un ottavo della cella: curve di livello su piani paralleli, sei superfici ausiliarie per controllare tangenza e curvatura ai bordi e una superficie di riempimento a curvatura vincolata.",
              "Per misurare la precisione ho calcolato il residuo dell'equazione in sei punti della superficie: è minimo al centro e cresce verso i bordi, dove comandano le superfici ausiliarie. L'analisi zebra conferma la continuità di curvatura. La cella è scalabile tramite equazioni, con lo spessore compensato prima della scalatura, e piccole sfere agli spigoli rendono robusta l'unione tra celle quando si costruisce il reticolo."
            ],
            en: [
              "The cell starts from an implicit equation, plotted in MATLAB. Using its symmetry I rebuilt only one eighth of the cell in SolidWorks: contour curves on parallel planes, six auxiliary surfaces to control tangency and curvature at the edges, and a curvature-constrained fill surface.",
              "To measure accuracy I computed the equation residual at six points on the surface: it is smallest at the centre and grows towards the edges, where the auxiliary surfaces take over. Zebra analysis confirms curvature continuity. The cell is scalable through equations, with thickness compensated before scaling, and small spheres at the corners make the union between cells robust when building the lattice."
            ]
          },
          figures: [
            {
              src: "assets/img/lattice/matlab_cell.jpg",
              caption: {
                it: "La cella definita dall'equazione, visualizzata in MATLAB.",
                en: "The cell defined by the equation, plotted in MATLAB."
              }
            },
            {
              src: "assets/img/lattice/fill_surface.jpg",
              caption: {
                it: "Costruzione dell'ottavo di cella in SolidWorks: curve di livello, superfici ausiliarie e superficie di riempimento.",
                en: "Building one eighth of the cell in SolidWorks: contour curves, auxiliary surfaces and fill surface."
              }
            },
            {
              src: "assets/img/tpms/lattice_3d.jpg",
              caption: {
                it: "Reticolo finale ottenuto ripetendo e unendo le celle.",
                en: "Final lattice obtained by repeating and joining the cells."
              }
            },
            {
              src: "assets/img/tpms/zebra.jpg",
              caption: {
                it: "Analisi zebra: curvatura continua tra celle adiacenti.",
                en: "Zebra analysis: continuous curvature between adjacent cells."
              }
            }
          ]
        },
        {
          id: "fea",
          title: { it: "Prove di compressione e legge di Gibson-Ashby", en: "Compression tests and the Gibson-Ashby law" },
          paragraphs: {
            it: [
              "Ho simulato un provino di 2 × 2 × 2 celle in ABS (20 mm di lato) tra due piastre spesse, caricato a compressione con 50 N, per cinque spessori di parete da 0,2 a 1,0 mm.",
              "La rigidezza cresce più in fretta della massa: oltre 0,4 mm il rapporto tra peso e rigidezza scende nettamente. Confrontando modulo e densità con un cubo pieno dello stesso materiale ho ricavato la costante C1 della legge di Gibson-Ashby, che per gli spessori da 0,4 a 1,0 mm rientra nell'intervallo atteso per le strutture che lavorano a flessione:"
            ],
            en: [
              "I simulated a 2 × 2 × 2 cell ABS specimen (20 mm side) between two thick plates, loaded in compression with 50 N, for five wall thicknesses from 0.2 to 1.0 mm.",
              "Stiffness grows faster than mass: above 0.4 mm the weight-to-stiffness ratio drops sharply. Comparing modulus and density with a solid cube of the same material I extracted the constant C1 of the Gibson-Ashby law, which for thicknesses from 0.4 to 1.0 mm falls within the expected range for bending-dominated structures:"
            ]
          },
          bullets: {
            it: [
              "0,2 mm: 292 mm³ di materiale, rigidezza 312 N/mm, C1 = 5,8",
              "0,4 mm: 585 mm³, 602 N/mm, C1 = 2,8",
              "0,6 mm: 879 mm³, 1084 N/mm, C1 = 2,2",
              "0,8 mm: 1275 mm³, 1632 N/mm, C1 = 1,6",
              "1,0 mm: 1575 mm³, 2042 N/mm, C1 = 1,3"
            ],
            en: [
              "0.2 mm: 292 mm³ of material, stiffness 312 N/mm, C1 = 5.8",
              "0.4 mm: 585 mm³, 602 N/mm, C1 = 2.8",
              "0.6 mm: 879 mm³, 1084 N/mm, C1 = 2.2",
              "0.8 mm: 1275 mm³, 1632 N/mm, C1 = 1.6",
              "1.0 mm: 1575 mm³, 2042 N/mm, C1 = 1.3"
            ]
          },
          figures: [
            {
              src: "assets/img/tpms/fem_mesh.jpg",
              caption: {
                it: "Mesh del provino 2 × 2 × 2 tra le piastre di carico.",
                en: "Mesh of the 2 × 2 × 2 specimen between the loading plates."
              }
            },
            {
              src: "assets/img/tpms/fem_disp.jpg",
              caption: {
                it: "Spostamenti sotto 50 N con parete da 0,2 mm (massimo 0,16 mm).",
                en: "Displacement under 50 N with 0.2 mm walls (0.16 mm maximum)."
              }
            },
            {
              src: "assets/img/tpms/stiffness_plot.png",
              caption: {
                it: "Rigidezza a compressione in funzione dello spessore di parete.",
                en: "Compressive stiffness versus wall thickness."
              }
            },
            {
              src: "assets/img/lattice/weight_stiffness.png",
              caption: {
                it: "Rapporto tra peso e rigidezza: cala nettamente oltre 0,4 mm.",
                en: "Weight-to-stiffness ratio: it drops sharply above 0.4 mm."
              }
            },
            {
              src: "assets/img/lattice/yield_probes.jpg",
              caption: {
                it: "Tensioni nei punti più sollecitati, usate per stimare il parametro di resistenza C2.",
                en: "Stresses at the most loaded points, used to estimate the strength parameter C2."
              }
            }
          ]
        }
      ]
    },

    /* 10. SIMP TOPOLOGY OPTIMIZATION & 3D PRINTING HOOK — TAPAC 8 */
    {
      id: "gancio-simp",
      featured: false,
      year: "2024",
      category: "fem-opt",
      origin: "academic",
      thumb: "assets/img/gancio/fem_strain.jpg",
      thumbContain: true,
      reports: [
        {
          label: { it: "Apri Relazione Tecnica (PDF)", en: "Open Technical Report (PDF · IT)" },
          file: "assets/reports/Relazione_TAPAC8_Ottimizzazione_Topologica_3D.pdf"
        }
      ],
      domainLabel: { it: "Ottimizzazione & FEM · DfAM", en: "Optimization & FEM · DfAM" },
      title: {
        it: "Ottimizzazione topologica e stampa 3D di un gancio",
        en: "Topology optimization and 3D printing of a hook"
      },
      short: {
        it: "Quattro studi di ottimizzazione topologica in SolidWorks, ricostruzione della forma con Power Surfacing, verifica FEM e preparazione della stampa in Z-ABS.",
        en: "Four topology optimization studies in SolidWorks, shape reconstruction with Power Surfacing, FE check and print preparation in Z-ABS."
      },
      lead: {
        it: "Un gancio da parete stampato in 3D, progettato lasciando che sia l'ottimizzazione topologica a decidere dove serve materiale. Dopo quattro studi ho ricostruito la forma organica in CAD, l'ho verificata e preparata per la stampa: pesa 5 g e lavora a meno di un quindicesimo della resistenza dell'ABS.",
        en: "A 3D-printed wall hook, designed by letting topology optimization decide where material is needed. After four studies I rebuilt the organic shape in CAD, checked it and prepared it for printing: it weighs 5 g and works at less than a fifteenth of ABS strength."
      },
      tags: ["SolidWorks Simulation", "Power Surfacing", "Z-Suite / FDM"],
      kpis: [
        { val: { it: "2,0 MPa", en: "2.0 MPa" }, lbl: { it: "tensione massima, contro i 30 MPa di rottura dell'ABS", en: "peak stress, against 30 MPa ABS strength" } },
        { val: "5 g", lbl: { it: "di materiale, stampato in 55 minuti", en: "of material, printed in 55 minutes" } },
        { val: { it: "4 studi", en: "4 studies" }, lbl: { it: "di ottimizzazione topologica", en: "of topology optimization" } }
      ],
      meta: {
        context: { it: "Corso di Tecniche Avanzate di Progettazione Assistita dal Calcolatore (TAPAC), esercitazione 8", en: "Advanced Computer-Aided Design course (TAPAC), assignment 8" },
        period: { it: "2024", en: "2024" },
        partner: { it: "Università di Roma Tor Vergata", en: "University of Rome Tor Vergata" },
        role: { it: "Lavoro individuale: studi di ottimizzazione, ricostruzione CAD, verifica FEM e preparazione della stampa", en: "Individual work: optimization studies, CAD reconstruction, FE check and print preparation" }
      },
      sections: [
        {
          id: "iterazioni",
          title: { it: "Quattro studi di ottimizzazione topologica", en: "Four topology optimization studies" },
          paragraphs: {
            it: [
              "Il dominio di partenza è un blocco da cui sono state sottratte le zone che devono restare libere. In SolidWorks Simulation ho minimizzato la massa con un vincolo sulla tensione (90% della resistenza a rottura dell'ABS, 30 MPa), un piano di simmetria e un carico verticale di 13 N, arrotondato per eccesso rispetto ai 12,85 N nominali.",
              "I primi due studi hanno mostrato che la struttura tende a scaricare la flessione appoggiandosi alla piastra inferiore. Ho quindi aggiunto, e poi ampliato, una zona di appoggio in basso: la distribuzione di materiale si è separata in modo netto in due bracci superiori a trazione e due puntoni inferiori a compressione. Ho provato anche un caso con una forza orizzontale aggiuntiva di 4,7 N, poi scartato perché produceva un unico puntone inferiore a rischio di instabilità."
            ],
            en: [
              "The starting domain is a block with the areas that must stay free removed. In SolidWorks Simulation I minimized mass with a stress constraint (90% of the ABS ultimate strength, 30 MPa), a symmetry plane and a 13 N vertical load, rounded up from the nominal 12.85 N.",
              "The first two studies showed that the structure tends to relieve bending by leaning on the lower plate. I therefore added, and then enlarged, a support area at the bottom: material separated sharply into two upper arms in tension and two lower struts in compression. I also tried a case with an extra 4.7 N horizontal force, then discarded it because it produced a single lower strut at risk of buckling."
            ]
          },
          figures: [
            {
              src: "assets/img/hook/study1_opt.jpg",
              caption: {
                it: "Primo studio sul dominio iniziale: i percorsi di carico principali attorno ai fori delle viti.",
                en: "First study on the initial domain: main load paths around the screw holes."
              }
            },
            {
              src: "assets/img/hook/study4_opt.jpg",
              caption: {
                it: "Quarto studio: con la zona di appoggio ampliata compaiono due puntoni separati.",
                en: "Fourth study: with the enlarged support area two separate struts appear."
              }
            },
            {
              src: "assets/img/hook/mesh_overlay.jpg",
              caption: {
                it: "Risultato dell'ottimizzazione sovrapposto alla prima ricostruzione in Power Surfacing.",
                en: "Optimization result overlaid on the first Power Surfacing reconstruction."
              }
            }
          ]
        },
        {
          id: "verifica",
          title: { it: "Ricostruzione, verifica e stampa", en: "Reconstruction, check and printing" },
          paragraphs: {
            it: [
              "Ho ricalcato la forma ottimizzata in SolidWorks con Power Surfacing, chiudendo i puntoni su superfici piane di appoggio e raccordando le sedi del gancio per facilitare la stampa. La verifica statica dà una tensione massima di 2,0 MPa, più di 15 volte sotto la rottura dell'ABS.",
              "In Z-Suite (Zortrax M200 Plus, Z-ABS, layer da 0,20 mm) ho confrontato due orientamenti. Ho scelto la stampa appoggiata sulla faccia posteriore, con 2 perimetri e riempimento nullo: circa 5 g e 55 minuti. Così si riducono i supporti e gli strati non vengono caricati a taglio, il punto debole dei pezzi stampati."
            ],
            en: [
              "I traced the optimized shape in SolidWorks with Power Surfacing, ending the struts on flat support faces and filleting the hook seats to ease printing. The static check gives a peak stress of 2.0 MPa, more than 15 times below the ABS ultimate strength.",
              "In Z-Suite (Zortrax M200 Plus, Z-ABS, 0.20 mm layers) I compared two orientations. I chose printing on the rear face, with 2 perimeters and no infill: about 5 g and 55 minutes. This reduces supports and keeps the layers out of shear, the weak point of printed parts."
            ]
          },
          figures: [
            {
              src: "assets/img/gancio/fem_strain.jpg",
              caption: {
                it: "Verifica finale: tensione di Von Mises, massimo 2,0 MPa.",
                en: "Final check: Von Mises stress, 2.0 MPa maximum."
              }
            },
            {
              src: "assets/img/hook/strain_final.jpg",
              caption: {
                it: "Verifica finale: deformazione equivalente.",
                en: "Final check: equivalent strain."
              }
            },
            {
              src: "assets/img/gancio/slicing_3d.jpg",
              caption: {
                it: "Anteprima di stampa in Z-Suite, appoggiata sulla faccia posteriore.",
                en: "Print preview in Z-Suite, resting on the rear face."
              }
            },
            {
              src: "assets/img/hook/zsuite_section.jpg",
              caption: {
                it: "Sezione del percorso di stampa: pezzo cavo con 2 perimetri e nessun riempimento.",
                en: "Section of the toolpath: hollow part with 2 perimeters and no infill."
              }
            }
          ]
        }
      ]
    },

    /* 11. COMPLIANT MECHANISMS — HOWELL PRBM, FEM & RECURDYN (TAPAC 9 + 10) */
    {
      id: "meccanismi-flessibili",
      featured: false,
      year: "2024",
      category: "cad-mbd",
      origin: "academic",
      thumb: "assets/img/recurdyn/fullflex_model.jpg",
      thumbContain: true,
      reports: [
        {
          label: { it: "Relazione Howell PRBM & FEM (PDF)", en: "Howell PRBM & FEM Report (PDF · IT)" },
          file: "assets/reports/Relazione_TAPAC9_Meccanismi_Flessibili_PRBM.pdf"
        },
        {
          label: { it: "Relazione Flex-Multibody RecurDyn (PDF)", en: "RecurDyn Flex-Multibody Report (PDF · IT)" },
          file: "assets/reports/Relazione_TAPAC10_Flex_Multibody_RecurDyn.pdf"
        }
      ],
      domainLabel: { it: "CAD & Meccanismi · Compliant Mechanisms", en: "CAD & Mechanisms · Compliant Mechanisms" },
      title: {
        it: "Meccanismi flessibili: modello di Howell, FEM e RecurDyn a confronto",
        en: "Compliant mechanisms: Howell model, FEM and RecurDyn compared"
      },
      short: {
        it: "Lo stesso meccanismo cedevole studiato in tre modi: modello pseudo-rigido di Howell, FEM a elementi shell e simulazioni multibody flessibili in RecurDyn.",
        en: "The same compliant mechanism studied three ways: Howell's pseudo-rigid model, shell-element FEM and flexible multibody simulations in RecurDyn."
      },
      lead: {
        it: "Nei meccanismi flessibili il movimento nasce dalla deformazione delle aste, non da cerniere. Ho confrontato tre modi di simularli, dal più rapido al più completo: le traiettorie coincidono, ma stimare le tensioni con una formula semplificata le sovrastima fino a cinque volte.",
        en: "In compliant mechanisms motion comes from the bending of the links, not from hinges. I compared three ways to simulate them, from fastest to most complete: trajectories agree, but estimating stresses with a simplified formula overestimates them up to five times."
      },
      tags: ["RecurDyn", "SolidWorks", "MATLAB", "Howell PRBM"],
      kpis: [
        { val: { it: "3 metodi", en: "3 methods" }, lbl: { it: "Howell, FEM shell e RecurDyn sullo stesso meccanismo", en: "Howell, shell FEM and RecurDyn on the same mechanism" } },
        { val: "136 MPa", lbl: { it: "tensione massima reale, contro 322–728 MPa stimati a mano", en: "real peak stress, against 322–728 MPa estimated by hand" } },
        { val: { it: "48 travi", en: "48 beams" }, lbl: { it: "per discretizzare la lamina in Discrete-Flex", en: "to discretize the blade in Discrete-Flex" } }
      ],
      meta: {
        context: { it: "Corso di Tecniche Avanzate di Progettazione Assistita dal Calcolatore (TAPAC), esercitazioni 9 e 10", en: "Advanced Computer-Aided Design course (TAPAC), assignments 9 and 10" },
        period: { it: "2024", en: "2024" },
        partner: { it: "Università di Roma Tor Vergata", en: "University of Rome Tor Vergata" },
        role: { it: "Lavoro individuale: calcolo con il modello di Howell, modelli SolidWorks e RecurDyn, elaborazione in MATLAB", en: "Individual work: Howell model calculation, SolidWorks and RecurDyn models, MATLAB processing" }
      },
      sections: [
        {
          id: "howell",
          title: { it: "Modello di Howell contro FEM", en: "Howell model versus FEM" },
          paragraphs: {
            it: [
              "Il primo meccanismo è formato da un corpo rigido e da due aste flessibili in ABS, una incastrata da un lato e libera dall'altro, l'altra incastrata a entrambi gli estremi. Con le formule di Howell l'ho trasformato in un quadrilatero articolato equivalente, con cerniere e molle torsionali al posto delle zone che si flettono: 8,6 N·mm/grado sull'asta libera e 19,7 N·mm/grado su ciascuna cerniera dell'asta incastrata.",
              "Ho confrontato il modello multibody con molle (carico da 0 a 20 N in 10 s) con sei simulazioni FEM a elementi shell, da 2,5 a 20 N. La traiettoria del punto medio coincide bene fino a 20 N. L'angolo di rotazione mostra invece uno scarto ai carichi bassi, che si riduce a 20 N, dovuto alla cerniera del ramo sinistro che rilascia parte della curvatura dell'asta."
            ],
            en: [
              "The first mechanism consists of a rigid body and two flexible ABS links, one clamped at one end and free at the other, the other clamped at both ends. With Howell's formulas I turned it into an equivalent four-bar linkage, with hinges and torsional springs in place of the bending zones: 8.6 N·mm/degree on the free link and 19.7 N·mm/degree on each hinge of the clamped link.",
              "I compared the multibody model with springs (load from 0 to 20 N over 10 s) with six shell-element FE simulations, from 2.5 to 20 N. The midpoint trajectory agrees well up to 20 N. The rotation angle instead shows a gap at low loads, shrinking at 20 N, caused by the left-branch hinge releasing part of the link curvature."
            ]
          },
          figures: [
            {
              src: "assets/img/flex/howell_schema.png",
              caption: {
                it: "Schema del meccanismo flessibile studiato con il metodo di Howell.",
                en: "Layout of the compliant mechanism studied with Howell's method."
              }
            },
            {
              src: "assets/img/flex/prbm_cad.jpg",
              caption: {
                it: "Quadrilatero articolato equivalente, con tre cerniere elastiche.",
                en: "Equivalent four-bar linkage, with three elastic hinges."
              }
            },
            {
              src: "assets/img/flex/prbm_vs_fem_traj.png",
              caption: {
                it: "Traiettoria del punto medio: modello di Howell (blu) e FEM (arancione) coincidono fino a 20 N.",
                en: "Midpoint trajectory: Howell model (blue) and FEM (orange) agree up to 20 N."
              }
            },
            {
              src: "assets/img/flex/fem_5n_disp.jpg",
              caption: {
                it: "Deformata FEM sotto 5 N orizzontali.",
                en: "FE deformed shape under 5 N horizontal load."
              }
            }
          ]
        },
        {
          id: "recurdyn",
          title: { it: "Lamina flessibile in RecurDyn", en: "Flexible blade in RecurDyn" },
          paragraphs: {
            it: [
              "Il secondo meccanismo è un manovellismo con una lamina in acciaio per molle (EN 10270-1). In RecurDyn l'ho simulato in due modi: Discrete-Flex, con la lamina divisa in 48 travi collegate da molle, e Full-Flex, con la lamina modellata da una mesh shell. Due regimi di moto: quasi statico, un giro in 30 s, e una rampa di velocità da 10 a 50 °/s in 60 s.",
              "Traiettorie e coppie motrici dei due modelli sono praticamente sovrapposte, compresa l'inversione di segno della coppia quando l'energia elastica accumulata spinge il meccanismo. Sulle tensioni però emerge la differenza: il modello Full-Flex dà una tensione massima di 136 MPa, mentre la formula di flessione applicata alla coppia totale la stima in 322 e 728 MPa, perché include le forze d'inerzia e ignora il rilascio della cerniera."
            ],
            en: [
              "The second mechanism is a crank linkage with a spring-steel blade (EN 10270-1). In RecurDyn I simulated it two ways: Discrete-Flex, with the blade split into 48 beams joined by springs, and Full-Flex, with the blade modelled by a shell mesh. Two motion regimes: quasi-static, one turn in 30 s, and a speed ramp from 10 to 50 °/s over 60 s.",
              "Trajectories and driving torques of the two models practically overlap, including the torque sign reversal when stored elastic energy pushes the mechanism. Stresses however reveal the difference: the Full-Flex model gives a peak stress of 136 MPa, while the bending formula applied to the total torque estimates 322 and 728 MPa, because it includes inertia forces and ignores the hinge release."
            ]
          },
          figures: [
            {
              src: "assets/img/recurdyn/fullflex_model.jpg",
              caption: {
                it: "Modello Full-Flex in RecurDyn, con la lamina in acciaio meshata.",
                en: "Full-Flex model in RecurDyn, with the meshed steel blade."
              }
            },
            {
              src: "assets/img/flex/prbm_vs_fem_angle.png",
              caption: {
                it: "Angolo di rotazione del corpo rigido nel primo meccanismo: modello di Howell (blu) e FEM (arancione).",
                en: "Rotation angle of the rigid body in the first mechanism: Howell model (blue) and FEM (orange)."
              }
            },
            {
              src: "assets/img/recurdyn/trajectory_plot.png",
              caption: {
                it: "Traiettoria del baricentro della biella durante la rampa: Discrete-Flex e Full-Flex quasi coincidenti.",
                en: "Coupler centre-of-mass trajectory during the ramp: Discrete-Flex and Full-Flex almost coincide."
              }
            },
            {
              src: "assets/img/recurdyn/torque_plot.png",
              caption: {
                it: "Coppia motrice durante la rampa: contributo elastico periodico e componente inerziale crescente.",
                en: "Driving torque during the ramp: periodic elastic contribution and growing inertial component."
              }
            }
          ]
        }
      ]
    },

    /* 12. VORONOI STRUCTURAL TESSELLATION — TAPAC 4 (NEW!) */
    {
      id: "celle-voronoi",
      featured: false,
      year: "2024",
      category: "fem-opt",
      origin: "academic",
      thumb: "assets/img/voronoi/sud4.png",
      thumbContain: true,
      reports: [
        {
          label: { it: "Apri Relazione Tecnica (PDF)", en: "Open Technical Report (PDF · IT)" },
          file: "assets/reports/Relazione_TAPAC4_Celle_Voronoi.pdf"
        }
      ],
      domainLabel: { it: "Ottimizzazione & FEM · Design Generativo", en: "Optimization & FEM · Generative Design" },
      title: {
        it: "Strutture cellulari di Voronoi generate in MATLAB e modellate in SolidWorks",
        en: "Voronoi cellular structures generated in MATLAB and modelled in SolidWorks"
      },
      short: {
        it: "Script MATLAB che genera una tassellatura di Voronoi simmetrica e la porta in SolidWorks, usato per alleggerire in quattro tentativi una piastra di 900 × 900 mm.",
        en: "MATLAB script that generates a symmetric Voronoi tessellation and brings it into SolidWorks, used to lighten a 900 × 900 mm plate in four attempts."
      },
      lead: {
        it: "Una piastra quadrata va riempita con una struttura cellulare di Voronoi usando il minimo materiale. Ho scritto uno script MATLAB che genera la tassellatura e la trasferisce in SolidWorks, e ho cercato in quattro tentativi la disposizione dei punti che dà la struttura più leggera.",
        en: "A square plate has to be filled with a Voronoi cellular structure using as little material as possible. I wrote a MATLAB script that generates the tessellation and transfers it to SolidWorks, and in four attempts I looked for the point layout that gives the lightest structure."
      },
      tags: ["MATLAB", "SolidWorks"],
      kpis: [
        { val: { it: "4 tentativi", en: "4 attempts" }, lbl: { it: "per trovare la disposizione più leggera", en: "to find the lightest layout" } },
        { val: { it: "20 punti", en: "20 points" }, lbl: { it: "10 generati e 10 specchiati", en: "10 generated and 10 mirrored" } },
        { val: "≥ 50 mm", lbl: { it: "distanza minima tra i punti", en: "minimum distance between points" } }
      ],
      meta: {
        context: { it: "Corso di Tecniche Avanzate di Progettazione Assistita dal Calcolatore (TAPAC), esercitazione 4", en: "Advanced Computer-Aided Design course (TAPAC), assignment 4" },
        period: { it: "2024", en: "2024" },
        partner: { it: "Università di Roma Tor Vergata", en: "University of Rome Tor Vergata" },
        role: { it: "Lavoro individuale: script MATLAB, esportazione dei dati e modellazione in SolidWorks", en: "Individual work: MATLAB script, data export and SolidWorks modelling" }
      },
      sections: [
        {
          id: "iterazioni",
          title: { it: "Dove mettere i punti", en: "Where to place the points" },
          paragraphs: {
            it: [
              "Il dominio è un quadrato di 900 × 900 mm con un intaglio centrale, simmetrico rispetto alla linea orizzontale a 450 mm. Lo script MATLAB genera 10 punti nella metà superiore, li specchia nella metà inferiore, calcola la tassellatura di Voronoi ed esporta i segmenti in SolidWorks, dove il reticolo diventa un solido.",
              "Il peso della struttura dipende dalla lunghezza totale delle pareti, quindi dalla posizione dei punti, che devono restare ad almeno 50 mm l'uno dall'altro. Sono partito da punti equidistanti lungo la linea media, poi ho provato gruppi compatti. La soluzione più leggera, al quarto tentativo, raccoglie i punti in due gruppi vicini al lato destro: così i tre bordi esterni tagliano i lati dei poligoni e la lunghezza totale delle pareti si riduce."
            ],
            en: [
              "The domain is a 900 × 900 mm square with a central notch, symmetric about the horizontal line at 450 mm. The MATLAB script generates 10 points in the upper half, mirrors them into the lower half, computes the Voronoi tessellation and exports the segments to SolidWorks, where the lattice becomes a solid.",
              "The structure's weight depends on the total wall length, and therefore on where the points are, which must stay at least 50 mm apart. I started with evenly spaced points along the centre line, then tried compact groups. The lightest solution, at the fourth attempt, gathers the points into two groups near the right side: this way the three outer edges cut the polygon sides and total wall length drops."
            ]
          },
          figures: [
            {
              src: "assets/img/voronoi/sud1.png",
              caption: {
                it: "Primo tentativo: punti equidistanti lungo la linea media, per verificare il passaggio da MATLAB a SolidWorks.",
                en: "First attempt: evenly spaced points along the centre line, to check the MATLAB to SolidWorks transfer."
              }
            },
            {
              src: "assets/img/voronoi/sud2.png",
              caption: {
                it: "Secondo tentativo: gruppi simmetrici di 5 punti.",
                en: "Second attempt: symmetric groups of 5 points."
              }
            },
            {
              src: "assets/img/voronoi/sud3.png",
              caption: {
                it: "Terzo tentativo: punti concentrati al centro, più pesante del secondo.",
                en: "Third attempt: points packed in the centre, heavier than the second."
              }
            },
            {
              src: "assets/img/voronoi/sud4.png",
              caption: {
                it: "Quarto tentativo, il più leggero: due gruppi vicini ai bordi di destra.",
                en: "Fourth attempt, the lightest: two groups near the right edges."
              }
            }
          ]
        }
      ]
    },

    /* 13. POWER DRILL SUBD / NURBS POWER SURFACING — TAPAC 1 */
    {
      id: "trapano-subd",
      featured: false,
      year: "2024",
      category: "cad-mbd",
      origin: "academic",
      thumb: "assets/img/trapano/render_workshop.jpg",
      thumbContain: false,
      domainLabel: { it: "CAD & Meccanismi · Superfici SubD", en: "CAD & Mechanisms · Surface Modeling" },
      title: {
        it: "Trapano avvitatore modellato con superfici SubD",
        en: "Cordless drill modelled with SubD surfaces"
      },
      short: {
        it: "Scocca ergonomica modellata con superfici di suddivisione (SubD) e convertita in NURBS con Power Surfacing in SolidWorks, con mandrino e rendering.",
        en: "Ergonomic housing modelled with subdivision surfaces (SubD) and converted to NURBS with Power Surfacing in SolidWorks, with chuck and rendering."
      },
      lead: {
        it: "Un utensile portatile mette insieme forme morbide da impugnare e dettagli meccanici precisi. Ho modellato la scocca del trapano con superfici SubD, l'ho convertita in un solido NURBS per aggiungere feritoie, pulsanti e mandrino, e ho realizzato il rendering.",
        en: "A handheld tool combines soft shapes to grip with precise mechanical details. I modelled the drill housing with SubD surfaces, converted it to a NURBS solid to add vents, buttons and chuck, and produced the rendering."
      },
      tags: ["SolidWorks", "Power Surfacing", "SubD / NURBS"],
      kpis: [],
      meta: {
        context: { it: "Corso di Tecniche Avanzate di Progettazione Assistita dal Calcolatore (TAPAC), esercitazione 1", en: "Advanced Computer-Aided Design course (TAPAC), assignment 1" },
        period: { it: "2024", en: "2024" },
        partner: { it: "Università di Roma Tor Vergata", en: "University of Rome Tor Vergata" },
        role: { it: "Lavoro individuale: modellazione SubD, conversione NURBS, mandrino e rendering", en: "Individual work: SubD modelling, NURBS conversion, chuck and rendering" }
      },
      sections: [
        {
          id: "modellazione",
          title: { it: "Superfici libere e dettagli meccanici", en: "Freeform surfaces and mechanical details" },
          paragraphs: {
            it: [
              "Le superfici di un utensile da impugnare hanno doppia curvatura e sono difficili da definire con i soli schizzi. Accanto a queste servono però dettagli precisi: mandrino, grilletto, feritoie di ventilazione.",
              "Con il plug-in Power Surfacing in SolidWorks ho scolpito il corpo del trapano con una gabbia di suddivisione (SubD), che garantisce passaggi morbidi tra impugnatura, base della batteria e carter del motore. Poi ho convertito la scocca in superfici NURBS solide, su cui ho aggiunto con le normali funzioni parametriche feritoie, sedi dei pulsanti e attacco del mandrino. Infine ho realizzato il rendering con illuminazione HDRI."
            ],
            en: [
              "The surfaces of a handheld tool are doubly curved and hard to define with sketches alone. Alongside them, however, precise details are needed: chuck, trigger, cooling vents.",
              "With the Power Surfacing plug-in in SolidWorks I sculpted the drill body with a subdivision (SubD) cage, which ensures smooth transitions between grip, battery base and motor housing. I then converted the housing into solid NURBS surfaces, on which I added vents, button seats and chuck mount with standard parametric features. Finally I produced the rendering with HDRI lighting."
            ]
          },
          figures: [
            {
              src: "assets/img/trapano/render_workshop.jpg",
              cover: true,
              caption: {
                it: "Rendering finale su un banco da officina.",
                en: "Final render on a workshop bench."
              }
            },
            {
              src: "assets/img/drill/view_side.jpg",
              caption: {
                it: "Vista laterale: impugnatura, raccordi continui e mandrino.",
                en: "Side view: grip, continuous blends and chuck."
              }
            },
            {
              src: "assets/img/drill/view_front.jpg",
              caption: {
                it: "Vista frontale con mandrino e grilletto.",
                en: "Front view with chuck and trigger."
              }
            },
            {
              src: "assets/img/drill/view_top.jpg",
              caption: {
                it: "Vista dall'alto del carter con il selettore.",
                en: "Top view of the housing with the selector."
              }
            }
          ]
        }
      ]
    },

    /* 14. AIRLESS BASKETBALL — COMPUTATIONAL METAMATERIALS (PERSONAL) */
    {
      id: "airless-basketball",
      featured: false,
      year: "2025 – 2026",
      category: "maker-am",
      origin: "hobby",
      thumb: "assets/img/airless/ntop_ball.jpg",
      thumbContain: false,
      domainLabel: { it: "Design Computazionale & AM", en: "Computational Design & AM" },
      title: {
        it: "Pallone da basket senza aria, generato con Python e nTopology",
        en: "Airless basketball generated with Python and nTopology"
      },
      short: {
        it: "Pallone da basket stampabile in 3D in cui il rimbalzo viene da un reticolo polimerico invece che dall'aria: geometria generata in Python su un poliedro di Goldberg e modellata in nTopology.",
        en: "3D-printable basketball whose bounce comes from a polymer lattice instead of air: geometry generated in Python on a Goldberg polyhedron and modelled in nTopology."
      },
      lead: {
        it: "Un pallone senza camera d'aria deve rimbalzare come uno normale solo grazie alla forma del reticolo stampato. Dopo una prima versione in nTopology ho scritto un generatore in Python che costruisce un guscio geodetico doppio, senza giunzioni, pronto per la stampa in materiale flessibile.",
        en: "A ball without an inner tube must bounce like a normal one purely thanks to the shape of the printed lattice. After a first version in nTopology I wrote a Python generator that builds a seamless double geodesic shell, ready for printing in flexible material."
      },
      tags: ["Python", "nTopology", "MATLAB", "Trimesh / NumPy", "3D Printing (PEBA)"],
      kpis: [
        { val: { it: "Ø 236,7 mm", en: "Ø 236.7 mm" }, lbl: { it: "diametro regolamentare", en: "regulation diameter" } },
        { val: { it: "2 gusci", en: "2 shells" }, lbl: { it: "concentrici collegati da puntoni radiali", en: "concentric, joined by radial struts" } },
        { val: { it: "2 versioni", en: "2 versions" }, lbl: { it: "da spicchi in CAD a sfera geodetica continua", en: "from CAD panels to a continuous geodesic sphere" } }
      ],
      meta: {
        context: { it: "Progetto personale di design computazionale e stampa 3D", en: "Personal computational design and 3D printing project" },
        period: { it: "2025 – 2026", en: "2025 – 2026" },
        partner: { it: "Progetto individuale", en: "Independent personal project" },
        role: { it: "Ideazione, script MATLAB e Python, modello in nTopology e preparazione della stampa", en: "Concept, MATLAB and Python scripts, nTopology model and print preparation" }
      },
      sections: [
        {
          id: "problema",
          title: { it: "L'idea", en: "The idea" },
          paragraphs: {
            it: [
              "Il pallone deve avere peso, rigidezza e rimbalzo simili a quelli di un pallone gonfiato, uguali in ogni direzione, senza punti deboli sulle giunzioni tra gli spicchi.",
              "Nella prima versione ho mappato in nTopology una cella reticolare su spicchi disegnati in CAD. Il risultato funzionava, ma le giunzioni tra gli spicchi restavano visibili e il comportamento non era uniforme. Per questo nella seconda versione sono passato a una sfera geodetica generata interamente da codice."
            ],
            en: [
              "The ball must have weight, stiffness and bounce similar to an inflated ball, equal in every direction, with no weak spots at the panel seams.",
              "In the first version I mapped a lattice cell in nTopology onto panels drawn in CAD. It worked, but the seams between panels stayed visible and the behaviour was not uniform. That is why in the second version I moved to a geodesic sphere generated entirely by code."
            ]
          },
          figures: [
            {
              src: "assets/img/airless/cad_cell_map.jpg",
              caption: {
                it: "Prima versione in nTopology: la cella mappata sullo spicchio sferico.",
                en: "First version in nTopology: the cell mapped onto the spherical panel."
              }
            },
            {
              src: "assets/img/airless/cell_screen.jpg",
              caption: {
                it: "La cella parametrica, con spessore delle aste regolabile.",
                en: "The parametric cell, with adjustable strut thickness."
              }
            }
          ]
        },
        {
          id: "metodologia",
          title: { it: "Il generatore in Python", en: "The Python generator" },
          paragraphs: {
            it: [
              "Dopo un primo calcolo in MATLAB delle aree di esagoni e pentagoni, ho scritto uno script Python (trimesh e NumPy) che parte da una icosfera di ordine 4 e ne ricava il poliedro di Goldberg duale su due gusci concentrici, con raggi di 118,35 e 110,35 mm, collegati da puntoni radiali. Lo script esporta i segmenti in sei file CSV che nTopology trasforma in un reticolo solido.",
              "Per regolare la rigidezza senza chiudere tutti i fori, alcune celle esagonali ricevono una membrana sul guscio esterno e le altre sul guscio interno, mentre i 12 pentagoni restano aperti. Le celle con membrana esterna sono scelte in modo simmetrico e mai adiacenti tra loro. Lo script controlla anche che ogni mesh esportata sia chiusa, condizione necessaria per la stampa."
            ],
            en: [
              "After a first MATLAB calculation of hexagon and pentagon areas, I wrote a Python script (trimesh and NumPy) that starts from an order-4 icosphere and derives the dual Goldberg polyhedron on two concentric shells, with radii of 118.35 and 110.35 mm, joined by radial struts. The script exports the segments to six CSV files that nTopology turns into a solid lattice.",
              "To tune stiffness without closing every hole, some hexagonal cells get a membrane on the outer shell and the others on the inner shell, while the 12 pentagons stay open. Cells with an outer membrane are chosen symmetrically and never adjacent to each other. The script also checks that every exported mesh is closed, which printing requires."
            ]
          },
          figures: [
            {
              src: "assets/img/airless/ntop_ball.jpg",
              caption: {
                it: "Il pallone completo in nTopology.",
                en: "The complete ball in nTopology."
              }
            },
            {
              src: "assets/img/airless/adaptive_lattice.jpg",
              caption: {
                it: "Dettaglio del reticolo, con raccordi sui nodi per ridurre le concentrazioni di tensione.",
                en: "Lattice detail, with node blends to reduce stress concentrations."
              }
            },
            {
              src: "assets/img/airless/ntop_union.jpg",
              caption: {
                it: "Il modello implicito in nTopology prima dell'esportazione della mesh.",
                en: "The implicit model in nTopology before mesh export."
              }
            }
          ]
        }
      ]
    },

    /* 15. MODULAR 2.1/2.0 BLUETOOTH HI-FI SPEAKER (PERSONAL) */
    {
      id: "cassa-bluetooth",
      featured: false,
      year: "2026",
      category: "maker-am",
      origin: "hobby",
      thumb: "assets/img/speaker/full_21.jpg",
      thumbContain: false,
      reports: [
        {
          label: { it: "Apri Articolo Tecnico (PDF)", en: "Open Technical Article (PDF · IT)" },
          file: "assets/reports/Articolo_Cassa_Bluetooth_Bass_Reflex.pdf"
        }
      ],
      domainLabel: { it: "Progettazione 3D, Acustica & DSP", en: "3D Design, Acoustics & DSP" },
      title: {
        it: "Cassa Bluetooth modulare stampata in 3D",
        en: "Modular 3D-printed Bluetooth speaker"
      },
      short: {
        it: "Diffusore portatile a quattro moduli che passa da 2.1 a 2.0 in pochi secondi, stampato in PETG-CF e resina, con crossover digitale programmato sul DSP.",
        en: "Portable four-module speaker that switches from 2.1 to 2.0 in seconds, printed in PETG-CF and resin, with a digital crossover programmed on the DSP."
      },
      lead: {
        it: "Volevo una cassa portatile con altoparlanti hi-fi veri e un subwoofer bass reflex, ma che diventasse compatta per il trasporto. L'ho progettata in Fusion 360 come quattro moduli a incastro, stampati in 3D, e ho programmato il crossover sul DSP della scheda amplificatore.",
        en: "I wanted a portable speaker with real hi-fi drivers and a bass-reflex subwoofer that could still become compact for travel. I designed it in Fusion 360 as four interlocking 3D-printed modules and programmed the crossover on the amplifier board's DSP."
      },
      tags: ["Fusion 360", "PETG-CF (FDM)", "SLA Resin", "DSP ADAU1701", "SigmaStudio"],
      kpis: [
        { val: "2.1 ↔ 2.0", lbl: { it: "togliendo il modulo subwoofer", en: "by removing the subwoofer module" } },
        { val: { it: "4 moduli", en: "4 modules" }, lbl: { it: "a slitta, con i contatti elettrici integrati", en: "sliding, with built-in electrical contacts" } },
        { val: { it: "70 revisioni", en: "70 revisions" }, lbl: { it: "del modello in Fusion 360", en: "of the Fusion 360 model" } }
      ],
      meta: {
        context: { it: "Progetto personale di meccanica, acustica ed elettronica", en: "Personal mechanics, acoustics and electronics project" },
        period: { it: "2026", en: "2026" },
        partner: { it: "Progetto personale", en: "Personal project" },
        role: { it: "Progettazione CAD, stampa FDM e SLA, assemblaggio, cablaggio delle batterie e programmazione del DSP", en: "CAD design, FDM and SLA printing, assembly, battery wiring and DSP programming" }
      },
      sections: [
        {
          id: "architettura",
          title: { it: "Quattro moduli, due configurazioni", en: "Four modules, two configurations" },
          paragraphs: {
            it: [
              "Le casse Bluetooth commerciali sacrificano spesso altoparlanti e volume acustico per stare in uno zaino. Qui ho cercato di avere entrambe le cose rendendo il sistema modulare.",
              "Ci sono quattro moduli che si agganciano con guide a slitta, viti di fermo e connettori ad alta corrente integrati nelle pareti, senza cavi esterni: in alto amplificatore, DSP e batterie; ai lati due satelliti a cassa chiusa; in basso il subwoofer bass reflex. Togliendo il subwoofer, i satelliti si agganciano direttamente al modulo centrale e la cassa diventa un 2.0 compatto."
            ],
            en: [
              "Commercial Bluetooth speakers often sacrifice drivers and acoustic volume to fit in a backpack. Here I tried to have both by making the system modular.",
              "Four modules lock together with sliding rails, retaining screws and high-current connectors built into the walls, with no external cables: amplifier, DSP and batteries on top; two closed-box satellites at the sides; the bass-reflex subwoofer at the bottom. Removing the subwoofer, the satellites lock straight onto the central module and the speaker becomes a compact 2.0."
            ]
          },
          figures: [
            {
              src: "assets/img/speaker/full_21.jpg",
              cover: true,
              caption: {
                it: "Configurazione 2.1 completa, con il subwoofer in basso.",
                en: "Full 2.1 configuration, with the subwoofer at the bottom."
              }
            },
            {
              src: "assets/img/speaker/portable_20.jpg",
              cover: true,
              caption: {
                it: "Configurazione 2.0 da trasporto: i satelliti agganciati al modulo centrale.",
                en: "Portable 2.0 configuration: the satellites locked onto the central module."
              }
            }
          ]
        },
        {
          id: "materiali",
          title: { it: "Materiali e tenuta d'aria", en: "Materials and airtightness" },
          paragraphs: {
            it: [
              "Le pareti di plastica tendono a vibrare e colorare il suono. Per questo la struttura ha nervature interne ed è stampata in FDM in PETG caricato con fibra di carbonio, più rigido del PETG normale.",
              "Il condotto bass reflex, curvo a 90° e svasato, è stampato in resina SLA per avere pareti interne lisce e ridurre il rumore dell'aria. Ogni modulo è diviso in quattro parti incollate con epossidica bicomponente: le giunzioni a labirinto hanno piccole camere che raccolgono la colla in eccesso e garantiscono la tenuta d'aria. I volumi sono poi riempiti con lana di poliestere."
            ],
            en: [
              "Plastic walls tend to vibrate and colour the sound. That is why the structure has internal ribs and is FDM-printed in carbon-fibre-filled PETG, stiffer than plain PETG.",
              "The bass-reflex port, curved at 90° and flared, is printed in SLA resin for smooth inner walls and less air noise. Each module is split into four parts bonded with two-part epoxy: the labyrinth joints have small pockets that collect excess glue and keep the volume airtight. The chambers are then filled with polyester wool."
            ]
          },
          figures: [
            {
              src: "assets/img/speaker/cad_section.jpg",
              caption: {
                it: "Sezione del modello: vano elettronica in alto, condotto reflex curvo e volumi acustici separati.",
                en: "Model section: electronics bay on top, curved reflex port and separate acoustic volumes."
              }
            },
            {
              src: "assets/img/speaker/cad_labyrinth.jpg",
              caption: {
                it: "Nervature interne, sedi dei connettori e giunzioni a labirinto per l'incollaggio.",
                en: "Internal ribs, connector seats and labyrinth joints for bonding."
              }
            },
            {
              src: "assets/img/speaker/cad_cutaway1.jpg",
              caption: {
                it: "Disposizione interna dei volumi acustici e del condotto reflex.",
                en: "Internal layout of the acoustic volumes and the reflex port."
              }
            },
            {
              src: "assets/img/speaker/assembly_drivers.jpg",
              cover: true,
              caption: {
                it: "Assemblaggio: altoparlante da 3\", subwoofer da 6,5\" e condotto in resina.",
                en: "Assembly: 3\" driver, 6.5\" subwoofer and resin port."
              }
            }
          ]
        },
        {
          id: "elettronica",
          title: { it: "Altoparlanti, amplificatore e DSP", en: "Drivers, amplifier and DSP" },
          paragraphs: {
            it: [
              "Due altoparlanti a larga banda LaVoce da 3\" e un subwoofer da 6,5\" sono pilotati da una scheda amplificatrice 2.1 in classe D con Bluetooth, alimentata da un pacco di batterie al litio 7S con BMS.",
              "Con SigmaStudio ho programmato il DSP ADAU1701 della scheda: crossover attivo tra satelliti e subwoofer, somma dei canali sinistro e destro per il subwoofer ed equalizzazione regolata sulla risposta della cassa."
            ],
            en: [
              "Two 3\" LaVoce full-range drivers and a 6.5\" subwoofer are driven by a class-D 2.1 amplifier board with Bluetooth, powered by a 7S lithium battery pack with BMS.",
              "In SigmaStudio I programmed the board's ADAU1701 DSP: active crossover between satellites and subwoofer, left and right summing for the subwoofer, and equalization tuned to the enclosure response."
            ]
          }
        }
      ]
    },

    /* 16. REAL-TIME NEURAL VOICE CHANGER ON ARDUINO UNO Q (PERSONAL — ZERO GENERATED IMAGES) */
    {
      id: "voice-changer-unoq",
      featured: false,
      year: "2026",
      category: "maker-am",
      origin: "hobby",
      thumb: null,
      thumbKicker: "ARDUINO UNO Q · ONNX INT8 · TCP",
      thumbTitle: {
        it: "Neural Voice Changer Real-Time",
        en: "Real-Time Neural Voice Changer"
      },
      domainLabel: { it: "Embedded & Edge AI", en: "Embedded & Edge AI" },
      title: {
        it: "Modificatore di voce neurale in tempo reale su Arduino UNO Q",
        en: "Real-time neural voice changer on Arduino UNO Q"
      },
      short: {
        it: "Una rete neurale di conversione vocale eseguita su Arduino UNO Q, con streaming audio dal PC e un'interfaccia in Python per regolare tutto dal vivo.",
        en: "A neural voice conversion network running on Arduino UNO Q, with audio streamed from the PC and a Python interface to adjust everything live."
      },
      lead: {
        it: "Ho portato un modello di conversione vocale (Beatrice v2, quantizzato in INT8) su una scheda Arduino UNO Q, per trasformare la voce dal vivo con modelli in italiano e in inglese. Il PC invia l'audio del microfono alla scheda e riproduce la voce convertita.",
        en: "I brought a voice conversion model (Beatrice v2, quantized to INT8) onto an Arduino UNO Q board, to transform the voice live with Italian and English models. The PC sends microphone audio to the board and plays back the converted voice."
      },
      tags: ["Arduino UNO Q", "Python", "ONNX INT8", "TCP Audio", "NumPy / Tkinter"],
      kpis: [
        { val: { it: "2 modelli", en: "2 models" }, lbl: { it: "italiano e inglese, commutabili dal vivo", en: "Italian and English, switchable live" } },
        { val: "16 → 24 kHz", lbl: { it: "audio in ingresso e in uscita", en: "input and output audio" } },
        { val: "INT8", lbl: { it: "modello quantizzato eseguito sulla scheda", en: "quantized model running on the board" } }
      ],
      meta: {
        context: { it: "Progetto personale di sistemi embedded e audio", en: "Personal embedded systems and audio project" },
        period: { it: "2026", en: "2026" },
        partner: { it: "Progetto individuale", en: "Independent personal project" },
        role: { it: "Preparazione dei modelli, streaming audio, gestione remota della scheda e interfaccia Python", en: "Model preparation, audio streaming, remote board management and Python interface" }
      },
      sections: [
        {
          id: "architettura",
          title: { it: "Come funziona", en: "How it works" },
          paragraphs: {
            it: [
              "Sulla scheda gira il modello di conversione vocale. Ho usato due modelli: uno addestrato sulla voce italiana di Darth Vader e uno sulla voce originale inglese.",
              "Sul PC un'applicazione Python con interfaccia Tkinter avvia da remoto il server sulla scheda via SSH, apre una connessione TCP a bassa latenza, invia l'audio del microfono a 16 kHz in piccoli blocchi e riproduce la voce convertita, che torna a 24 kHz."
            ],
            en: [
              "The voice conversion model runs on the board. I used two models: one trained on Darth Vader's Italian voice and one on the original English voice.",
              "On the PC a Python application with a Tkinter interface starts the server on the board remotely over SSH, opens a low-latency TCP connection, sends microphone audio at 16 kHz in small blocks and plays back the converted voice, which returns at 24 kHz."
            ]
          }
        },
        {
          id: "funzionalita",
          title: { it: "Controlli dal vivo", en: "Live controls" },
          bullets: {
            it: [
              "Cambio del modello vocale e del tono (da −8 a +2 semitoni) senza fermare l'applicazione.",
              "Guadagno del microfono, indicatore di livello in dB e misura del tempo di andata e ritorno dell'audio.",
              "Limitatore morbido che permette di amplificare fino a 6 volte senza distorsione.",
              "Registrazione contemporanea della voce originale e di quella convertita, per confrontarle."
            ],
            en: [
              "Switching voice model and pitch (from −8 to +2 semitones) without stopping the application.",
              "Microphone gain, level meter in dB and round-trip audio time measurement.",
              "Soft limiter allowing up to 6× gain without distortion.",
              "Simultaneous recording of the original and converted voice, to compare them."
            ]
          }
        }
      ]
    }
  ]
};
