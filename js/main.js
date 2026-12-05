/**
 * CV & Portfolio - Interactive functionality and EN/SV language switching
 */

const TRANSLATIONS = {
  en: {
    pageTitle: 'Max Andersen Frisk — M.Sc. Student in Electrical Engineering, Chalmers',
    metaDesc: 'Personal website and CV for Max Andersen Frisk. M.Sc. Student in Electrical Engineering at Chalmers University of Technology in Gothenburg.',
    skipLink: 'Skip to content',
    'nav.ariaLabel': 'Main menu',
    'nav.about': 'About',
    'nav.education': 'Education',
    'nav.experience': 'Experience',
    'nav.skills': 'Skills',
    'nav.projects': 'Projects',
    'nav.contact': 'Contact',
    'header.printTitle': 'Print or save as PDF',
    'header.printAria': 'Print CV',
    'header.themeTitle': 'Toggle theme',
    'header.themeAria': 'Toggle between light and dark mode',
    'header.menuAria': 'Open navigation',
    'hero.badge': 'M.Sc. Student in Electrical Engineering &middot; Chalmers',
    'hero.subtitle': 'Studying M.Sc. in Electrical Engineering at Chalmers University of Technology in Gothenburg',
    'hero.description': 'I have always had a strong interest in electronics and problem-solving, which is why I am studying Electrical Engineering. I am currently focusing on circuit theory, electronics, and programming, and looking for a summer internship where I can contribute to a team, learn from experienced engineers, and build useful solutions.',
    'hero.contactBtn': 'Contact me',
    'hero.savePdf': 'Save as PDF',
    'hero.viewProjects': 'View projects &darr;',
    'hero.location': 'Ejdergatan 8b, Gothenburg',
    'hero.photoSubtext': 'Photo / Portrait',
    'hero.photoCaption': 'Gothenburg &middot; Chalmers',
    'common.copy': 'Copy',
    'common.copyTitle': 'Click to copy',
    'about.label': 'Background',
    'about.title': 'About me',
    'about.p1': 'I am an Electrical Engineering student at Chalmers University of Technology. My interest in engineering started early and is mainly driven by wanting to understand how things fit together and how theoretical tools can solve real, everyday problems.',
    'about.p2': 'Through my studies, I am building a solid foundation in circuit theory, mathematics, signal processing, and electromagnetic fields. In my spare time, I enjoy applying what I learn in school through personal projects with microcontrollers (Arduino and ESP32), CAD modelling, and 3D printing.',
    'about.p3': 'Alongside my studies, I have worked several summers and periods in warehousing and restaurants, including two consecutive summers at Biltema. This has given me solid experience in taking responsibility, meeting deadlines, and working in teams when the pace is high.',
    'about.trait1Title': 'Problem solver',
    'about.trait1Desc': 'Enjoy figuring out why something is not working and solving it methodically, step by step.',
    'about.trait2Title': 'Thorough & Structured',
    'about.trait2Desc': 'Care about doing things properly and keeping calculations, wiring, and work well organized.',
    'about.trait3Title': 'Collaborative',
    'about.trait3Desc': 'Enjoy working in a team and pitching in together to get the job done on time.',
    'about.trait4Title': 'Technically curious',
    'about.trait4Desc': 'Like learning new tools and testing my own ideas in my spare time.',
    'about.factsTitle': 'Quick Facts',
    'about.fact1Key': 'Education:',
    'about.fact1Val': 'M.Sc. Electrical Engineering',
    'about.fact2Key': 'University:',
    'about.fact2Val': 'Chalmers University of Technology',
    'about.fact3Key': 'Graduation:',
    'about.fact3Val': '2029 (Ongoing)',
    'about.fact4Key': 'Location:',
    'about.fact4Val': 'Gothenburg',
    'about.fact5Key': "Driver's license:",
    'about.fact5Val': 'Category B',
    'about.fact6Key': 'Citizenship:',
    'about.fact6Val': 'Swedish',
    'edu.label': 'Studies',
    'edu.title': 'Education',
    'edu.chalmersDegree': 'M.Sc. in Electrical Engineering',
    'edu.chalmersSchool': 'Chalmers University of Technology, Gothenburg',
    'edu.chalmersTime': '2024 – Ongoing (Expected 2029)',
    'edu.chalmersDesc': 'Five-year M.Sc. engineering programme focused on electronics, circuit analysis, electromagnetism, electrical measurement technology, and programming.',
    'edu.coursesLabel': 'Relevant completed / ongoing courses:',
    'edu.c1': 'Analog Electronics',
    'edu.c2': 'Electrical Measurement Technology',
    'edu.c3': 'Electromagnetic Fields',
    'edu.c4': 'Circuit Analysis',
    'edu.c5': 'Computer Engineering Fundamentals',
    'edu.c6': 'Software Development (Python)',
    'edu.c7': 'Linear Systems and Transforms',
    'edu.c8': 'Automatic Control',
    'edu.c9': 'Microelectronics',
    'edu.c10': 'High-Frequency Engineering',
    'edu.c11': 'Electric Power Engineering',
    'edu.hsDegree': 'Engineering Science (Technology Programme)',
    'edu.hsDesc': 'Engineering science specialization with focus on mathematics, technology, and two years of programming in C#.',
    'edu.hs1': 'Mathematics & Physics',
    'edu.hs2': 'Engineering Subjects',
    'edu.hs3': 'Programming (C#)',
    'exp.label': 'Work History',
    'exp.title': 'Experience',
    'exp.biltemaRole': 'Warehouse Associate',
    'exp.biltemaPeriod': 'Summer 2025 & Summer 2026',
    'exp.biltemaP1': 'Re-hired for Summer 2026 following strong performance during the previous season.',
    'exp.biltemaP2': 'Worked with goods receiving, inventory counts, freight handling, and order picking.',
    'exp.biltemaP3': 'Developed strong teamwork, structure, and safety awareness in a large shift team at a high pace.',
    'exp.biltemaT1': 'Warehouse Logistics',
    'exp.biltemaT2': 'Teamwork',
    'exp.biltemaT3': 'Organization',
    'exp.mangoldRole': 'Service Associate',
    'exp.mangoldPeriod': 'June 2023 – July 2024',
    'exp.mangoldP1': 'Worked in a fast-paced environment focusing on personal service and customer care.',
    'exp.mangoldP2': 'Took independent responsibility for distribution flows and punctual deliveries.',
    'exp.mangoldP3': 'Learned to prioritize under pressure, adapt to rapid changes, and solve problems on the spot.',
    'exp.mangoldT1': 'Customer Service',
    'exp.mangoldT2': 'Stress Resilience',
    'exp.mangoldT3': 'Time Management',
    'exp.earlierTitle': 'Earlier Positions:',
    'exp.earlier1': '<strong>ByggSjögren</strong> (Summer 2022) — Warehouse work, material handling, and hands-on facility maintenance.',
    'exp.earlier2': '<strong>Mangold Pizzabussen</strong> (2020 – 2022) — Cash handling, customer service, and fast-paced kitchen work.',
    'skills.label': 'Competencies',
    'skills.title': 'Skills & Tools',
    'skills.g1Title': 'Hardware & Tools',
    'skills.g1t1': 'KiCad (PCB Design)',
    'skills.g1t3': 'Soldering',
    'skills.g1t4': 'Breadboarding & Circuit Assembly',
    'skills.g1t5': 'Electrical Measurements',
    'skills.g1t6': 'Oscilloscope & Multimeter',
    'skills.g2Title': 'CAD & Prototyping',
    'skills.g2t1': 'SolidWorks (Basic)',
    'skills.g2t3': '3D Printing (FDM)',
    'skills.g3Title': 'Programming & AI Tools',
    'skills.g3t2': 'C# (2 years in high school)',
    'skills.g4Title': 'Languages & Other',
    'skills.g4t1': 'Swedish (Native)',
    'skills.g4t2': 'English (Fluent in speech & writing)',
    'skills.g4t3': 'MS Office (Excel, Word)',
    'skills.g4t4': "Driver's License (B)",
    'skills.g4t5': 'Swedish Citizenship',
    'proj.label': 'Hands-on Building',
    'proj.title': 'Personal Projects',
    'proj.githubLink': 'View project on GitHub',
    'proj.p1Cat': 'IoT & Embedded Systems',
    'proj.p1Title': 'ESP32 E-Paper Departure Board (Västtrafik & Weather)',
    'proj.p1Desc': 'Low-power departure board and weather monitor built with ESP32-C3 and a 4.2" Waveshare E-Paper display in a 3D-printed frame. Fetches live data via Västtrafik API v4 and Open-Meteo, optimized with deep sleep for months of battery life.',
    'proj.p1Tag6': '3D Printing',
    'proj.p2Cat': 'Embedded Systems & PCB &middot; Ongoing',
    'proj.p2Title': 'ESP32-S3 Flight Controller (Drone)',
    'proj.p2Desc': 'Custom drone flight controller around ESP32-S3 with schematic capture, KiCad PCB layout, and SMD soldering. Low-level drivers (SPI/I2C) for BMI088 and BMP388 along with sensor fusion are currently developed with AI agents based on my architecture.',
    'proj.p2Tag1': 'Ongoing',
    'proj.p2Tag4': 'SMD Soldering',
    'proj.p2Tag7': 'AI Firmware',
    'proj.p3Cat': 'Circuit Design & PCB',
    'proj.p3Title': 'Custom Designed PCB',
    'proj.p3Desc': 'Design and layout of a complete printed circuit board in KiCad for driving a blinking LED. Included component sizing, schematic capture, Gerber generation for JLCPCB manufacturing, plus manual assembly, soldering, and functional verification.',
    'proj.p3Tag2': 'PCB Design',
    'proj.p3Tag4': 'Soldering',
    'proj.p3Tag5': 'Circuit Sizing',
    'proj.p4Cat': 'DevOps & AI',
    'proj.p4Title': 'Portfolio Website & AI Pair Programming',
    'proj.p4Desc': 'Development and deployment of this website in active collaboration with autonomous AI coding agents. Focused on requirements, iterative code review, Git version control, custom domain setup via Cloudflare DNS, and automated GitHub Pages deployment.',
    'proj.p4Tag1': 'AI Pair Programming',
    'contact.label': 'Contact',
    'contact.title': 'Get in touch',
    'contact.boxTitle': 'Would you like to get in touch?',
    'contact.boxDesc': 'I am looking for a summer internship and am always interested in exciting engineering projects within electrical engineering. Feel free to reach out directly by email or phone!',
    'contact.emailLabel': 'Email',
    'contact.copyEmailTitle': 'Copy email address',
    'contact.copyEmailAria': 'Copy email',
    'contact.sendEmail': 'Send email',
    'contact.phoneLabel': 'Phone',
    'contact.call': 'Call',
    'contact.locationLabel': 'Location',
    'contact.locationValue': 'Ejdergatan 8b, Gothenburg',
    'contact.availableBadge': 'Available in Gothenburg & Halmstad',
    'footer.copyright': 'Max Andersen Frisk &middot; Chalmers University of Technology',
    'footer.viewsTitle': 'Page view statistics',
    'footer.viewsLabel': 'Page views:',
    'toast.themeDark': 'Switched to dark mode',
    'toast.themeLight': 'Switched to light mode',
    'toast.copied': 'Email address copied to clipboard!',
    'toast.langSwitched': 'Switched language to English',
    'toast.viewsPrefix': 'Total',
    'toast.viewsSuffix': 'page views recorded.'
  },
  sv: {
    pageTitle: 'Max Andersen Frisk — Civilingenjörsstudent Elektroteknik, Chalmers',
    metaDesc: 'Personlig webbplats och CV för Max Andersen Frisk. Civilingenjörsstudent i Elektroteknik vid Chalmers Tekniska Högskola i Göteborg.',
    skipLink: 'Hoppa till innehållet',
    'nav.ariaLabel': 'Huvudmeny',
    'nav.about': 'Om mig',
    'nav.education': 'Utbildning',
    'nav.experience': 'Erfarenhet',
    'nav.skills': 'Färdigheter',
    'nav.projects': 'Projekt',
    'nav.contact': 'Kontakt',
    'header.printTitle': 'Skriv ut eller spara som PDF',
    'header.printAria': 'Skriv ut CV',
    'header.themeTitle': 'Växla tema',
    'header.themeAria': 'Växla mellan ljust och mörkt läge',
    'header.menuAria': 'Öppna navigering',
    'hero.badge': 'Civilingenjörsstudent Elektroteknik &middot; Chalmers',
    'hero.subtitle': 'Studerar civilingenjör i Elektroteknik vid Chalmers Tekniska Högskola i Göteborg',
    'hero.description': 'Jag har alltid haft ett stort intresse för elektronik och problemlösning, det är därför jag pluggar till elektroingenjör. Just nu fördjupar jag mig inom kretsteori, elektronik och programmering, och söker ett sommarjobb där jag kan få bidra i ett team och lära mig av erfarna ingenjörer och kunna bidra till något nyttigt.',
    'hero.contactBtn': 'Kontakta mig',
    'hero.savePdf': 'Spara som PDF',
    'hero.viewProjects': 'Se projekt &darr;',
    'hero.location': 'Ejdergatan 8b, Göteborg',
    'hero.photoSubtext': 'Foto / Profilbild',
    'hero.photoCaption': 'Göteborg &middot; Chalmers',
    'common.copy': 'Kopiera',
    'common.copyTitle': 'Klicka för att kopiera',
    'about.label': 'Bakgrund',
    'about.title': 'Om mig',
    'about.p1': 'Jag är en civilingenjörsstudent i Elektroteknik på Chalmers. Teknikintresset har funnits med mig länge och handlar främst om en vilja att förstå hur saker hänger ihop och hur man kan använda teoretiska verktyg för att lösa riktiga problem som man stöter på i vardagen.',
    'about.p2': 'Under studierna får jag en stabil teoretisk grund i kretsteori, matematik, signalbehandling och elektriska fält. På fritiden tycker jag om att använda det jag lärt mig i skolan genom egna projekt med mikrokontrollers (Arduino och ESP32), 3D-modellering i CAD och 3D-printing.',
    'about.p3': 'Utöver studierna har jag jobbat flera somrar och perioder inom lager och restaurang, bland annat två somrar i rad på Biltema. Det har gett mig god vana av att ta eget ansvar, hålla tider och samarbeta i team när tempot är högt.',
    'about.trait1Title': 'Problemlösare',
    'about.trait1Desc': 'Gillar att reda ut vad som inte fungerar och lösa det metodiskt, steg för steg.',
    'about.trait2Title': 'Noggrann & Strukturerad',
    'about.trait2Desc': 'Mån om att göra saker ordentligt och hålla ordning i beräkningar, kopplingar och arbete.',
    'about.trait3Title': 'Samarbetsvillig',
    'about.trait3Desc': 'Trivs i lag och är van vid att hjälpas åt för att få jobbet gjort i tid.',
    'about.trait4Title': 'Tekniskt nyfiken',
    'about.trait4Desc': 'Tycker om att lära mig nya verktyg och testa egna idéer på fritiden.',
    'about.factsTitle': 'Snabbfakta',
    'about.fact1Key': 'Utbildning:',
    'about.fact1Val': 'Civilingenjör Elektroteknik',
    'about.fact2Key': 'Lärosäte:',
    'about.fact2Val': 'Chalmers Tekniska Högskola',
    'about.fact3Key': 'Examen:',
    'about.fact3Val': '2029 (Pågående)',
    'about.fact4Key': 'Bostadsort:',
    'about.fact4Val': 'Göteborg',
    'about.fact5Key': 'Körkort:',
    'about.fact5Val': 'B-körkort',
    'about.fact6Key': 'Medborgarskap:',
    'about.fact6Val': 'Svenskt',
    'edu.label': 'Studier',
    'edu.title': 'Utbildning',
    'edu.chalmersDegree': 'Civilingenjör i Elektroteknik',
    'edu.chalmersSchool': 'Chalmers Tekniska Högskola, Göteborg',
    'edu.chalmersTime': '2024 – Pågående (Examen 2029)',
    'edu.chalmersDesc': 'Femårig civilingenjörsutbildning med fokus på elektronik, kretsanalys, elektromagnetism, elektrisk mätteknik och programmering.',
    'edu.coursesLabel': 'Relevanta genomförda / pågående kurser:',
    'edu.c1': 'Analog Elektronik',
    'edu.c2': 'Elektrisk mätteknik',
    'edu.c3': 'Elektromagnetiska fält',
    'edu.c4': 'Kretsanalys',
    'edu.c5': 'Grundläggande datorteknik',
    'edu.c6': 'Programutveckling (Python)',
    'edu.c7': 'Linjära system och transformer',
    'edu.c8': 'Reglerteknik',
    'edu.c9': 'Mikroelektronik',
    'edu.c10': 'Högfrekvensteknik',
    'edu.c11': 'Elkraftteknik',
    'edu.hsDegree': 'Teknikvetenskap (Teknikprogrammet)',
    'edu.hsDesc': 'Inriktning teknikvetenskap med fördjupning inom matematik, teknik och två års programmering i C#.',
    'edu.hs1': 'Matematik & Fysik',
    'edu.hs2': 'Teknikämnen',
    'edu.hs3': 'Programmering (C#)',
    'exp.label': 'Arbetsliv',
    'exp.title': 'Erfarenhet',
    'exp.biltemaRole': 'Lagermedarbetare',
    'exp.biltemaPeriod': 'Sommaren 2025 & Sommaren 2026',
    'exp.biltemaP1': 'Återanställd sommaren 2026 efter väl utfört arbete under föregående säsong.',
    'exp.biltemaP2': 'Arbetade med varumottagning, inventering, godshantering och orderplock.',
    'exp.biltemaP3': 'Utvecklade god samarbetsförmåga, struktur och säkerhetstänk i ett större skiftlag med högt arbetstempo.',
    'exp.biltemaT1': 'Lagerlogistik',
    'exp.biltemaT2': 'Teamarbete',
    'exp.biltemaT3': 'Ordning & Reda',
    'exp.mangoldRole': 'Servicemedarbetare',
    'exp.mangoldPeriod': 'Juni 2023 – Juli 2024',
    'exp.mangoldP1': 'Arbetade i en tidspressad miljö med fokus på personlig service och gott kundbemötande.',
    'exp.mangoldP2': 'Tog självständigt ansvar för distributionsflöden och punktliga leveranser.',
    'exp.mangoldP3': 'Lärde mig att prioritera under stress, hantera snabba förändringar och lösa problem direkt på plats.',
    'exp.mangoldT1': 'Kundservice',
    'exp.mangoldT2': 'Stresstålighet',
    'exp.mangoldT3': 'Tidsplanering',
    'exp.earlierTitle': 'Tidigare anställningar:',
    'exp.earlier1': '<strong>ByggSjögren</strong> (Sommaren 2022) — Lagerarbete, materialhantering och praktiskt anläggningsunderhåll.',
    'exp.earlier2': '<strong>Mangold Pizzabussen</strong> (2020 – 2022) — Kassahantering, kundkontakt och köksarbete i högt tempo.',
    'skills.label': 'Kompetens',
    'skills.title': 'Färdigheter & Verktyg',
    'skills.g1Title': 'Hårdvara & Verktyg',
    'skills.g1t1': 'KiCad (PCB-design)',
    'skills.g1t3': 'Lödning',
    'skills.g1t4': 'Kopplingsdäck & Kretsmontage',
    'skills.g1t5': 'Elektrisk mätteknik',
    'skills.g1t6': 'Oscilloskop & Multimeter',
    'skills.g2Title': 'CAD & Prototyping',
    'skills.g2t1': 'SolidWorks (Grundläggande)',
    'skills.g2t3': '3D-printing (FDM)',
    'skills.g3Title': 'Programmering & AI-verktyg',
    'skills.g3t2': 'C# (2 år på gymnasiet)',
    'skills.g4Title': 'Språk & Övrigt',
    'skills.g4t1': 'Svenska (Modersmål)',
    'skills.g4t2': 'Engelska (Flytande i tal & skrift)',
    'skills.g4t3': 'Office-paketet (Excel, Word)',
    'skills.g4t4': 'B-Körkort',
    'skills.g4t5': 'Svenskt medborgarskap',
    'proj.label': 'Praktiskt skapande',
    'proj.title': 'Hobbyprojekt',
    'proj.githubLink': 'Visa projektet på GitHub',
    'proj.p1Cat': 'IoT & Inbyggda system',
    'proj.p1Title': 'ESP32 E-Paper Avgångstavla (Västtrafik & Väder)',
    'proj.p1Desc': 'Strömsnål avgångstavla och vädermonitor med ESP32-C3 och 4,2" Waveshare E-Paper i 3D-printat tavelchassi. Hämtar realtidsdata via Västtrafik API v4 och Open-Meteo, optimerad med deep sleep för flera månaders batteritid.',
    'proj.p1Tag6': '3D-printing',
    'proj.p2Cat': 'Inbyggda system & PCB &middot; Pågående',
    'proj.p2Title': 'ESP32-S3 Flight Controller (Drönare)',
    'proj.p2Desc': 'Eget drönarstyrkort kring ESP32-S3 med schema, PCB-layout i KiCad och SMD-lödning. Lågnivådrivrutiner (SPI/I2C) för BMI088 och BMP388 samt sensor fusion är i nuläget framtagna med AI-agenter utifrån min arkitektur.',
    'proj.p2Tag1': 'Pågående',
    'proj.p2Tag4': 'SMD-lödning',
    'proj.p2Tag7': 'AI-firmware',
    'proj.p3Cat': 'Kretsdesign & PCB',
    'proj.p3Title': 'Egendesignat Kretskort',
    'proj.p3Desc': 'Konstruktion och layout av ett komplett mönsterkort i KiCad för styrning av en blinkande LED. Innefattade kretsdimensionering, schemaritning, generering av produktionsfiler för tillverkning hos JLCPCB samt manuell komponentmontering, lödning och funktionsverifiering.',
    'proj.p3Tag2': 'PCB-design',
    'proj.p3Tag4': 'Lödning',
    'proj.p3Tag5': 'Kretsdimensionering',
    'proj.p4Cat': 'DevOps & AI',
    'proj.p4Title': 'Portföljhemsida & AI-parprogrammering',
    'proj.p4Desc': 'Utveckling och driftsättning av denna webbplats genom aktivt samarbete med autonoma AI-kodningsagenter. Fokus på kravställning, iterativ kodgranskning, versionshantering med Git samt modern molninfrastruktur med egen domän via Cloudflare DNS och automatiserad GitHub Pages-driftsättning.',
    'proj.p4Tag1': 'AI-parprogrammering',
    'contact.label': 'Kontakt',
    'contact.title': 'Hör av dig',
    'contact.boxTitle': 'Vill du komma i kontakt?',
    'contact.boxDesc': 'Jag söker sommarjobb för 2026 och är alltid intresserad av spännande teknikprojekt inom elektroteknik. Hör gärna av dig direkt via e-post eller telefon!',
    'contact.emailLabel': 'E-post',
    'contact.copyEmailTitle': 'Kopiera e-postadress',
    'contact.copyEmailAria': 'Kopiera e-post',
    'contact.sendEmail': 'Skicka mail',
    'contact.phoneLabel': 'Telefon',
    'contact.call': 'Ring upp',
    'contact.locationLabel': 'Bostadsort',
    'contact.locationValue': 'Ejdergatan 8b, Göteborg',
    'contact.availableBadge': 'Tillgänglig i Göteborg & Halmstad',
    'footer.copyright': 'Max Andersen Frisk &middot; Chalmers Tekniska Högskola',
    'footer.viewsTitle': 'Sidvisningsstatistik',
    'footer.viewsLabel': 'Sidvisningar:',
    'toast.themeDark': 'Bytte till mörkt läge',
    'toast.themeLight': 'Bytte till ljust läge',
    'toast.copied': 'E-postadressen kopierades till urklipp!',
    'toast.langSwitched': 'Bytte språk till svenska',
    'toast.viewsPrefix': 'Totalt',
    'toast.viewsSuffix': 'visningar registrerade.'
  }
};

