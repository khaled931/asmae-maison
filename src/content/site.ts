import type { Locale } from "@/lib/i18n";

export type Programme = {
  slug: string;
  title: string;
  audience: string;
  description: string;
  outcomes: string[];
};

export type JournalPost = {
  slug: string;
  date: string;
  category: string;
  title: string;
  excerpt: string;
  readingTime: string;
  body: string[];
};

type SiteContent = {
  meta: {
    title: string;
    description: string;
  };
  brand: {
    name: string;
    descriptor: string;
  };
  nav: { href: string; label: string }[];
  theme: {
    light: string;
    dark: string;
  };
  home: {
    eyebrow: string;
    title: string;
    intro: string;
    primaryCta: string;
    secondaryCta: string;
    promiseTitle: string;
    promiseBody: string;
    pillarsTitle: string;
    pillars: { title: string; body: string }[];
    signatureTitle: string;
    signatureBody: string;
  };
  services: {
    eyebrow: string;
    title: string;
    intro: string;
    items: { title: string; body: string }[];
  };
  programmes: {
    eyebrow: string;
    title: string;
    intro: string;
    items: Programme[];
  };
  corporate: {
    eyebrow: string;
    title: string;
    intro: string;
    clientsTitle: string;
    clients: string[];
    servicesTitle: string;
    services: string[];
  };
  letters: {
    eyebrow: string;
    title: string;
    intro: string;
    empty: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    intro: string;
    emailLabel: string;
    formTitle: string;
    name: string;
    email: string;
    message: string;
    submit: string;
    note: string;
    emailPlaceholder: string;
  };
  footer: {
    line: string;
    note: string;
  };
};

