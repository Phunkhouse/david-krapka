import type { Dictionary } from './en'

// Czech interface copy. Typed against the English keys, so a missing or
// extra key fails `pnpm typecheck`.
export const cs: Dictionary = {
  site: {
    name: 'David Křapka',
    role: 'Vývojář s produktovým myšlením',
    description:
      'Jsem David Křapka, vývojář s produktovým myšlením. Najdu skutečný problém, postavím produkt a zlepšuji ho i po spuštění.',
    ogImageAlt:
      'David Křapka, vývojář s produktovým myšlením. Think. Make. Rethink. Háček vytištěný modře na žlutém papíře.',
  },
  nav: {
    label: 'Hlavní',
    work: 'Práce',
    approach: 'Přístup',
    about: 'O mně',
    contact: 'Kontakt',
  },
  menu: {
    open: 'Otevřít menu',
    close: 'Zavřít menu',
    fallback: 'Menu',
    cta: 'Začít projekt →',
  },
  skipLink: 'Přejít na obsah',
  language: {
    label: 'Jazyk',
    en: 'English',
    cs: 'Česky',
  },
  pause: {
    stop: 'Zastavit tisk',
    start: 'Spustit tisk',
  },
  home: {
    hero: {
      heading: ['Think.', 'Make.', 'Rethink.'],
      // Start of a heading word shown highlighted ("Re" in Rethink).
      highlight: 'Re',
      sublines: [
        'Pochopit problém a položit otázky.',
        'Proměnit to ve fungující produkt.',
        'Poučit se a změnit směr, když to pomůže.',
      ],
      intro:
        'Jsem David Křapka, vývojář s produktovým myšlením. Najdu skutečný problém, postavím produkt a zlepšuji ho i po spuštění.',
      work: 'Prohlédnout práci',
      contact: 'Napište mi',
    },
    work: {
      title: 'Vybraná práce',
      listLabel: 'Projekty',
      readMore: 'Přečíst případovou studii →',
      featured: {
        label: 'Hlavní případová studie · Vlastní produkt',
        slug: 'kultomat',
        name: 'Kultomat',
        text: 'Od první otázky k produktu, který běží každý den: problém, rozhodnutí, vývoj a co se změnilo potom.',
        textShort: 'Od první otázky k produktu, který běží každý den.',
      },
      projects: [
        {
          slug: 'eucal',
          name: 'Eucal',
          label: 'Klient · Potřeby firmy',
          text: 'Potřeby firmy převedené do webu, ve kterém se návštěvníci vyznají.',
          textShort:
            'Potřeby firmy převedené do webu, ve kterém se návštěvníci vyznají.',
        },
        {
          slug: 'vladan-vanek',
          name: 'Vladan Vaněk',
          label: 'Klient · Osobní prezentace',
          text: 'Struktura obsahu a osobní prezentace na webu jednotlivce.',
          textShort: 'Struktura obsahu a osobní prezentace.',
        },
        {
          slug: 'upvideo',
          name: 'UpVideo',
          label: 'Klient · Vizuál a multimédia',
          text: 'Vizuální komunikace a video obsah podle zadání klienta.',
          textShort: 'Vizuální komunikace a video podle zadání klienta.',
        },
      ],
      inProgress: {
        slug: 'systerna',
        name: 'Systerna',
        label: 'Vlastní produkt · Rozpracováno',
        text: 'Soukromý dashboard, který mi řekne, co v infrastruktuře dojde, ještě než to dojde.',
        textShort: 'Řekne mi, co dojde, ještě než to dojde.',
      },
    },
    family: {
      eyebrow: 'Open source · Skilly pro Claude Code a Codex',
      title: 'Rodina je základ',
      highlight: 'Rodina',
      intro:
        'Každý můj projekt projde stejnými šesti nástroji, od první otázky až po poslední příspěvek. Napsal jsem je pro Claude Code a Codex. Používám je každý den a kód je na GitHubu pro každého.',
      sticker: ['Nemám nástroje.', 'Mám rodinu.'],
      portrait: 'Rodinná fotka · 6 členů',
      order: 'V pořadí, jak v projektu nastupují',
      listLabel: 'Nástroje',
      newTab: '(otevře se v novém panelu)',
      tools: [
        {
          slug: 'ai-discovery-toolkit',
          name: 'AI Discovery Toolkit',
          label: '01 · Ještě před startem',
          role: 'Ten, co se u večeře pořád ptá „a proč?“.',
          text: 'Najde skutečný problém a rozhodne, co postavit. Nebo jestli vůbec něco. Z jeho předávky je pak první spec.',
        },
        {
          slug: 'ai-starter-pack',
          name: 'AI Starter Pack',
          label: '02 · Start · Hlava rodiny',
          role: 'Určuje domácí pravidla. Ostatní je dodržují.',
          text: 'Profily, recepty a AGENTS.md, ze kterého vychází každý projekt. Když je potřeba, zavolá zbytek rodiny.',
        },
        {
          slug: 'subfloor',
          name: 'Subfloor',
          label: '03 · Rozhraní',
          role: 'Ten tichý, na kterém stojí celý dům.',
          text: 'Přístupné základní komponenty skoro bez vlastního vzhledu. Design na ně dá až projekt.',
        },
        {
          slug: 'ai-audit-toolkit',
          name: 'AI Audit Toolkit',
          label: '04 · Kontrola',
          role: 'Všem kontroluje úkoly. Na nic nesahá.',
          text: 'Audity podložené důkazy: bezpečnost, správnost, výkon, právní stránka a další. Do kódu nikdy nezasahuje.',
        },
        {
          slug: 'ai-eval-toolkit',
          name: 'AI Eval Toolkit',
          label: '05 · Měření',
          role: 'Počítá body. Poctivě, i u Člověče, nezlob se.',
          text: 'Vyhodnocuje funkce postavené na jazykových modelech. Deterministické kontroly mají přednost a reporty nic nepřikrášlují.',
        },
        {
          slug: 'ai-social-toolkit',
          name: 'AI Social Toolkit',
          label: '06 · Ven do světa',
          role: 'Ukecaný bratranec. Než něco pošle, zeptá se.',
          text: 'Naplánuje a napíše příspěvky na celý týden a nechá je jako koncepty. Zveřejníte je vy.',
        },
      ],
      note: 'I tenhle web patří do rodiny. Vznikl ze Starter Packu a před spuštěním ho prověřil Audit Toolkit.',
      motto: 'Rodina drží spolu. Open source.',
      github: 'Celá rodina na GitHubu →',
    },
    approach: {
      title: 'Jak přemýšlím a tvořím',
      intro:
        'Stejné tři otáčky válce u každého projektu, velkého i malého. Dobré produkty začínají dobrými otázkami.',
      introShort:
        'Stejné tři otáčky válce u každého projektu. Dobré produkty začínají dobrými otázkami.',
      listLabel: 'Tři kroky',
      steps: [
        {
          counter: '1/3',
          title: 'Think',
          text: 'Pochopit problém, ptát se a stanovit priority. Pro koho to je a co se stane, když to nepostavíme?',
          textShort: 'Pochopit problém, ptát se a stanovit priority.',
        },
        {
          counter: '2/3',
          title: 'Make',
          text: 'Proměnit záměr ve fungující produkt: UX, implementace, spolupráce a provoz.',
          textShort: 'Proměnit záměr ve fungující produkt a provozovat ho.',
        },
        {
          counter: '3/3',
          title: 'Rethink',
          text: 'Ověřit, poučit se a změnit směr. Zpětná vazba, iterace a věci, které jsem se rozhodl nestavět.',
          textShort: 'Ověřit, poučit se a změnit směr, když to pomůže.',
        },
      ],
      ai: {
        tag: 'AI a já',
        text: 'V práci otevřeně používám nástroje AI. Každá případová studie říká, co jsem zadal, navrhl a rozhodl já, s čím pomohla AI a jak jsem výsledek zkontroloval a otestoval.',
        textShort:
          'Nástroje AI používám otevřeně. Každá studie říká, co jsem rozhodl já, s čím pomohla AI a jak jsem výsledek zkontroloval a otestoval.',
      },
    },
    experience: {
      eyebrow: 'Zkušenosti · Co mi která dala',
      title: 'Velký tým. Malý tým.',
      lessonLabel: 'Co mě to naučilo',
      cv: 'Stáhnout životopis (v angličtině) →',
      emplifi: {
        name: 'Emplifi',
        dates: '10/2019 – 6/2026',
        meta: 'Frontend vývojář, vedoucí týmu · zaměstnanec',
        lesson: 'Jeden společný zdroj pravdy je víc než spousta názorů.',
        detail:
          'Vedl jsem tým tří UI vývojářů, pak jsem přešel do týmu design systému. Většinu času jsem sjednocoval komponenty napříč mnoha týmy a repozitáři.',
      },
      freelance: {
        name: 'Freelance',
        dates: '2016 – dnes',
        meta: 'Nezávisle · pro klienty',
        lesson: 'Vlastnit celou věc, od první otázky po spuštění.',
        detail: 'Eucal, Vladan Vaněk, UpVideo.',
        link: 'Prohlédnout projekty ↑',
      },
    },
    about: {
      eyebrow: 'O mně · Pořád se vyvíjím',
      title: ['Hravý v designu. ', 'Vážný', ' v práci.'],
      text: 'Můj způsob práce se hodně změnil. Dřív jsem pracoval na částech produktu. Dnes beru víc celek a spojuji produktové myšlení, UX a vývoj.',
      note: 'Když mi něco chybí, postavím si na to web nebo aplikaci.',
      portrait: 'Portrét Davida Křapky',
    },
    contact: {
      title: 'Pojďme na\u00a0to.',
      hire: {
        title: 'Hledáte do týmu?',
        text: 'Napište mi o týmu a roli. Životopis a LinkedIn jsou na jedno kliknutí.',
        textShort: 'Napište mi o týmu a roli.',
        link: 'Probrat pozici →',
        subject: 'Pozice: ',
      },
      project: {
        title: 'Máte projekt?',
        text: 'Napište mi, jaký problém řešíte. Společně se na to podíváme.',
        link: 'Začít projekt →',
        subject: 'Projekt: ',
      },
      email: 'E-mail',
      linkedin: 'LinkedIn',
      github: 'GitHub',
    },
  },
  privacy: {
    title: 'Ochrana osobních údajů',
    description:
      'Žádné cookies ani sledovací skripty. Co Cloudflare při návštěvě zpracovává a počítá, jak nakládám s vašimi e-maily, jak dlouho je uchovávám a jaká máte práva.',
  },
  notFound: {
    title: 'Stránka nenalezena',
    body: 'Tato stránka neexistuje nebo se přesunula.',
    home: 'Přejít na českou úvodní stránku',
  },
  caseStudy: {
    back: '← Vybraná práce',
    factsTitle: 'Fakta o projektu',
    status: 'Stav',
    dates: 'Kdy',
    role: 'Moje role',
    collaborators: 'Spolupracovníci',
    noCollaborators: 'Nikdo další',
    ai: 'AI a kontrola',
    stack: 'Použité technologie',
    liveSite: 'Živý web',
    draft: 'Koncept, zatím nezveřejněno',
    toc: 'Na této stránce',
    decision: 'Rozhodnutí',
    chose: 'Zvolil jsem',
    insteadOf: 'Místo',
    because: 'Protože',
    checkedBy: 'Ověřil jsem',
    figure: 'Obr.',
    aiTitle: 'AI + me',
    aiDecided: 'Zadal a rozhodl jsem',
    aiHelped: 'S čím pomohla AI',
    aiReviewed: 'Jak jsem to zkontroloval a otestoval',
    source: 'Zdroj',
    next: 'Další projekt',
    allWork: '← Všechna práce',
    caseStudyLabel: 'Případová studie',
  },
  footer: {
    navLabel: 'Patička',
    privacy: 'Soukromí',
  },
}