document.addEventListener('DOMContentLoaded', () => {
  initLanguage();
  initTheme();
  initNavigation();
  initProjectFilters();
  initCopyButtons();
  initPrintButtons();
  initScrollAnimations();
  initCurrentYear();
  initVisitorStats();
});

/**
 * Hantera språk (Engelska standard / Svenska)
 */
function initLanguage() {
  const saved = localStorage.getItem('lang');
  const initialLang = saved === 'sv' ? 'sv' : 'en';
  applyLanguage(initialLang);

  const langToggle = document.getElementById('lang-toggle');
  if (langToggle) {
    langToggle.addEventListener('click', () => {
      const nextLang = window.__currentLang === 'sv' ? 'en' : 'sv';
      localStorage.setItem('lang', nextLang);
      applyLanguage(nextLang);
      const t = TRANSLATIONS[nextLang];
      showToast(t['toast.langSwitched']);
    });
  }
}

function applyLanguage(lang) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
  window.__currentLang = lang;
  document.documentElement.lang = lang;

  document.title = dict.pageTitle;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute('content', dict.metaDesc);
  }

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (key in dict) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    if (key in dict) {
      el.innerHTML = dict[key];
    }
  });

  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    const key = el.getAttribute('data-i18n-title');
    if (key in dict) {
      el.setAttribute('title', dict[key]);
    }
  });

  document.querySelectorAll('[data-i18n-aria]').forEach(el => {
    const key = el.getAttribute('data-i18n-aria');
    if (key in dict) {
      el.setAttribute('aria-label', dict[key]);
    }
  });

  document.querySelectorAll('.lang-opt').forEach(opt => {
    opt.classList.toggle('active', opt.getAttribute('data-lang') === lang);
  });
}

