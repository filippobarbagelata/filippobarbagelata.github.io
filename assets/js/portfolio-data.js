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
        contactTitle: "Parliamone",
        contactLead: "Interessato a ruoli R&D / simulazione meccanica, progetti di ottimizzazione o opportunità di dottorato in Italia e all'estero.",
        contactAvailability: "Disponibile per opportunità in Italia e all'estero · Appartenente alle Categorie Protette (ex L. 68/99)",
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
        contactTitle: "Let's talk",
        contactLead: "Open to mechanical R&D, structural/thermal simulation roles, and PhD research opportunities in Italy and abroad.",
        contactAvailability: "Open to engineering R&D roles and PhD positions in Italy and abroad",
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
        it: "Tesi Magistrale — Ottimizzazione termo-strutturale di PFC per reattori Tokamak con metamateriali spinodali",
        en: "Master's Thesis — Thermo-Structural Optimization of Tokamak PFCs with Spinodal Metamaterials"
      },
      short: {
        it: "Tesi di Laurea Magistrale in Ingegneria Meccanica (110/110 e lode): pipeline multi-software automatica per minimizzare la conduttività termica di celle spinodali in tungsteno e verifica strutturale completa secondo normativa ITER SDC-IC.",
        en: "Master's Thesis in Mechanical Engineering (110/110 summa cum laude): automated multi-software pipeline to minimize thermal conductivity of tungsten spinodal cells, followed by full-detail ITER SDC-IC structural verification."
      },
      tags: ["nTopology", "ANSYS APDL", "modeFRONTIER", "MATLAB", "Python"],
      kpis: [
        { val: "−29% ÷ −84%", lbl: { it: "Riduzione conduttività ky vs cella di Kelvin (ρrel 0,3–0,7)", en: "Lower thermal conductivity ky vs. Kelvin cell (ρrel 0.3–0.7)" } },
        { val: { it: "11,3–45,3", en: "11.3–45.3" }, lbl: { it: "Range ky [W/m·K] modulabile a ρrel = 0,5 via anisotropia", en: "Tunable ky [W/m·K] range at ρrel = 0.5 via anisotropy" } },
        { val: "K1, K2, K3 < 1", lbl: { it: "Verifiche ITER SDC-IC superate (spinodale 5 mm, ρrel 0,5)", en: "ITER SDC-IC structural checks passed (5 mm spinodal, ρrel 0.5)" } },
        { val: { it: "5 software", en: "5 tools" }, lbl: { it: "Workflow accoppiato MATLAB · nTop · Python · ANSYS · modeFRONTIER", en: "Coupled MATLAB · nTop · Python · ANSYS · modeFRONTIER loop" } }
      ],
      meta: {
        context: { it: "Tesi di Laurea Magistrale in Ingegneria Meccanica (Costruzione di Macchine)", en: "MSc Thesis in Mechanical Engineering (Machine Design)" },
        period: { it: "2025 – Marzo 2026", en: "2025 – March 2026" },
        partner: { it: "Rel. Ing. Valerio Belardi · Correl. Ing. Barbara Mandolesi, Prof. Francesco Vivio (Tor Vergata)", en: "Sup. Eng. Valerio Belardi · Co-sup. Eng. Barbara Mandolesi, Prof. Francesco Vivio (Tor Vergata)" },
        role: { it: "Sviluppo completo: codice Cahn-Hilliard, omogenizzazione nTop, integrazione Python/APDL, ottimizzazione e FEM di dettaglio", en: "End-to-end work: Cahn-Hilliard generation, nTop homogenization, Python/APDL bridge, optimization & full-detail FEA" }
      },
      sections: [
        {
          id: "problema",
          title: { it: "Contesto e sfida ingegneristica", en: "Context & Engineering Challenge" },
          paragraphs: {
            it: [
              "Nei reattori a fusione nucleare a confinamento magnetico di tipo Tokamak (come ITER ed EU-DEMO), i Plasma Facing Components (PFC) e in particolare i limiter sacrificali devono proteggere il sottostrato raffreddato ad acqua in lega di rame (CuCrZr) dai flussi termici estremi generati dal plasma e dai transitori magnetici.",
              "L'impiego di uno strato intermedio in tungsteno poroso/lattiginoso (realizzabile mediante LPBF) tra l'armatura in tungsteno pieno e il dissipatore in CuCrZr consente di modulare la trasmissione del calore verso il canale di raffreddamento. L'obiettivo della tesi è stato valutare e ottimizzare metamateriali a topologia spinodale rispetto alla più studiata cella di Kelvin, verificandone l'effettiva compatibilità strutturale secondo i criteri nucleari ITER SDC-IC."
            ],
            en: [
              "In magnetic-confinement Tokamak fusion reactors (such as ITER and EU-DEMO), Plasma Facing Components (PFCs) — particularly sacrificial limiters — must shield the water-cooled CuCrZr heatsink from extreme plasma heat fluxes and transient events.",
              "Inserting a porous tungsten lattice interlayer (manufacturable via LPBF) between the dense tungsten armour and the CuCrZr cooling block acts as a tailored thermal barrier. This thesis investigated and optimized spinodal-topology metamaterials against a benchmark Kelvin lattice, validating full-component structural integrity against the ITER SDC-IC design code."
            ]
          },
          figures: [
            {
              src: "assets/img/tesi/pfc_schema.png",
              caption: {
                it: "Architettura stratificata del modulo PFC analizzato: armatura in tungsteno pieno (Dense W), strato isolante poroso (Porous W) e blocco dissipatore in CuCrZr con canale di raffreddamento Ø12 mm.",
                en: "Layered architecture of the analyzed PFC module: dense tungsten armour, porous tungsten metamaterial interlayer, and CuCrZr heatsink with Ø12 mm cooling channel."
              }
            }
          ]
        },
        {
          id: "metodologia",
          title: { it: "Pipeline multi-software di ottimizzazione", en: "Automated Multi-Software Optimization Pipeline" },
          paragraphs: {
            it: [
              "Per esplorare sistematicamente lo spazio di design a parità di densità relativa (ρrel ∈ [0,3; 0,7]), è stato costruito un flusso completamente automatizzato orchestrato in modeFRONTIER:",
              "La cella spinodale viene generata in MATLAB risolvendo numericamente l'equazione adimensionale di Cahn-Hilliard governata dai parametri (α, βx, βy, βz), che controllano l'anisotropia geometrica. La geometria viene poi importata in nTopology dove un Custom Block esegue l'omogenizzazione termica ortotropa al variare della temperatura. Uno script Python estrae il tensore di conduttività omogenizzata e genera automaticamente i comandi APDL per lanciare le analisi termiche su ANSYS Workbench. Lo stesso schema di ottimizzazione è stato replicato per una cella parametrica di Kelvin modellata in SolidWorks come riferimento."
            ],
            en: [
              "To systematically explore the design space across relative densities ρrel ∈ [0.3, 0.7], a fully automated optimization workflow was built and orchestrated in modeFRONTIER:",
              "Spinodal cells are generated in MATLAB by numerically solving the dimensionless Cahn-Hilliard equation parameterized by (α, βx, βy, βz) to control structural anisotropy. Each cell enters an nTopology Custom Block that computes temperature-dependent orthotropic thermal homogenization. A Python bridge parses the homogenized tensor and injects APDL material commands into ANSYS Workbench for thermal simulation. An equivalent workflow was implemented for a parametric SolidWorks Kelvin cell benchmark."
            ]
          },
          bullets: {
            it: [
              "Omogenizzazione termica validata confrontando il modello continuo equivalente con geometrie di pieno dettaglio in nTopology.",
              "Generazione della mesh di volume del PFC completo direttamente in nTopology con controllo basato su campo scalare dell'edge length.",
              "Separazione automatica dei materiali (Tungsteno / CuCrZr) sulla mesh importata in ANSYS tramite script APDL basato sulle coordinate di interfaccia."
            ],
            en: [
              "Thermal homogenization verified against full-detail 3D explicit lattice simulations inside nTopology.",
              "Full-detail PFC volume meshing built natively in nTopology using scalar-field edge-length refinement.",
              "Automated material assignment (Tungsten vs. CuCrZr) on the unified volume mesh in ANSYS via coordinate-based APDL scripting."
            ]
          },
          figures: [
            {
              src: "assets/img/tesi/ntop_homog.jpg",
              caption: {
                it: "Workflow di omogenizzazione termica su cella spinodale in nTopology: mesh di volume, calcolo dei tensori ortotropi Kxx, Kyy, Kzz ed esportazione tabellare dipendente dalla temperatura.",
                en: "Thermal homogenization workflow of a spinodal unit cell in nTopology: volume meshing, orthotropic conductivity extraction (Kxx, Kyy, Kzz), and temperature-dependent table export."
              }
            },
            {
              src: "assets/img/tesi/modefrontier_history.png",
              caption: {
                it: "Storia delle 250 iterazioni in modeFRONTIER: convergenza di conduttività termica ky, densità relativa, anisotropia e parametri geometrici.",
                en: "Optimization history over 250 modeFRONTIER iterations tracking thermal conductivity ky, relative density, anisotropy, and geometric variables."
              }
            }
          ]
        },
        {
          id: "risultati",
          title: { it: "Risultati termici e verifiche ITER SDC-IC", en: "Thermal Performance & ITER SDC-IC Structural Verification" },
          paragraphs: {
            it: [
              "Su tutto l'intervallo di densità relativa indagato [0,3–0,7], le celle spinodali ottimizzate hanno ottenuto conduttività termiche nella direzione del flusso termico (ky) inferiori del 29,4% fino all'84,2% rispetto alla cella di Kelvin ottimizzata. Inoltre, a parità di densità relativa ρrel = 0,5, la topologia spinodale consente di modulare ky nell'ampio intervallo [11,3 – 45,3] W/(m·K), superando il rigido legame tra densità e conduttività tipico della cella di Kelvin (40,5 W/(m·K)).",
              "Le simulazioni termo-strutturali di pieno dettaglio (carico primario: pressione interna refrigerante 5 MPa; carico secondario: espansione termica differenziale) con linearizzazione degli stress lungo 5 path di ispezione hanno mostrato che spessori isolanti ≥ 6 mm amplificano le tensioni secondarie (K3 > 1) a causa del forte gradiente tra tungsteno e CuCrZr. Riducendo lo spessore dello strato spinodale a 5 mm (ρrel = 0,5), tutti i coefficienti ITER SDC-IC rientrano nei limiti di sicurezza (K1 ≤ 0,130, K2 ≤ 0,105, K3 ≤ 0,965 < 1), proteggendo il CuCrZr meglio della soluzione di riferimento e senza i legamenti ultra-sottili (< 100 μm) critici per la stampa LPBF riscontrati nella cella di Kelvin."
            ],
            en: [
              "Across the entire relative density range [0.3–0.7], optimized spinodal cells achieved 29.4% to 84.2% lower through-thickness thermal conductivity (ky) than optimized Kelvin lattices. At fixed ρrel = 0.5, the spinodal parameterization tunes ky across [11.3 – 45.3] W/(m·K), overcoming the tight density-conductivity coupling of Kelvin cells (40.5 W/(m·K)).",
              "Full-detail coupled thermo-structural FEA (primary load: 5 MPa internal coolant pressure; secondary load: thermal expansion mismatch) with stress linearization along 5 inspection paths showed that overly thick insulating layers (≥ 6 mm) trigger secondary stress exceedance (K3 > 1). With a 5 mm spinodal layer (ρrel = 0.5), all ITER SDC-IC ratios satisfy the code limits (K1 ≤ 0.130, K2 ≤ 0.105, K3 ≤ 0.965 < 1), achieving stronger thermal shielding of the CuCrZr substrate while avoiding the sub-100 μm high-stress ligaments observed in optimized Kelvin cells."
            ]
          },
          figures: [
            {
              src: "assets/img/tesi/conductivity_plot.png",
              caption: {
                it: "Confronto della conduttività termica adimensionalizzata lungo la direzione del flusso termico al variare della densità relativa: la cella spinodale domina la cella di Kelvin sull'intero dominio.",
                en: "Normalized through-thickness thermal conductivity vs. relative density: spinodal metamaterials outperform Kelvin cells across the entire range."
              }
            },
            {
              src: "assets/img/tesi/spinodale_thermal.png",
              caption: {
                it: "Mappa di temperatura stazionaria sul modello PFC in pieno dettaglio con strato spinodale ottimizzato da 5 mm (ρrel = 0,5): conforme ai criteri primari e secondari ITER SDC-IC.",
                en: "Steady-state temperature distribution on the full-detail PFC model with 5 mm optimized spinodal interlayer (ρrel = 0.5), passing all ITER SDC-IC primary & secondary stress checks."
              }
            },
            {
              src: "assets/img/tesi/spinodale_cell.png",
              caption: {
                it: "Vista 3D di una cella spinodale ottimizzata (ρrel = 0,5): distribuzione anisotropa dei vuoti progettata per ostacolare la conduzione lungo l'asse del flusso termico.",
                en: "3D view of an optimized spinodal unit cell (ρrel = 0.5) showing anisotropic void architecture tailored to impede through-thickness heat conduction."
              }
            }
          ]
        },
        {
          id: "lezioni",
          title: { it: "Competenze e valore del lavoro", en: "Key Takeaways & Engineering Value" },
          paragraphs: {
            it: [
              "Il lavoro ha dimostrato come accoppiare modellazione implicita, calcolo scientifico e ottimizzazione automatizzata per affrontare problemi multifisici estremi, tenendo sempre insieme prestazioni numeriche, criteri normativi reali (ITER SDC-IC) e vincoli tecnologici della manifattura additiva LPBF su tungsteno puro."
            ],
            en: [
              "This project proved how implicit geometry, scientific computing, and automated optimization can be coupled to solve extreme multiphysics problems while balancing numerical performance, nuclear structural codes (ITER SDC-IC), and LPBF manufacturability constraints for pure tungsten."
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
        it: "Dimensionamento e ottimizzazione di una turbina radiale criogenica a elio (con OMIQ srl)",
        en: "Cryogenic Radial Helium Turbine Sizing & Tip-Loss Optimization (with OMIQ srl)"
      },
      short: {
        it: "Progettazione 1D in MATLAB e ottimizzazione CFD 3D (CFturbo, ANSYS CFX, Simerics MP+) di un turboespansore a 150.000 rpm per la liquefazione domestica di idrogeno, con geometria blade-tip anti-leakage.",
        en: "1D MATLAB sizing and 3D real-gas CFD optimization (CFturbo, ANSYS CFX, Simerics MP+) of a 150,000 rpm helium turboexpander for hydrogen liquefaction, featuring anti-leakage blade tip winglets."
      },
      tags: ["MATLAB", "CFturbo", "ANSYS CFX", "Simerics MP+", "Fusion 360"],
      kpis: [
        { val: { it: "150 000 rpm", en: "150,000 rpm" }, lbl: { it: "Velocità di rotazione (ωs = 0,618 su Baljé)", en: "Rotational speed (Baljé ωs = 0.618)" } },
        { val: { it: "91,01%", en: "91.01%" }, lbl: { it: "Efficienza isentropica ηTT,is (CFD ottimizzata)", en: "Peak total-to-total isentropic efficiency ηTT,is" } },
        { val: { it: "−1,4%", en: "−1.4%" }, lbl: { it: "Riduzione Pressure Loss Coefficient (blade tip)", en: "Total pressure loss coefficient reduction (tip mod)" } },
        { val: { it: "79,4 K", en: "79.4 K" }, lbl: { it: "Temperatura ingresso elio criogenico (8 bar)", en: "Cryogenic helium inlet temperature (8 bar)" } }
      ],
      meta: {
        context: { it: "Progetto Fluid Machinery Design & Modeling in collaborazione con OMIQ srl", en: "Fluid Machinery Design & Modeling Project with OMIQ srl" },
        period: { it: "Giugno 2025", en: "June 2025" },
        partner: { it: "Collaborazione industriale con OMIQ srl · Team di 3 ingegneri (Tor Vergata)", en: "Industrial collaboration with OMIQ srl · 3-engineer team (Tor Vergata)" },
        role: { it: "Codice 1D MATLAB, generazione CFturbo, modifica parametrica blade-tip in Fusion 360 e campagne CFD ANSYS CFX / Simerics MP+", en: "1D MATLAB sizing code, CFturbo geometry, parametric Fusion 360 tip modification, and ANSYS CFX / Simerics MP+ CFD campaigns" }
      },
      sections: [
        {
          id: "problema",
          title: { it: "Il problema: efficienza nei cicli di liquefazione H₂", en: "The Problem: Efficiency in H₂ Liquefaction Cycles" },
          paragraphs: {
            it: [
              "La liquefazione dell'idrogeno è energeticamente onerosa (fino a 13,8 kWh/kg LH₂). Nei cicli criogenici domestici senza azoto liquido esterno (100 L/h), il turboespansore a elio è un componente chiave e le perdite per trafilamento tra apice palare e cassa (tip leakage) pesano per circa il 40% delle perdite energetiche totali nelle turbine radiali centripete.",
              "Il progetto, condotto in collaborazione con OMIQ srl, si è focalizzato sul primo dei due stadi di espansione in serie (Tin = 79,4 K, pin = 0,80 MPa, pout = 0,46 MPa, ṁ = 0,127 kg/s), confrontando approcci di dimensionamento e introducendo una modifica geometrica dell'apice palare per sopprimere il flusso di leakage."
            ],
            en: [
              "Hydrogen liquefaction is energy-intensive (up to 13.8 kWh/kg LH₂). In small-scale domestic cycles without external liquid nitrogen (100 L/h), the helium turboexpander is critical, and rotor tip-clearance leakage accounts for roughly 40% of total expansion losses in centripetal radial turbines.",
              "Carried out in collaboration with OMIQ srl, this study focused on the first of two in-series helium expanders (Tin = 79.4 K, pin = 0.80 MPa, pout = 0.46 MPa, ṁ = 0.127 kg/s), comparing preliminary sizing strategies and evaluating a novel blade-tip geometry designed to suppress tip leakage."
            ]
          }
        },
        {
          id: "metodologia",
          title: { it: "Workflow 1D → CAD 3D → CFD gas reale", en: "1D Sizing → 3D CAD → Real-Gas CFD Workflow" },
          paragraphs: {
            it: [
              "È stato implementato un codice iterativo in MATLAB basato sul diagramma di Baljé e sui modelli empirici di perdita di Rodgers, Wasserbauer-Glassman, Baines e Meroni, convergendo su 150.000 rpm (P = 8,89 kW, D1 = 37,8 mm).",
              "Le geometrie tridimensionali (versione nativa CFturbo vs versione guidata dai parametri MATLAB e variante a numero pale statore ottimizzato) sono state meshato in ANSYS TurboGrid (~4 milioni di elementi strutturati per canale periodico, growth ratio < 1,2) e simulate in ANSYS CFX con tabelle RGP per elio gas reale e modello di turbolenza SST k-ω.",
              "Per mitigare le perdite al tip, è stata modellata in Fusion 360 una cavità centrale affiancata da due winglet simmetrici (larghezza cavità 3% e winglet 1,85% dello span medio) poi validata in regime stazionario e transitorio su Simerics MP+ con librerie CoolProp."
            ],
            en: [
              "An iterative MATLAB sizing code was developed using Baljé's chart and empirical loss correlations (Rodgers, Wasserbauer-Glassman, Baines, Meroni), selecting 150,000 rpm (P = 8.89 kW, D1 = 37.8 mm).",
              "3D geometries (CFturbo default, MATLAB-driven geometry, and reduced-stator-blade variant) were meshed in ANSYS TurboGrid (~4M structured elements per periodic passage, growth ratio < 1.2) and solved in ANSYS CFX with real-gas RGP helium tables and the SST k-ω turbulence model.",
              "To curb tip-clearance leakage, a parametric central cavity with symmetric side winglets (cavity width 3% and winglet width 1.85% of mean blade span) was swept in Fusion 360 and validated via steady and transient CFD in Simerics MP+ using CoolProp fluid properties."
            ]
          },
          figures: [
            {
              src: "assets/img/turbina/rotor_cad.png",
              caption: {
                it: "Dominio fluido 3D del rotore radiale criogenico importato in Simerics MP+ per l'analisi dei trafilamenti all'apice palare.",
                en: "3D fluid domain of the cryogenic radial turbine rotor imported into Simerics MP+ for tip-leakage CFD analysis."
              }
            },
            {
              src: "assets/img/turbina/pressure_cfd.png",
              caption: {
                it: "Distribuzione meridionale della pressione statica in ANSYS CFX (da 8,2 bar a 4,6 bar) lungo lo stadio statore-rotore ottimizzato.",
                en: "Meridional static pressure contour in ANSYS CFX (8.2 bar to 4.6 bar) through the optimized stator-rotor stage."
              }
            }
          ]
        },
        {
          id: "risultati",
          title: { it: "Risultati fluidodinamici e riduzione delle perdite", en: "Aerodynamic Results & Loss Reduction" },
          paragraphs: {
            it: [
              "La configurazione combinata (parametri principali dal codice MATLAB con numero di pale ottimizzato) ha raggiunto le migliori prestazioni in ANSYS CFX: ηTT,is = 91,01%, ηTS,is = 88,17% e potenza all'albero di 8,65 kW.",
              "Il confronto diretto su Simerics MP+ tra apice palare originale e modificato con cavità + winglet ha dimostrato una riduzione dell'1,4% del coefficiente di perdita di pressione totale (PLC da 2,007 a 1,978) e un calo dell'entropia media di 21 J/(kg·K) (−0,12%). Le linee di flusso hanno confermato la formazione di strutture vorticose controllate all'interno della cavità capaci di creare una barriera fluidodinamica al flusso di trafilamento."
            ],
            en: [
              "The hybrid configuration (MATLAB main dimensions combined with optimized blade count) delivered the highest ANSYS CFX performance: ηTT,is = 91.01%, ηTS,is = 88.17%, and 8.65 kW shaft power.",
              "Head-to-head Simerics MP+ simulations showed that the modified cavity+winglet blade tip reduced the average total pressure loss coefficient by 1.4% (2.007 → 1.978) and decreased mean entropy by 21 J/(kg·K) (−0.12%). Streamline visualizations verified controlled vortical structures inside the tip cavity acting as a fluidic barrier against cross-tip leakage."
            ]
          },
          figures: [
            {
              src: "assets/img/turbina/velocity_cfd.png",
              caption: {
                it: "Mappa di velocità e vettori nel piano palare (ANSYS CFX): flusso regolare nello statore e contenimento delle scie nel rotore modificato.",
                en: "Blade-to-blade velocity contours and vectors in ANSYS CFX highlighting smooth stator acceleration and controlled rotor wakes."
              }
            },
            {
              src: "assets/img/turbina/entropy_cfd.png",
              caption: {
                it: "Distribuzione dell'entropia specifica: espansione quasi isentropica nello statore e localizzazione delle perdite viscose sul lato in depressione del rotore.",
                en: "Specific entropy contour showing near-isentropic stator flow and localized viscous losses along the rotor suction side."
              }
            }
          ]
        },
        {
          id: "lezioni",
          title: { it: "Cosa ho imparato", en: "Key Takeaways" },
          paragraphs: {
            it: [
              "Il confronto critico tra codice 1D empirico (ηTT,is = 84,56%) e CFD 3D (~90–91%) ha chiarito quanto pesino le ipotesi di dominio (come l'esclusione dei trafilamenti sul mozzo in CFD): comprendere i limiti di ciascun modello è essenziale quanto saper far convergere una mesh da 4 milioni di celle."
            ],
            en: [
              "Reconciling the 1D empirical prediction (ηTT,is = 84.56%) against 3D CFD (~90–91%) highlighted the impact of domain assumptions (such as omitting hub leakage in CFD): understanding model fidelity boundaries is just as critical as converging a 4-million-cell mesh."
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
        it: "Ottimizzazione strutturale e a fatica di un pistone 150cc 3V Liberty (con Piaggio)",
        en: "Multi-Method Structural & Fatigue Optimization of a 150cc Engine Piston (with Piaggio)"
      },
      short: {
        it: "Confronto tra ottimizzazione topologica, di forma e mesh morphing RBF Morph (BGM) su un pistone in lega di alluminio Piaggio, con codice MATLAB custom per verifica a fatica multi-loadcase secondo Goodman e normativa FKM.",
        en: "Benchmark of topology, shape, and RBF Morph (BGM) optimization on a Piaggio 150cc aluminum piston, paired with custom MATLAB multi-loadcase fatigue verification (Goodman, Wöhler, FKM)."
      },
      tags: ["ANSYS Mechanical", "RBF Morph / BGM", "MATLAB", "Fatigue / FKM", "APDL"],
      kpis: [
        { val: { it: "−51,7%", en: "−51.7%" }, lbl: { it: "Riduzione picco Von Mises (40,4 → 19,5 MPa, RBF Stress)", en: "Peak Von Mises stress drop (40.4 → 19.5 MPa, RBF Stress)" } },
        { val: { it: "+71,8%", en: "+71.8%" }, lbl: { it: "Incremento Safety Factor fatica sul bottom (1,70 → 2,92)", en: "Bottom fatigue safety factor gain (1.70 → 2.92)" } },
        { val: { it: "−13,6%", en: "−13.6%" }, lbl: { it: "Riduzione massa variante leggera (82,2 → 71,1 g, RBF Mass)", en: "Mass reduction in lightweight variant (82.2 → 71.1 g)" } },
        { val: { it: "5 load-case", en: "5 load cases" }, lbl: { it: "Inviluppo nodale fatica custom in MATLAB (ciclo 720°)", en: "Custom MATLAB nodal fatigue envelope across 720° cycle" } }
      ],
      meta: {
        context: { it: "Corso di Tecnica delle Costruzioni Meccaniche in collaborazione con Piaggio & C.", en: "Mechanical Construction Engineering Project in collaboration with Piaggio & C." },
        period: { it: "Gennaio 2025", en: "January 2025" },
        partner: { it: "Piaggio & C. · Prof. Ing. Marco Evangelos Biancolini (Tor Vergata)", en: "Piaggio & C. · Prof. Marco Evangelos Biancolini (Tor Vergata)" },
        role: { it: "Analisi FEM dei contatti e delle singolarità, codice MATLAB per fatica FKM/Goodman, campagne di ottimizzazione e confronto finale", en: "Contact FEA & singularity mitigation, custom MATLAB FKM/Goodman fatigue solver, optimization studies & benchmark" }
      },
      sections: [
        {
          id: "problema",
          title: { it: "Obiettivo e criticità modellistiche", en: "Objective & Modeling Challenges" },
          paragraphs: {
            it: [
              "L'ottimizzazione del pistone di un motore termico 4 tempi (Piaggio 150cc 3V Liberty, lega di alluminio, massa iniziale 82,24 g) richiede di bilanciare leggerezza e vita a fatica ad alto numero di cicli sotto carichi combinati di pressione gas e inerzia a 6500–9000 rpm.",
              "Il modello FEM di assieme (cilindro, pistone, spinotto, biella) con contatti diretti mesh-to-mesh ha presentato due sfide concrete: la gestione delle singolarità numeriche a fine contatto spinotto-pistone (affrontate via regressione lineare lungo ascissa curvilinea) e il limite del Fatigue Tool nativo di ANSYS Mechanical, che gestisce al massimo 2 condizioni di carico nella stessa geometria impedendo di variare l'angolo di biella lungo i 5 load-case critici del ciclo a 720°."
            ],
            en: [
              "Optimizing a 4-stroke internal combustion engine piston (Piaggio 150cc 3V Liberty, aluminum alloy, baseline mass 82.24 g) requires balancing mass savings against high-cycle fatigue life under combined gas-pressure and inertial loads at 6500–9000 rpm.",
              "The full crank-mechanism contact FEA model raised two real engineering hurdles: numerical contact singularities at the wrist-pin interface (resolved via linear stress extrapolation along a curvilinear path) and ANSYS Mechanical's built-in Fatigue Tool limitation to 2 static load cases sharing one fixed geometry, preventing connecting-rod angle updates across the 5 critical crank-angle load cases."
            ]
          },
          figures: [
            {
              src: "assets/img/piaggio/piston_assembly.jpg",
              caption: {
                it: "Modello strutturale di assieme pistone-spinotto-biella in ANSYS Mechanical con carichi di pressione sul cielo e forze di massa apparenti tramite comandi APDL.",
                en: "Piston-pin-conrod structural FEA assembly in ANSYS Mechanical with crown pressure and APDL inertial body forces."
              }
            }
          ]
        },
        {
          id: "metodologia",
          title: { it: "Codice MATLAB a fatica (FKM) & 3 strategie di ottimizzazione", en: "Custom MATLAB Fatigue Solver (FKM) & 3 Optimization Methods" },
          paragraphs: {
            it: [
              "Per superare il limite del tool nativo, è stato scritto un codice MATLAB che importa le tensioni di Von Mises con segno da tutte e 5 le simulazioni indipendenti (ognuna con l'angolo di biella reale), calcola l'inviluppo min/max nodo per nodo, azzera cautelativamente la tensione media di compressione, applica il criterio di Goodman e la curva di Wöhler e corregge il limite a fatica locale secondo la normativa tedesca FKM (estraendo il gradiente ortogonale dello stress lungo una path interna all'hotspot).",
              "Successivamente il pistone è stato ottimizzato e confrontato con tre metodologie distinte: (1) Ottimizzazione Topologica con ricostruzione CAD, (2) Ottimizzazione di Forma e (3) Mesh Morphing diretto con RBF Morph guidato dal Biological Growth Method (BGM), declinato sia in modalità riduzione picchi di stress sia in modalità riduzione massa."
            ],
            en: [
              "To overcome the native tool constraint, a custom MATLAB post-processor was written to ingest signed Von Mises stresses across all 5 independent load cases (each with its true connecting-rod angle), compute node-by-node min/max cycles, conservatively clamp compressive mean stresses, apply Goodman & Wöhler criteria, and scale the local endurance limit via the German FKM guideline using the subsurface stress gradient extracted along an orthogonal hotspot path.",
              "Three optimization paradigms were then benchmarked head-to-head: (1) Topology Optimization with CAD reconstruction, (2) Shape Optimization, and (3) meshless RBF Morph driven by the Biological Growth Method (BGM) in both peak-stress reduction and mass-minimization modes."
            ]
          },
          figures: [
            {
              src: "assets/img/piaggio/bgm_morphing.jpg",
              caption: {
                it: "Applicazione del Biological Growth Method (BGM) tramite RBF Morph direttamente sulla mesh del pistone: affinamento continuo delle zone sottostanti senza ricostruzione CAD.",
                en: "Biological Growth Method (BGM) applied via RBF Morph directly on the piston mesh, sculpting high-stress regions without CAD remodeling."
              }
            },
            {
              src: "assets/img/piaggio/fkm_path.jpg",
              caption: {
                it: "Estrazione in ANSYS Mechanical del gradiente di tensione lungo la path ortogonale interna all'hotspot per il calcolo del fattore di supporto secondo normativa FKM.",
                en: "Subsurface stress gradient extraction along an orthogonal hotspot path in ANSYS Mechanical for German FKM fatigue support-factor scaling."
              }
            },
            {
              src: "assets/img/piaggio/loadcase_envelope.png",
              caption: {
                it: "Andamento delle tensioni di Von Mises con segno al variare dell'angolo di manovella sui 5 load-case indipendenti utilizzati dal solver MATLAB.",
                en: "Signed Von Mises stress envelope across the 5 independent crank-angle load cases ingested by the custom MATLAB fatigue solver."
              }
            }
          ]
        },
        {
          id: "risultati",
          title: { it: "Confronto quantitativo delle configurazioni", en: "Quantitative Benchmark Results" },
          paragraphs: {
            it: [
              "La configurazione RBF Morph + BGM orientata allo stress si è rivelata la migliore per affidabilità e producibilità industriale: mantenendo la massa pressoché invariata (81,03 g vs 82,24 g, −1,5%), ha dimezzato il picco di Von Mises (da 40,41 MPa a 19,50 MPa, −51,7%) e innalzato il fattore di sicurezza minimo a fatica sul fondo del pistone da 1,70 a 2,92 (+71,8%).",
              "In parallelo, la variante RBF Morph + BGM orientata alla massa ha ottenuto un alleggerimento del 13,6% (71,07 g), uniformando lo stato tensionale e mantenendo margini di sicurezza superiori a 1,28 sul bottom e 2,24 sul cielo — risultando più efficace sia dell'ottimizzazione topologica (80,16 g; SF bottom 1,40) sia dell'ottimizzazione di forma classica (85,68 g; SF bottom 0,83)."
            ],
            en: [
              "The stress-driven RBF Morph + BGM solution proved best overall for production reliability: while slightly trimming mass (81.03 g vs. 82.24 g, −1.5%), it cut peak Von Mises stress by 51.7% (40.41 → 19.50 MPa) and boosted the minimum bottom fatigue safety factor from 1.70 to 2.92 (+71.8%).",
              "Meanwhile, the mass-driven RBF Morph + BGM variant achieved a 13.6% weight reduction (71.07 g) with safe fatigue margins (1.28 bottom, 2.24 crown), outperforming both topology optimization (80.16 g; bottom SF 1.40) and conventional shape optimization (85.68 g; bottom SF 0.83)."
            ]
          },
          figures: [
            {
              src: "assets/img/piaggio/rbf_stress_sf.png",
              caption: {
                it: "Mappa dei coefficienti di sicurezza a fatica sul cielo del pistone ottenuta dal codice MATLAB (configurazione RBF Morph — ottimizzazione stress).",
                en: "MATLAB fatigue safety-factor contour on the piston crown for the stress-optimized RBF Morph configuration."
              }
            },
            {
              src: "assets/img/piaggio/rbf_mass_sf.png",
              caption: {
                it: "Distribuzione del coefficiente di sicurezza a fatica nella zona interna (bottom) per la configurazione RBF Morph ottimizzata in massa (−13,6% peso).",
                en: "Fatigue safety-factor distribution on the piston underside for the mass-optimized RBF Morph variant (−13.6% mass)."
              }
            }
          ]
        },
        {
          id: "lezioni",
          title: { it: "Cosa ho imparato", en: "Key Takeaways" },
          paragraphs: {
            it: [
              "Integrare mesh morphing (RBF Morph) e script MATLAB personalizzati consente di unire rapidità di iterazione, piena fedeltà fisica sui carichi ciclici e geometrie immediatamente compatibili con i processi fusori e di lavorazione tradizionali."
            ],
            en: [
              "Combining mesh morphing (RBF Morph) with custom MATLAB fatigue scripting delivers rapid design iterations, accurate multi-loadcase physics, and smooth geometries directly compatible with industrial casting and machining."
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
        it: "Meccanismo Print-in-Place per il dispiegamento di pannelli solari di un CubeSat 1U",
        en: "Print-in-Place Solar Panel Deployment Mechanism for a 1U CubeSat"
      },
      short: {
        it: "Progettazione parametrica DfAM, prototipazione FDM in un'unica stampa già assemblata con molla a torsione annegata e validazione sperimentale con cella di carico e attuatore a memoria di forma.",
        en: "Parametric DfAM design, single-print print-in-place FDM prototyping with embedded torsion spring, load-cell torque characterization, and experimental 1U CubeSat release test via shape-memory composite."
      },
      tags: ["SolidWorks", "DfAM / Print-in-Place", "PrusaSlicer", "Aerospace (CubeSat)", "Lab Testing"],
      kpis: [
        { val: "1U CubeSat", lbl: { it: "Ingombro cerniera + pannello interno al volume chiuso", en: "Stowed hinge + panel fully inside 1U envelope" } },
        { val: { it: "0,2 mm", en: "0.2 mm" }, lbl: { it: "Gioco radiale parametrico per stampa print-in-place", en: "Tuned radial clearance for print-in-place hinge" } },
        { val: "~500 N·mm", lbl: { it: "Momento molla misurato (20,8 N a 24 mm, cella di carico)", en: "Measured spring torque (20.8 N at 24 mm, load cell)" } },
        { val: "30/30", lbl: { it: "Esame Additive Manufacturing for Aerospace · Tor Vergata", en: "Additive Manufacturing for Aerospace · Grade 30/30" } }
      ],
      meta: {
        context: { it: "Corso di Tecniche di Additive Manufacturing per lo Spazio (Voto 30/30)", en: "Additive Manufacturing for Aerospace Course (Grade 30/30)" },
        period: { it: "A.A. 2024/2025 · Luglio 2025", en: "A.Y. 2024/2025 · July 2025" },
        partner: { it: "In team con Alessandro Ulfi Di Giovenale · Università di Roma Tor Vergata", en: "Team project with Alessandro Ulfi Di Giovenale · Tor Vergata University of Rome" },
        role: { it: "Progettazione CAD parametrica, ottimizzazione DfAM senza supporti interni, stampa Prusa MK3S e prove sperimentali in laboratorio", en: "Parametric CAD design, support-free DfAM optimization, Prusa MK3S prototyping & lab validation" }
      },
      sections: [
        {
          id: "vincoli",
          title: { it: "Vincoli spaziali e architettura cinematica", en: "Space Constraints & Kinematic Architecture" },
          paragraphs: {
            it: [
              "Il progetto, sviluppato per il corso di Tecniche di Additive Manufacturing per lo Spazio, aveva come obiettivo la realizzazione di un sottosistema di dispiegamento per pannelli solari di un CubeSat 1U capace di rispettare quattro requisiti stringenti: ingombro nullo all'esterno del volume CubeSat in configurazione chiusa, molla di attuazione completamente contenuta all'interno della cerniera, produzione in un'unica stampa già assemblata (print-in-place) e riduzione al minimo di supporti e attriti interni.",
              "Per conciliare l'ingombro compatto di una cerniera semplice con la chiusura completa della faccia del CubeSat — senza ricorrere a un più ingombrante quadrilatero articolato — è stato introdotto un accoppiamento scorrevole ad asola tra il braccio della cerniera e il pannello solare, azionato indirettamente dalla molla durante i 90° di apertura grazie a uno smusso guida sul pannello."
            ],
            en: [
              "Developed for the Additive Manufacturing for Aerospace course, this project targeted a solar-panel deployment subsystem for a 1U CubeSat satisfying four strict constraints: complete containment within the stowed CubeSat envelope, torsion spring fully enclosed inside the hinge, single-build print-in-place fabrication, and minimal supports and joint friction.",
              "To keep the stowed panel flush within the 1U CubeSat footprint using a compact hinge rather than a bulkier four-bar linkage, a slotted sliding joint was designed between the hinge arm and the solar panel, passively guided by a chamfer during the 90° spring-driven deployment."
            ]
          },
          figures: [
            {
              src: "assets/img/cubesat/cubesat_cad.jpg",
              caption: {
                it: "Modello CAD completo del CubeSat 1U con pannello solare scorrevole in configurazione dispiegata.",
                en: "Complete 1U CubeSat CAD assembly showing the sliding solar panel in its deployed state."
              }
            },
            {
              src: "assets/img/cubesat/hinge_panel_cad.jpg",
              caption: {
                it: "Assieme CAD cerniera–pannello (vista trasparente): guida scorrevole ad asola e meccanismo di rotazione a 90° completamente racchiuso nel profilo.",
                en: "Transparent CAD view of the hinge–panel assembly highlighting the slotted sliding guide and 90° pivot geometry."
              }
            }
          ]
        },
        {
          id: "dfam",
          title: { it: "Progettazione DfAM parametrica & stampa print-in-place", en: "Parametric DfAM & Print-in-Place Fabrication" },
          paragraphs: {
            it: [
              "L'intero modello CAD è stato parametrizzato su 13 quote chiave (diametro esterno 15 mm, altezze, sedi molla e tolleranze): prove iterative di stampa su Prusa MK3S in PLA (ugello 0,4 mm, layer 0,2 mm, infill 100% per resistere al precarico della molla senza deformarsi) hanno individuato un gioco radiale ottimale di 0,2 mm con asse cerniera perpendicolare al piano di stampa per massimizzare la cilindricità perno–foro.",
              "La prima geometria a facce orizzontali interne è stata scartata per evitare adesioni tra parte fissa e mobile; per integrare la molla a torsione (con gambe allineate al centro di rotazione) è stata impostata una pausa programmata in PrusaSlicer al layer 176 (z = 30,40 mm) prima della chiusura del vano interno, abbinata a un intaglio a 'scivolo' inclinato a 45° che consente la libera rotazione della gamba fissa eliminando completamente i supporti interni."
            ],
            en: [
              "The CAD model was fully driven by 13 parametric dimensions (15 mm outer diameter, spring pocket dimensions, and clearances). Iterative printing trials on a Prusa MK3S in PLA (0.4 mm nozzle, 0.2 mm layer height, 100% infill to prevent preload-induced distortion) converged on an optimal 0.2 mm radial clearance with the hinge axis vertical to maximize pin–bore cylindricity.",
              "After discarding an initial flat-overhang joint prone to inter-layer fusion, the final print-in-place hinge combined a mid-print pause in PrusaSlicer (Layer 176, z = 30.40 mm) to embed the preloaded torsion spring with a 45° self-supporting chute cutout allowing full 90° leg travel with zero internal supports."
            ]
          },
          figures: [
            {
              src: "assets/img/cubesat/hinge_section_vert.jpg",
              caption: {
                it: "Sezione CAD verticale dell'accoppiamento perno–foro print-in-place definitivo (gioco radiale 0,2 mm, privo di superfici orizzontali critiche).",
                en: "Vertical CAD cross-section of the final print-in-place pin–bore joint (0.2 mm radial clearance, free of flat fusion-prone overhangs)."
              }
            },
            {
              src: "assets/img/cubesat/spring_housing_section.jpg",
              caption: {
                it: "Sezione sul piano medio del sistema di alloggiamento finale della molla a torsione con gambe allineate all'asse di rotazione.",
                en: "Mid-plane cross-section of the final torsion spring housing with legs aligned to the hinge pivot axis."
              }
            },
            {
              src: "assets/img/cubesat/pause_slicer.jpg",
              caption: {
                it: "Pausa di stampa programmata in PrusaSlicer (layer 176 · 30,40 mm) per l'inserimento della molla a torsione precaricata all'interno del vano cerniera prima della chiusura.",
                en: "Programmed mid-print pause in PrusaSlicer (Layer 176 · 30.40 mm) for embedding the preloaded torsion spring inside the hinge cavity."
              }
            },
            {
              src: "assets/img/cubesat/chute_45deg.jpg",
              caption: {
                it: "Intaglio finale con geometria a 'scivolo' a 45° sulla parte rotante: garantisce i 90° di corsa della molla ed è stampabile completamente senza supporti interni.",
                en: "Final 45° self-supporting chute cutout on the rotating sleeve enabling 90° spring leg travel with zero internal supports."
              }
            }
          ]
        },
        {
          id: "test",
          title: { it: "Caratterizzazione con cella di carico e test su CubeSat 1U", en: "Load-Cell Characterization & 1U CubeSat Release Test" },
          paragraphs: {
            it: [
              "In laboratorio è stato misurato sperimentalmente il momento di reazione della molla tramite cella di carico posizionata a 24 mm dall'asse cerniera: la forza rilevata di 20,796 N corrisponde a un momento massimo di circa 500 N·mm — sufficiente a vincere ampiamente gli attriti del meccanismo print-in-place, pur evidenziando come una molla dedicata a rigidezza inferiore permetterebbe un'apertura più dolce e un ulteriore alleggerimento della cerniera.",
              "Il prototipo completo del CubeSat 1U è stato infine validato in una prova reale di ritenzione e rilascio utilizzando un lamierino a L in materiale composito a memoria di forma (SMC) attivato termicamente tramite riscaldatore elettrico: il meccanismo ha superato con successo il test di dispiegamento."
            ],
            en: [
              "In the lab, hinge actuation torque was measured on a load-cell bench at a 24 mm lever arm: the recorded 20.796 N reaction force equals ~500 N·mm peak torque—easily overcoming print-in-place friction while showing that a lower-stiffness custom spring would enable smoother deployment and further hinge miniaturization.",
              "Finally, the full 1U CubeSat prototype underwent a complete retention-and-release deployment test using an L-shaped Shape Memory Composite (SMC) latch triggered by an electrical heater, successfully deploying the solar panel."
            ]
          },
          figures: [
            {
              src: "assets/img/cubesat/loadcell_test.jpg",
              caption: {
                it: "Prova sperimentale in laboratorio con cella di carico (braccio 24 mm): misura della forza di reazione della molla (20,796 N ≈ 500 N·mm).",
                en: "Laboratory load-cell bench test (24 mm lever arm) measuring spring reaction force (20.796 N ≈ 500 N·mm torque)."
              }
            },
            {
              src: "assets/img/cubesat/cubesat_test_setup.jpg",
              caption: {
                it: "Setup sperimentale sul prototipo CubeSat 1U: ritenzione del pannello solare con lamierino a L in composito a memoria di forma e riscaldatore elettrico per il rilascio.",
                en: "Experimental 1U CubeSat test setup featuring the L-shaped Shape Memory Composite latch and electrical heater for orbital-style release."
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
        it: "Tesi Triennale — Solver MATLAB termo-idraulico per RPU aeronautica & validazione COMSOL 3D",
        en: "BSc Thesis — Coupled MATLAB Thermo-Hydraulic Solver for Airborne RPU & 3D COMSOL Validation"
      },
      short: {
        it: "Tesi Triennale (109/110): sviluppo di un codice iterativo accoppiato in MATLAB per il dimensionamento rapido delle alettature di una Receiver Processing Unit aeronautica (0–11.000 m ISA) con ottimizzazione 3D e validazione CFD/termica coniugata in COMSOL Multiphysics.",
        en: "BSc Thesis (109/110): coupled iterative MATLAB solver for rapid heatsink sizing of an airborne Receiver Processing Unit (0–11,000 m ISA altitude), featuring 3D parametric optimization and full conjugate heat transfer validation in COMSOL Multiphysics."
      },
      tags: ["MATLAB", "COMSOL Multiphysics", "Avionics Cooling", "Thermo-Hydraulics", "Conjugate HT"],
      kpis: [
        { val: { it: "~0,5 °C", en: "~0.5 °C" }, lbl: { it: "Scostamento max MATLAB vs COMSOL (Caso 1, 4.000 m)", en: "Max MATLAB vs. COMSOL nodal error (Case 1, 4,000 m)" } },
        { val: "175 W · 8 mod.", lbl: { it: "Chassis alluminio aeronautico · 4 ventilatori digitalizzati", en: "Airborne aluminum chassis · 4 digitized catalog fans" } },
        { val: { it: "254 812 elem.", en: "254,812 elem." }, lbl: { it: "Mesh 3D ibrida COMSOL (skewness media 0,8234)", en: "Hybrid 3D COMSOL mesh (avg. skewness 0.8234)" } },
        { val: "109/110", lbl: { it: "Laurea Triennale in Ingegneria Meccanica · Tor Vergata", en: "BSc in Mechanical Engineering · Tor Vergata" } }
      ],
      meta: {
        context: { it: "Tesi di Laurea Triennale in Ingegneria Meccanica (85 pagine)", en: "BSc Thesis in Mechanical Engineering (85 pages)" },
        period: { it: "A.A. 2021/2022 · Laurea Febbraio 2023", en: "A.Y. 2021/2022 · Graduated February 2023" },
        partner: { it: "Rel. Ing. Ivano Petracci · Correl. Ing. Michele Potenza (Tor Vergata)", en: "Sup. Eng. Ivano Petracci · Co-sup. Eng. Michele Potenza (Tor Vergata)" },
        role: { it: "Modellazione analitica termo-idraulica, sviluppo completo dei codici MATLAB (principale + sweep 3D), simulazioni CFD 3D COMSOL e benchmark", en: "Thermo-hydraulic analytical modeling, complete MATLAB solver & 3D sweep development, 3D COMSOL CHT simulations & validation" }
      },
      sections: [
        {
          id: "problema",
          title: { it: "Contesto avionico: raffreddamento ad aria forzata di una RPU", en: "Avionics Context: Forced-Air Cooling of an Airborne RPU" },
          paragraphs: {
            it: [
              "Dopo una rassegna critica delle tecniche di thermal management per elettronica ad alta densità (dissipazione passiva, spray bifase, jet impingement, immersione dielettrica, micro-canali, heat pipes e loop aria-acqua), la tesi affronta un caso applicativo aeronautico reale: il raffreddamento in convezione forzata di una **Receiver Processing Unit (RPU)** installata a bordo velivolo.",
              "Lo chassis in alluminio (*λ* = 240 W/(m·K), piastra alettata 230,4 × 162,75 mm) ospita **8 moduli elettronici** che dissipano complessivamente 175 W (87,5 W per lato alettato, con picco al modulo 6 pari a 27,5 W/lato), vincolati a temperature massime ammissibili al card-edge comprese tra 85 °C e 95 °C lungo tutto l'inviluppo troposferico (0–11.000 m, modello International Standard Atmosphere ISA) o con aria in ingresso forzata manualmente tra −40 °C e +70 °C."
            ],
            en: [
              "Following a structured review of high-density electronics cooling technologies (passive heatsinks, two-phase spray, jet impingement, dielectric immersion, microchannels, heat pipes, and liquid-air loops), this thesis tackles a real airborne avionics challenge: forced-air finned heatsink sizing for an aircraft **Receiver Processing Unit (RPU)**.",
              "The aluminum chassis (*λ* = 240 W/(m·K), finned baseplate 230.4 × 162.75 mm) houses **8 electronic card modules** dissipating 175 W total (87.5 W per finned wall, peaking at Module 6 with 27.5 W/side), constrained by maximum card-edge limits between 85 °C and 95 °C across the entire troposphere (0–11,000 m ISA) or manual hot-day inlet temperatures from −40 °C to +70 °C."
            ]
          },
          figures: [
            {
              src: "assets/img/rpu/rpu_chassis.jpg",
              caption: {
                it: "Modello 3D dello chassis in alluminio della RPU aeronautica con sistema di riferimento cartesiano scelto per la discretizzazione.",
                en: "3D model of the airborne RPU aluminum chassis and Cartesian reference frame."
              }
            },
            {
              src: "assets/img/rpu/fin_params.jpg",
              caption: {
                it: "Parametri geometrici caratteristici dell'alettatura: spessore t, spaziatura s, passo p = t + s, altezza l e spessore di base d.",
                en: "Characteristic heatsink fin parameters: thickness t, spacing s, pitch p = t + s, height l, and baseplate thickness d."
              }
            },
            {
              src: "assets/img/rpu/modules_layout.jpg",
              caption: {
                it: "Schema quotato degli 8 moduli elettronici, spessori dei merli (10–22,8 mm), nodi di riferimento (base aletta, merlo, card-edge) e direzione del flusso d'aria.",
                en: "Dimensioned layout of the 8 electronic modules, rib thicknesses (10–22.8 mm), thermal probe nodes, and airflow direction."
              }
            },
            {
              src: "assets/img/rpu/thermal_network.png",
              caption: {
                it: "Rete termica equivalente a 8 nodi implementata in MATLAB: resistenze di contatto *R*_{TC} = 0,4 K/W, conduzione merlo *R*_{MB}, conduzione longitudinale *R*_{ij} e convezione *R*_{f}.",
                en: "8-node equivalent thermal resistance network solved in MATLAB (contact *R*_{TC} = 0.4 K/W, rib conduction *R*_{MB}, axial *R*_{ij}, and fin convection *R*_{f})."
              }
            }
          ]
        },
        {
          id: "solver-matlab",
          title: { it: "Solver termo-idraulico iterativo e ottimizzazione 3D in MATLAB", en: "Iterative Thermo-Hydraulic Solver & 3D Optimization in MATLAB" },
          paragraphs: {
            it: [
              "Il codice MATLAB accoppia il bilancio idraulico e la rete termica attraverso funzioni modulari (`quota`, `PTF_quota`, `Tx`, `SDS`) che ricalcolano densità, *c*_{p}, conducibilità e viscosità (Sutherland) alla temperatura media effettiva dell'aria. Le curve pressione-portata di **4 ventilatori da catalogo** (`optifan15000`, `optifan22000`, `thinfan120`, `thinfan80`) sono digitalizzate con fitting polinomiale e scalate automaticamente in base alla densità di quota (*ρ*_{a} / *ρ*_{0}).",
              "Per ogni spaziatura tra le alette (*s* = 1,2 → 5,0 mm, passo 0,1 mm), il solver determina numericamente con `fzero` il punto di funzionamento Δ*p*_{circuito} = Δ*p*_{fan} gestendo la commutazione di regime laminare/turbolento intorno a Re = 2100 (con arresto anti-oscillazione dopo 100 iterazioni) fino a convergenza su *T*_{a,out} (≤ 10⁻⁵). Successivamente assembla e inverte il sistema matriciale 8×8 (*M* · *T*_{b} = *C*) ricavando le temperature ai nodi, al card-edge (*T*_{CE}) e il flag di compatibilità termica.",
              "Sono stati inoltre sviluppati tre script di ottimizzazione multivariabile per generare superfici 3D (*s*, *l*, *T*_{CE,max}) e (*s*, *t*, *T*_{CE,max}) variando altezza (10–50 mm) e spessore (0,8–3,0 mm), permettendo di recuperare casi estremi come il **Caso 3** (8.000 m, *T*_{in} = 60 °C, `optifan22000`), inizialmente fuori specifica con *l* = 10 mm ma riportato sotto la soglia 90 °C aumentando l'altezza aletta a *l* ≥ 20 mm."
            ],
            en: [
              "The MATLAB solver couples hydraulic balance and thermal resistance networks through modular functions (`quota`, `PTF_quota`, `Tx`, `SDS`) updating dry-air density, specific heat, conductivity, and Sutherland viscosity at the mean air temperature. Catalog pressure–flow curves for **4 avionics fans** (`optifan15000`, `optifan22000`, `thinfan120`, `thinfan80`) are digitized via polynomial fitting and corrected for altitude density (*ρ*_{a} / *ρ*_{0}).",
              "Sweeping fin spacing (*s* = 1.2 → 5.0 mm in 0.1 mm steps), the solver computes the operating point Δ*p*_{circuit} = Δ*p*_{fan} via `fzero`, automatically switching laminar/turbulent friction and Nusselt correlations around Re = 2100 (with an anti-oscillation guard at 100 iterations) until *T*_{a,out} converges within 10⁻⁵. It then solves the 8×8 conductance matrix *M* · *T*_{b} = *C* to output nodal temperatures, card-edge peaks (*T*_{CE}), and pass/fail compliance.",
              "Three companion parametric scripts map 3D trade-off surfaces over fin height (10–50 mm) and thickness (0.8–3.0 mm), resolving severe hot-altitude regimes such as **Case 3** (8,000 m, *T*_{in} = 60 °C, `optifan22000`)—initially violating the 90 °C card-edge limit at *l* = 10 mm—by identifying feasible geometries starting from *l* ≥ 20 mm."
            ]
          },
          figures: [
            {
              src: "assets/img/rpu/operating_point.png",
              caption: {
                it: "Accoppiamento tra curva caratteristica del ventilatore thinfan120 (corretta per la densità a 6.000 m) e curva delle perdite di carico del circuito alettato (Caso 2).",
                en: "Operating-point intersection between the altitude-corrected thinfan120 curve (6,000 m) and the finned-channel pressure drop curve (Case 2)."
              }
            },
            {
              src: "assets/img/rpu/opt_3d_surface.png",
              caption: {
                it: "Ottimizzazione 3D nel Caso 3 (8.000 m, *T*_{in} = 60 °C): temperatura massima al card-edge (verde) vs limite ammissibile di 90 °C (rosso) al variare di spaziatura e altezza aletta.",
                en: "3D parametric optimization for Case 3 (8,000 m, *T*_{in} = 60 °C): peak card-edge temperature (green) vs. 90 °C design limit (red) across fin spacing and height."
              }
            },
            {
              src: "assets/img/rpu/opt_2d_spacing.png",
              caption: {
                it: "Proiezione sul piano spaziatura–temperatura (Caso 3): l'aumento di altezza da 10 a 25 mm abbatte drasticamente *T*_{CE,max} riportando il sistema in sicurezza sotto i 90 °C.",
                en: "Spacing vs. peak temperature projection (Case 3): increasing fin height from 10 to 25 mm sharply lowers *T*_{CE,max} below the 90 °C threshold."
              }
            }
          ]
        },
        {
          id: "comsol",
          title: { it: "Simulazione multifisica 3D in COMSOL & indipendenza dalla mesh", en: "3D Multiphysics Simulation in COMSOL & Mesh Independence" },
          paragraphs: {
            it: [
              "Per validare il modello 1D analitico è stato costruito un modello 3D di trasferimento di calore coniugato (CHT) in **COMSOL Multiphysics**, accoppiando i moduli Heat Transfer (ht), Laminar Flow (spf) e Non-Isothermal Flow (nitf) su un modulo unitario simmetrico (due mezze alette + canale d'aria centrale) con flussi termici localizzati sui tratti corrispondenti ai merli e pareti superiori adiabatiche coerenti con l'ipotesi teorica.",
              "Uno studio di indipendenza dalla mesh su **4 discretizzazioni crescenti** (83.428, 100.840, 254.812 e 429.880 elementi) ha verificato la convergenza sia del profilo longitudinale di temperatura sia della velocità a centro canale: è stata selezionata la mesh ibrida intermedia da 254.812 elementi (quadrilatera estrusa sulle alette, tetraedrica sulla base con impronte termiche e strato limite dedicato nel canale fluido, qualità skewness media 0,8234)."
            ],
            en: [
              "To validate the rapid 1D MATLAB solver, a 3D Conjugate Heat Transfer (CHT) model was built in **COMSOL Multiphysics**, coupling Heat Transfer (ht), Laminar Flow (spf), and Non-Isothermal Flow (nitf) on a periodic symmetry unit cell (two half-fins + central air channel) with discrete baseplate heat-flux footprints matching each module rib.",
              "A **4-level mesh independence study** (83,428, 100,840, 254,812, and 429,880 elements) verified convergence of both longitudinal wall temperatures and centerline air velocity, selecting the 254,812-element hybrid mesh (swept quads on fins, unstructured tets on the baseplate, and boundary-layer inflation in the air channel; average skewness 0.8234)."
            ]
          },
          figures: [
            {
              src: "assets/img/rpu/comsol_mesh_quality.jpg",
              caption: {
                it: "Qualità (skewness media 0,8234) della mesh 3D ibrida da 254.812 elementi in COMSOL Multiphysics con raffinamento di strato limite nel condotto d'aria.",
                en: "Mesh skewness quality plot (avg. 0.8234) of the 254,812-element hybrid 3D mesh in COMSOL Multiphysics with fluid boundary-layer refinement."
              }
            },
            {
              src: "assets/img/rpu/mesh_convergence.png",
              caption: {
                it: "Studio di indipendenza dalla mesh sul profilo longitudinale di temperatura: completa convergenza oltre 100.840 elementi (curve 100k, 255k e 430k sovrapposte).",
                en: "Mesh independence study on the longitudinal temperature profile confirming grid convergence beyond 100,840 elements."
              }
            }
          ]
        },
        {
          id: "validazione",
          title: { it: "Confronto quantitativo MATLAB vs COMSOL", en: "Quantitative MATLAB vs. COMSOL Validation" },
          paragraphs: {
            it: [
              "Nel **Caso 1** (4.000 m, temperatura ISA −11 °C, `thinfan80`, *t* = 1 mm, *s*_{opt} = 1,5 mm), le curve di temperatura ai nodi calcolate dal codice MATLAB e dalla simulazione 3D COMSOL risultano praticamente sovrapposte, con uno scostamento massimo di circa **0,5 °C** all'ottavo nodo (3,17 °C vs 2,59 °C).",
              "Nel **Caso 2** (6.000 m, aria imposta a 20 °C, `thinfan120`, *s*_{opt} = 1,8 mm), la discrepanza resta contenuta tra 1 °C e 3 °C (massimo 8% — es. nodo 6: 35,96 °C MATLAB vs 33,46 °C COMSOL). Un ulteriore test interpolando la curva idraulica direttamente da COMSOL (29,18 l/s vs 19,00 l/s stimati in 1D) ha confermato che il foglio di calcolo MATLAB fornisce previsioni termiche leggermente **a favore di sicurezza**, validandolo come strumento affidabile di predimensionamento rapido."
            ],
            en: [
              "In **Case 1** (4,000 m, ISA inlet −11 °C, `thinfan80`, *t* = 1 mm, *s*_{opt} = 1.5 mm), nodal temperatures predicted by MATLAB and 3D COMSOL CHT virtually overlap, with a maximum discrepancy of roughly **0.5 °C** at Node 8 (3.17 °C vs. 2.59 °C).",
              "In **Case 2** (6,000 m, hot inlet 20 °C, `thinfan120`, *s*_{opt} = 1.8 mm), errors stay within 1–3 °C (≤ 8% — e.g., Node 6: 35.96 °C MATLAB vs. 33.46 °C COMSOL). Re-computing the hydraulic operating point directly from COMSOL (29.18 l/s vs. 19.00 l/s in 1D) further confirmed that MATLAB predictions are slightly **conservative**, validating the tool for fast preliminary avionics design."
            ]
          },
          figures: [
            {
              src: "assets/img/rpu/matlab_vs_comsol_c1.png",
              caption: {
                it: "Validazione Caso 1 (4.000 m, *T*_{in} = −11 °C): accordo quasi perfetto tra solver MATLAB (verde) e simulazione 3D COMSOL (nero), scostamento massimo ~0,5 °C.",
                en: "Case 1 validation (4,000 m, *T*_{in} = −11 °C): near-exact overlap between MATLAB solver (green) and 3D COMSOL simulation (black), max error ~0.5 °C."
              }
            },
            {
              src: "assets/img/rpu/matlab_vs_comsol_c2.png",
              caption: {
                it: "Validazione Caso 2 (6.000 m, *T*_{in} = 20 °C): accordo entro 1–3 °C (max 8%) su tutti gli 8 nodi, sempre leggermente a favore di sicurezza rispetto a COMSOL.",
                en: "Case 2 validation (6,000 m, *T*_{in} = 20 °C): agreement within 1–3 °C (max 8%) across all 8 nodes, consistently conservative relative to COMSOL."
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
        it: "Decespugliatore Kawasaki TD-18: reverse engineering CAD, GD&T e dinamica frizione a 40 kHz",
        en: "Kawasaki TD-18 Brushcutter: Reverse Engineering CAD, GD&T & 40 kHz Clutch Dynamics"
      },
      short: {
        it: "Smontaggio e reverse engineering completo in SolidWorks di un decespugliatore 2T anni '80, tavole costruttive UNI ISO / SKF, simulazione multibody di contatto frizione centrifuga–cestello a 40.000 Hz (0→6.000 rpm) con post-processing MATLAB e rendering fotorealistico.",
        en: "Full physical teardown and SolidWorks reverse engineering of a 1980s 2-stroke brushcutter, UNI ISO / SKF toleranced drawings, 40,000 Hz centrifugal clutch contact dynamics (0→6,000 rpm) with MATLAB post-processing, and photorealistic rendering."
      },
      tags: ["SolidWorks 2022", "SolidWorks Motion", "GD&T / UNI ISO", "MATLAB", "Rendering"],
      kpis: [
        { val: { it: "40 000 Hz", en: "40,000 Hz" }, lbl: { it: "Campionamento dinamico su rampa 0 → 6.000 rpm in 1 s", en: "Dynamic contact sampling on 0 → 6,000 rpm (1 s) ramp" } },
        { val: { it: "28 mm · 0,2 s", en: "28 mm · 0.2 s" }, lbl: { it: "Corsa pistone validata (46–74 mm) e innesto frizione", en: "Verified piston stroke (46–74 mm) & clutch lock-in" } },
        { val: "UNI ISO / SKF", lbl: { it: "Tolleranza SKF js5, gola UNI ISO 4755 e GD&T completo", en: "SKF js5 bearing fit, UNI ISO 4755 undercut & GD&T" } },
        { val: { it: "30 e lode", en: "30 cum laude" }, lbl: { it: "Prototipazione Virtuale · Università Tor Vergata", en: "Virtual Prototyping · Tor Vergata (30 cum laude)" } }
      ],
      meta: {
        context: { it: "Corso di Prototipazione Virtuale e Simulazione dei Sistemi Meccanici (30 e lode)", en: "Virtual Prototyping & Mechanical Systems Simulation (30 cum laude)" },
        period: { it: "A.A. 2023/2024 · Gennaio 2024", en: "A.Y. 2023/2024 · January 2024" },
        partner: { it: "In team con Federico De Angelis e Mirko Musardo · Tor Vergata", en: "Team project with Federico De Angelis & Mirko Musardo · Tor Vergata" },
        role: { it: "Rilievo dimensionale e modellazione motore/trasmissione, tavole GD&T, simulazione dinamica 40 kHz, script MATLAB e rendering", en: "Engine/transmission reverse engineering, GD&T drawings, 40 kHz dynamic clutch simulation, MATLAB plotting & rendering" }
      },
      sections: [
        {
          id: "reverse",
          title: { it: "Reverse engineering completo dal componente reale al CAD 3D", en: "Full Reverse Engineering: Physical Hardware to 3D CAD" },
          paragraphs: {
            it: [
              "Un decespugliatore reale **Kawasaki TD-18** risalente agli anni '80 è stato interamente smontato, rilevato dimensionalmente e ricostruito in **SolidWorks 2022** parte per parte: gruppo termico 2 tempi (albero a gomiti scomponibile, biella, pistone, cilindro alettato, testata, carburatore, volano/girante di raffreddamento), frizione centrifuga con molla di richiamo, gruppo avviamento a strappo, serbatoio, cono di raccordo, asta di trasmissione e coppia conica in uscita (semplificata a denti dritti).",
              "Ogni sottogruppo modellato è stato verificato per interferenze e confrontato visivamente con la controparte fisica reale, riproducendo geometrie complesse come le alette di raffreddamento del cilindro, i profili di fusione del carter e i risalti interni della frizione centrifuga."
            ],
            en: [
              "An actual 1980s **Kawasaki TD-18** 2-stroke brushcutter was completely disassembled, measured, and reconstructed part-by-part in **SolidWorks 2022**: 2-stroke engine assembly (multi-piece crankshaft, conrod, piston, finned cylinder, head, carburetor, cooling flywheel), spring-loaded centrifugal clutch, recoil starter, fuel tank, mounting cone, drive shaft, and output bevel gearbox.",
              "Every CAD subassembly was clearance-checked and compared side-by-side against the physical hardware, faithfully capturing complex castings such as the finned cylinder barrel, split crankcase halves, and centrifugal clutch shoes."
            ]
          },
          figures: [
            {
              src: "assets/img/kawasaki/cad_full.jpg",
              caption: {
                it: "Modello 3D completo dell'assieme Kawasaki TD-18 ricostruito in SolidWorks 2022.",
                en: "Complete 3D SolidWorks 2022 assembly of the reverse-engineered Kawasaki TD-18 brushcutter."
              }
            },
            {
              src: "assets/img/kawasaki/crank_real.jpg",
              cover: true,
              caption: {
                it: "Componente reale smontato: albero a gomiti, biella e pistone del motore 2 tempi.",
                en: "Physical hardware: disassembled 2-stroke crankshaft, connecting rod, and piston."
              }
            },
            {
              src: "assets/img/kawasaki/crank_cad.jpg",
              caption: {
                it: "Controparte virtuale CAD in SolidWorks del manovellismo albero–biella–pistone.",
                en: "Virtual SolidWorks CAD reconstruction of the crankshaft–conrod–piston mechanism."
              }
            },
            {
              src: "assets/img/kawasaki/cylinder_real.jpg",
              caption: {
                it: "Cilindro alettato reale rilevato dimensionalmente.",
                en: "Physical finned 2-stroke cylinder measured during teardown."
              }
            },
            {
              src: "assets/img/kawasaki/cylinder_cad.jpg",
              caption: {
                it: "Modello CAD SolidWorks del cilindro alettato con travasi e collettori.",
                en: "SolidWorks CAD model of the finned cylinder barrel and intake/exhaust ports."
              }
            },
            {
              src: "assets/img/kawasaki/clutch_real.jpg",
              caption: {
                it: "Frizione centrifuga reale a due semi-masse con molla elicoidale di trazione.",
                en: "Physical two-shoe centrifugal clutch with radial tension spring."
              }
            },
            {
              src: "assets/img/kawasaki/clutch_cad.jpg",
              caption: {
                it: "Modello CAD SolidWorks della frizione centrifuga (incisione R54 e molla 6 spire).",
                en: "SolidWorks CAD model of the centrifugal clutch assembly (R54 casting marks and 6-coil tension spring)."
              }
            }
          ]
        },
        {
          id: "tavole",
          title: { it: "Messa in tavola costruttiva (UNI ISO / SKF) e GD&T", en: "Manufacturing Drawings (UNI ISO / SKF) & GD&T" },
          paragraphs: {
            it: [
              "Per la **tavola di parte** è stato selezionato il semi-albero motore (2 viste principali + 2 viste in sezione): la sede della chiavetta circolare (Woodruff) ricavata sul tratto conico è stata quotata in ottica di lavorazione includendo il posizionamento della fresa e le tolleranze da normativa; sulla filettatura M6 di bloccaggio è stata prescritta una gola di scarico secondo **UNI ISO 4755**.",
              "L'accoppiamento albero–cuscinetto (diametro ≤ 10 mm) è stato tollerato con classe **js5** ricavata dal catalogo **SKF**, integrando il sistema di tolleranze geometriche (GD&T) riferite all'asse di rotazione: rettilineità sull'asse, oscillazione totale sulla portata del cuscinetto e parallelismo sul foro del perno di manovella per garantire il corretto allineamento della biella. La **tavola di assieme** documenta infine il gruppo motore completo tramite vista dall'alto, due sezioni ortogonali e vista isometrica di montaggio."
            ],
            en: [
              "For the **part manufacturing drawing**, the crankshaft half-shaft was detailed with 2 principal views and 2 sections: the Woodruff circular keyway machined on the tapered nose was dimensioned for cutter setup and standard tolerances, while the M6 clamping thread specifies a **UNI ISO 4755** thread relief undercut.",
              "The bearing journal (≤ 10 mm diameter) uses an **SKF catalog js5** fit tolerance paired with full GD&T referenced to the shaft axis datum: axis straightness, total runout on the bearing seat, and parallelism of the crankpin bore to ensure proper connecting-rod alignment. A full **engine assembly drawing** complements the package with a top view, two orthogonal sections, and an isometric assembly view."
            ]
          }
        },
        {
          id: "dinamica",
          title: { it: "Simulazione dinamica di contatto frizione–cestello a 40.000 Hz", en: "40,000 Hz Dynamic Clutch–Drum Contact Simulation" },
          paragraphs: {
            it: [
              "In **SolidWorks Motion** è stato studiato il transitorio di innesto della frizione centrifuga: le due semi-frizioni incernierate alla girante sono richiamate radialmente da una molla di trazione la cui rigidezza è stata ricavata analiticamente dalla geometria reale (*G* = 80 GPa, filo *d* = 1,6 mm, diametro medio *D* = 10 mm, *N* = 6 spire → *k* = *G*·*d*⁴ / (8·*D*³·*N*) ≈ 11 N/mm).",
              "All'albero a gomiti è stata imposta una rampa motore da **0 a 6.000 rpm in 1 s**, richiedendo una frequenza di campionamento di **40.000 Hz** per catturare più punti per giro anche a regime massimo. È stato impostato un contatto di penalità tra le due semi-frizioni (anti-compenetrazione a riposo) e un gruppo di contatto preciso tra frizioni e cestello, esportando poi i CSV per l'analisi quantitativa in **MATLAB**:",
              "I grafici confermano una **corsa pistone esatta di 28 mm** (oscillazione tra 46 mm e 74 mm, coerente con raggio di manovella 14 mm), l'inizio dell'innesto dinamico poco dopo **t = 0,2 s** quando la forza centrifuga vince la molla trascinando il cestello fino alla velocità della girante, l'andamento armonico crescente della reazione radiale sul perno di manovella e il netto incremento della coppia motrice dopo l'aggancio."
            ],
            en: [
              "Using **SolidWorks Motion**, the engagement transient of the centrifugal clutch was simulated: two clutch shoes hinged to the flywheel are held radially by a tension spring whose stiffness was computed analytically from physical measurements (*G* = 80 GPa, wire *d* = 1.6 mm, mean coil *D* = 10 mm, *N* = 6 coils → *k* = *G*·*d*⁴ / (8·*D*³·*N*) ≈ 11 N/mm).",
              "The crankshaft accelerates linearly from **0 to 6,000 rpm in 1 s**, requiring **40,000 Hz** sampling to resolve multiple time steps per revolution at peak speed. A penalty contact prevents shoe interpenetration at rest while precise contact groups resolve shoe-to-drum friction engagement, with CSV exports post-processed in **MATLAB**:",
              "Results verify an exact **28 mm piston stroke** (46–74 mm, matching the 14 mm crank throw), clutch engagement onset right after **t = 0.2 s** as the drum locks up to flywheel speed, growing harmonic crankpin radial reaction forces, and a sharp rise in motor torque upon engagement."
            ]
          },
          figures: [
            {
              src: "assets/img/kawasaki/piston_stroke.png",
              caption: {
                it: "Corsa del pistone elaborata in MATLAB dalla simulazione a 40 kHz: oscillazione compresa esattamente tra 46 mm e 74 mm (corsa 28 mm).",
                en: "MATLAB plot of piston stroke from the 40 kHz motion study: exact oscillation between 46 mm and 74 mm (28 mm stroke)."
              }
            },
            {
              src: "assets/img/kawasaki/clutch_engagement.png",
              caption: {
                it: "Velocità angolare di girante (blu) e cestello frizione (rosso): il contatto centrifugo si innesca poco dopo 0,2 s trascinando il cestello fino al sincronismo.",
                en: "Angular velocity of flywheel (blue) vs. clutch drum (red): centrifugal contact begins just after 0.2 s and synchronizes the drum."
              }
            },
            {
              src: "assets/img/kawasaki/crankpin_reaction.png",
              caption: {
                it: "Forza di reazione verticale (asse y) sul perno di manovella: crescita armonica dell'ampiezza con la velocità di rotazione.",
                en: "Vertical (y-axis) reaction force on the crankpin showing harmonic amplitude growth with engine speed."
              }
            },
            {
              src: "assets/img/kawasaki/clutch_torque.png",
              caption: {
                it: "Coppia motrice sull'albero motore (N·mm): oscillazioni inerziali iniziali e crescita marcata dopo l'innesto della frizione centrifuga.",
                en: "Crankshaft motor torque (N·mm): initial inertial ripple followed by sharp torque rise after clutch engagement."
              }
            }
          ]
        },
        {
          id: "render",
          title: { it: "Rendering fotorealistico e illuminazione di scena", en: "Photorealistic Rendering & Scene Lighting" },
          paragraphs: {
            it: [
              "L'assieme completo è stato infine renderizzato in SolidWorks calibrando texture dei materiali, profondità di campo, offset del piano d'ombra e sostituendo le luci di scena predefinite con una sorgente spotlight direzionale coerente con il sole dello sfondo ambientale, affiancando ai due render realistici una composizione creativa ispirata alla cultura pop giapponese degli anni '80."
            ],
            en: [
              "Finally, the full assembly was rendered in SolidWorks with custom material textures, depth of field, calibrated floor shadow offset, and a directional point spotlight aligned with the environment sun—paired with a creative 1980s Japanese pop-culture themed visual."
            ]
          },
          figures: [
            {
              src: "assets/img/kawasaki/render_full.jpg",
              cover: true,
              caption: {
                it: "Rendering fotorealistico d'insieme del Kawasaki TD-18 ambientato con gestione direzionale di luci e ombre.",
                en: "Full-scene photorealistic render of the Kawasaki TD-18 with directional spotlight and calibrated ground shadow."
              }
            },
            {
              src: "assets/img/kawasaki/render_closeup.jpg",
              cover: true,
              caption: {
                it: "Rendering ravvicinato sul gruppo motore 2 tempi, serbatoio, carburatore e frizione.",
                en: "Close-up photorealistic render of the 2-stroke engine, fuel tank, carburetor, and clutch housing."
              }
            },
            {
              src: "assets/img/kawasaki/render_pop.jpg",
              cover: true,
              caption: {
                it: "Rendering creativo 'pubblicitario' ispirato alle origini giapponesi anni '80 del decespugliatore Kawasaki.",
                en: "Creative promotional render inspired by the brushcutter's 1980s Japanese origins."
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
        it: "Analisi FEM di dettaglio di un giunto bullonato M10 precaricato (connettore vs filetto 3D)",
        en: "Detailed 3D Threaded Contact FEA vs. Bolt Connector on a Preloaded M10 Joint"
      },
      short: {
        it: "Modellazione parametrica di filettatura metrica ISO M10 con tolleranza g, simulazione del precarico di serraggio da 20 N·m tramite contrazione termica equivalente (ΔT = −525 K) e confronto FEM con connettore vite (con e senza rosetta).",
        en: "Parametric ISO M10 metric thread modeling with g-tolerance clearance, 20 N·m tightening preload simulated via equivalent thermal contraction (ΔT = −525 K), and contact FEA benchmark against SolidWorks bolt connectors (with and without washer)."
      },
      tags: ["SolidWorks Simulation", "Contact FEA", "Bolted Joints", "Thermal Preload", "Mesh Control"],
      kpis: [
        { val: "20 N·m · M10", lbl: { it: "Coppia di serraggio convertita in precarico assiale", en: "Tightening torque converted to axial bolt preload" } },
        { val: "ΔT = −525 K", lbl: { it: "Contrazione termica equivalente su vite filettata 3D", en: "Equivalent thermal contraction on 3D solid thread" } },
        { val: { it: "0,15–0,20 mm", en: "0.15–0.20 mm" }, lbl: { it: "Controllo mesh locale sui filetti in presa", en: "Local mesh refinement on engaged thread profiles" } },
        { val: { it: "3 modelli", en: "3 models" }, lbl: { it: "Connettore · Connettore + rosetta · Filetto 3D", en: "Bolt connector · Washer connector · Full 3D thread" } }
      ],
      meta: {
        context: { it: "Corso di Tecniche Avanzate CAD (TAPAC — Progetto 6 · Voto 30 e lode)", en: "Advanced Methods for CAD (TAPAC — Project 6 · Grade 30 cum laude)" },
        period: { it: "A.A. 2023/2024", en: "A.Y. 2023/2024" },
        partner: { it: "Università degli Studi di Roma \"Tor Vergata\"", en: "Tor Vergata University of Rome" },
        role: { it: "Progetto individuale: sketch parametrico filettatura ISO, calcolo analitico precarico/ΔT, setup contatti locali e confronto tensioni/deformazioni", en: "Individual project: parametric ISO thread profile, analytical preload/ΔT derivation, local contact FEA setup & stress/strain benchmark" }
      },
      sections: [
        {
          id: "modellazione",
          title: { it: "Filettatura parametrica M10 e precarico termico equivalente", en: "Parametric M10 Thread & Equivalent Thermal Preload" },
          paragraphs: {
            it: [
              "L'obiettivo del lavoro è confrontare tre strategie di modellazione FEM per un collegamento bullonato in acciaio sottoposto a coppia di serraggio *T*_{R} = 20 N·m e forza esterna di separazione di 300 N: (1) connettore vite semplificato, (2) connettore vite con rosetta sottotesta da Toolbox e (3) simulazione di pieno dettaglio con elica filettata M10 reale su vite e madrevite.",
              "Il profilo della filettatura metrica (passo 1,25 mm, angolo 60°, raggio di fondo 0,18 mm) è stato parametrizzato in SolidWorks introducendo il gioco minimo derivante dalla tolleranza **g** (0,08 mm). Per riprodurre fisicamente lo stato di autotensione del serraggio sul modello solido 3D senza introdurre vincoli artificiali, la forza assiale *F* è stata ricavata analiticamente dalla relazione coppia–precarico per viti metriche ISO e convertita tramite la legge di dilatazione termica lineare (*F* = *α* · Δ*T* · *E* · *A*) in un carico termico uniforme **Δ*T* = −525 K** assegnato al volume della vite."
            ],
            en: [
              "This study benchmarks three FEA strategies for an alloy-steel bolted joint subjected to *T*_{R} = 20 N·m tightening torque and a 300 N plate separation load: (1) simplified bolt connector, (2) bolt connector with under-head washer, and (3) full-detail 3D contact simulation with explicit helical M10 threads on both bolt and tapped hole.",
              "The metric thread profile (1.25 mm pitch, 60° angle, 0.18 mm root fillet) was parameterized in SolidWorks including minimum **g-tolerance** clearance (0.08 mm). To induce true self-equilibrated bolt clamping on the 3D solid model, axial preload *F* was derived from the screw-torque equation and converted via linear thermoelasticity (*F* = *α* · Δ*T* · *E* · *A*) into a prescribed volumetric thermal contraction of **Δ*T* = −525 K** across the bolt body."
            ]
          },
          figures: [
            {
              src: "assets/img/vite/thread_sketch.jpg",
              caption: {
                it: "Sketch parametrico del profilo della filettatura metrica ISO M10 (passo 1,25 mm, 60°, gioco minimo da tolleranza g).",
                en: "Parametric CAD sketch of the ISO M10 metric thread profile (1.25 mm pitch, 60° flank, g-tolerance clearance)."
              }
            },
            {
              src: "assets/img/vite/joint_bc.jpg",
              caption: {
                it: "Condizioni al contorno sul giunto bullonato: incastro sulla piastra madrevite e forza di separazione di 300 N sulla piastra superiore.",
                en: "Boundary conditions on the bolted assembly: fixed tapped plate and 300 N separation load on the upper plate."
              }
            },
            {
              src: "assets/img/vite/thermal_preload.jpg",
              caption: {
                it: "Assegnazione del carico termico equivalente (ΔT = −525 K) all'intero volume solido della vite M10 per generare il precarico di serraggio da 20 N·m.",
                en: "Prescribed volumetric thermal contraction (ΔT = −525 K) applied to the 3D threaded bolt to reproduce the 20 N·m preload."
              }
            },
            {
              src: "assets/img/vite/thread_mesh.jpg",
              caption: {
                it: "Particolare del raffinamento mesh locale sui filetti in presa di vite e madrevite (lunghezza elementi 0,15–0,20 mm).",
                en: "Local mesh refinement along engaged bolt and nut threads (0.15–0.20 mm element size)."
              }
            }
          ]
        },
        {
          id: "risultati",
          title: { it: "Distribuzione degli stress sui filetti ed effetto della rosetta", en: "Thread-by-Thread Stress Distribution & Washer Effect" },
          paragraphs: {
            it: [
              "Mentre le simulazioni con connettore vite (con e senza rosetta) catturano correttamente il campo tensionale globale nelle piastre rimanendo ampiamente sotto il limite elastico (620,4 MPa), la simulazione con rosetta mostra un decadimento radiale più rapido delle tensioni allontanandosi dal foro filettato.",
              "Il modello di dettaglio a contatti locali sui filetti evidenzia fedelmente la fisica classica dei collegamenti filettati: i filetti liberi restano scarichi, il gambo lavora a trazione uniforme fino al diametro di nocciolo, mentre **sui primi filetti in presa si concentra il picco tensionale con un rapido decadimento assiale** lungo l'elica (903 → 610 → 632 → 561 → 425 MPa), rivelando plasticizzazioni locali sottotesta e sul primo filetto invisibili al modello a connettore."
            ],
            en: [
              "While simplified bolt-connector simulations (with and without washer) efficiently capture global plate stresses well below yield (620.4 MPa), adding the washer visibly accelerates radial stress decay away from the bolt hole.",
              "The full 3D local-contact thread model reproduces classic bolted-joint mechanics: unengaged threads carry zero load, the shank exhibits uniform core tension, and **the first engaged threads absorb the highest load with steep axial stress decay** (903 → 610 → 632 → 561 → 425 MPa), exposing local under-head and first-thread yielding completely missed by connector approximations."
            ]
          },
          figures: [
            {
              src: "assets/img/vite/washer_stress.jpg",
              caption: {
                it: "Mappa di Von Mises nella simulazione con connettore vite e rosetta sottotesta (sonda radiale sulle piastre serrate).",
                en: "Von Mises stress distribution for the bolt-connector model with washer, probing radial stress decay across clamped plates."
              }
            },
            {
              src: "assets/img/vite/detail_stress.jpg",
              caption: {
                it: "Risultati Von Mises sulla simulazione di dettaglio 3D con filetti a contatto: concentrazione sotto-testa e sui primi filetti in presa.",
                en: "Full-detail 3D threaded contact Von Mises stress map showing under-head and first-thread stress concentrations."
              }
            },
            {
              src: "assets/img/vite/thread_stress_detail.jpg",
              caption: {
                it: "Ingrandimento sui primi filetti avvitati: ripido calo tensionale dal primo filetto in presa (903 MPa) ai filetti successivi (425 MPa), in accordo con la teoria.",
                en: "Close-up of the first engaged threads showing rapid axial stress decay from the first loaded thread (903 MPa) upward (425 MPa)."
              }
            },
            {
              src: "assets/img/vite/detail_strain.jpg",
              caption: {
                it: "Mappa delle deformazioni equivalenti (ESTRN) nella sezione assiale del modello filettato di dettaglio.",
                en: "Equivalent strain contour (ESTRN) on the axial section of the detailed 3D threaded joint."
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
        it: "Ottimizzazione parametrica multi-livello e analisi modale di una struttura a ponte",
        en: "Multi-Stage Parametric Optimization & Modal Analysis of an Arch-Bridge Structure"
      },
      short: {
        it: "Ottimizzazione parametrica a 3 livelli annidati in SolidWorks Design Study su una struttura ad arco in ABS-PC caricata a 500 N (−30,8% di massa: 138,44 g → 95,79 g) con verifica statica finale e studio delle prime 3 frequenze proprie.",
        en: "3-stage nested parametric Design Study in SolidWorks on an ABS-PC arch-bridge structure under 500 N (−30.8% mass: 138.44 g → 95.79 g), followed by static stress/strain check and extraction of the first 3 natural modes."
      },
      tags: ["SolidWorks Design Study", "Parametric Opt.", "Modal Analysis", "Structural FEA"],
      kpis: [
        { val: { it: "−30,8%", en: "−30.8%" }, lbl: { it: "Riduzione massa (138,44 g → 95,79 g in 3 stadi)", en: "Mass reduction (138.44 g → 95.79 g across 3 stages)" } },
        { val: { it: "7,99 MPa", en: "7.99 MPa" }, lbl: { it: "Picco Von Mises finale sotto carico statico di 500 N", en: "Final peak Von Mises stress under 500 N static load" } },
        { val: { it: "797 Hz", en: "797 Hz" }, lbl: { it: "Prima frequenza propria modale (Modi 2–3: 996 / 1278 Hz)", en: "First natural frequency (Modes 2–3: 996 / 1278 Hz)" } },
        { val: { it: "0,2 mm / 0,2°", en: "0.2 mm / 0.2°" }, lbl: { it: "Risoluzione finale sui 3 parametri spline di profilo", en: "Final refinement resolution on 3 spline variables" } }
      ],
      meta: {
        context: { it: "Corso di Tecniche Avanzate CAD (TAPAC — Progetto 7 · Voto 30 e lode)", en: "Advanced Methods for CAD (TAPAC — Project 7 · Grade 30 cum laude)" },
        period: { it: "A.A. 2023/2024", en: "A.Y. 2023/2024" },
        partner: { it: "Università degli Studi di Roma \"Tor Vergata\"", en: "Tor Vergata University of Rome" },
        role: { it: "Progetto individuale: parametrizzazione CAD simmetrica, 3 studi di ottimizzazione annidati, verifica statica e analisi di frequenza propria", en: "Individual project: symmetric CAD parameterization, 3 nested optimization studies, static FEA & modal frequency analysis" }
      },
      sections: [
        {
          id: "studio",
          title: { it: "Parametrizzazione CAD e ottimizzazione annidata a 3 stadi", en: "CAD Parameterization & 3-Stage Nested Optimization" },
          paragraphs: {
            it: [
              "La struttura a ponte in **ABS-PC** (vincolata su 4 punti di appoggio inferiori e caricata con 500 N distribuiti sulla faccia superiore) è stata interamente governata da due schizzi ortogonali simmetrici controllati da 3 variabili geometriche indipendenti del profilo spline inferiore: angolo di tangenza e coordinate (*x*, *y*) del punto di controllo.",
              "A partire dalla geometria iniziale (40°, (40, 10) mm, massa 138,44 g), la massa è stata minimizzata sotto vincolo di tensione ammissibile mediante **tre Design Study annidati a passo decrescente**:"
            ],
            en: [
              "An **ABS-PC** arch-bridge component (fixed on 4 lower pads under a 500 N downward deck load) was fully driven by two orthogonal symmetric sketches governed by 3 independent spline parameters: tangency angle and control-point coordinates (*x*, *y*).",
              "Starting from the baseline design (40°, (40, 10) mm, mass 138.44 g), mass was minimized under a maximum stress constraint via **three progressively refined Design Studies**:"
            ]
          },
          bullets: {
            it: [
              "**Studio 1 (esplorazione ampia):** angolo 25°–40° (step 5°), *x* = 40–80 mm (step 5 mm), *y* = 10–20 mm (step 2 mm) → ottimo 25°, (40, 16) mm con peso sceso a **98,09 g**.",
              "**Studio 2 (raffinamento intermedio):** angolo 25°–30° (step 1°), *x* = 40–50 mm (step 1 mm), *y* = 15–20 mm (step 1 mm) → ottimo 28°, (41, 17) mm con **96,08 g**.",
              "**Studio 3 (convergenza fine):** angolo 27°–29° (step 0,2°), *x* = 40–41 mm (step 0,2 mm), *y* = 16–17 mm (step 0,2 mm) → ottimo finale 29°, (40,8, 17) mm con **95,79 g** (−30,8% rispetto al baseline)."
            ],
            en: [
              "**Stage 1 (broad sweep):** angle 25°–40° (5° step), *x* = 40–80 mm (5 mm), *y* = 10–20 mm (2 mm) → optimum 25°, (40, 16) mm, mass dropped to **98.09 g**.",
              "**Stage 2 (medium refinement):** angle 25°–30° (1° step), *x* = 40–50 mm (1 mm), *y* = 15–20 mm (1 mm) → optimum 28°, (41, 17) mm, mass **96.08 g**.",
              "**Stage 3 (fine convergence):** angle 27°–29° (0.2° step), *x* = 40–41 mm (0.2 mm), *y* = 16–17 mm (0.2 mm) → final optimum 29°, (40.8, 17) mm, mass **95.79 g** (−30.8% vs. baseline)."
            ]
          },
          figures: [
            {
              src: "assets/img/optparam/param_sketch.jpg",
              caption: {
                it: "Sketch parametrico simmetrico del profilo laterale con le 3 variabili ottimizzate (29°, x = 40,80 mm, y = 17,00 mm).",
                en: "Symmetric parametric profile sketch showing the 3 optimized spline design variables (29°, x = 40.80 mm, y = 17.00 mm)."
              }
            },
            {
              src: "assets/img/optparam/static_bc.jpg",
              caption: {
                it: "Setup della simulazione statica in SolidWorks Simulation: materiale ABS-PC, 4 appoggi incastrati e carico verticale di 500 N.",
                en: "Static FEA setup in SolidWorks Simulation: ABS-PC material, 4 fixed support pads, and 500 N downward load."
              }
            }
          ]
        },
        {
          id: "modale",
          title: { it: "Verifica statica finale e analisi delle frequenze proprie", en: "Final Static Verification & Natural Frequency Analysis" },
          paragraphs: {
            it: [
              "Sulla geometria ottima da 95,79 g sono state condotte la verifica statica finale (stress massimo di Von Mises 7,995 MPa localizzato in mezzeria dell'arco e deformazione massima 2,212×10⁻³) e l'**analisi modale** per caratterizzare il comportamento dinamico della struttura alleggerita.",
              "I primi tre modi propri di vibrare risultano ben distanziati dalle tipiche eccitazioni a bassa frequenza: **Modo 1 (flessionale antisimmetrico) a 797,02 Hz**, **Modo 2 (torsionale) a 995,89 Hz** e **Modo 3 (flessionale verticale simmetrico in chiave d'arco) a 1.278,4 Hz**."
            ],
            en: [
              "The final 95.79 g design underwent static FEA verification (peak Von Mises stress 7.995 MPa at the crown and max equivalent strain 2.212×10⁻³) followed by **modal analysis** to assess dynamic stiffness after mass reduction.",
              "The first three natural modes confirm high dynamic stiffness well above low-frequency excitations: **Mode 1 (antisymmetric bending) at 797.02 Hz**, **Mode 2 (torsional) at 995.89 Hz**, and **Mode 3 (symmetric crown vertical bending) at 1,278.4 Hz**."
            ]
          },
          figures: [
            {
              src: "assets/img/optparam/von_mises.jpg",
              caption: {
                it: "Mappa tensionale di Von Mises sul modello ottimizzato (95,79 g): picco di 7,995 MPa concentrato nella sezione centrale snella.",
                en: "Final Von Mises stress contour on the optimized 95.79 g bridge (7.995 MPa peak at mid-span)."
              }
            },
            {
              src: "assets/img/optparam/mode1.jpg",
              caption: {
                it: "Analisi modale — 1ª frequenza propria (797,02 Hz): modo flessionale antisimmetrico.",
                en: "Modal analysis — 1st natural frequency (797.02 Hz): antisymmetric bending mode."
              }
            },
            {
              src: "assets/img/optparam/mode2.jpg",
              caption: {
                it: "Analisi modale — 2ª frequenza propria (995,89 Hz): modo torsionale della campata.",
                en: "Modal analysis — 2nd natural frequency (995.89 Hz): torsional span mode."
              }
            },
            {
              src: "assets/img/optparam/mode3.jpg",
              caption: {
                it: "Analisi modale — 3ª frequenza propria (1.278,4 Hz): modo flessionale verticale simmetrico in chiave.",
                en: "Modal analysis — 3rd natural frequency (1,278.4 Hz): symmetric vertical crown bending mode."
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
        it: "Modellazione 3D parametrica e caratterizzazione FEA di una struttura lattiginosa TPMS",
        en: "Parametric 3D Modeling & Gibson-Ashby FEA of a Mathematical TPMS Lattice"
      },
      short: {
        it: "Ricostruzione CAD parametrica in SolidWorks di una superficie matematica implicita con controllo di curvatura (analisi zebra) e campagna FEA di compressione su 5 spessori (0,2–1,0 mm) per l'estrazione dei parametri di Gibson-Ashby.",
        en: "Parametric SolidWorks reconstruction of an implicit mathematical surface with zebra curvature verification, followed by a 5-thickness compression FEA sweep (0.2–1.0 mm) to extract Gibson-Ashby scaling laws."
      },
      tags: ["SolidWorks", "SolidWorks Simulation", "MATLAB", "TPMS / Gibson-Ashby"],
      kpis: [
        { val: { it: "5 spessori", en: "5 thicknesses" }, lbl: { it: "Campagna FEA parametrica (0,2 ÷ 1,0 mm)", en: "Parametric FEA sweep (0.2 to 1.0 mm wall)" } },
        { val: "312–2042", lbl: { it: "Rigidezza a compressione [N/mm] (292 → 1575 mm³)", en: "Compressive stiffness [N/mm] (292 → 1575 mm³)" } },
        { val: { it: "C1 = 1,3–2,8", en: "C1 = 1.3–2.8" }, lbl: { it: "Costante Gibson-Ashby estratta (0,4 ÷ 1,0 mm)", en: "Extracted Gibson-Ashby C1 constant (0.4–1.0 mm)" } },
        { val: "G2 Zebra", lbl: { it: "Continuità di curvatura e controllo residui su 6 punti", en: "Curvature continuity & 6-point implicit residual check" } }
      ],
      meta: {
        context: { it: "Corso di Tecniche Avanzate CAD (TAPAC — Progetti 3 & 5 · Voto 30 e lode)", en: "Advanced Methods for CAD (TAPAC — Projects 3 & 5 · Grade 30 cum laude)" },
        period: { it: "A.A. 2023/2024", en: "A.Y. 2023/2024" },
        partner: { it: "Università degli Studi di Roma \"Tor Vergata\"", en: "Tor Vergata University of Rome" },
        role: { it: "Progetto individuale completo (MATLAB, modellazione superfici CAD, campagna FEA e caratterizzazione Gibson-Ashby)", en: "Individual project (MATLAB surface sampling, CAD surface modeling, FEA sweep & Gibson-Ashby analysis)" }
      },
      sections: [
        {
          id: "modellazione",
          title: { it: "Ricostruzione CAD da equazione matematica implicita (TAPAC 3)", en: "CAD Reconstruction from Implicit Equations (TAPAC 3)" },
          paragraphs: {
            it: [
              "Partendo dalla visualizzazione in **MATLAB** di una superficie triplamente periodica (TPMS) definita da equazione implicita e sfruttandone la simmetria ad ottanti, è stato ricostruito in **SolidWorks** un ottante unitario tramite curve di livello esplicitate su piani paralleli lungo *z*, sei superfici ausiliarie di sweep ruotate di 90° per controllare tangenza e curvatura ai bordi, e una superficie di riempimento vincolata in curvatura.",
              "L'accuratezza dell'approssimazione è stata quantificata valutando i residui dell'equazione implicita su **6 punti campionati** (errore minimo nella zona centrale fino a −0,0476, crescente vicino ai bordi vincolati dallo sweep) e verificando le strisce zebra. La cella base di lato π mm è stata resa completamente scalabile via tabella equazioni SolidWorks (compensando lo spessore prima dello scaling) e consolidata con **micro-sfere parametriche agli spigoli** per risolvere le giunzioni non-manifold in fase di ripetizione booleana."
            ],
            en: [
              "Starting from **MATLAB** plots of an implicit Triply Periodic Minimal Surface (TPMS) and leveraging octant symmetry, one-eighth of the unit cell was reconstructed in **SolidWorks** using iso-contour curves on parallel *z*-planes, six 90° auxiliary sweep patches controlling boundary tangency/curvature, and a curvature-continuous filled surface.",
              "Accuracy was checked via implicit-equation residuals across **6 sampled points** (tightest near the center down to −0.0476) and zebra stripe analysis. The π mm base cell was parameterized via SolidWorks equations (pre-compensating wall thickness before scaling) and fitted with **parametric corner spheres** to guarantee robust Boolean merging across the periodic 3D lattice."
            ]
          },
          figures: [
            {
              src: "assets/img/lattice/matlab_cell.jpg",
              caption: {
                it: "Visualizzazione della cella matematica implicita originale generata in MATLAB prima della ricostruzione CAD.",
                en: "Original implicit mathematical unit cell plotted in MATLAB prior to CAD reconstruction."
              }
            },
            {
              src: "assets/img/lattice/fill_surface.jpg",
              caption: {
                it: "Costruzione dell'ottante in SolidWorks: superficie di riempimento con vincolo di curvatura sulle 6 superfici di sweep e curve di livello.",
                en: "Octant construction in SolidWorks: curvature-constrained filled surface guided by 6 auxiliary sweep patches and z-level contours."
              }
            },
            {
              src: "assets/img/tpms/lattice_3d.jpg",
              caption: {
                it: "Reticolo 3D parametrico finale costruito per ripetizione e unione solida delle celle unitarie.",
                en: "Final 3D parametric lattice obtained by periodic replication and Boolean union."
              }
            },
            {
              src: "assets/img/tpms/zebra.jpg",
              caption: {
                it: "Analisi delle strisce zebra: continuità regolare della curvatura tra celle adiacenti attorno alla micro-sfera di giunzione.",
                en: "Zebra stripe analysis verifying smooth curvature continuity across adjacent cells around the junction sphere."
              }
            }
          ]
        },
        {
          id: "fea",
          title: { it: "Campagna FEA a compressione e legge di Gibson-Ashby (TAPAC 5)", en: "Compression FEA Sweep & Gibson-Ashby Law (TAPAC 5)" },
          paragraphs: {
            it: [
              "Il reticolo in **ABS** (cella cubica di inviluppo 20×20×20 mm³) è stato solidalizzato tra due piastre spesse (inferiore 3 mm, superiore 4–10 mm per trascurarne la deformabilità flessionale) per distribuire uniformemente un carico assiale di **50 N** su **5 simulazioni FEA a mesh solida fine** al variare dello spessore di parete (0,2 → 1,0 mm).",
              "I grafici elaborati in MATLAB dimostrano che l'aumento di rigidezza domina l'incremento di massa: oltre 0,4 mm il rapporto **peso/rigidezza decresce sensibilmente**. Normalizzando modulo e densità relativa rispetto a un cubo pieno dello stesso materiale, le costanti *C*_{1} estratte per la legge di Gibson-Ashby (comportamento flessionale) rientrano perfettamente nell'intervallo teorico per tutti gli spessori da 0,4 a 1,0 mm:"
            ],
            en: [
              "The **ABS** lattice (20×20×20 mm³ cubic envelope) was bonded between thick end-plates (3 mm bottom, 4–10 mm top to suppress plate bending) to apply a uniform **50 N** compressive load across **5 fine-mesh solid FEA runs** spanning wall thicknesses from 0.2 to 1.0 mm.",
              "MATLAB post-processing confirms that stiffness gains outpace mass growth, with the **weight-to-stiffness ratio dropping sharply above 0.4 mm**. Normalizing against a solid reference cube yields Gibson-Ashby *C*_{1} constants well within established bending-dominated cellular solid bounds from 0.4 to 1.0 mm:"
            ]
          },
          bullets: {
            it: [
              "*t* = 0,2 mm: volume 292,31 mm³ · rigidezza **312 N/mm** · *C*_{1} = 5,8",
              "*t* = 0,4 mm: volume 585,14 mm³ · rigidezza **602 N/mm** · *C*_{1} = 2,8",
              "*t* = 0,6 mm: volume 879,24 mm³ · rigidezza **1.084 N/mm** · *C*_{1} = 2,2",
              "*t* = 0,8 mm: volume 1.274,75 mm³ · rigidezza **1.632 N/mm** · *C*_{1} = 1,6",
              "*t* = 1,0 mm: volume 1.575,25 mm³ · rigidezza **2.042 N/mm** · *C*_{1} = 1,3 (oltre a sondaggio degli hotspot di snervamento per la stima critica di *C*_{2})."
            ],
            en: [
              "*t* = 0.2 mm: volume 292.31 mm³ · stiffness **312 N/mm** · *C*_{1} = 5.8",
              "*t* = 0.4 mm: volume 585.14 mm³ · stiffness **602 N/mm** · *C*_{1} = 2.8",
              "*t* = 0.6 mm: volume 879.24 mm³ · stiffness **1,084 N/mm** · *C*_{1} = 2.2",
              "*t* = 0.8 mm: volume 1,274.75 mm³ · stiffness **1,632 N/mm** · *C*_{1} = 1.6",
              "*t* = 1.0 mm: volume 1,575.25 mm³ · stiffness **2,042 N/mm** · *C*_{1} = 1.3 (plus local yield-stress probing for critical *C*_{2} assessment)."
            ]
          },
          figures: [
            {
              src: "assets/img/tpms/fem_mesh.jpg",
              caption: {
                it: "Mesh solida fine sul provino cellulare 2×2×2 in ABS con piastre rigide di carico (50 N) e incastro alla base.",
                en: "Fine solid tetrahedral mesh on the 2×2×2 ABS lattice specimen with rigid loading end-plates (50 N)."
              }
            },
            {
              src: "assets/img/tpms/fem_disp.jpg",
              caption: {
                it: "Mappa degli spostamenti risultanti URES (max 0,160 mm a t = 0,2 mm) sotto carico di compressione assiale di 50 N.",
                en: "Resultant displacement contour URES (max 0.160 mm at t = 0.2 mm) under 50 N axial compression."
              }
            },
            {
              src: "assets/img/tpms/stiffness_plot.png",
              caption: {
                it: "Andamento della rigidezza assiale [N/mm] al variare dello spessore di parete (0,2–1,0 mm).",
                en: "Compressive stiffness [N/mm] vs. wall thickness (0.2–1.0 mm) plotted in MATLAB."
              }
            },
            {
              src: "assets/img/lattice/weight_stiffness.png",
              caption: {
                it: "Rapporto peso/rigidezza in funzione dello spessore: crollo netto oltre 0,4 mm a conferma del guadagno di efficienza strutturale.",
                en: "Weight-to-stiffness ratio vs. wall thickness showing a pronounced drop beyond 0.4 mm."
              }
            },
            {
              src: "assets/img/lattice/yield_probes.jpg",
              caption: {
                it: "Sondaggio nodale degli hotspot tensionali (1,37–4,62 MPa) per la valutazione critica del parametro C2 di Gibson-Ashby.",
                en: "Nodal stress probing of peak hotspots (1.37–4.62 MPa) used to evaluate Gibson-Ashby strength parameter C2."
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
        it: "Ottimizzazione topologica SIMP & stampa 3D di un gancio strutturale",
        en: "SIMP Topology Optimization & FDM 3D Printing of a Structural Hook"
      },
      short: {
        it: "4 iterazioni progressive di ottimizzazione topologica SIMP in SolidWorks (mono e multi-loadcase), ricostruzione organica con Power Surfacing, verifica statica FEA e preparazione di stampa 3D in Z-ABS ottimizzando orientamento dei layer e supporti.",
        en: "4 progressive SIMP topology optimization iterations in SolidWorks (single & multi-loadcase), organic NURBS reconstruction via Power Surfacing, final FEA verification, and Z-ABS FDM build-orientation optimization."
      },
      tags: ["SolidWorks Simulation", "SIMP Topology", "Power Surfacing", "Z-Suite / FDM"],
      kpis: [
        { val: { it: "4 iterazioni", en: "4 iterations" }, lbl: { it: "Affinamento progressivo dominio & appoggio inferiore", en: "Progressive domain & lower support-pad refinement" } },
        { val: { it: "1,97 MPa", en: "1.97 MPa" }, lbl: { it: "Picco Von Mises finale (< 30 MPa rottura Z-ABS)", en: "Final peak Von Mises stress (vs. 30 MPa ABS UTS)" } },
        { val: "5 g · 0% infill", lbl: { it: "2 shell, layer 0,20 mm su Zortrax M200 Plus (55 min)", en: "2 shells, 0.20 mm layer on Zortrax M200 Plus (55 min)" } },
        { val: "DfAM", lbl: { it: "Orientamento layer per evitare taglio interlaminare", en: "Layer orientation chosen against inter-layer shear" } }
      ],
      meta: {
        context: { it: "Corso di Tecniche Avanzate CAD (TAPAC — Progetto 8 · Voto 30 e lode)", en: "Advanced Methods for CAD (TAPAC — Project 8 · Grade 30 cum laude)" },
        period: { it: "A.A. 2023/2024", en: "A.Y. 2023/2024" },
        partner: { it: "Università degli Studi di Roma \"Tor Vergata\"", en: "Tor Vergata University of Rome" },
        role: { it: "Ottimizzazione topologica iterativa (4 studi), ricostruzione CAD organica, verifica FEM e preparazione G-code FDM", en: "4-stage iterative topology optimization, organic CAD reconstruction, FEA verification & FDM slicing" }
      },
      sections: [
        {
          id: "iterazioni",
          title: { it: "4 studi iterativi di ottimizzazione topologica SIMP", en: "4 Iterative SIMP Topology Optimization Studies" },
          paragraphs: {
            it: [
              "Partendo da un dominio parallelepipedo ricavato per sottrazione booleana della zona vietata, sono stati condotti **4 studi topologici successivi** in SolidWorks Simulation con obiettivo di minimizzazione della massa e vincolo tensionale al 90% del carico a rottura dell'ABS (30 MPa), piano di simmetria centrale e carico verticale arrotondato prudenzialmente a **13 N** (a fronte di 12,85 N nominali).",
              "I primi due studi hanno rivelato la tendenza naturale della struttura a scaricare la flessione contro la piastra metallica inferiore: introducendo nello Studio 3 e ampliando nello Studio 4 una zona di appoggio vincolata in basso, lo slider di massa ha mostrato un **cut-off netto** generando due tiranti superiori e due puntoni inferiori distinti. È stato inoltre confrontato uno studio **multi-loadcase** con forza orizzontale di 4,7 N, poi scartato per l'instabilità del singolo puntone inferiore risultante."
            ],
            en: [
              "Starting from a bounding block minus keep-out regions, **4 sequential topology studies** were executed in SolidWorks Simulation minimizing mass under a 90% ABS ultimate-strength limit (30 MPa), central symmetry, and a conservative **13 N** vertical load (vs. 12.85 N nominal).",
              "Studies 1–2 revealed natural bending transfer against the lower rear plate; adding and expanding a lower support-contact pad in Studies 3–4 produced a **sharp density cut-off** yielding two upper tension arms and two lower compression struts. A **multi-loadcase** study adding 4.7 N horizontal load was also evaluated and discarded due to buckling risk on its single lower strut."
            ]
          },
          figures: [
            {
              src: "assets/img/hook/study1_opt.jpg",
              caption: {
                it: "Studio topologico 1 sul dominio ampio iniziale: individuazione dei percorsi principali di carico attorno ai fori viti.",
                en: "Topology Study 1 on the initial broad domain identifying primary load paths around mounting holes."
              }
            },
            {
              src: "assets/img/hook/study4_opt.jpg",
              caption: {
                it: "Studio topologico 4 (finale): ampliamento della zona inferiore e cut-off netto con due puntoni d'appoggio separati.",
                en: "Final Topology Study 4 with expanded lower domain and crisp density cut-off forming twin lower support struts."
              }
            },
            {
              src: "assets/img/hook/mesh_overlay.jpg",
              caption: {
                it: "Sovrapposizione tra la mesh organica SIMP e la prima ricostruzione solida in Power Surfacing.",
                en: "Overlay of the raw SIMP density mesh and the reconstructed Power Surfacing organic solid."
              }
            }
          ]
        },
        {
          id: "verifica",
          title: { it: "Ricostruzione CAD, verifica FEA e scelte di stampa 3D", en: "CAD Reconstruction, FEA & FDM Build Strategy" },
          paragraphs: {
            it: [
              "La mesh ottimizzata è stata ricalcata in SolidWorks con **Power Surfacing** terminando i puntoni inferiori su superfici piane di appoggio e raccordando le sedi del gancio per agevolare la stampa. La verifica statica finale conferma un ampio margine strutturale: picco di Von Mises **1,973 MPa** (oltre 15× inferiore alla rottura dell'ABS) e deformazione equivalente massima **5,955×10⁻⁴**.",
              "In **Z-Suite** (Zortrax M200/M300 Plus, Z-ABS, layer 0,20 mm) sono stati confrontati l'appoggio sulla faccia posteriore e la stampa laterale: è stato scelto l'**appoggio sulla base posteriore** con **2 shell e 0% infill** (~5 g, 55 min, supporti snelliti sotto i bridge) per ridurre drasticamente i supporti ed evitare di sollecitare l'adesione tra layer a taglio."
            ],
            en: [
              "The topology mesh was traced in SolidWorks using **Power Surfacing** with flat support pads and print-friendly fillets. Final static FEA confirmed a large safety margin: **1.973 MPa** peak Von Mises stress (>15× below ABS UTS) and **5.955×10⁻⁴** maximum equivalent strain.",
              "In **Z-Suite** (Zortrax M200/M300 Plus, Z-ABS, 0.20 mm layer height), flat rear-base orientation outperformed sideways printing: using **2 shells and 0% infill** (~5 g, 55 min, trimmed bridge supports) minimized support removal and avoided inter-layer shear loading."
            ]
          },
          figures: [
            {
              src: "assets/img/gancio/fem_strain.jpg",
              caption: {
                it: "Verifica FEA finale sul gancio ricostruito: tensione di Von Mises (picco 1,973 MPa).",
                en: "Final FEA verification on the reconstructed hook: Von Mises stress (1.973 MPa peak)."
              }
            },
            {
              src: "assets/img/hook/strain_final.jpg",
              caption: {
                it: "Verifica FEA finale: mappa delle deformazioni equivalenti ESTRN (picco 5,955×10⁻⁴).",
                en: "Final FEA verification: equivalent strain contour ESTRN (5.955×10⁻⁴ peak)."
              }
            },
            {
              src: "assets/img/gancio/slicing_3d.jpg",
              caption: {
                it: "Anteprima di stampa in Z-Suite (Zortrax M200 Plus, Z-ABS): orientamento ottimizzato sulla base e supporti semplificati.",
                en: "Z-Suite build preview (Zortrax M200 Plus, Z-ABS) with optimized flat base orientation and simplified supports."
              }
            },
            {
              src: "assets/img/hook/zsuite_section.jpg",
              caption: {
                it: "Vista in sezione del G-code in Z-Suite evidenziando la struttura cava ultra-leggera a 2 shell e 0% riempimento.",
                en: "Cross-sectional G-code preview in Z-Suite illustrating the ultra-lightweight 2-shell, 0%-infill hollow cross-section."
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
        it: "Meccanismi flessibili: modello di Howell, FEM e simulazioni RecurDyn (Discrete & Full Flex)",
        en: "Compliant Mechanisms: Howell Pseudo-Rigid, FEM & RecurDyn Flex-Multibody"
      },
      short: {
        it: "Modellazione e validazione incrociata di meccanismi cedevoli attraverso metodo analitico pseudo-rigido di Howell, analisi FEM a elementi shell (2,5–20 N) e simulazioni multibody flessibili in RecurDyn (Discrete-Flex 48 beam vs Full-Flex).",
        en: "Cross-validation of compliant mechanisms comparing Howell's analytical pseudo-rigid body model, shell-element FEM (2.5–20 N), and RecurDyn flexible multibody dynamics (48-beam Discrete-Flex vs. Full-Flex)."
      },
      tags: ["RecurDyn", "SolidWorks", "MATLAB", "Howell PRBM", "Flexible Multibody"],
      kpis: [
        { val: "48 beam", lbl: { it: "Discretizzazione Discrete-Flex (EN 10270-1, 206 GPa)", en: "Discrete-Flex beam chain (EN 10270-1, 206 GPa)" } },
        { val: "136 MPa", lbl: { it: "Stress massimo reale Full-Flex (vs 322–728 MPa analitico)", en: "True Full-Flex peak stress (vs. 322–728 MPa analytical)" } },
        { val: "10 → 50 °/s", lbl: { it: "Rampa dinamica 60 s per effetti elastici e inerziali", en: "60 s speed ramp capturing elastic & inertial effects" } },
        { val: { it: "3 metodi", en: "3 methods" }, lbl: { it: "Benchmark Howell PRBM · SolidWorks FEM · RecurDyn", en: "Howell PRBM · SolidWorks FEM · RecurDyn benchmark" } }
      ],
      meta: {
        context: { it: "Corso di Tecniche Avanzate CAD (TAPAC — Progetti 9 & 10 · Voto 30 e lode)", en: "Advanced Methods for CAD (TAPAC — Projects 9 & 10 · Grade 30 cum laude)" },
        period: { it: "A.A. 2023/2024", en: "A.Y. 2023/2024" },
        partner: { it: "Università degli Studi di Roma \"Tor Vergata\"", en: "Tor Vergata University of Rome" },
        role: { it: "Derivazione analitica Howell, modelli SolidWorks/RecurDyn, post-processing MATLAB e analisi critica delle tensioni", en: "Howell analytical derivation, SolidWorks/RecurDyn models, MATLAB post-processing & stress analysis" }
      },
      sections: [
        {
          id: "howell",
          title: { it: "Modello pseudo-rigido di Howell vs simulazioni FEM shell (TAPAC 9)", en: "Howell Pseudo-Rigid Body Model vs. Shell FEM (TAPAC 9)" },
          paragraphs: {
            it: [
              "Nella prima parte (TAPAC 9) un meccanismo cedevole composto da corpo rigido e due aste flessibili in ABS (una incastrata–libera e una incastrata–incastrata) è stato ricondotto a un quadrilatero articolato pseudo-rigido equivalente mediante le formule di **Howell** (*γ* = 0,8517): rigidezza torsionale *K* = 8,633 N·mm/deg a distanza 44,49 mm sul ramo incastrato–libero, e *K* = 19,728 N·mm/deg a 19,279 mm dal telaio su ciascuna delle due cerniere del ramo incastrato–incastrato.",
              "Il modello multibody 3D con molle torsionali (rampa 0 → 20 N in 10 s, mantenimento fino a 15 s) è stato confrontato con **6 simulazioni FEM a elementi shell** (2,5, 5, 7,5, 10, 15 e 20 N). La **traiettoria del punto medio** mostra un ottimo accordo fino a 20 N, mentre lo spostamento angolare evidenzia uno scostamento ai carichi medio-bassi (che si riduce a 20 N) dovuto al rilascio rotazionale sulla cerniera del ramo sinistro."
            ],
            en: [
              "In Part 1 (TAPAC 9), a compliant mechanism combining a rigid coupler with two ABS flexural beams (one fixed-free, one fixed-fixed) was converted into an equivalent four-bar pseudo-rigid body model via **Howell's formulation** (*γ* = 0.8517): torsional stiffness *K* = 8.633 N·mm/deg at 44.49 mm on the fixed-free arm, and *K* = 19.728 N·mm/deg at 19.279 mm on each fixed-fixed joint.",
              "The 3D multibody model with torsional springs (0 → 20 N ramp over 10 s, hold to 15 s) was validated against **6 shell-element FEM simulations** (2.5, 5, 7.5, 10, 15, and 20 N). The **midpoint trajectory** matched closely even at 20 N, while coupler rotation revealed a low-load offset (closing at 20 N) caused by hinge rotation relieving beam curvature on the pinned branch."
            ]
          },
          figures: [
            {
              src: "assets/img/flex/howell_schema.png",
              caption: {
                it: "Schema cinematico del meccanismo flessibile (asta incastrata–cerniera e asta incastrata–incastrata) analizzato con il metodo di Howell.",
                en: "Kinematic schematic of the compliant mechanism solved via Howell's pseudo-rigid body method."
              }
            },
            {
              src: "assets/img/flex/prbm_cad.jpg",
              caption: {
                it: "Modello CAD 3D del quadrilatero articolato pseudo-rigido equivalente con 3 cerniere elastiche torsionali.",
                en: "3D CAD model of the equivalent pseudo-rigid four-bar mechanism with 3 torsional spring joints."
              }
            },
            {
              src: "assets/img/flex/prbm_vs_fem_traj.png",
              caption: {
                it: "Traiettoria del punto medio del corpo rigido: ottimo accordo tra curva multibody continua (blu) e sonde FEM shell fino a 20 N (arancione).",
                en: "Midpoint trajectory comparison showing tight agreement between continuous PRBM multibody (blue) and shell FEM probes up to 20 N (orange)."
              }
            },
            {
              src: "assets/img/flex/fem_5n_disp.jpg",
              caption: {
                it: "Deformata FEM a elementi shell sotto carico orizzontale di 5 N (spostamento risultante URES max 19,43 mm).",
                en: "Shell-element FEM deformed shape under 5 N horizontal force (max URES displacement 19.43 mm)."
              }
            }
          ]
        },
        {
          id: "recurdyn",
          title: { it: "Simulazioni Flex-Multibody in RecurDyn: Discrete-Flex vs Full-Flex (TAPAC 10)", en: "RecurDyn Flex-Multibody: Discrete-Flex vs. Full-Flex (TAPAC 10)" },
          paragraphs: {
            it: [
              "Nella seconda parte (TAPAC 10) il meccanismo con lamina elastica in acciaio al carbonio **EN 10270-1 classe SM** (*E* = 206 GPa, *G* = 81,5 GPa, *ρ* = 7,85 kg/dm³) è stato simulato in **RecurDyn** confrontando **Discrete-Flex** (48 elementi beam con molle torsionali) e **Full-Flex** (mesh shell diretta della lamina) in due regimi: quasi-statico (*ω* = 2π/30 rad/s, 1 giro in 30 s) e dinamico con rampa **10 → 50 °/s** in 60 s.",
              "Traiettorie del baricentro di biella e coppie motrici (inclusa l'inversione di segno quando l'energia elastica immagazzinata spinge il meccanismo e la crescita d'ampiezza dovuta alle forze d'inerzia nella rampa) risultano **praticamente sovrapposte**. Sotto il profilo tensionale emerge però una lezione chiave: il contour **Full-Flex** rileva *σ*_{max} = 136 MPa in entrambi i regimi (*t* = 7,53 s e 8,4 s), mentre la formula semplificata *σ* = (*M* / *I*) · (*h* / 2) applicata alla coppia totale sovrastima fortemente gli stress (322 MPa e 728 MPa) inglobando i contributi inerziali e trascurando il rilascio rotazionale della cerniera."
            ],
            en: [
              "In Part 2 (TAPAC 10), a compliant crank-rocker with a carbon-steel flexure (**EN 10270-1 SM**, *E* = 206 GPa, *G* = 81.5 GPa, *ρ* = 7.85 kg/dm³) was modeled in **RecurDyn** comparing **Discrete-Flex** (48 beam elements + torsional springs) against **Full-Flex** (directly meshed flexible blade) under both quasi-static rotation (*ω* = 2π/30 rad/s, 30 s/rev) and a 60 s velocity ramp (**10 → 50 °/s**).",
              "Coupler trajectories and driving torques—clearly capturing torque sign reversal from elastic energy release and dynamic inertial growth along the ramp—**nearly coincide**. For stresses, however, Full-Flex contours give a true peak of *σ*_{max} = 136 MPa (*t* = 7.53 s and 8.4 s), whereas estimating stress analytically via *σ* = (*M* / *I*) · (*h* / 2) from total crank torque grossly overpredicts (322 and 728 MPa) by lumping inertial loads and ignoring hinge rotation relief."
            ]
          },
          figures: [
            {
              src: "assets/img/recurdyn/fullflex_model.jpg",
              caption: {
                it: "Modello Full-Flex del meccanismo flessibile in ambiente RecurDyn con lamina flessibile meshata in acciaio EN 10270-1.",
                en: "Full-Flex compliant mechanism model in RecurDyn featuring the meshed EN 10270-1 steel flexible blade."
              }
            },
            {
              src: "assets/img/flex/prbm_vs_fem_angle.png",
              caption: {
                it: "Confronto dell'angolo di rotazione del corpo massivo tra modello multibody (blu) e sonde FEM (arancione) nel progetto TAPAC 9.",
                en: "Coupler rotation angle comparison between multibody PRBM (blue) and shell FEM probes (orange) in TAPAC 9."
              }
            },
            {
              src: "assets/img/recurdyn/trajectory_plot.png",
              caption: {
                it: "Traiettoria del baricentro di biella durante la rampa 10–50 °/s in RecurDyn: sovrapposizione quasi perfetta tra Discrete-Flex e Full-Flex.",
                en: "Coupler center-of-mass trajectory during the 10–50 °/s ramp in RecurDyn showing near-perfect Discrete-Flex vs. Full-Flex agreement."
              }
            },
            {
              src: "assets/img/recurdyn/torque_plot.png",
              caption: {
                it: "Coppia motrice nel tempo sotto rampa 10–50 °/s (0–60 s): evidenza dei contributi elastici periodici e dell'amplificazione inerziale crescente.",
                en: "Crank driving torque across the 60 s velocity ramp illustrating elastic energy recovery and growing inertial amplitude."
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
        it: "Ottimizzazione di strutture cellulari di Voronoi tramite pipeline MATLAB → SolidWorks",
        en: "Iterative Voronoi Cellular Structure Optimization (MATLAB → SolidWorks Pipeline)"
      },
      short: {
        it: "Sviluppo di una pipeline MATLAB → SolidWorks per generare e ottimizzare iterativamente in peso una tassellatura strutturale di Voronoi simmetrica (20 vertici, vincolo di spaziatura minima 50 mm) su un dominio 900×900 mm.",
        en: "Automated MATLAB-to-SolidWorks workflow generating and iteratively weight-optimizing a symmetric 20-seed Voronoi structural tessellation (50 mm minimum spacing constraint) on a 900×900 mm domain."
      },
      tags: ["MATLAB", "SolidWorks", "Voronoi Tessellation", "Generative Design"],
      kpis: [
        { val: { it: "4 iterazioni", en: "4 iterations" }, lbl: { it: "Evoluzione topologica mirata alla riduzione peso", en: "Progressive topological weight-minimization steps" } },
        { val: "10 + 10", lbl: { it: "Vertici generati e specchiati rispetto a y = 450 mm", en: "Seed points mirrored symmetrically across y = 450 mm" } },
        { val: "≥ 50 mm", lbl: { it: "Vincolo geometrico di distanza minima tra vertici", en: "Minimum inter-vertex spacing constraint" } },
        { val: "MATLAB → CAD", lbl: { it: "Esportazione automatica coordinate in SolidWorks", en: "Automated vertex export to SolidWorks sketch/solid" } }
      ],
      meta: {
        context: { it: "Corso di Tecniche Avanzate CAD (TAPAC — Progetto 4 · Voto 30 e lode)", en: "Advanced Methods for CAD (TAPAC — Project 4 · Grade 30 cum laude)" },
        period: { it: "A.A. 2023/2024", en: "A.Y. 2023/2024" },
        partner: { it: "Università degli Studi di Roma \"Tor Vergata\"", en: "Tor Vergata University of Rome" },
        role: { it: "Progetto individuale: scripting MATLAB per generazione tassellatura Voronoi, esportazione dati e modellazione CAD in SolidWorks", en: "Individual project: MATLAB Voronoi scripting, automated data export & SolidWorks solid modeling" }
      },
      sections: [
        {
          id: "iterazioni",
          title: { it: "Strategia di posizionamento dei vertici e riduzione progressiva del peso", en: "Seed Placement Strategy & Progressive Weight Reduction" },
          paragraphs: {
            it: [
              "Sfruttando la simmetria del dominio 900×900 mm con intaglio centrale, lo script MATLAB genera i primi 10 punti seme nella metà superiore e li specchia automaticamente rispetto all'asse *y* = 450 mm, esportando le coordinate dei segmenti della tassellatura di Voronoi per la ricostruzione immediata del reticolo in **SolidWorks**.",
              "Attraverso **4 iterazioni mirate** (rispettando il vincolo di distanza minima 50 mm tra vertici), si è passati da una distribuzione equispaziata lungo la linea media (Tentativo 1) al raggruppamento compatto in cluster simmetrici (Tentativi 2 e 3), fino alla **configurazione ottima finale (Tentativo 4)**: due cluster compatti da 10 punti posizionati strategicamente verso l'estremità destra del dominio per sfruttare i tre bordi esterni come taglio geometrico dei lati dei poligoni, ottenendo la struttura complessivamente più leggera."
            ],
            en: [
              "Exploiting symmetry of the notched 900×900 mm design domain, a custom MATLAB script defines 10 seed points in the upper half and mirrors them across *y* = 450 mm, exporting Voronoi edge matrices directly into **SolidWorks** for rapid solid lattice generation.",
              "Across **4 targeted iterations** under a 50 mm minimum seed-spacing constraint, the layout evolved from uniform centerline spacing (Attempt 1) through clustered configurations (Attempts 2–3) to the **lightest optimal layout (Attempt 4)**: two compact 10-seed clusters placed strategically near the right boundary so that the three surrounding domain edges clip polygon wall lengths and minimize total structural mass."
            ]
          },
          figures: [
            {
              src: "assets/img/voronoi/sud1.png",
              caption: {
                it: "Iterazione 1: vertici equispaziati lungo la linea media per validare la pipeline MATLAB → SolidWorks.",
                en: "Iteration 1: evenly spaced seeds along the domain centerline to validate the MATLAB → SolidWorks pipeline."
              }
            },
            {
              src: "assets/img/voronoi/sud2.png",
              caption: {
                it: "Iterazione 2: raggruppamento locale in cluster simmetrici da 5 punti rispettando il vincolo dei 50 mm.",
                en: "Iteration 2: localized symmetric 5-point clusters respecting the 50 mm minimum spacing rule."
              }
            },
            {
              src: "assets/img/voronoi/sud3.png",
              caption: {
                it: "Iterazione 3: impacchettamento denso al centro del dominio (scartata perché più pesante della 2ª).",
                en: "Iteration 3: dense central packing (discarded due to higher total wall length than Iteration 2)."
              }
            },
            {
              src: "assets/img/voronoi/sud4.png",
              caption: {
                it: "Iterazione 4 (ottima finale): due cluster da 10 punti posizionati presso i tre bordi destri per troncare i lati del reticolo e minimizzare il peso.",
                en: "Iteration 4 (final optimum): dual 10-point clusters positioned near the right edges to clip polygon struts and minimize weight."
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
        it: "Modellazione ergonomica SubD / NURBS (Power Surfacing) & rendering di un trapano avvitatore",
        en: "Ergonomic Power Drill Modeling via SubD / NURBS Power Surfacing & Rendering"
      },
      short: {
        it: "Modellazione avanzata di superfici organiche ergonomiche con suddivisione SubD e conversione NURBS in SolidWorks (Power Surfacing), integrazione del mandrino meccanico e rendering fotorealistico in ambiente officina.",
        en: "Advanced organic surface modeling using SubD subdivision and NURBS conversion in SolidWorks (Power Surfacing), mechanical chuck integration, and photorealistic workshop rendering."
      },
      tags: ["SolidWorks", "Power Surfacing", "SubD / NURBS", "Rendering"],
      kpis: [
        { val: "SubD → NURBS", lbl: { it: "Scocca organica continua convertita in solido CAD", en: "Organic SubD shell converted to solid NURBS CAD" } },
        { val: { it: "Ergonomia", en: "Ergonomics" }, lbl: { it: "Impugnatura sagomata, feritoie e sedi comandi", en: "Sculpted grip, cooling vents & trigger housings" } },
        { val: "Hybrid CAD", lbl: { it: "Integrazione superfici libere + meccanica parametrica", en: "Freeform surfacing merged with parametric mechanics" } },
        { val: { it: "30 e lode", en: "30 cum laude" }, lbl: { it: "Corso Tecniche Avanzate CAD (TAPAC 1)", en: "Advanced Methods for CAD (TAPAC 1)" } }
      ],
      meta: {
        context: { it: "Corso di Tecniche Avanzate CAD (TAPAC — Progetto 1 · Voto 30 e lode)", en: "Advanced Methods for CAD (TAPAC — Project 1 · Grade 30 cum laude)" },
        period: { it: "2024", en: "2024" },
        partner: { it: "Università degli Studi di Roma \"Tor Vergata\"", en: "Tor Vergata University of Rome" },
        role: { it: "Modellazione SubD completa, conversione NURBS, modellazione mandrino e composizione rendering fotorealistico", en: "Complete SubD modeling, NURBS conversion, chuck modeling & photorealistic rendering" }
      },
      sections: [
        {
          id: "modellazione",
          title: { it: "Workflow ibrido SubD / NURBS in SolidWorks", en: "Hybrid SubD / NURBS Workflow in SolidWorks" },
          paragraphs: {
            it: [
              "La progettazione di utensili portatili unisce due mondi opposti: superfici esterne ergonomiche a doppia curvatura difficili da parametrizzare con soli schizzi tradizionali e interfacce meccaniche di precisione (mandrino, grilletto, griglie di ventilazione).",
              "Mediante il plug-in **Power Surfacing** in SolidWorks, il corpo del trapano avvitatore è stato scolpito con mesh di suddivisione (SubD) per garantire transizioni lisce lungo impugnatura, base batteria e carter motore, poi convertito in superfici NURBS solide così da applicare lavorazioni parametriche native (feritoie, sedi pulsanti, accoppiamento al mandrino) e rendering fotorealistico con illuminazione HDRI."
            ],
            en: [
              "Handheld power-tool design bridges two contrasting CAD worlds: doubly-curved ergonomic shells that are awkward to define purely with sketches, and high-precision mechanical interfaces (chuck, trigger, ventilation slots).",
              "Using **Power Surfacing** inside SolidWorks, the drill housing was sculpted with Subdivision (SubD) control cages for smooth grip-to-body transitions, then converted into solid NURBS geometry to add native parametric features (cooling vents, switch recesses, chuck mounting) and photorealistic HDRI rendering."
            ]
          },
          figures: [
            {
              src: "assets/img/trapano/render_workshop.jpg",
              cover: true,
              caption: {
                it: "Rendering fotorealistico finale del trapano avvitatore ambientato su banco da officina con illuminazione HDRI.",
                en: "Final photorealistic render of the cordless drill staged on a workshop bench with HDRI lighting."
              }
            },
            {
              src: "assets/img/drill/view_side.jpg",
              caption: {
                it: "Vista ortografica laterale del solido NURBS: ergonomia dell'impugnatura, raccordi a curvatura continua e gruppo mandrino.",
                en: "Side orthographic view of the final NURBS solid showing grip ergonomics, smooth transitions, and chuck assembly."
              }
            },
            {
              src: "assets/img/drill/view_front.jpg",
              caption: {
                it: "Vista frontale ortografica con mandrino autoserrante, grilletto e simmetria della scocca.",
                en: "Front orthographic view highlighting the chuck, trigger, and housing symmetry."
              }
            },
            {
              src: "assets/img/drill/view_top.jpg",
              caption: {
                it: "Vista dall'alto del carter superiore con selettore meccanico e transizione verso l'impugnatura.",
                en: "Top orthographic view showing the upper motor housing, selector switch, and grip blend."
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
        it: "Airless Basketball: design computazionale di metamateriali (Python + nTopology)",
        en: "Airless Basketball: Computational Metamaterial Design (Python + nTopology)"
      },
      short: {
        it: "Generazione algoritmica in Python (trimesh/NumPy) e modellazione implicita in nTopology di un pallone da basket senza camera d'aria basato su poliedri di Goldberg (ordine 4) con membrane a isole simmetriche per stampa 3D in PEBA/Flex-PLA.",
        en: "Algorithmic Python (trimesh/NumPy) and nTopology implicit design of a 3D-printed airless basketball built on Order-4 Goldberg dual polyhedra with symmetric island membranes for PEBA/Flex-PLA printing."
      },
      tags: ["Python", "nTopology", "MATLAB", "Trimesh / NumPy", "3D Printing (PEBA)"],
      kpis: [
        { val: { it: "Ordine 4", en: "Order 4" }, lbl: { it: "Topologia duale icosphere / poliedro di Goldberg", en: "Order-4 icosphere dual / Goldberg polyhedron" } },
        { val: { it: "Ø 236,7 mm", en: "Ø 236.7 mm" }, lbl: { it: "Raggio esterno regolamentare (118,35 / 110,35 mm)", en: "Regulation outer diameter (118.35 / 110.35 mm radii)" } },
        { val: { it: "0 conflitti", en: "0 conflicts" }, lbl: { it: "Distribuzione simmetrica a isole senza adiacenze", en: "Zero-conflict symmetric island membrane pattern" } },
        { val: "Watertight", lbl: { it: "Mesh STL chiuse + 6 grafi CSV generati da codice", en: "Watertight STL shells + 6 lattice CSV graphs by code" } }
      ],
      meta: {
        context: { it: "Progetto personale di ricerca & manifattura additiva (v1 → v2)", en: "Personal computational design & additive manufacturing project (v1 → v2)" },
        period: { it: "2025 – 2026", en: "2025 – 2026" },
        partner: { it: "Progetto individuale", en: "Independent personal project" },
        role: { it: "Ideazione, script MATLAB/Python di generazione topologica, workflow implicito nTopology e preparazione stampa 3D", en: "Concept, MATLAB/Python topological generator, nTopology implicit workflow & 3D print slicing" }
      },
      sections: [
        {
          id: "problema",
          title: { it: "L'idea: replicare il rimbalzo senza aria compressa", en: "The Idea: Engineering Bounce Without Compressed Air" },
          paragraphs: {
            it: [
              "Un pallone da basket 'airless' deve riprodurre peso, rigidezza radiale e restituzione elastica di un pallone tradizionale sfruttando esclusivamente la geometria del reticolo polimerico stampato in 3D, eliminando al contempo difetti geometrici sulle giunzioni tra spicchi (seams) e garantendo omogeneità di rimbalzo in ogni direzione.",
              "Il progetto si è evoluto in due generazioni: nella v1 la mappatura cellulare su spicchi CAD in nTopology, nella v2 un generatore computazionale interamente scritto in Python per ottenere una sfera geodetica duale perfettamente isotropa e priva di discontinuità."
            ],
            en: [
              "An airless basketball must replicate the mass, radial stiffness, and elastic rebound of an inflated ball purely through the mechanics of a 3D-printed polymer lattice—while eliminating seam artifacts and ensuring isotropic bounce response.",
              "The project evolved across two generations: v1 explored conformal CAD-face cell mapping in nTopology, whereas v2 moved to a custom Python computational generator producing a seamless, perfectly symmetric dual Goldberg geodesic lattice."
            ]
          },
          figures: [
            {
              src: "assets/img/airless/cad_cell_map.jpg",
              caption: {
                it: "Versione v1 in nTopology: mappatura conformale di una cella unitaria custom sulla superficie quadrangolata dello spicchio sferico.",
                en: "Version v1 in nTopology: conformal mapping of a custom unit cell onto the quadrangulated spherical panel."
              }
            },
            {
              src: "assets/img/airless/cell_screen.jpg",
              caption: {
                it: "Dettaglio della cella unitaria parametrica progettata per controllare spessore dei legamenti e modulo radiale del guscio.",
                en: "Detail of the parametric unit cell engineered to tune strut thickness and shell radial compliance."
              }
            }
          ]
        },
        {
          id: "metodologia",
          title: { it: "Generazione topologica in Python & fusione implicita in nTopology", en: "Python Topological Generator & nTopology Implicit Fusion" },
          paragraphs: {
            it: [
              "A partire dallo studio analitico iniziale in MATLAB sulle aree di esagoni e pentagoni del poliedro di Goldberg, nella v2 è stato sviluppato uno script Python (`genera_tutto.py` basato su `trimesh` e `numpy`) che costruisce una icosphere di ordine 4 e ne ricava automaticamente il grafo duale su due gusci concentrici (*R*_{ext} = 118,35 mm, *R*_{int} = 110,35 mm) collegati da puntoni radiali, esportando 6 file CSV di segmenti pronti per la grafizzazione implicita in nTopology.",
              "Per modulare localmente rigidezza e risposta elastica evitando la chiusura totale dei fori, lo script sfrutta i vertici dell'icosphere di ordine precedente (ordine 3) come insieme indipendente perfettamente simmetrico: questi diventano 'isole' di membrana esterna (spessore 0,8 mm verso l'interno) alternate allo sfondo di membrane interne, lasciando aperti i 12 pentagoni. L'algoritmo rileva gli spigoli di bordo libero (`edge_counts == 1`) e chiude i prismi producendo mesh STL garantite watertight."
            ],
            en: [
              "Building on preliminary MATLAB calculations for Goldberg polygon areas, v2 introduced a dedicated Python script (`genera_tutto.py` using `trimesh` and `numpy`) that generates an Order-4 icosphere and computes its dual lattice across two concentric shells (*R*_{ext} = 118.35 mm, *R*_{int} = 110.35 mm) connected by radial struts, exporting 6 CSV graph files directly into nTopology.",
              "To tailor structural compliance while preserving open breathability, the script identifies the vertices of the Order-3 icosphere as a mathematically conflict-free independent set: those hexagonal cells become outer membrane islands (0.8 mm inward extrusion) alternating with inner background membranes while keeping the 12 pentagons open. Boundary-edge detection (`edge_counts == 1`) constructs guaranteed watertight STL prisms."
            ]
          },
          figures: [
            {
              src: "assets/img/airless/ntop_ball.jpg",
              caption: {
                it: "Modello implicito completo del pallone airless in nTopology: unione booleana continua delle celle esagonali lungo gli spicchi.",
                en: "Complete implicit airless basketball model in nTopology showing seamless boolean blending across panels."
              }
            },
            {
              src: "assets/img/airless/adaptive_lattice.jpg",
              caption: {
                it: "Dettaglio del reticolo sferico adattativo in nTopology con raccordi continui sui nodi per ridurre concentrazioni di sforzo in PEBA/Flex-PLA.",
                en: "Close-up of the adaptive spherical lattice in nTopology with smooth nodal blends minimizing stress risers in PEBA/Flex-PLA."
              }
            },
            {
              src: "assets/img/airless/ntop_union.jpg",
              caption: {
                it: "Albero parametrico di modellazione implicita in nTopology (Boolean Union continua in ~220 ms) prima dell'esportazione mesh.",
                en: "Parametric nTopology implicit modeling tree (continuous Boolean Union in ~220 ms) prior to mesh export."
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
        it: "Diffusore Bluetooth 2.1 / 2.0 Modulare Stampato in 3D con DSP ADAU1701",
        en: "Modular 2.1 / 2.0 3D-Printed Hi-Fi Bluetooth Speaker with ADAU1701 DSP"
      },
      short: {
        it: "Sistema acustico portatile completamente modulare (4 unità a slitta con contatti integrati), stampato in PETG-CF (FDM) + condotto bass reflex curvo in resina SLA, 70 revisioni CAD in Fusion 360 e crossover attivo programmato su DSP Analog Devices.",
        en: "Fully modular portable Hi-Fi speaker (4 sliding units with integrated power contacts), built in PETG-CF (FDM) + SLA curved bass-reflex duct, 70 Fusion 360 CAD revisions, and active digital crossover on an Analog Devices DSP."
      },
      tags: ["Fusion 360", "PETG-CF (FDM)", "SLA Resin", "DSP ADAU1701", "SigmaStudio"],
      kpis: [
        { val: "2.1 ↔ 2.0", lbl: { it: "Architettura modulare a 4 unità senza cavi volanti", en: "4-module sliding architecture, zero external cables" } },
        { val: "400 W", lbl: { it: "Ampli Classe D 2×100W + 200W · Apt-X + DSP", en: "Class-D 2×100W + 200W amp · Apt-X + DSP" } },
        { val: "v70 CAD", lbl: { it: "70 iterazioni Fusion 360 · 16 parti a tenuta stagna", en: "70 Fusion 360 iterations · 16 airtight bonded parts" } },
        { val: "7S LiPo", lbl: { it: "Pacco batterie 26650 (>25 V) con BMS dedicato", en: "7S 26650 battery pack (>25 V) with dedicated BMS" } }
      ],
      meta: {
        context: { it: "Progetto personale multidisciplinare (Meccanica, Acustica, Elettronica & AM)", en: "Personal multidisciplinary build (Mechanics, Acoustics, Electronics & AM)" },
        period: { it: "2026", en: "2026" },
        partner: { it: "Progetto familiare (passione Hi-Fi + progettazione meccanica)", en: "Personal / family build (Hi-Fi acoustics + mechanical design)" },
        role: { it: "Progettazione CAD completa, stampa FDM/SLA, incollaggio strutturale, cablaggio 7S/BMS e programmazione DSP in SigmaStudio", en: "Full CAD design, FDM/SLA fabrication, airtight bonding, 7S/BMS power integration & SigmaStudio DSP programming" }
      },
      sections: [
        {
          id: "architettura",
          title: { it: "Architettura meccanica modulare 2.0 ↔ 2.1", en: "Modular 2.0 ↔ 2.1 Mechanical Architecture" },
          paragraphs: {
            it: [
              "L'obiettivo era superare i compromessi delle casse Bluetooth commerciali realizzando un diffusore portatile con trasduttori Hi-Fi, volumi acustici rigidi e accordatura bass reflex, capace di cambiare assetto in pochi secondi.",
              "Il sistema si compone di quattro moduli indipendenti accoppiati tramite guide meccaniche a slitta di precisione, viti di ritenuta e connettori ad alta corrente (stile XT60) annegati direttamente nelle paratie: un modulo superiore 'cervello' (amplificatore, DSP e batterie), due satelliti laterali con full-range in cassa chiusa e il modulo inferiore subwoofer bass reflex. Rimuovendo il blocco subwoofer, i due satelliti si innestano direttamente sul modulo elettronica trasformando il sistema in una configurazione 2.0 compatta da trasporto."
            ],
            en: [
              "The goal was to eliminate the compromises of commercial Bluetooth speakers by building a portable Hi-Fi system with genuine acoustic transducers, rigid enclosures, and a tuned bass-reflex port—while remaining modular.",
              "The enclosure consists of four independent modules coupled through precision sliding rails, retaining screws, and high-current connectors (XT60-style) embedded directly into the bulkheads: a top electronics/battery unit, two closed-box full-range satellites, and a bottom bass-reflex subwoofer unit. Detaching the subwoofer lets the two satellites lock directly onto the amplifier core for a compact 2.0 travel mode."
            ]
          },
          figures: [
            {
              src: "assets/img/speaker/full_21.jpg",
              cover: true,
              caption: {
                it: "Configurazione completa 2.1: corpo strutturale in PETG-CF con inserti estetici in PLA colorato (verde canale sx, rosso subwoofer reflex, blu canale dx).",
                en: "Full 2.1 configuration: structural PETG-CF body with color-coded PLA soundwave inlays (green left, red reflex subwoofer, blue right)."
              }
            },
            {
              src: "assets/img/speaker/portable_20.jpg",
              cover: true,
              caption: {
                it: "Assetto portatile 2.0: i due moduli satelliti LaVoce da 3\" agganciati direttamente al modulo centrale amplificatore/batterie.",
                en: "Portable 2.0 mode: the two 3\" LaVoce satellite modules locked directly onto the central amplifier & battery module."
              }
            }
          ]
        },
        {
          id: "materiali",
          title: { it: "Materiali, manifattura additiva e tenuta stagna", en: "Materials, Additive Manufacturing & Airtight Assembly" },
          paragraphs: {
            it: [
              "Per scongiurare risonanze parassite tipiche dei cabinet plastici, l'intera struttura nervata è stata progettata in Fusion 360 (evoluta fino alla revisione electronics v70) e stampata in FDM (Bambu Lab P1S) in PETG caricato fibra di carbonio (PETG-CF), aumentando significativamente rigidezza flessionale e smorzamento.",
              "Il condotto bass reflex curvo a 90° e svasato è stato invece prodotto in resina SLA (Anycubic Photon Mono M7) per garantire pareti interne speculari ed eliminare turbolenze d'aria (chuffing). Ciascun modulo è suddiviso in 4 sotto-parti assemblate con resina epossidica bicomponente attraverso giunzioni maschio-femmina a labirinto dotate di camere di scarico interne per trattenere la colla in eccesso e sigillare ermeticamente i volumi acustici, poi rivestiti internamente con lana di poliestere ad alta densità."
            ],
            en: [
              "To prevent cabinet wall resonances, the internally ribbed enclosure was engineered in Fusion 360 (iterated to electronics v70) and FDM-printed (Bambu Lab P1S) in carbon-fiber-reinforced PETG (PETG-CF) for high flexural stiffness and clean matte finish.",
              "The curved, flared 90° bass-reflex duct was SLA-printed in resin (Anycubic Photon Mono M7) to achieve mirror-smooth internal walls and suppress port turbulence (chuffing). Each module splits into 4 parts bonded with two-part epoxy via tongue-and-groove labyrinth joints with internal overflow pockets—delivering airtight acoustic chambers lined with high-density polyester wool."
            ]
          },
          figures: [
            {
              src: "assets/img/speaker/cad_section.jpg",
              caption: {
                it: "Sezione CAD in Fusion 360 (electronics v70): vano superiore per elettronica/batterie, condotto reflex curvo in SLA e camere acustiche isolate.",
                en: "Fusion 360 CAD cross-section (electronics v70): upper electronics/battery bay, curved SLA reflex port, and isolated acoustic volumes."
              }
            },
            {
              src: "assets/img/speaker/cad_labyrinth.jpg",
              caption: {
                it: "Dettaglio progettuale delle nervature interne, delle sedi per connettori a slitta e dei profili a labirinto con camere di scarico per la resina epossidica.",
                en: "Detail of internal stiffening ribs, embedded sliding-connector pockets, and labyrinth epoxy-sealing joints."
              }
            },
            {
              src: "assets/img/speaker/cad_cutaway1.jpg",
              caption: {
                it: "Vista CAD del layout interno dei volumi acustici e del posizionamento del condotto bass reflex accordato.",
                en: "CAD cutaway of internal acoustic chambers and tuned bass-reflex duct routing."
              }
            },
            {
              src: "assets/img/speaker/assembly_drivers.jpg",
              cover: true,
              caption: {
                it: "Fase di assemblaggio: trasduttore full-range LaVoce Italiana da 3\", subwoofer da 6,5\" long-stroke e condotto bass reflex in resina SLA.",
                en: "Assembly stage showing the 3\" LaVoce Italiana full-range driver, 6.5\" long-stroke subwoofer, and SLA resin bass-reflex tube."
              }
            }
          ]
        },
        {
          id: "elettronica",
          title: { it: "Trasduttori, DSP ADAU1701 & Gestione Energetica", en: "Transducers, ADAU1701 DSP & Power System" },
          paragraphs: {
            it: [
              "La sezione acustica impiega due full-range LaVoce Italiana FAN030.71 da 3\" (60 W, 8 Ω, magnete al neodimio, 89,5 dB) e un subwoofer da 6,5\" a lunga escursione (100 W, 8 Ω), pilotati da una scheda TSA8800B 2.1 (2×100 W + 200 W Classe D, Bluetooth Apt-X) alimentata da un pacco batterie LiPo 7S con celle 26650 (>25 V nominali) e BMS integrato.",
              "Tramite programmatore USBi e SigmaStudio è stato programmato il DSP Analog Devices ADAU1701 a bordo scheda, realizzando un crossover attivo 2.1 ad alta pendenza, un mixer digitale di somma L+R in fase per il canale subwoofer e una curva di equalizzazione parametrica calibrata sulla risposta del cabinet."
            ],
            en: [
              "Audio hardware combines a pair of 3\" LaVoce Italiana FAN030.71 neodymium full-range drivers (60 W, 8 Ω, 89.5 dB) with a 6.5\" long-stroke subwoofer (100 W, 8 Ω), driven by a TSA8800B Class-D 2.1 board (2×100 W + 200 W, Bluetooth Apt-X) powered by a 7S 26650 LiPo pack (>25 V nominal) with dedicated BMS.",
              "Using a USBi programmer and SigmaStudio, the onboard Analog Devices ADAU1701 DSP was programmed with a steep active 2.1 crossover, an in-phase digital L+R summing mixer for the subwoofer channel, and custom parametric EQ matched to the enclosure acoustics."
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
        it: "Neural Voice Changer Real-Time su Arduino UNO Q (Beatrice v2 ONNX INT8)",
        en: "Real-Time Neural Voice Changer on Arduino UNO Q (Beatrice v2 ONNX INT8)"
      },
      short: {
        it: "Conversione vocale neurale in tempo reale (modelli Darth Vader ITA e ENG) eseguita interamente in edge su Arduino UNO Q, con streaming audio TCP a bassa latenza e interfaccia grafica Python custom.",
        en: "Real-time neural voice conversion (custom Italian & English Darth Vader models) running edge-side on an Arduino UNO Q via low-latency TCP audio streaming and a custom Python desktop GUI."
      },
      tags: ["Arduino UNO Q", "Python", "ONNX INT8", "TCP Audio", "NumPy / Tkinter"],
      kpis: [
        { val: "ONNX INT8", lbl: { it: "Inferenza edge Beatrice v2 su Arduino UNO Q", en: "Edge Beatrice v2 inference on Arduino UNO Q" } },
        { val: "ITA + ENG", lbl: { it: "Due modelli vocali commutabili live via SSH", en: "Dual ITA/ENG voice checkpoints switched live via SSH" } },
        { val: "16 → 24 kHz", lbl: { it: "Streaming PCM bidirezionale TCP_NODELAY", en: "Bidirectional PCM streaming over TCP_NODELAY" } },
        { val: "Soft-Limit", lbl: { it: "Compressione tanh fino a 6× + registrazione A/B", en: "tanh soft-limiter up to 6× gain + dual WAV capture" } }
      ],
      meta: {
        context: { it: "Progetto personale di Edge-AI, audio DSP e sistemi embedded", en: "Personal Edge-AI, audio DSP & embedded systems prototype" },
        period: { it: "2026", en: "2026" },
        partner: { it: "Progetto individuale", en: "Independent personal project" },
        role: { it: "Addestramento/deploy modelli ITA & ENG, protocollo TCP real-time, automazione SSH e GUI desktop Python", en: "Model deployment (ITA & ENG), real-time TCP streaming protocol, SSH orchestration & Python GUI" }
      },
      sections: [
        {
          id: "architettura",
          title: { it: "Architettura del sistema Edge-AI", en: "Edge-AI System Architecture" },
          paragraphs: {
            it: [
              "Il progetto nasce dalla volontà di portare un modello di conversione vocale basato su rete neurale (Beatrice v2 quantizzato in ONNX INT8) su hardware embedded (**Arduino UNO Q**), realizzando un voice changer live utilizzabile in tempo reale con doppia lingua — un modello addestrato sul doppiaggio italiano di Darth Vader (10.000 step) e uno sulla voce originale inglese.",
              "Sul PC host gira un'applicazione client Python (`pc_live_client.py`) con interfaccia grafica Tkinter che gestisce automaticamente il server remoto sulla scheda via SSH (`paramiko`), apre uno stream TCP a bassa latenza (`TCP_NODELAY`), invia blocchi PCM a 16 kHz (20 frame/blocco) e riceve l'audio sintetizzato a 24 kHz."
            ],
            en: [
              "This project brings neural voice conversion (quantized Beatrice v2 ONNX INT8) onto embedded hardware (**Arduino UNO Q**), delivering a real-time dual-language live voice changer—supporting both a custom Italian dub checkpoint (10k training steps) and an original English voice model.",
              "A custom Python Tkinter desktop client (`pc_live_client.py`) orchestrates the remote inference server over SSH (`paramiko`), establishes a `TCP_NODELAY` audio stream sending 16 kHz PCM blocks (20 frames/block), and plays back the 24 kHz synthesized voice in real time."
            ]
          }
        },
        {
          id: "funzionalita",
          title: { it: "Elaborazione del segnale e controllo live", en: "Signal Processing & Live Controls" },
          bullets: {
            it: [
              "Cambio istantaneo del checkpoint vocale (Italiano / Inglese) e del pitch shift (−8,0 ÷ +2,0 semitoni) con riavvio orchestrato via SSH del processo server sulla UNO Q.",
              "Condizionamento audio in tempo reale in NumPy con pre-amplificazione microfono, VU meter in dB live, monitoraggio del tempo di round-trip (ms) e soft-limiter basato su tangente iperbolica (`tanh`) fino a 6× per evitare clipping digitale.",
              "Registrazione sincrona a doppia traccia WAV (voce originale 16 kHz + voce convertita 24 kHz) per confronti A/B immediati."
            ],
            en: [
              "Live switching between Italian and English neural checkpoints plus dynamic pitch shift (−8.0 to +2.0 semitones) orchestrated remotely over SSH.",
              "Real-time NumPy DSP chain featuring input pre-gain, live dB VU meter, round-trip inference latency telemetry (ms), and a hyperbolic-tangent (`tanh`) soft-limiter up to 6× gain without hard clipping.",
              "Synchronized dual-track WAV recording (16 kHz dry input + 24 kHz converted voice) for immediate A/B evaluation."
            ]
          }
        },
        {
          id: "valore",
          title: { it: "Cosa dimostra questo progetto", en: "Engineering Value" },
          paragraphs: {
            it: [
              "Pur essendo nato come progetto personale creativo, evidenzia competenze molto ricercate anche in ambito industriale e di ricerca: scrittura di software Python multithread, networking a bassa latenza, integrazione hardware/embedded e gestione di modelli AI quantizzati."
            ],
            en: [
              "Although created as a fun personal build, it demonstrates cross-disciplinary skills highly valued in R&D: multithreaded Python engineering, low-latency socket streaming, Linux/embedded integration, and edge deployment of quantized neural networks."
            ]
          }
        }
      ]
    }
  ]
};