export const siteContent: Record<Locale, SiteContent> = {
  fr: {
    meta: {
      title: "Maison Asmae | Intelligence culturelle & art de vivre",
      description: "Maison Asmae est une maison de conseil en intelligence culturelle, hospitalité, présence exécutive et réputation."
    },
    brand: {
      name: "Maison Asmae",
      descriptor: "Intelligence culturelle · Art de vivre · Présence exécutive"
    },
    nav: [
      { href: "/services", label: "Advisory" },
      { href: "/programmes", label: "Programmes" },
      { href: "/corporate", label: "Corporate" },
      { href: "/letters", label: "Journal" },
      { href: "/contact", label: "Contact" }
    ],
    theme: {
      light: "Clair",
      dark: "Sombre"
    },
    home: {
      eyebrow: "Intelligence culturelle · Art de vivre · Présence exécutive",
      title: "Naviguer le monde avec confiance, élégance et intelligence culturelle.",
      intro: "Maison Asmae est une maison de conseil privée qui aide les individus et organisations internationaux à comprendre les codes sociaux, professionnels et culturels qui façonnent l’influence, l’hospitalité et la réputation.",
      primaryCta: "Demander une consultation",
      secondaryCta: "Découvrir les programmes",
      promiseTitle: "Une maison moderne d’intelligence culturelle.",
      promiseBody: "Ancrée dans l’élégance française et enrichie par les traditions marocaines et moyen-orientales de l’hospitalité, Maison Asmae transmet les connaissances et la finesse culturelle qui permettent d’évoluer avec assurance dans les environnements internationaux exigeants.",
      pillarsTitle: "Trois domaines, une même exigence de justesse.",
      pillars: [
        {
          title: "Hospitalité & art de recevoir",
          body: "Hospitalité française et marocaine, culture de la table, invitations, cadeaux, dîners privés et création d’expériences porteuses de sens."
        },
        {
          title: "Présence, communication & influence",
          body: "Présence exécutive, conversation, prise de parole, networking, business dining et communication dans les environnements professionnels de haut niveau."
        },
        {
          title: "Positionnement & réputation",
          body: "Crédibilité, visibilité, relations stratégiques et alignement entre présence, communication et ambitions personnelles ou professionnelles."
        }
      ],
      signatureTitle: "La maîtrise des nuances transforme l’opportunité en influence.",
      signatureBody: "Maison Asmae n’est ni une école d’étiquette ni un cabinet d’image traditionnel. C’est une pratique de conseil discrète, située au croisement de l’hospitalité, de la culture, de la communication et du développement exécutif."
    },
    services: {
      eyebrow: "Advisory privé",
      title: "Des conseils sur mesure pour les environnements où les nuances comptent.",
      intro: "Les accompagnements sont conçus autour du contexte réel du client, de ses ambitions et des codes culturels ou relationnels qu’il souhaite mieux maîtriser.",
      items: [
        {
          title: "Hospitalité & art de recevoir",
          body: "Invitations, art de la table, gifting, accueil, rythme d’un dîner et création d’une expérience invitée attentive et mémorable."
        },
        {
          title: "Intelligence culturelle",
          body: "Lecture des codes sociaux et professionnels entre la France, l’Europe, le Golfe et d’autres environnements internationaux."
        },
        {
          title: "Présence exécutive",
          body: "Posture, conversation, prise de parole, business dining, networking et confiance dans les cercles professionnels exigeants."
        },
        {
          title: "Positionnement & réputation",
          body: "Alignement de la présence, de la communication, de la visibilité et des relations avec les ambitions personnelles et professionnelles."
        }
      ]
    },
    programmes: {
      eyebrow: "Programmes signature",
      title: "Des parcours structurés pour développer une aisance durable.",
      intro: "Chaque programme peut être proposé sous forme de conseil privé, parcours sur mesure, masterclass ou expérience de groupe soigneusement conçue.",
      items: [
        {
          slug: "paris-confidence-programme",
          title: "The Paris Confidence Programme",
          audience: "Pour les visiteurs internationaux et expatriés souhaitant mieux comprendre les environnements sociaux et culturels français.",
          description: "Un parcours consacré aux codes parisiens, à la conversation, à la table, aux invitations et à la confiance dans les contextes personnels et professionnels.",
          outcomes: ["Comprendre les codes français", "Gagner en aisance sociale", "Naviguer les invitations et les repas", "Communiquer avec justesse"]
        },
        {
          slug: "modern-host-programme",
          title: "The Modern Host Programme",
          audience: "Pour celles et ceux qui souhaitent recevoir avec élégance, générosité et intention.",
          description: "Hospitalité, entertaining, gifting, expérience invité, culture de la table et création de relations à travers l’art de recevoir.",
          outcomes: ["Recevoir avec naturel", "Créer une atmosphère raffinée", "Maîtriser les gestes d’attention", "Faire de l’hospitalité une influence positive"]
        },
        {
          slug: "executive-refinement-programme",
          title: "The Executive Refinement Programme",
          audience: "Pour dirigeants, entrepreneurs, diplomates et professionnels internationaux.",
          description: "Un programme consacré à la présence, la communication, l’influence, la crédibilité et les codes des environnements professionnels internationaux.",
          outcomes: ["Renforcer sa présence exécutive", "Conduire des conversations stratégiques", "Maîtriser le business dining", "Développer sa fluidité interculturelle"]
        }
      ]
    },
    corporate: {
      eyebrow: "Maison Asmae Corporate",
      title: "Intelligence culturelle et excellence relationnelle pour organisations exigeantes.",
      intro: "Maison Asmae accompagne les organisations qui souhaitent renforcer l’expérience client, la présence de leurs dirigeants et la qualité de leurs interactions dans un contexte international.",
      clientsTitle: "Pour",
      clients: ["Marques de luxe", "Hôtels & groupes hospitality", "Family offices", "Équipes exécutives", "Organisations internationales"],
      servicesTitle: "Expertises",
      services: ["Ateliers d’intelligence culturelle", "Conseil en expérience client luxe", "Formation en présence exécutive", "Communication interculturelle", "Stratégie d’hospitalité"]
    },
    letters: {
      eyebrow: "Journal éditorial",
      title: "Letters from Maison Asmae",
      intro: "Un espace de réflexion sur l’hospitalité, la culture, l’intelligence sociale, la présence et l’art de vivre contemporain.",
      empty: "Les premières lettres seront publiées prochainement."
    },
    contact: {
      eyebrow: "Commencer la conversation",
      title: "Demander une consultation privée.",
      intro: "Partagez votre contexte, votre objectif et le type d’accompagnement recherché. Maison Asmae répondra avec discrétion et attention.",
      emailLabel: "Email direct",
      formTitle: "Demande initiale",
      name: "Nom",
      email: "Email",
      message: "Message",
      submit: "Préparer l’email",
      note: "Le formulaire ouvre votre client email pour cette première version. Un parcours de réservation dédié pourra être intégré ultérieurement.",
      emailPlaceholder: "bonjour@maisonasmae.com"
    },
    footer: {
      line: "Une maison d’intelligence culturelle, d’hospitalité et de présence.",
      note: "Conseil privé, programmes, expériences et accompagnement corporate pour naviguer les environnements internationaux avec confiance, élégance et authenticité."
    }
  },
  en: {
    meta: {
      title: "Maison Asmae | Cultural intelligence & art de vivre",
      description: "Maison Asmae is an advisory house for cultural intelligence, hospitality, executive presence and reputation."
    },
    brand: {
      name: "Maison Asmae",
      descriptor: "Cultural intelligence · Art de vivre · Executive presence"
    },
    nav: [
      { href: "/services", label: "Advisory" },
      { href: "/programmes", label: "Programmes" },
      { href: "/corporate", label: "Corporate" },
      { href: "/letters", label: "Journal" },
      { href: "/contact", label: "Contact" }
    ],
    theme: {
      light: "Light",
      dark: "Dark"
    },
    home: {
      eyebrow: "Cultural intelligence · Art de vivre · Executive presence",
      title: "Navigate the world with confidence, elegance and cultural fluency.",
      intro: "Maison Asmae is a private advisory house helping international individuals and organisations understand the social, professional and cultural codes that shape influence, hospitality and reputation.",
      primaryCta: "Request a consultation",
      secondaryCta: "Discover the programmes",
      promiseTitle: "A modern house of cultural intelligence.",
      promiseBody: "Rooted in French elegance and enriched by Moroccan and Middle Eastern traditions of hospitality, Maison Asmae transmits the knowledge and cultural fluency required to move confidently through discerning international environments.",
      pillarsTitle: "Three domains, one commitment to refinement.",
      pillars: [
        {
          title: "Hospitality & the art of receiving",
          body: "French and Moroccan hospitality, table culture, invitations, gifting, private dinners and the creation of meaningful guest experiences."
        },
        {
          title: "Presence, communication & influence",
          body: "Executive presence, conversation, public speaking, networking, business dining and communication in high-level professional environments."
        },
        {
          title: "Positioning & reputation",
          body: "Credibility, visibility, strategic relationships and alignment between presence, communication and personal or professional ambitions."
        }
      ],
      signatureTitle: "Understanding the nuances transforms opportunity into influence.",
      signatureBody: "Maison Asmae is neither an etiquette school nor a traditional image consultancy. It is a discreet advisory practice at the intersection of hospitality, culture, communications and executive development."
    },
    services: {
      eyebrow: "Private advisory",
      title: "Tailored guidance for environments where nuance matters.",
      intro: "Every engagement is shaped around the client’s real context, ambitions and the cultural or relational codes they want to navigate with greater confidence.",
      items: [
        {
          title: "Hospitality & the art of receiving",
          body: "Invitations, table culture, gifting, welcoming, the rhythm of a private dinner and the creation of thoughtful guest experiences."
        },
        {
          title: "Cultural intelligence",
          body: "Reading social and professional codes across France, Europe, the Gulf and other international environments."
        },
        {
          title: "Executive presence",
          body: "Posture, conversation, public speaking, business dining, networking and confidence in demanding professional circles."
        },
        {
          title: "Positioning & reputation",
          body: "Aligning presence, communication, visibility and relationships with personal and professional ambitions."
        }
      ]
    },
    programmes: {
      eyebrow: "Signature programmes",
      title: "Structured journeys designed to develop lasting ease.",
      intro: "Each programme may be delivered as private advisory, a tailored journey, a masterclass or a carefully curated group experience.",
      items: [
        {
          slug: "paris-confidence-programme",
          title: "The Paris Confidence Programme",
          audience: "For international visitors and expatriates seeking fluency in French social and cultural environments.",
          description: "A journey through Parisian codes, conversation, dining, invitations and confidence across personal and professional settings.",
          outcomes: ["Understand French codes", "Build social ease", "Navigate invitations and dining", "Communicate with precision"]
        },
        {
          slug: "modern-host-programme",
          title: "The Modern Host Programme",
          audience: "For those who want to receive with elegance, generosity and intention.",
          description: "Hospitality, entertaining, gifting, guest experience, table culture and relationship-building through the art of receiving.",
          outcomes: ["Host with natural ease", "Create a refined atmosphere", "Master thoughtful gestures", "Use hospitality as positive influence"]
        },
        {
          slug: "executive-refinement-programme",
          title: "The Executive Refinement Programme",
          audience: "For executives, entrepreneurs, diplomats and international professionals.",
          description: "A programme focused on presence, communication, influence, credibility and the codes of international professional environments.",
          outcomes: ["Strengthen executive presence", "Lead strategic conversations", "Master business dining", "Develop intercultural fluency"]
        }
      ]
    },
    corporate: {
      eyebrow: "Maison Asmae Corporate",
      title: "Cultural intelligence and relational excellence for discerning organisations.",
      intro: "Maison Asmae supports organisations seeking to elevate client experience, executive presence and the quality of international interactions.",
      clientsTitle: "For",
      clients: ["Luxury brands", "Hotels & hospitality groups", "Family offices", "Executive teams", "International organisations"],
      servicesTitle: "Expertise",
      services: ["Cultural intelligence workshops", "Luxury client experience advisory", "Executive presence training", "Intercultural communication", "Hospitality strategy"]
    },
    letters: {
      eyebrow: "Editorial journal",
      title: "Letters from Maison Asmae",
      intro: "Reflections on hospitality, culture, social intelligence, presence and contemporary art de vivre.",
      empty: "The first letters will be published soon."
    },
    contact: {
      eyebrow: "Begin the conversation",
      title: "Request a private consultation.",
      intro: "Share your context, objective and the type of support you are seeking. Maison Asmae will respond with discretion and care.",
      emailLabel: "Direct email",
      formTitle: "Initial request",
      name: "Name",
      email: "Email",
      message: "Message",
      submit: "Prepare email",
      note: "For this initial version, the form opens your email client. A dedicated booking journey may be integrated later.",
      emailPlaceholder: "bonjour@maisonasmae.com"
    },
    footer: {
      line: "A house of cultural intelligence, hospitality and presence.",
      note: "Private advisory, programmes, experiences and corporate support for navigating international environments with confidence, elegance and authenticity."
    }
  },
  ar: {
    meta: {
      title: "Maison Asmae | الذكاء الثقافي وفن العيش",
      description: "Maison Asmae دار استشارية متخصصة في الذكاء الثقافي والضيافة والحضور التنفيذي والسمعة."
    },
    brand: {
      name: "Maison Asmae",
      descriptor: "ذكاء ثقافي · فن العيش · حضور تنفيذي"
    },
    nav: [
      { href: "/services", label: "الاستشارات" },
      { href: "/programmes", label: "البرامج" },
      { href: "/corporate", label: "للشركات" },
      { href: "/letters", label: "المجلة" },
      { href: "/contact", label: "تواصل" }
    ],
    theme: {
      light: "فاتح",
      dark: "داكن"
    },
    home: {
      eyebrow: "ذكاء ثقافي · فن العيش · حضور تنفيذي",
      title: "تنقّل في العالم بثقة وأناقة وطلاقة ثقافية.",
      intro: "Maison Asmae دار استشارية خاصة تساعد الأفراد والمؤسسات الدولية على فهم الرموز الاجتماعية والمهنية والثقافية التي تصنع التأثير والضيافة والسمعة.",
      primaryCta: "طلب استشارة",
      secondaryCta: "اكتشف البرامج",
      promiseTitle: "دار حديثة للذكاء الثقافي.",
      promiseBody: "تجمع Maison Asmae بين الأناقة الفرنسية وتقاليد الضيافة المغربية والشرق أوسطية، وتنقل المعرفة والطلاقة الثقافية اللازمة للتحرك بثقة داخل البيئات الدولية الرفيعة.",
      pillarsTitle: "ثلاثة مجالات تجمعها دقة واحدة.",
      pillars: [
        {
          title: "الضيافة وفن الاستقبال",
          body: "الضيافة الفرنسية والمغربية، ثقافة المائدة، الدعوات، الهدايا، العشاءات الخاصة وصناعة تجارب ضيوف ذات معنى."
        },
        {
          title: "الحضور والتواصل والتأثير",
          body: "الحضور التنفيذي، المحادثة، التحدث أمام الجمهور، بناء العلاقات، موائد العمل والتواصل في البيئات المهنية الرفيعة."
        },
        {
          title: "التموضع والسمعة",
          body: "المصداقية، الظهور، العلاقات الاستراتيجية ومواءمة الحضور والتواصل مع الطموحات الشخصية والمهنية."
        }
      ],
      signatureTitle: "فهم التفاصيل الدقيقة يحوّل الفرصة إلى تأثير.",
      signatureBody: "Maison Asmae ليست مدرسة إتيكيت ولا استشارة صورة تقليدية، بل ممارسة استشارية خاصة تجمع بين الضيافة والثقافة والتواصل والتطوير التنفيذي."
    },
    services: {
      eyebrow: "استشارات خاصة",
      title: "إرشاد مصمم للبيئات التي تصنع فيها التفاصيل الفارق.",
      intro: "تُبنى كل مرافقة على سياق العميل الحقيقي وطموحاته والرموز الثقافية أو العلاقاتية التي يرغب في التعامل معها بثقة أكبر.",
      items: [
        {
          title: "الضيافة وفن الاستقبال",
          body: "الدعوات، ثقافة المائدة، الهدايا، الترحيب، إيقاع العشاء الخاص وصناعة تجربة ضيف مدروسة ولا تُنسى."
        },
        {
          title: "الذكاء الثقافي",
          body: "قراءة الرموز الاجتماعية والمهنية بين فرنسا وأوروبا والخليج والبيئات الدولية الأخرى."
        },
        {
          title: "الحضور التنفيذي",
          body: "الوقفة، المحادثة، التحدث أمام الجمهور، موائد العمل، بناء العلاقات والثقة في الدوائر المهنية المتطلبة."
        },
        {
          title: "التموضع والسمعة",
          body: "مواءمة الحضور والتواصل والظهور والعلاقات مع الطموحات الشخصية والمهنية."
        }
      ]
    },
    programmes: {
      eyebrow: "برامج مميزة",
      title: "مسارات منظمة لبناء ثقة وطلاقة تدومان.",
      intro: "يمكن تقديم كل برنامج كاستشارة خاصة أو مسار مصمم حسب الحاجة أو ماستر كلاس أو تجربة جماعية منتقاة بعناية.",
      items: [
        {
          slug: "paris-confidence-programme",
          title: "The Paris Confidence Programme",
          audience: "للزوار الدوليين والمقيمين الراغبين في فهم البيئات الاجتماعية والثقافية الفرنسية.",
          description: "مسار حول رموز باريس والمحادثة والمائدة والدعوات والثقة في السياقات الشخصية والمهنية.",
          outcomes: ["فهم الرموز الفرنسية", "بناء الثقة الاجتماعية", "إتقان الدعوات والموائد", "التواصل بدقة"]
        },
        {
          slug: "modern-host-programme",
          title: "The Modern Host Programme",
          audience: "لمن يرغب في الاستقبال بأناقة وكرم وهدف واضح.",
          description: "الضيافة، الاستقبال، الهدايا، تجربة الضيف، ثقافة المائدة وبناء العلاقات من خلال فن الاستقبال.",
          outcomes: ["الاستقبال بعفوية", "خلق أجواء راقية", "إتقان اللفتات المدروسة", "استخدام الضيافة كتأثير إيجابي"]
        },
        {
          slug: "executive-refinement-programme",
          title: "The Executive Refinement Programme",
          audience: "للمديرين ورواد الأعمال والدبلوماسيين والمهنيين الدوليين.",
          description: "برنامج يركز على الحضور والتواصل والتأثير والمصداقية ورموز البيئات المهنية الدولية.",
          outcomes: ["تقوية الحضور التنفيذي", "قيادة المحادثات الاستراتيجية", "إتقان موائد العمل", "تطوير الطلاقة بين الثقافات"]
        }
      ]
    },
    corporate: {
      eyebrow: "Maison Asmae للشركات",
      title: "ذكاء ثقافي وتميز علاقاتي للمؤسسات الرفيعة.",
      intro: "تدعم Maison Asmae المؤسسات الراغبة في الارتقاء بتجربة العميل وحضور القيادات وجودة التفاعلات الدولية.",
      clientsTitle: "مناسب لـ",
      clients: ["علامات الرفاهية", "الفنادق ومجموعات الضيافة", "المكاتب العائلية", "الفرق التنفيذية", "المنظمات الدولية"],
      servicesTitle: "الخبرات",
      services: ["ورش الذكاء الثقافي", "استشارات تجربة العميل الفاخرة", "تدريب الحضور التنفيذي", "التواصل بين الثقافات", "استراتيجية الضيافة"]
    },
    letters: {
      eyebrow: "مجلة تحريرية",
      title: "Letters from Maison Asmae",
      intro: "تأملات في الضيافة والثقافة والذكاء الاجتماعي والحضور وفن العيش المعاصر.",
      empty: "ستنشر الرسائل الأولى قريباً."
    },
    contact: {
      eyebrow: "بداية الحوار",
      title: "طلب استشارة خاصة.",
      intro: "شارك السياق والهدف ونوع المرافقة المطلوبة. سترد Maison Asmae بخصوصية واهتمام.",
      emailLabel: "البريد المباشر",
      formTitle: "طلب أولي",
      name: "الاسم",
      email: "البريد الإلكتروني",
      message: "الرسالة",
      submit: "تحضير البريد",
      note: "في هذه النسخة الأولية يفتح النموذج برنامج البريد لديك. يمكن إضافة تجربة حجز مخصصة لاحقاً.",
      emailPlaceholder: "bonjour@maisonasmae.com"
    },
    footer: {
      line: "دار للذكاء الثقافي والضيافة والحضور.",
      note: "استشارات خاصة وبرامج وتجارب وخدمات مؤسسية للتعامل مع البيئات الدولية بثقة وأناقة وأصالة."
    }
  }
};