function t(key) {
  const lang = window.__currentLang || 'en';
  return (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) || TRANSLATIONS.en[key] || '';
}

/**
 * Hantera tema (Ljust / Mörkt läge)
 */
function initTheme() {
  const themeToggle = document.getElementById('theme-toggle');
  const html = document.documentElement;

  const savedTheme = localStorage.getItem('theme');
  const initialTheme = savedTheme === 'dark' ? 'dark' : 'light';

  html.setAttribute('data-theme', initialTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = html.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

      html.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);

      showToast(t(newTheme === 'dark' ? 'toast.themeDark' : 'toast.themeLight'));
    });
  }
}

/**
 * Hantera mobilmeny och aktiv länk vid skrollning
 */
function initNavigation() {
  const menuToggle = document.getElementById('menu-toggle');
  const mainNav = document.getElementById('main-nav');
  const navLinks = document.querySelectorAll('.nav-link');

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', isOpen.toString());
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (mainNav.classList.contains('open')) {
          mainNav.classList.remove('open');
          menuToggle.setAttribute('aria-expanded', 'false');
        }
      });
    });

    document.addEventListener('click', (e) => {
      if (!mainNav.contains(e.target) && !menuToggle.contains(e.target) && mainNav.classList.contains('open')) {
        mainNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  const sections = document.querySelectorAll('section[id]');
  if ('IntersectionObserver' in window && sections.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            if (link.getAttribute('href') === `#${id}`) {
              link.classList.add('active');
            } else {
              link.classList.remove('active');
            }
          });
        }
      });
    }, {
      rootMargin: '-20% 0px -70% 0px'
    });

    sections.forEach(section => observer.observe(section));
  }
}

