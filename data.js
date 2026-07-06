/**
 * Base de données de l'application Orientation Post-Bac & ISCAE
 */

const OrientationData = {
  schools: [
    {
      id: "iscae",
      name: "Institut Supérieur de Commerce et d'Administration des Entreprises (ISCAE)",
      shortName: "ISCAE",
      logo: "🎓",
      country: "Maroc",
      city: "Casablanca / Rabat",
      sector: "public",
      rating: "excellent",
      specialties: ["Finance", "Comptabilité", "Marketing", "Audit et Contrôle de Gestion", "Commerce International", "Management des RH"],
      admissionType: "Concours écrit & oral (après CPGE, Bac+2 ou post-Bac pour Licence)",
      minGrade: 16.5, // Seuil indicatif pour la présélection Licence
      fees: "Frais d'inscription administrative minimes (~1 000 DH/an)",
      scholarships: "Bourses d'État nationales et aides au logement sur critères sociaux.",
      careers: ["Auditeur financier", "Analyste financier", "Chef de produit marketing", "Consultant en stratégie", "Directeur des Ressources Humaines"],
      website: "https://www.groupeiscae.ma",
      description: "Le Groupe ISCAE est la première grande école de commerce au Maroc. Il jouit d'une réputation d'excellence académique et d'un taux d'insertion professionnelle exceptionnel, proche de 100% au sein des multinationales et des cabinets d'audit prestigieux."
    },
    {
      id: "encg",
      name: "Écoles Nationales de Commerce et de Gestion (ENCG)",
      shortName: "ENCG",
      logo: "💼",
      country: "Maroc",
      city: "Plusieurs villes (Casablanca, Rabat, Settat, Marrakech, Tanger, Agadir, etc.)",
      sector: "public",
      rating: "tres_bonne",
      specialties: ["Commerce", "Gestion", "Marketing", "Logistique et Transport", "Audit", "Finance et Comptabilité"],
      admissionType: "Présélection sur dossier (seuil du Bac) + Concours écrit national (TAFEM)",
      minGrade: 14.0, // Seuil indicatif moyen selon filière
      fees: "Quasi gratuit (~300 DH/an de frais administratifs)",
      scholarships: "Bourses d'État (Minhaty). Hébergement en cité universitaire possible.",
      careers: ["Manager de projet", "Responsable logistique", "Contrôleur de gestion", "Banquier d'affaires", "Chef de ventes"],
      website: "https://www.encg.ac.ma",
      description: "Réseau d'écoles publiques de management très réputé au Maroc, formant des cadres opérationnels dans divers domaines de la gestion et du commerce. L'ENCG Settat et l'ENCG Casablanca sont particulièrement prisées."
    },
    {
      id: "emi",
      name: "École Mohammadia d'Ingénieurs (EMI)",
      shortName: "EMI",
      logo: "⚙️",
      country: "Maroc",
      city: "Rabat",
      sector: "public",
      rating: "tres_bonne",
      specialties: ["Génie Civil", "Génie Informatique", "Génie Électrique", "Génie Industriel", "Génie Mécanique"],
      admissionType: "Concours National Commun (CNC) après 2 ans de CPGE scientifiques",
      minGrade: 17.0, // Seuil élevé requis indirectement par le classement CPGE
      fees: "Gratuit (Régime militaire d'internat)",
      scholarships: "Prise en charge totale en internat (nourriture, logement) + solde mensuelle.",
      careers: ["Ingénieur d'études BTP", "Chef de projet informatique", "Ingénieur R&D", "Consultant en technologies"],
      website: "http://www.emi.ac.ma",
      description: "L'une des plus anciennes et prestigieuses écoles d'ingénieurs au Maroc. L'admission se fait exclusivement après les classes préparatoires via le CNC. La formation comporte un volet de formation militaire des officiers de réserve."
    },
    {
      id: "ehtp",
      name: "École Hassania des Travaux Publics (EHTP)",
      shortName: "EHTP",
      logo: "🏗️",
      country: "Maroc",
      city: "Casablanca",
      sector: "public",
      rating: "tres_bonne",
      specialties: ["Génie Civil", "Génie Informatique et IA", "Sciences de l'Information Géographique", "Météorologie"],
      admissionType: "Concours National Commun (CNC) après CPGE scientifiques ou Licence scientifique",
      minGrade: 16.5,
      fees: "Gratuit",
      scholarships: "Hébergement en internat disponible sur critères sociaux.",
      careers: ["Ingénieur en infrastructures", "Expert en hydrologie", "Développeur IA/Data", "Météorologue de l'air"],
      website: "http://www.ehtp.ac.ma",
      description: "Grande école publique d'ingénieurs réputée pour sa rigueur académique dans les domaines du génie civil, de l'eau, de l'informatique et des sciences géographiques."
    },
    {
      id: "fmp",
      name: "Facultés de Médecine et de Pharmacie (FMP)",
      shortName: "FMP",
      logo: "🩺",
      country: "Maroc",
      city: "Rabat, Casablanca, Marrakech, Fès, Oujda, Agadir, Tangier",
      sector: "public",
      rating: "tres_bonne",
      specialties: ["Médecine Générale", "Pharmacie", "Médecine Dentaire"],
      admissionType: "Présélection sur dossier (note du Bac) + Concours écrit national",
      minGrade: 18.0, // Seuil de présélection pondéré historiquement très élevé
      fees: "Gratuit",
      scholarships: "Bourses d'externat et indemnités de stage durant le cursus clinique.",
      careers: ["Médecin généraliste", "Médecin spécialiste", "Pharmacien d'officine", "Chirurgien", "Chercheur en santé"],
      website: "http://www.fmp.ac.ma",
      description: "Facultés publiques formant les professionnels de la santé. La formation dure de 6 ans (médecine générale après réforme) à 8+ ans pour les spécialités."
    },
    {
      id: "aui",
      name: "Al Akhawayn University in Ifrane (AUI)",
      shortName: "Al Akhawayn",
      logo: "🌲",
      country: "Maroc",
      city: "Ifrane",
      sector: "prive", // Privé d'utilité publique, à but non lucratif
      rating: "tres_bonne",
      specialties: ["Business Administration (Finance, Marketing)", "Computer Science", "Engineering", "International Studies"],
      admissionType: "Sélection sur dossier + Tests d'admission (GAT & TOEFL) + Entretien",
      minGrade: 14.5,
      fees: "~80 000 à 100 000 DH / an (selon les crédits d'études)",
      scholarships: "Bourses de mérite (jusqu'à 100%), bourses de besoin social et bourses de l'État.",
      careers: ["Analyste d'affaires", "Consultant international", "Ingénieur logiciel", "Diplomate", "Spécialiste RH"],
      website: "http://www.aui.ma",
      description: "Université marocaine basée sur le modèle éducatif libéral américain d'arts libéraux. Les cours sont dispensés entièrement en anglais dans un campus résidentiel exceptionnel à Ifrane."
    },
    {
      id: "um6p",
      name: "Université Mohammed VI Polytechnique (UM6P)",
      shortName: "UM6P",
      logo: "🔬",
      country: "Maroc",
      city: "Benguerir / Rabat / Laâyoune",
      sector: "prive", // Fondation à but non lucratif
      rating: "tres_bonne",
      specialties: ["Génie Chimique", "Intelligence Artificielle et Data Science", "Sciences Politiques et Relations Internationales", "Business & Finance (ABS)", "Agriculture de précision"],
      admissionType: "Candidature sur dossier + Épreuves écrites spécifiques + Entretien",
      minGrade: 15.5,
      fees: "~70 000 à 120 000 DH / an selon les filières (hors hébergement)",
      scholarships: "Système de bourses très généreux financé par la Fondation OCP (couvrant jusqu'à 100% des frais de scolarité, logement et vie quotidienne pour les dossiers d'excellence et les étudiants défavorisés).",
      careers: ["Chercheur scientifique", "Ingénieur R&D", "Analyste financier", "Data Architect", "Conseiller en politiques publiques"],
      website: "https://www.um6p.ma",
      description: "Université de recherche de calibre mondial, axée sur l'innovation, la technologie et le développement durable, avec des partenariats internationaux de haut niveau (MIT, Columbia, etc.)."
    },
    {
      id: "uir",
      name: "Université Internationale de Rabat (UIR)",
      shortName: "UIR",
      logo: "🏛️",
      country: "Maroc",
      city: "Rabat",
      sector: "prive", // Partenariat public-privé (reconnu par l'État)
      rating: "tres_bonne",
      specialties: ["Ingénierie Aérospatiale / Automobile", "Architecture", "Business School (RBS)", "Sciences Politiques", "Médecine Dentaire"],
      admissionType: "Concours écrit (QCM) + Entretien individuel de motivation",
      minGrade: 13.5,
      fees: "~70 000 à 95 000 DH / an (hors logement)",
      scholarships: "Bourses d'excellence et de solidarité sociale couvrant de 20% à 100% des frais de scolarité.",
      careers: ["Ingénieur aéronautique", "Architecte DPLG", "Auditeur financier", "Chef de projet marketing", "Juriste international"],
      website: "https://www.uir.ac.ma",
      description: "Première université marocaine à avoir fait l'objet d'un partenariat avec l'État. Ses diplômes sont reconnus comme équivalents aux diplômes publics. Campus moderne doté de résidences étudiantes."
    },
    {
      id: "mit",
      name: "Massachusetts Institute of Technology (MIT)",
      shortName: "MIT",
      logo: "🇺🇸",
      country: "États-Unis",
      city: "Cambridge, Massachusetts",
      sector: "prive",
      rating: "excellent",
      specialties: ["Intelligence Artificielle", "Informatique", "Génie Électrique", "Mathématiques & Physique", "Management (Sloan School)"],
      admissionType: "Dossier d'excellence holistique (SAT/ACT, essais, lettres de recommandation, activités parascolaires)",
      minGrade: 19.5, // Top 0.1% des bacheliers
      fees: "~60 000 USD / an (~600 000 DH)",
      scholarships: "Aide financière Need-blind pour les étudiants internationaux (100% des besoins financiers démontrés sont couverts par l'université).",
      careers: ["Chercheur en IA", "Fondateur de Startup Tech", "Quantum Engineer", "Directeur Technique (CTO)"],
      website: "https://www.mit.edu",
      description: "La meilleure université technologique du monde. Réputée pour son innovation constante, sa rigueur mathématique et scientifique, et ses nombreux lauréats de prix Nobel."
    },
    {
      id: "harvard",
      name: "Harvard University",
      shortName: "Harvard",
      logo: "🇺🇸",
      country: "États-Unis",
      city: "Cambridge, Massachusetts",
      sector: "prive",
      rating: "excellent",
      specialties: ["Sciences Économiques", "Droit", "Médecine", "Sciences Politiques", "Histoire et Lettres"],
      admissionType: "Dossier d'excellence holistique (Taux d'admission mondial ~3-4%)",
      minGrade: 19.5,
      fees: "~58 000 USD / an",
      scholarships: "Aide financière Need-blind très généreuse (les familles avec un revenu inférieur à 85 000 USD ne paient rien).",
      careers: ["Économiste de premier plan", "Avocat d'affaires international", "Cadre dirigeant", "Haut fonctionnaire de l'ONU"],
      website: "https://www.harvard.edu",
      description: "L'université la plus prestigieuse et la plus ancienne des États-Unis, membre de l'Ivy League. Elle forme l'élite politique, juridique et économique mondiale."
    },
    {
      id: "stanford",
      name: "Stanford University",
      shortName: "Stanford",
      logo: "🇺🇸",
      country: "États-Unis",
      city: "Stanford, Californie",
      sector: "prive",
      rating: "excellent",
      specialties: ["Informatique", "Génie Électrique", "Sciences Économiques", "Management & Entrepreneuriat"],
      admissionType: "Dossier d'excellence holistique + SAT/ACT",
      minGrade: 19.5,
      fees: "~57 000 USD / an",
      scholarships: "Aide financière basée sur les besoins, avec exonération totale pour les revenus modestes.",
      careers: ["Entrepreneur dans la Silicon Valley", "Ingénieur logiciel senior", "Capital Risqueur (VC)", "Chercheur en IA"],
      website: "https://www.stanford.edu",
      description: "Située au cœur de la Silicon Valley, Stanford est le berceau technologique mondial (fondateurs de Google, HP, Yahoo, etc.). Elle combine excellence académique et culture d'entreprise."
    },
    {
      id: "oxford",
      name: "University of Oxford",
      shortName: "Oxford",
      logo: "🇬🇧",
      country: "Royaume-Uni",
      city: "Oxford",
      sector: "public",
      rating: "excellent",
      specialties: ["Philosophy, Politics and Economics (PPE)", "Mathématiques", "Médecine", "Littérature"],
      admissionType: "Candidature UCAS + Tests spécifiques (ex: TSA) + Entretiens techniques sur place",
      minGrade: 18.0,
      fees: "~30 000 à 48 000 GBP / an (étudiants internationaux)",
      scholarships: "Bourses du Commonwealth, bourses spécifiques des collèges d'Oxford (ex: Clarendon, Rhodes).",
      careers: ["Consultant stratégique", "Leader politique", "Professeur universitaire", "Chercheur en économie"],
      website: "https://www.ox.ac.uk",
      description: "La plus ancienne université du monde anglophone. Elle fonctionne selon un système collégial unique où les étudiants bénéficient de tutorats en très petits groupes avec des professeurs renommés."
    },
    {
      id: "ethz",
      name: "ETH Zurich (École Polytechnique Fédérale de Zurich)",
      shortName: "ETH Zurich",
      logo: "🇨🇭",
      country: "Suisse",
      city: "Zurich",
      sector: "public",
      rating: "excellent",
      specialties: ["Génie Informatique", "Mathématiques", "Physique", "Génie Mécanique"],
      admissionType: "Dossier d'excellence (Moyenne Bac élevée + Niveau d'Allemand C1 obligatoire) ou examen d'admission direct",
      minGrade: 16.5,
      fees: "~1 500 CHF / an (Frais de scolarité très bas par rapport à l'excellence de l'école)",
      scholarships: "Possibilités limitées au niveau Bachelor; bourses de mérite en Master (ESOP).",
      careers: ["Ingénieur système", "Chercheur scientifique", "Roboticien", "Analyste quantitatif"],
      website: "https://ethz.ch",
      description: "Première université d'Europe continentale. Elle a formé Albert Einstein et est reconnue pour sa rigueur scientifique et ses frais d'études extrêmement accessibles."
    },
    {
      id: "hec_paris",
      name: "HEC Paris",
      shortName: "HEC Paris",
      logo: "🇫🇷",
      country: "France",
      city: "Jouy-en-Josas (Paris)",
      sector: "prive", // Consulaire
      rating: "excellent",
      specialties: ["Finance d'entreprise et de marché", "Management Stratégique", "Entrepreneuriat", "Marketing"],
      admissionType: "Concours après CPGE commerciales (Voie ECS/ECE/ECT) ou Admission sur Titre international (GMAT/TAGE MAGE + Dossier + Entretien)",
      minGrade: 16.5,
      fees: "~20 000 à 26 000 EUR / an (Master Grande École)",
      scholarships: "Bourses sur critères sociaux de la Fondation HEC, bourses d'excellence Eiffel.",
      careers: ["Banquier d'affaires", "Consultant en cabinet MBB (McKinsey, BCG, Bain)", "Auditeur de haut niveau", "Directeur financier (CFO)"],
      website: "https://www.hec.edu",
      description: "La meilleure école de commerce en Europe. Reconnue mondialement pour son Master en Finance et son réseau d'anciens élèves (Alumni) extrêmement puissant et influent."
    },
    {
      id: "sorbonne",
      name: "Sorbonne Université",
      shortName: "Sorbonne",
      logo: "🇫🇷",
      country: "France",
      city: "Paris",
      sector: "public",
      rating: "bonne",
      specialties: ["Sciences de la Vie", "Mathématiques & Physique", "Histoire & Philosophie", "Lettres Classiques"],
      admissionType: "Candidature via plateforme Études en France (hors UE) ou Parcoursup",
      minGrade: 13.5,
      fees: "~2 770 EUR / an (tarif national extra-communautaire, parfois exonéré par l'université)",
      scholarships: "Bourses du gouvernement français (BGF), bourses d'excellence de mobilité.",
      careers: ["Enseignant-chercheur", "Ingénieur d'études", "Journaliste", "Chef de projet culturel"],
      website: "https://www.sorbonne-universite.fr",
      description: "Université historique au cœur de Paris, réputée mondialement pour son patrimoine culturel et son excellence en sciences fondamentales et en sciences humaines."
    }
  ],

  specialties: [
    {
      domain: "Sciences Économiques et Gestion",
      duration: "3 à 5 ans",
      description: "Étude des mécanismes économiques, de la gestion des entreprises, de la comptabilité, de la finance, du marketing et du commerce international.",
      examples: ["Licence en Économie-Gestion", "Master en Finance", "Diplôme de Grande École de Commerce (ISCAE, ENCG)"],
      difficulty: "Intermédiaire",
      mathRequirement: "Moyen à Élevé (selon spécialisation comme la finance quantitative)",
      salaries: "Très attractifs (débouchés diversifiés en audit, banque, conseil, marketing)",
      status: "recommandee_user" // Marquée selon le choix utilisateur
    },
    {
      domain: "Médecine et Santé",
      duration: "6 à 7 ans (Médecine) / 5 ans (Dentaire)",
      description: "Formation théorique et clinique pour le diagnostic, le traitement et la prévention des maladies humaines, ou la gestion des médicaments.",
      examples: ["Docteur en Médecine Générale", "Docteur en Pharmacie", "Docteur en Médecine Dentaire"],
      difficulty: "Très Élevée",
      mathRequirement: "Moyen (accent mis sur la biologie, chimie, mémorisation)",
      salaries: "Élevés (secteur libéral ou clinique privée très lucratifs)",
      status: "standard"
    },
    {
      domain: "Ingénierie & Technologies",
      duration: "5 ans (Bac+5)",
      description: "Conception, développement et optimisation de systèmes complexes, de structures de génie civil, d'algorithmes informatiques ou d'architectures réseau.",
      examples: ["Ingénieur d'État en Génie Informatique", "Ingénieur IA et Data Science", "Ingénieur Génie Civil (EHTP, EMI)"],
      difficulty: "Élevée",
      mathRequirement: "Très Élevé (physique, calcul avancé, logique mathématique)",
      salaries: "Excellents (particulièrement en informatique, IA, cybersécurité)",
      status: "standard"
    },
    {
      domain: "Droit & Sciences Politiques",
      duration: "3 à 5 ans",
      description: "Étude du droit des affaires, droit public, droit international et théories des relations internationales pour régir les sociétés et organisations.",
      examples: ["Licence en Droit Privé", "Master en Droit des Affaires", "Diplôme en Sciences Politiques (UIR, UM6P)"],
      difficulty: "Intermédiaire (requiert de fortes capacités rédactionnelles et de synthèse)",
      mathRequirement: "Faible",
      salaries: "Moyens à Très Élevés (les avocats d'affaires et juristes d'entreprises internationales gagnent très bien)",
      status: "standard"
    }
  ],

  // Parcours spécifique pour intégrer l'ISCAE
  iscaePathway: {
    target: "ISCAE (Institut Supérieur de Commerce et d'Administration des Entreprises)",
    introduction: "L'intégration de l'ISCAE est le projet professionnel idéal pour poursuivre des études supérieures d'excellence en gestion et finance au Maroc. Plusieurs voies d'accès s'offrent à toi selon ton parcours scolaire.",
    routes: [
      {
        title: "Voie 1 : Programme Licence (Post-Bac)",
        duration: "3 ans",
        steps: [
          "**Baccalauréat d'excellence** : Obtenir un Baccalauréat de préférence en Sciences Économiques, Sciences Mathématiques (A ou B) ou Physique-Chimie avec une mention Bien ou Très Bien (viser une moyenne générale >16.5/20).",
          "**Présélection sur dossier** : Le calcul de la note de présélection se base à 75% sur le diplôme du Bac (national) et 25% sur l'examen régional.",
          "**Épreuves écrites du Concours** : Passer avec succès les épreuves du concours d'accès direct en 1ère année de licence (Mathématiques, Anglais, Français/Culture Générale).",
          "**Épreuves orales** : Entretien devant jury pour évaluer la personnalité, la culture économique générale et la motivation du candidat."
        ]
      },
      {
        title: "Voie 2 : Cycle Grande École (Post-CPGE - Voie Royale)",
        duration: "3 ans (après 2 ans de prépa)",
        steps: [
          "**Entrée en CPGE** : S'inscrire après le Bac en Classes Préparatoires aux Grandes Écoles en option commerciale (ECT - pour bacheliers éco, ECS - pour bacheliers scientifiques).",
          "**Préparation intensive (2 ans)** : Étude intensive des mathématiques commerciales, économie, langues vivantes, culture générale.",
          "**Concours CNAEM** : Passer le Concours National d'Accès aux Écoles de Management (CNAEM). L'ISCAE y réserve le plus grand nombre de places (environ 250-300 places par an).",
          "**Oraux de l'ISCAE** : Après admissibilité écrite au CNAEM, passer l'oral de motivation et l'oral d'anglais spécifiques à l'ISCAE."
        ]
      },
      {
        title: "Voie 3 : Cycle Grande École (Admission Parallèle à Bac+2)",
        duration: "3 ans (après DUT/DEUG/BTS)",
        steps: [
          "**Obtenir un Bac+2** : Valider un diplôme de niveau Bac+2 (DUT en gestion/commerce, DEUG en Économie/Gestion, ou BTS tertiaire) avec d'excellentes notes (souvent mention Bien ou Très Bien exigée sur les 2 ans).",
          "**Candidature en ligne & Présélection** : Inscription sur la plateforme et sélection sur dossier des candidats autorisés à passer les écrits.",
          "**Concours écrit spécifique** : Passer les examens de l'ISCAE (Comptabilité, Économie générale, Anglais, Mathématiques appliquées à la gestion).",
          "**Entretien oral final** : Entretien de motivation et test oral d'anglais devant un jury de professeurs et de professionnels."
        ]
      }
    ],
    concoursSubjects: [
      { name: "Mathématiques", weight: "Coefficient Élevé", tips: "Algèbre linéaire, probabilités, statistiques, analyse financière de base. Pour les scientifiques, c'est un point fort. Pour les économistes, s'entraîner rigoureusement." },
      { name: "Économie Générale & Comptabilité", weight: "Coefficient Moyen", tips: "Essentiel pour les voies Bac+2. Connaître les agrégats de la comptabilité nationale, les théories micro/macro, et maîtriser le journal comptable et le bilan." },
      { name: "Anglais Commercial", weight: "Coefficient Moyen", tips: "Vocabulaire des affaires, grammaire, compréhension écrite et entretien oral. L'ISCAE est tournée vers l'international, l'anglais est éliminatoire si trop faible." },
      { name: "Français & Culture Générale", weight: "Coefficient Moyen", tips: "Dissertation sur un sujet d'actualité économique, technologique ou sociétale. Rédiger de façon structurée et avec une bonne orthographe." },
      { name: "Entretien Oral de Motivation", weight: "Déterminant", tips: "Démontrer sa cohérence de projet. Pourquoi l'ISCAE ? Quel métier envisages-tu ? Parler avec clarté, écouter les questions, et soigner sa présentation (tenue formelle)." }
    ],
    checklist: [
      { id: "chk_bac", text: "Viser une mention Bien ou Très Bien au Baccalauréat (> 16/20 conseillé)" },
      { id: "chk_route", text: "Choisir ma voie d'accès cible (Licence directe, CPGE, ou Bac+2 universitaire)" },
      { id: "chk_dates", text: "Noter les dates de concours d'ISCAE dans mon calendrier (généralement inscriptions d'avril à mai)" },
      { id: "chk_maths", text: "Réviser et faire des annales de mathématiques des années précédentes" },
      { id: "chk_english", text: "Pratiquer mon anglais d'affaires quotidiennement (lecture d'articles économiques comme The Economist ou Financial Times)" },
      { id: "chk_news", text: "Suivre l'actualité économique marocaine (croissance, inflation, projets nationaux, rôle de Bank Al-Maghrib)" },
      { id: "chk_interview", text: "Préparer ma présentation personnelle de 3 minutes (en français et anglais) pour l'oral" },
      { id: "chk_docs", text: "Préparer mes documents d'inscription (relevés de notes légalisés, CIN, photos d'identité, diplômes)" }
    ]
  },

  comparison: {
    labels: ["Frais de Scolarité", "Sélection à l'Entrée", "Reconnaissance du Diplôme", "Méthode d'Admission", "Insertion Professionnelle", "Encadrement & Campus"],
    public: {
      title: "Enseignement Public",
      color: "var(--color-teal)",
      fees: "Faibles ou nuls (uniquement droits d'inscription annuels légers de 200 à 1500 DH).",
      selection: "Très élevée (basée sur des seuils de notes stricts ou des concours nationaux très compétitifs).",
      recognition: "Automatique et totale par l'État et la fonction publique (équivalence garantie).",
      admission: "Concours nationaux (TAFEM, CNC, CNAEM) ou dossiers d'excellence.",
      insertion: "Excellente pour les grandes écoles (ISCAE, EMI, EHTP), moyenne pour les universités classiques.",
      campus: "Infrastructures variables, classes souvent chargées en faculté mais encadrement de qualité en Grande École."
    },
    prive: {
      title: "Enseignement Privé (ou Public-Privé)",
      color: "var(--color-gold)",
      fees: "Élevés (de 50 000 DH à plus de 130 000 DH par an selon la notoriété et le type de formation).",
      selection: "Plus flexible (souvent basée sur l'étude de dossier et des entretiens de motivation individuels).",
      recognition: "À vérifier rigoureusement (s'assurer que l'école est 'reconnue par l'État' pour obtenir l'équivalence).",
      admission: "Tests d'admissibilité propres à l'école, dossiers et entretiens de sélection.",
      insertion: "Très bonne pour les universités partenaires de l'État (UM6P, UIR, AUI) grâce à des réseaux d'entreprises.",
      campus: "Excellentes infrastructures modernes, équipements de pointe, classes à effectif réduit."
    }
  }
};

// Exportation de la base de données
if (typeof module !== 'undefined' && module.exports) {
  module.exports = OrientationData;
}