export const journalPosts: Record<Locale, JournalPost[]> = {
  fr: [
    {
      slug: "forgotten-art-of-hosting",
      date: "2026-06-30",
      category: "Hospitalité",
      title: "L’art oublié de recevoir",
      excerpt: "Recevoir ne consiste pas seulement à organiser une table. C’est créer les conditions d’une relation plus attentive.",
      readingTime: "4 min",
      body: [
        "Recevoir commence bien avant l’arrivée des invités. Le véritable art de l’hospitalité réside dans la capacité à anticiper sans contrôler, à guider sans imposer et à créer un cadre dans lequel chacun se sent reconnu.",
        "Dans les traditions françaises, marocaines et moyen-orientales, l’hôte n’est pas simplement une personne qui ouvre sa maison. Il devient le gardien d’une atmosphère, d’un rythme et d’une attention portée aux détails.",
        "Maison Asmae considère l’hospitalité comme une forme douce d’influence : une manière de construire la confiance, de renforcer les liens et de laisser une impression qui demeure."
      ]
    },
    {
      slug: "what-luxury-truly-means",
      date: "2026-06-30",
      category: "Art de vivre",
      title: "Ce que le luxe signifie vraiment",
      excerpt: "Le luxe contemporain n’est pas l’accumulation. Il se trouve dans la justesse, le calme et la qualité de l’attention.",
      readingTime: "3 min",
      body: [
        "Le luxe le plus durable n’est pas toujours visible. Il se manifeste dans la précision d’un geste, la qualité d’un silence, la pertinence d’une invitation ou la capacité à respecter le contexte.",
        "À une époque saturée d’images, la vraie sophistication se reconnaît souvent à ce qui est retenu plutôt qu’à ce qui est montré.",
        "Maison Asmae défend une approche du raffinement fondée sur la culture, la discrétion et l’intelligence relationnelle."
      ]
    }
  ],
  en: [
    {
      slug: "forgotten-art-of-hosting",
      date: "2026-06-30",
      category: "Hospitality",
      title: "The forgotten art of hosting",
      excerpt: "Hosting is not only about arranging a table. It is about creating the conditions for more attentive relationships.",
      readingTime: "4 min",
      body: [
        "Hosting begins long before guests arrive. The real art of hospitality lies in anticipating without controlling, guiding without imposing and creating a setting where people feel considered.",
        "Across French, Moroccan and Middle Eastern traditions, the host is not merely someone who opens a home. The host becomes the guardian of an atmosphere, a rhythm and a quality of attention.",
        "Maison Asmae views hospitality as a gentle form of influence: a way to build trust, strengthen relationships and leave an impression that endures."
      ]
    },
    {
      slug: "what-luxury-truly-means",
      date: "2026-06-30",
      category: "Art de vivre",
      title: "What luxury truly means",
      excerpt: "Contemporary luxury is not accumulation. It is found in precision, calm and the quality of attention.",
      readingTime: "3 min",
      body: [
        "The most enduring luxury is not always visible. It appears in the precision of a gesture, the quality of a silence, the relevance of an invitation or the ability to respect context.",
        "In an age saturated by images, true sophistication is often recognised by what is restrained rather than what is displayed.",
        "Maison Asmae defends a vision of refinement rooted in culture, discretion and relational intelligence."
      ]
    }
  ],
  ar: [
    {
      slug: "forgotten-art-of-hosting",
      date: "2026-06-30",
      category: "الضيافة",
      title: "فن الاستقبال المنسي",
      excerpt: "الاستقبال ليس ترتيب مائدة فقط، بل خلق ظروف علاقة أكثر انتباهاً وعمقاً.",
      readingTime: "٤ دقائق",
      body: [
        "يبدأ الاستقبال قبل وصول الضيوف بوقت طويل. يكمن فن الضيافة الحقيقي في القدرة على التوقع دون السيطرة، والتوجيه دون فرض، وخلق مساحة يشعر فيها كل شخص بأنه محل اهتمام.",
        "في التقاليد الفرنسية والمغربية والشرق أوسطية، لا يكون المضيف مجرد شخص يفتح بيته. يصبح حارساً للأجواء والإيقاع ونوعية الاهتمام.",
        "تنظر Maison Asmae إلى الضيافة كشكل هادئ من التأثير: طريقة لبناء الثقة، وتقوية العلاقات، وترك انطباع يبقى."
      ]
    },
    {
      slug: "what-luxury-truly-means",
      date: "2026-06-30",
      category: "فن العيش",
      title: "ما معنى الفخامة حقاً؟",
      excerpt: "الفخامة المعاصرة ليست تراكم الأشياء، بل الدقة والهدوء وجودة الانتباه.",
      readingTime: "٣ دقائق",
      body: [
        "الفخامة الأكثر بقاء ليست دائماً مرئية. تظهر في دقة اللفتة، وجودة الصمت، ومناسبة الدعوة، أو القدرة على احترام السياق.",
        "في زمن ممتلئ بالصور، تُعرف الأناقة الحقيقية غالباً بما يتم ضبطه لا بما يتم عرضه.",
        "تدافع Maison Asmae عن رؤية للرقي قائمة على الثقافة والخصوصية والذكاء العلاقاتي."
      ]
    }
  ]
};