/**
 * Filtrera portföljprojekt efter kategori
 */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  if (filterBtns.length === 0 || projectCards.length === 0) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'flex';
          card.style.animation = 'fadeIn 0.3s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/**
 * Snabbkopiera e-postadress med klick & visa toast
 */
function initCopyButtons() {
  const copyBtns = document.querySelectorAll('.copy-email-btn');

  copyBtns.forEach(btn => {
    btn.addEventListener('click', async (e) => {
      e.preventDefault();
      const email = btn.getAttribute('data-email') || 'maxandersen041023@gmail.com';

      try {
        await navigator.clipboard.writeText(email);
        showToast(t('toast.copied'));
      } catch (err) {
        const textarea = document.createElement('textarea');
        textarea.value = email;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showToast(t('toast.copied'));
      }
    });
  });
}

/**
 * Skriv ut / Spara som PDF
 */
function initPrintButtons() {
  const printBtn = document.getElementById('print-btn');
  const heroDownloadBtn = document.getElementById('hero-download-btn');

  const triggerPrint = () => {
    window.print();
  };

  if (printBtn) printBtn.addEventListener('click', triggerPrint);
  if (heroDownloadBtn) heroDownloadBtn.addEventListener('click', triggerPrint);
}

/**
 * Mjuka intoningseffekter vid skrollning (valfritt)
 */
function initScrollAnimations() {
  if (!('IntersectionObserver' in window)) return;

  const elementsToAnimate = document.querySelectorAll('.edu-entry, .exp-card, .project-item, .skills-group, .trait-box, .contact-box');
  if (!elementsToAnimate.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.05
  });

  elementsToAnimate.forEach(el => observer.observe(el));
}

/**
 * Automatiskt aktuellt år i footer
 */
function initCurrentYear() {
  const yearSpan = document.getElementById('current-year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
}

/**
 * Toast-meddelande
 */
let toastTimeout;
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  clearTimeout(toastTimeout);
  toast.textContent = message;
  toast.removeAttribute('hidden');
  toast.classList.add('show');

  toastTimeout = setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      toast.setAttribute('hidden', '');
    }, 400);
  }, 2800);
}

/**
 * Besöksstatistik & Sidvisningsmätare
 */
async function initVisitorStats() {
  const countEl = document.getElementById('visitor-count');
  const pillEl = document.getElementById('visitor-pill');
  if (!countEl) return;

  let localViews = parseInt(localStorage.getItem('ma_cv_views') || '14', 10) + 1;
  localStorage.setItem('ma_cv_views', localViews.toString());

  let displayCount = localViews;
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 2500);

    const res = await fetch('https://api.counterapi.dev/v1/max-andersen-frisk-cv/views/up', {
      signal: controller.signal
    });
    clearTimeout(timeoutId);

    if (res.ok) {
      const data = await res.json();
      if (data && typeof data.count === 'number') {
        displayCount = data.count;
      }
    }
  } catch (err) {
    displayCount = localViews;
  }

  const locale = window.__currentLang === 'sv' ? 'sv-SE' : 'en-US';
  countEl.textContent = Number(displayCount).toLocaleString(locale);

  if (pillEl) {
    pillEl.style.cursor = 'pointer';
    pillEl.addEventListener('click', () => {
      showToast(`${t('toast.viewsPrefix')} ${countEl.textContent} ${t('toast.viewsSuffix')}`);
    });
  }
}
