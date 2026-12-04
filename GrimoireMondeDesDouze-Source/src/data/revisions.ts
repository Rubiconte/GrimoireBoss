import { RelationKind } from '../types/lore';

/**
 * Codex revisions: sheets rewritten after a lore review against the
 * wiki. A revision
 * replaces whole fields; storyEntries and relations are replaced as a list.
 */
export interface Revision {
  epithet?: string;
  faction?: string;
  origin?: string;
  firstAppearance?: string;
  status?: 'vivant' | 'disparu' | 'decede' | 'legendaire' | 'incertain';
  traits?: string[];
  quote?: string;
  summary?: string;
  chroniclerNote?: string;
  storyEntries?: Array<{ chapter: string; title: string; description: string }>;
  relations?: Array<{ targetName: string; label: string; kind: RelationKind }>;
  /** [from, to] corrections applied to every text field after the rest. */
  textFixes?: Array<[string, string]>;
}

export const REVISIONS: Record<string, Revision> = {
  // ─────────────────────────── Les Six Primordiaux ───────────────────────────
  'dofus-emeraude': {
    firstAppearance: 'An -211 · Invasion des Shushus (An 24)',
    quote: '« Ils ont préféré tuer Algathe plutôt que de me rendre cet œuf. Alors je l’ai pris. Et j’ai tout brûlé. » — Goultard, sous le masque du Dark Vlad',
    summary:
      "Pondu par Aerafal, le dragon de l'Air, par amour pour la poupée Razériane, le Dofus Émeraude est sans doute l'œuf le plus maudit des Six. Il dormait paisiblement au Village des Prunes Bleues jusqu'à l'invasion des Shushus de l'an 24 : pour l'obtenir, les démons prirent en otage la sorcière Algathe, compagne de Goultard. Les villageois, voyant le demi-dieu hésiter, abattirent eux-mêmes Algathe d'une flèche. De ce meurtre naquit le Dark Vlad, qui rasa le village et emporta l'œuf.\n\nDepuis, l'Émeraude n'a cessé de revenir entre les mains du chevalier aux flammes noires. Le maître d'armes Nabur le lui arracha au prix de sa vie et le légua à son disciple Kérubim Crépin ; le Jour Maudit de l'an 634, le Dark Vlad le reprit. Le récupérer, c'est donc moins vaincre un monstre que guérir un homme.",
    storyEntries: [
      {
        chapter: 'An 24 · Le Village des Prunes Bleues',
        title: 'Une flèche en plein cœur',
        description:
          "Goultard et Algathe défendent le village contre les mille Shushus. Quand les démons exigent l'œuf contre la vie de la sorcière, les habitants tranchent à sa place. La colère du demi-dieu, déjà rongée par le démon Médoroziam depuis son duel contre Katar, prend alors forme : le Dark Vlad. Il ne restera rien du village.",
      },
      {
        chapter: 'Avant l’An 130 · Nabur & Kérubim',
        title: 'Le prix payé par un maître d’armes',
        description:
          "Après la dispersion des Six par les sages d'Amakna, l'Émeraude retourne malgré tout au Dark Vlad. Le maître d'armes Nabur parvient à le lui soustraire, mais y laisse la vie. L'œuf passe à son disciple, l'aventurier Kérubim Crépin, qui finira par l'exposer parmi les bibelots de sa boutique d'Astrub.",
      },
      {
        chapter: 'Quête · Vert Émeraude',
        title: 'Draconanthropie',
        description:
          "Sur les conseils de Mériana, l'aventurier remonte le passé de Goultard : les Culs Bottés, le voleur d'âmes, l'amour perdu de Nabur, les bandits de Cania. Au terme du voyage, la sorcière le transforme en dragon grâce au talisman de Prysmaradoth : seule une telle forme peut tenir tête au Dark Vlad. La malédiction levée, Goultard remet lui-même le Dofus à son libérateur.",
      },
    ],
    relations: [
      { targetName: 'aerafal', label: 'Dragon créateur', kind: 'family' },
      { targetName: 'goultard', label: 'Porteur maudit', kind: 'mystery' },
      { targetName: 'dark vlad', label: 'A rasé un village pour lui', kind: 'enemy' },
      { targetName: 'kerubim crépin', label: 'Ancien gardien (héritage de Nabur)', kind: 'ally' },
      { targetName: 'mériana', label: 'Guide de la quête', kind: 'ally' },
      { targetName: 'hell mina', label: 'Compagne du Dark Vlad', kind: 'enemy' },
    ],
  },

  'dofus-pourpre': {
    firstAppearance: 'An -211 · Jour Maudit (An 634)',
    quote: '« Rends-moi le masque de mes ancêtres et l’œuf est à toi. Parole de Minotot. » — Peu avant de refermer le labyrinthe sur ses bienfaiteurs',
    summary:
      "Pondu par Ignemikhal, le dragon du Feu, par amour pour la poupée Ladysally, le Dofus Pourpre a nourri plus de convoitises qu'aucun autre. Peu après la naissance de Bolgrot, l'alchimiste Ereziah Melkewel l'utilisa pour façonner le Justicier Scoreur ; puis Bolgrot l'avala avec ses cinq frères, et l'œuf finit dans les entrailles du dragon abattu en l'an 130.\n\nLe Jour Maudit de l'an 634, le Minotot le vola et le cacha dans l'antichambre du labyrinthe du Minotoror, derrière un sortilège taure. Le reprendre exige de traiter avec une créature qui ment autant qu'elle respire.",
    storyEntries: [
      {
        chapter: 'Âge des Dofus · Le Justicier Scoreur',
        title: 'Un œuf au service d’un rêve d’harmonie',
        description:
          "Pour réparer la dissonance née avec Bolgrot, Ereziah Melkewel combine l'œuf à l'essence d'un Scarafeuille et donne vie au Justicier Scoreur. L'harmonie ne revient pas : Bolgrot finit par engloutir le Pourpre, et la folie qui s'ensuit mène au duel de l'an 130.",
      },
      {
        chapter: 'Quête · Pourpre Profond',
        title: 'Le trésor de Totankama',
        description:
          "Mériana oriente l'aventurier vers le Minotot, qui accepte d'échanger le Dofus contre le masque de Totankama, relique de ses ancêtres. Livre des Taures, détours du dédale, regrets d'éternailes : le masque se mérite, et sa malédiction ne se lève qu'avec la protection de la sorcière.",
      },
      {
        chapter: 'Dénouement · Le pouvoir derrière le trône',
        title: 'Duper le dupeur',
        description:
          "Masque rendu, le Minotot trahit sa parole et enferme ses bienfaiteurs dans le labyrinthe. Seule la ruse permet d'en ressortir — et d'emporter l'œuf. Plus tard, Toh'Lo confiera le Pourpre à la citadelle Osamodas, où Ogrest viendra le prendre.",
      },
    ],
    relations: [
      { targetName: 'ignemikhal', label: 'Dragon créateur', kind: 'family' },
      { targetName: 'minotot', label: 'Voleur du Jour Maudit', kind: 'enemy' },
      { targetName: 'minotoror', label: 'Maître du labyrinthe', kind: 'enemy' },
      { targetName: 'mériana', label: 'Guide de la quête', kind: 'ally' },
      { targetName: 'bolgrot', label: 'L’a avalé', kind: 'mystery' },
      { targetName: 'ogrest', label: 'L’a dérobé en 788', kind: 'enemy' },
    ],
  },

  'dofus-turquoise': {
    firstAppearance: 'An -211 · Naissance de Bolgrot (An 10)',
    quote: '« Libère ma fille de ce dragon, et l’eau d’Aguabrial coulera vers toi. » — Mériana',
    summary:
      "Pondu par Aguabrial, le dragon de l'Eau, par amour pour la poupée Dathura, le Turquoise porte la faute originelle de l'âge des Dofus. En l'an 10, Djaul envoûta Aguabrial à l'aide d'une ondine, la Shuccube : le dragon pondit un second œuf turquoise, que l'alchimiste Ereziah Melkewel l'empêcha de détruire. Dans le froid du Long Descendre, cet œuf éclot : Bolgrot était né, et l'harmonie des Dofus se brisa.\n\nLe drame ne s'arrêta pas à la mort du dragon. En 492, le mage Bethel Akarna tenta de ressusciter Bolgrot ; sa fille Furye, Gardienne de l'Ouest, reprit son œuvre et dut être sacrifiée par sa propre mère, Mériana. Depuis, l'âme de Furye erre en Externam, enchaînée au dragon.",
    storyEntries: [
      {
        chapter: 'An 10 · La ruse de Djaul',
        title: 'L’ondine et le second œuf',
        description:
          "Djaul ensorcelle les eaux de pluie pour faire naître une ondine capable de séduire Aguabrial. Ereziah démasque la supercherie et enchaîne la créature, mais le mal est fait : l'œuf éclot, et Bolgrot grandit dans la solitude d'un fils que son père voulait effacer.",
      },
      {
        chapter: 'An 492 · Les Gardiennes d’Amakna',
        title: 'Le sacrifice de Furye',
        description:
          "Profitant d'un alignement d'étoiles, Bethel Akarna veut tirer de Bolgrot un nouveau Dofus pour libérer Koutoulou. Les Gardiennes l'arrêtent, mais Furye, Gardienne de l'Ouest, se range du côté de son père. Mériana, Gardienne du Sud, n'a d'autre choix que de tuer sa fille pour sauver le monde.",
      },
      {
        chapter: 'Quête · Bleu Turquoise',
        title: 'Une âme en colère',
        description:
          "Le Dofus est revenu à Aguabrial après avoir été gardé par le Dragon Cochon et le Chêne Mou. Le dragon le promet à qui libérera Furye. L'aventurier affronte l'esprit de Bolgrot sur le plan astral, réunit les totems des quatre Gardiennes sur le rocher des sacrifiés, puis brise le lien qui unit l'âme de Furye au dragon. Furye peut enfin se réincarner.",
      },
    ],
    relations: [
      { targetName: 'aguabrial', label: 'Dragon créateur', kind: 'family' },
      { targetName: 'bolgrot', label: 'Né d’un second œuf turquoise', kind: 'family' },
      { targetName: 'djaul', label: 'Auteur de la ruse de l’ondine', kind: 'enemy' },
      { targetName: 'mériana', label: 'Mère de Furye', kind: 'ally' },
      { targetName: 'bethel akarna', label: 'A voulu ressusciter Bolgrot', kind: 'enemy' },
      { targetName: 'dragon cochon', label: 'Gardien après le Jour Maudit', kind: 'enemy' },
      { targetName: 'chêne mou', label: 'Gardien après le Jour Maudit', kind: 'enemy' },
    ],
  },

  'dofus-ocre': {
    firstAppearance: 'An -211 · L’Éternelle Moisson',
    quote: '« Rapporte-moi l’âme de chaque créature de ce monde, et je te confierai la mienne. » — Otomaï',
    summary:
      "Pondu par Terrakourial, le dragon de la Terre, par amour pour la poupée Maminala, l'Ocre reposait au sommet de l'Arbre Hakam. La légende dit que le vent l'emporta dans l'antre du Kralamoure Géant, et que le dragon mourut étouffé en voulant le reprendre. La vérité est plus sombre : c'est le dieu Osamodas qui avait volé l'œuf pour créer les premiers Dragœufs, avant d'ordonner au Kralamoure de le garder à tout prix.\n\nAprès l'an 130, les sages confièrent l'Ocre à l'alchimiste Otomaï. Celui-ci en fabriqua des copies pour tromper les pillards, puis cacha l'original dans le corps de la poupée Dathura — un secret qui allait coûter très cher au Monde des Douze.",
    storyEntries: [
      {
        chapter: 'Âges anciens · Le mensonge d’Osamodas',
        title: 'La mort de Terrakourial',
        description:
          "Le dieu des bêtes combine l'Ocre et le Vulbis pour créer les Dragœufs, puis place l'œuf sous la garde du Kralamoure. Quand Terrakourial vient le reprendre, le monstre l'étouffe dans ses tentacules. Osamodas laisse le monde croire à un accident ; sa fille adoptive Tylezia, fille du dragon, ne l'apprendra que bien plus tard.",
      },
      {
        chapter: 'Quête · L’Éternelle Moisson',
        title: 'Une arche pour tout ce qui vit',
        description:
          "Otomaï redoute une catastrophe et veut rassembler l'essence de toutes les créatures. L'aventurier capture dans des pierres d'âme archimonstres et gardiens de donjon aux quatre coins du continent, puis terrasse le Kralamoure Géant, le meurtrier de Terrakourial. Alors seulement l'alchimiste lui remet le véritable Ocre.",
      },
      {
        chapter: 'Ans 666 à 789 · Le cœur de Dathura',
        title: 'Le dernier des Six',
        description:
          "Rendu à Otomaï, l'œuf est caché dans la poupée Dathura ; Ogrest surprend la scène et se croit trahi. Quand Dathura disparaît en 666, envoûtée par sa sœur Lacrima grâce à la flûte de Sadida, l'Ocre disparaît avec elle. C'est au sommet du mont Zinit, en 789, qu'elle le libère enfin, livrant à Ogrest le dernier des Six.",
      },
    ],
    relations: [
      { targetName: 'terrakourial', label: 'Dragon créateur', kind: 'family' },
      { targetName: 'otomaï', label: 'Gardien et commanditaire', kind: 'ally' },
      { targetName: 'dathura', label: 'L’a porté en elle', kind: 'mystery' },
      { targetName: 'ogrest', label: 'L’a reçu au mont Zinit', kind: 'mystery' },
      { targetName: 'tylezia', label: 'Fille de Terrakourial', kind: 'family' },
    ],
  },

  'dofus-ivoire': {
    firstAppearance: 'An -211 · Mort de Dardondakal (An 132)',
    quote: '« La lumière ne tue pas les ténèbres, elle les force à se regarder. » — Dardondakal, au nouveau gardien de son œuf',
    summary:
      "Pondu par Dardondakal le Sage, dragon blanc fils d'Helioboros, par amour pour la poupée Ibago, l'Ivoire est l'œuf de la lumière. En l'an 132, Dardondakal tomba face au guerrier Hyrkul, alors possédé par Celui-Dont-On-Tait-Le-Nom : son crâne fut exposé à Brâkmar et son âme se réfugia dans le Dofus.\n\nL'Ivoire devint ensuite le rempart de Bonta entre les mains de l'Huppermage Jahash Jurgen. Face à lui se dressait Julith, gardienne du Dofus Ébène : après 68 jours de combat, les deux gardiens tombèrent amoureux. Le choc entre leurs œufs coûta pourtant la vie à Jahash, et une partie de la cité blanche fut soufflée avec lui.",
    storyEntries: [
      {
        chapter: 'An 132 · Le crâne exposé à Brâkmar',
        title: 'La chute du dragon blanc',
        description:
          "Possédé par l'entité dont on tait le nom, Hyrkul abat Dardondakal. Brâkmar exhibe son crâne comme un trophée, mais l'âme du dragon survit dans son œuf, attendant qu'un destin plus clément lui soit accordé.",
      },
      {
        chapter: 'Bonta · Jahash & Julith',
        title: 'Le soir où l’Ébène s’emballa',
        description:
          "Fragilisé par une collision avec l'Ivoire, le Dofus Ébène de Julith devient instable au-dessus de Bonta. Les gardes croient à une attaque ; Jahash confie son fils Joris à son ami Kérubim et s'élance. Le pouvoir de l'Ivoire neutralise l'Ébène, mais la déflagration emporte Jahash et une bonne partie des habitants.",
      },
      {
        chapter: 'Quête · Blanc Ivoire',
        title: 'Il est temps de mourir',
        description:
          "L'esprit de Dardondakal guide l'aventurier jusqu'au pays gris et en Nordalie. Il faut convaincre les Nordes de réécrire le destin du dragon, avec l'appui de la reine des morts Thanatena, puis affronter le guerrier noir Hyrkul. Sa défaite permet à Dardondakal de se réincarner, en 647, et à l'Ivoire de changer de mains.",
      },
    ],
    relations: [
      { targetName: 'dardondakal', label: 'Dragon créateur', kind: 'family' },
      { targetName: 'hyrkul', label: 'Meurtrier de Dardondakal', kind: 'enemy' },
      { targetName: 'jahash jurgen', label: 'Gardien mort pour Bonta', kind: 'ally' },
      { targetName: 'julith jurgen', label: 'Gardienne de l’Ébène rival', kind: 'rival' },
      { targetName: 'reine thanatena', label: 'Alliée de la réincarnation', kind: 'ally' },
      { targetName: 'joris jurgen', label: 'Gardien ultérieur', kind: 'ally' },
    ],
  },

  'dofus-ebene': {
    firstAppearance: 'An -211 · Drame de Bonta',
    quote: '« J’ai partagé le corps d’un enfant pendant des années. Il a fini par ne plus vouloir de moi. » — Grougalorasalar',
    summary:
      "Pondu par le dragon noir Grougalorasalar, fils d'Ouronigride, par amour pour une poupée du dieu Sadida, l'Ébène est le reflet ténébreux de l'Ivoire. Ereziah Melkewel en tira le Multiman Ombre ; plus tard, l'œuf échut à Julith, la « bouchère de Brâkmar », qui épousa son ennemi juré, le gardien de l'Ivoire Jahash Jurgen.\n\nLorsque l'Ébène s'emballa au-dessus de Bonta, Jahash le neutralisa au prix de sa vie. Terrifiée, l'âme du dragon noir se réfugia dans le corps de leur bébé, Joris. Les fragments de l'œuf furent recueillis par Kérubim Crépin dans son temple d'Ecaflipus ; l'Ébène fut régénéré et Joris en devint le gardien après la mort de Julith.",
    storyEntries: [
      {
        chapter: 'Âge des Dofus · Crocoburio',
        title: 'Le père et l’épée',
        description:
          "Grougalorasalar s'unit à la dragonne Crocabulia ; de leur couple naît le terrible Crocoburio, à qui son père offre l'épée Crocobur, forgée par Volkaragnar et sertie d'une gemme de résurrection. Lors de l'attaque de Bonta, le dragon blanc Croulaklakoss porte au dragon noir un coup fatal.",
      },
      {
        chapter: 'Bonta · L’enfant-réceptacle',
        title: 'Joris et le dragon',
        description:
          "Après l'explosion qui tue Jahash, l'âme de Grougalorasalar trouve refuge dans le petit Joris, que Kérubim élève comme son fils. Des années plus tard, Julith, revenue d'entre les morts, tue Kérubim pour s'emparer de l'essence du dragon et ressusciter son époux, avant de renoncer à ce prix et de mourir à son tour.",
      },
      {
        chapter: 'Quête · Noir d’Ébène',
        title: 'Une douloureuse séparation',
        description:
          "L'épée du rocher, le forgeur de légende, la recherche de Crocoburio, le creuset de Mériana : la quête mène jusqu'au moment où Joris et le dragon noir se séparent, faute de partager la même vision du monde. Exilé dans un temple de Crocatan, sur l'archipel des Écailles, Grougalorasalar veille sur l'œuf ; il faudra déjouer la vengeance du dernier empereur et retrouver l'œuf de Crocabulia pour qu'il accepte un nouvel héritier.",
      },
    ],
    relations: [
      { targetName: 'grougalorasalar', label: 'Dragon créateur', kind: 'family' },
      { targetName: 'julith jurgen', label: 'Ancienne gardienne', kind: 'mystery' },
      { targetName: 'jahash jurgen', label: 'Mort en le neutralisant', kind: 'mystery' },
      { targetName: 'joris jurgen', label: 'Réceptacle puis gardien', kind: 'ally' },
      { targetName: 'kerubim crépin', label: 'A recueilli ses fragments', kind: 'ally' },
      { targetName: 'crocabulia', label: 'Compagne du dragon noir', kind: 'family' },
      { targetName: 'volkaragnar', label: 'Forgeron de Crocobur', kind: 'mystery' },
      { targetName: 'ombre', label: 'Multiman né de l’Ébène', kind: 'enemy' },
    ],
  },

  // ─────────────────────────── Œufs secondaires ───────────────────────────
  'dofus-forgelave': {
    epithet: 'L’Œuf de la forge de Volkaragnar',
    faction: 'Fratrie des Oubliés',
    origin: 'Volcan de Sidimote',
    firstAppearance: 'Arc de la Fratrie des Oubliés',
    traits: ['Fratrie des Oubliés', 'Volkaragnar', 'Armée des morts'],
    quote: '« Je forge pour les mortels, les dragons et les dieux. Ce qu’ils en font ne me regarde pas. » — Volkaragnar',
    summary:
      "Le Dofus Forgelave a l'air d'un caillou trempé dans la lave, et c'est pourtant un authentique œuf de dragon. Il appartient à Volkaragnar, le dragon forgeron qui vit au cœur du volcan de Sidimote et à qui l'on doit Crocobur, la dague d'Imaguni et les Volkornes.\n\nVolkaragnar est aussi membre de la Fratrie des Oubliés, cette alliance de demi-dieux et de créatures rejetées par les Douze. Il préfère se tenir à l'écart de ses complots ; mais quand la Fratrie lève une armée de morts et pousse ses pions jusqu'au fond des mers, l'aventurier qui l'a combattue finit devant son enclume, avec une question simple : compte-t-il rester ?",
    storyEntries: [
      {
        chapter: 'Succès · La Fratrie des Oubliés',
        title: 'Sombres desseins',
        description:
          "Un messager abattu, des magipus à sauver, le gang des Toxines, le fléau du contremaître Burin — que Volkaragnar a fait cuire à feu vif. Peu à peu, l'aventurier comprend qu'une même main relie ces affaires : celle d'une fratrie de parias décidée à défier les dieux.",
      },
      {
        chapter: 'Succès · L’armée des morts & Marche et crève',
        title: 'Les cœurs livides',
        description:
          "Les morts se relèvent et la guerre des Marches s'embrase. Il faut briser les cœurs livides, rallumer les pierres à feu et mener la bataille « Plantes contre Trépamorts » pour enrayer l'invasion, jusqu'à battre le fer tant qu'il est chaud.",
      },
      {
        chapter: 'Succès · Cimetière marin',
        title: 'Devant l’enclume',
        description:
          "La piste s'achève au fond des mers, parmi les épaves et les morts noyés. De retour à la mine, une enclume téléporte l'aventurier devant Volkaragnar. Le dragon écoute, pèse, et remet son œuf à celui qui a démantelé l'œuvre de ses propres alliés.",
      },
    ],
    relations: [
      { targetName: 'volkaragnar', label: 'Dragon forgeron, détenteur', kind: 'mystery' },
      { targetName: 'comte harebourg', label: 'Membre de la Fratrie', kind: 'enemy' },
      { targetName: 'bethel akarna', label: 'Donjon de la quête', kind: 'enemy' },
      { targetName: 'solar', label: 'Donjon de la quête', kind: 'enemy' },
    ],
  },

  'dofus-cauchemar': {
    epithet: 'L’Œuf né du rituel de Kabahal',
    faction: 'Arc Éliocalypse',
    origin: 'Cauchemar des Ravageurs',
    firstAppearance: 'Éliocalypse · Réminiscence',
    quote: '« Si la nuit est noire, c’est pour que rien ne puisse nous distraire de nos cauchemars. » — Le jeune Kilvan',
    summary:
      "Le Dofus du Cauchemar n'a été pondu par aucun dragon : il est le produit d'un rituel. Le chaman pandawa Kabahal, devenu chef des Possédés puis des Ravageurs, l'a façonné à partir du Cauchemar des Ravageurs en détournant la dissonance des Dofus. L'œuf a une propriété terrible : il rend le Cauchemar inaccessible au maître des songes lui-même.\n\nC'est précisément pour cela que Draconiros le veut. En le combinant au pouvoir de la pierre tourmentée, le dragon des rêves parvient à suspendre l'Éliocalypse — pour un temps seulement.",
    storyEntries: [
      {
        chapter: 'An 541 · L’atoll des Possédés',
        title: 'Le chaman qui devint démon',
        description:
          "Quand les Ravageurs débarquent au large de Grobe, Kabahal se distingue parmi les possédés. Il attire les Douziens au Pandamonium pour ses rituels : les plus forts reçoivent un démon, les autres sont sacrifiés au Ch'tyx. Au fil des siècles, il deviendra K'abah'al, gardien de la route des morts.",
      },
      {
        chapter: 'Éliocalypse · Les Quatre Cavaliers',
        title: 'La vision de Draconiros',
        description:
          "En étudiant les cendres des Horlomars, Draconiros entrevoit la venue de Servitude, Misère, Guerre et Corruption. La prophétie change selon les actes du présent : la catastrophe peut encore être déviée, mais elle menace le Kontinuum tout entier.",
      },
      {
        chapter: 'Succès · Réminiscence',
        title: 'Les totems de Maïmane',
        description:
          "La danse de la dissonance, la descente aux cendres, l'héritage de la pierre tourmentée : l'aventurier reconstitue le rituel de Kabahal et arrache l'œuf au Cauchemar. Draconiros l'unit à la pierre tourmentée et l'Éliocalypse s'interrompt. Personne ne croit que ce soit terminé.",
      },
    ],
    relations: [
      { targetName: 'kabahal', label: 'Créateur par rituel', kind: 'enemy' },
      { targetName: 'draconiros', label: 'S’en sert contre l’Éliocalypse', kind: 'ally' },
      { targetName: 'servitude', label: 'Cavalier de l’Éliocalypse', kind: 'enemy' },
      { targetName: 'misère', label: 'Cavalier de l’Éliocalypse', kind: 'enemy' },
      { targetName: 'guerre', label: 'Cavalier de l’Éliocalypse', kind: 'enemy' },
      { targetName: 'corruption', label: 'Cavalier de l’Éliocalypse', kind: 'enemy' },
    ],
  },

  'dofus-tachete': {
    epithet: 'L’Œuf d’Imagirorukam, encre et papier réunis',
    origin: 'Pondu par le dragon Imagirorukam',
    firstAppearance: 'Réveil de Pandala',
    quote: '« L’encre noire et le papier blanc ne s’opposent pas : ensemble, ils écrivent l’équilibre du monde. »',
    summary:
      "Avant d'être deux, le dragon de Pandala n'était qu'un : Imagirorukam. C'est lui qui pondit le Dofus Tacheté, un œuf qui rassemble l'énergie du Wukin et du Wukang. Lorsque l'âme du dragon se sépara en Imagiro, le papier, et Orukam, l'encre, l'œuf se brisa à son tour en deux Dofus complémentaires : le Dorigami et le Domakuro.\n\nRéunir le Tacheté, c'est donc recoudre une âme coupée en deux. Encore faut-il retrouver les deux moitiés, dont chacune a été altérée par ceux qui l'ont gardée.",
    storyEntries: [
      {
        chapter: 'Pandala · La séparation',
        title: 'Un dragon, deux âmes',
        description:
          "La scission d'Imagirorukam fait naître deux dragons et deux œufs. Le Domakuro échoit à Maître Pandore, seigneur des Pandikazes ; le Dorigami au peuple des Lenalds de Pandala. Aucun des deux ne restera intact.",
      },
      {
        chapter: 'Pandala · Les deux moitiés',
        title: 'Encre altérée, papier volé',
        description:
          "Pandore aurait corrompu l'essence du Domakuro ; le Dorigami, volé par le Shogun Tofugawa avec l'aide du Péki Garou, s'est terni dans la cime Maudite. L'aventurier doit purifier l'un et l'autre avant de songer à les unir.",
      },
      {
        chapter: 'Succès · Un rêve en clair-obscur',
        title: 'En ce jardin qui nous unit',
        description:
          "Main dans la main, deux souffles pour une inspiration : l'aventurier réconcilie Imagiro et Orukam le temps d'un rêve, et les deux Dofus redeviennent un. Le Tacheté renaît, symbole d'une île qui a appris que la lumière et l'ombre se dessinent l'une l'autre.",
      },
    ],
    relations: [
      { targetName: 'imagiro', label: 'Moitié de papier du dragon', kind: 'family' },
      { targetName: 'orukam', label: 'Moitié d’encre du dragon', kind: 'family' },
      { targetName: 'shogun tofugawa', label: 'A volé le Dorigami', kind: 'enemy' },
      { targetName: 'daimya hikomi', label: 'Autorité de Pandala', kind: 'ally' },
    ],
  },

  domakuro: {
    epithet: 'Le Dofus d’encre d’Orukam',
    origin: 'Issu du dragon Orukam',
    firstAppearance: 'Réveil de Pandala',
    quote: '« Comme la lune voilée par les sombres nuages de la nuit, la plus vive des lumières se cache souvent dans la plus noire des encres. »',
    summary:
      "Le Domakuro est la moitié sombre du Dofus Tacheté, née quand le dragon Imagirorukam se scinda et que son œuf se brisa. Issu d'Orukam, le dragon d'encre, il fut confié peu avant le réveil de Pandala à Maître Pandore, seigneur des Pandikazes, qui en aurait altéré l'essence.\n\nLe récupérer, c'est assister au réveil d'une île entière : esprits en colère, festival des lanternes et enfants perdus sur la jetée.",
    storyEntries: [
      {
        chapter: 'Succès · Les grands esprits se rencontrent',
        title: 'Le réveil de Pandala',
        description:
          "Quand l'île s'éveille, le monde des esprits déborde sur celui des vivants. À la croisée des mondes, l'aventurier apaise la colère d'un bois sacré et défend l'Art des maîtres pandawas.",
      },
      {
        chapter: 'Pandala · Le festival de la lanterne',
        title: 'La jetée des enfants perdus',
        description:
          "Derrière les fêtes et les lanternes, des enfants disparaissent. L'enquête mène aux Pandikazes et à leur seigneur, Maître Pandore, gardien d'un œuf qu'il n'aurait jamais dû toucher.",
      },
      {
        chapter: 'Dénouement · Sang d’encre',
        title: 'L’équilibre des forces',
        description:
          "Il faut rétablir l'équilibre entre les esprits et arracher le Domakuro à l'emprise de Pandore. L'encre retrouve sa pureté et attend sa moitié de papier.",
      },
    ],
    relations: [
      { targetName: 'orukam', label: 'Dragon d’encre', kind: 'family' },
      { targetName: 'dorigami', label: 'Moitié complémentaire', kind: 'family' },
      { targetName: 'daimya hikomi', label: 'Autorité de Pandala', kind: 'ally' },
    ],
  },

  dorigami: {
    epithet: 'Le Dofus de papier d’Imagiro',
    origin: 'Issu du dragon Imagiro',
    firstAppearance: 'Cime Maudite de Pandala',
    quote: '« On dit que chacun des mille plis du Dorigami dissimule un mystère, le reflet d’un mensonge ou d’une vérité à l’éclat douloureux. »',
    summary:
      "Le Dorigami est la moitié lumineuse du Dofus Tacheté, issue d'Imagiro, le dragon de papier. Les Lenalds de Pandala le gardaient sous la protection de Ronald le Sage, qui l'avait caché dans une crypte de l'île de Grobe en profitant de la malédiction du Dark Vlad.\n\nLe Shogun Tofugawa le déroba avec l'aide du Péki Garou, qui s'enfuit avec l'œuf dans la cime Maudite et en aurait altéré l'essence.",
    storyEntries: [
      {
        chapter: 'Succès · Le gardien de l’immaculé',
        title: 'Maudite disparition',
        description:
          "L'œuf de Ronald a disparu. La piste mène au Shogun Tofugawa et à son étrange allié, le Péki Garou, réfugié dans la cime Maudite.",
      },
      {
        chapter: 'Pandala · La cime Maudite',
        title: 'Jusqu’à leur dernier soupir',
        description:
          "Dans la brume de la cime, les yokais défendent le voleur. L'aventurier les affronte un à un pour atteindre le Péki Garou.",
      },
      {
        chapter: 'Dénouement · Requiem pour un Yokai',
        title: 'Le papier lavé',
        description:
          "Le Péki Garou vaincu, le Dorigami retrouve son éclat. Une moitié du Tacheté est sauvée ; l'autre attend dans l'encre d'Orukam.",
      },
    ],
    relations: [
      { targetName: 'imagiro', label: 'Dragon de papier', kind: 'family' },
      { targetName: 'domakuro', label: 'Moitié complémentaire', kind: 'family' },
      { targetName: 'shogun tofugawa', label: 'Voleur de l’œuf', kind: 'enemy' },
      { targetName: 'dark vlad', label: 'Sa malédiction a caché l’œuf', kind: 'mystery' },
    ],
  },

  'dofus-sylvestre': {
    epithet: 'Le faux Dofus de Silvosse, la fin de l’hiver',
    faction: 'Protecteurs des Mois',
    origin: 'Créé par Silvosse, protecteur de Flovor',
    firstAppearance: 'Long Descendre (An 10) · Flovoraison',
    traits: ['Silvosse', 'Fin de l’hiver', 'Corruption'],
    quote: '« Même après le plus long des hivers, une graine finit toujours par fendre la pierre. »',
    summary:
      "Le Dofus Sylvestre n'est pas un œuf de dragon : c'est un pacte. Silvosse, protecteur du mois de Flovor et maître des Boutures, le créa par amitié avec un arbre ancien, le père des pins d'Albuera. En l'an 10, quand Djaul assassina Solar et plongea le Monde des Dix dans le Long Descendre, c'est grâce à ce Dofus que Silvosse vainquit le démon et ramena le printemps.\n\nL'arbre mourut, et l'œuf se fana en simple réceptacle, le Dom de Pin. Des siècles plus tard, le Cavalier Corruption retourna contre les Douziens l'amour de Silvosse pour la forêt. Pour sauver le protecteur de lui-même, il fallut rendre au Sylvestre sa sève.",
    storyEntries: [
      {
        chapter: 'An 10 · Le Long Descendre',
        title: 'Le printemps reconquis',
        description:
          "Djaul tue Solar, protecteur de Javian, et l'hiver s'installe sans fin : famines et épidémies ravagent le monde. Armé du Sylvestre, Silvosse affronte le démon et brise l'hiver.",
      },
      {
        chapter: 'Albuera · Le Dom de Pin',
        title: 'Un Dofus fané',
        description:
          "Avec la disparition du vieil arbre, le Sylvestre perd ses pouvoirs. Le Dom de Pin passe entre les mains de Gobdepin, gobelin collectionneur d'Albuera, qui préfère le confier à un aventurier plutôt qu'aux rebelles de la Futaie.",
      },
      {
        chapter: 'Quête · Flovoraison',
        title: 'Qui nous protège des protecteurs ?',
        description:
          "Sous l'influence de Corruption, Silvosse empoisonne les cultures d'Amakna. Avec l'aide d'Eniripsa et de Sadida, l'aventurier restaure le Dom de Pin, qui redevient le Dofus Sylvestre et libère Silvosse. Ensemble, avec les six Primordiaux, ils plantent une graine là où Magni abattit le Grand Arbre d'Albuera.",
      },
    ],
    relations: [
      { targetName: 'silvosse', label: 'Créateur', kind: 'ally' },
      { targetName: 'djaul', label: 'Vaincu en l’an 10', kind: 'enemy' },
      { targetName: 'solar', label: 'Assassiné par Djaul', kind: 'mystery' },
      { targetName: 'corruption', label: 'A corrompu Silvosse', kind: 'enemy' },
      { targetName: 'chêne mou', label: 'Dupé par la Comploteuse', kind: 'mystery' },
    ],
  },

  'dofus-glaces': {
    origin: 'Pondu par Aguabrial · Confié à Harebourg en 551',
    firstAppearance: 'An 551 · Malédiction de Frigost (552)',
    traits: ['Frigost', 'Clepsydre', 'Œuf à la neige'],
    summary:
      "Comme le Turquoise, le Dofus des Glaces aurait été pondu par Aguabrial. En 551, la protectrice Jiva le confia au comte Harebourg pour alimenter la Clepsydre, la machine qui devait prolonger les saisons chaudes de Frigost et affaiblir Djaul. Le 31 Descendre 551, Jiva remporta une victoire éclatante sur le démon.\n\nDjaul se vengea l'année suivante : il menaça la vie d'Ulgrude pour faire plier la Dame Blanche, puis détourna la Clepsydre pour plonger toute l'île dans un hiver éternel. L'œuf original ne peut plus être retiré de la machine : si on l'arrachait, l'Horloge divine de Xélor rattraperait les Frigostiens, qui mourraient presque tous de vieillesse.",
    storyEntries: [
      {
        chapter: 'An 550 · Le concours agricole',
        title: 'La machine à prolonger l’été',
        description:
          "Pour rivaliser avec Amakna, la maire Cantile lance un concours. Harebourg le remporte avec un projet fou : une machine capable de raccourcir l'hiver. Il s'entoure du cordonnier Klime, du brigandin Sylargh, de l'alchimiste Nileza, de la forgemage Missiz Frizz et du géologue Hazieff Taroun.",
      },
      {
        chapter: 'Ans 551–552 · La revanche de Djaul',
        title: 'Une île prise dans la glace',
        description:
          "Jiva confie l'œuf ; la Clepsydre tourne ; l'hiver recule. Un an plus tard, Djaul retourne la machine contre l'île. Autrefois adulé, Harebourg est désigné coupable et s'enferme dans son château. Selon Jiva, pourtant, Djaul seul est responsable.",
      },
      {
        chapter: 'Succès · Œuf à la neige',
        title: 'Soixante-douze quêtes de froid',
        description:
          "De la Bourgade aux mines, du Royalmouth aux ailes du château, l'aventurier traverse les trois Frigost et défait chacun de leurs gardiens. Au sommet, Harebourg, membre de la Fratrie des Oubliés, défend sa Clepsydre. Le Dofus obtenu n'est qu'un reflet de l'original : celui-là ne quittera jamais la machine.",
      },
    ],
    relations: [
      { targetName: 'comte harebourg', label: 'Seigneur de la Clepsydre', kind: 'mystery' },
      { targetName: 'jiva', label: 'A confié l’œuf en 551', kind: 'ally' },
      { targetName: 'djaul', label: 'A maudit Frigost', kind: 'enemy' },
      { targetName: 'aguabrial', label: 'Dragon créateur présumé', kind: 'family' },
      { targetName: 'nileza', label: 'Artisane de la Clepsydre', kind: 'enemy' },
      { targetName: 'missiz frizz', label: 'Artisane de la Clepsydre', kind: 'enemy' },
    ],
  },

  'dofus-vulbis': {
    summary:
      "Le Dofus Vulbis fut pondu par Tylezia, la dragonne de rubis, fille de Terrakourial, pour Oyukipoca, la déesse des Chagouars. Sur l'île de Crocuzko, on l'appelle encore « la Mort Rouge » : elle et Oyukipoca y commirent des massacres dont on ne parle qu'à voix basse. C'est de ce même Dofus qu'elle fit naître son fils, Tyzerion.\n\nQuand les hommes du Village Primordial voulurent s'en emparer, Osamodas lâcha sur eux Grozilla et Grasmera, et Crocabulia prit l'œuf sous sa garde. Mais le 21 Martalo 113, Crocabulia tua Tyzerion sur ordre du dieu, qui voulait taire son rôle dans la mort de Terrakourial. Depuis, Tylezia, fille adoptive d'Osamodas, voue à la crocodaille une haine sans nom.",
    storyEntries: [
      {
        chapter: 'Âges anciens · Le Village Primordial',
        title: 'La colère d’Osamodas',
        description:
          "Les premiers hommes élèvent des Dragœufs et convoitent l'œuf rubis. Osamodas les châtie en déchaînant Grozilla et Grasmera ; Crocabulia sort de son sanctuaire et devient la gardienne du Vulbis.",
      },
      {
        chapter: 'Quête · Amaknanomalie & La mère des Dragœufs',
        title: 'Un œuf venu du passé',
        description:
          "Une anomalie temporelle en Amakna ramène un œuf rubis à l'aura singulière. Au temple d'Osamodas, l'aventurier découvre l'identité de la Mère des Dragœufs : Tylezia, la Mort Rouge de Crocuzko.",
      },
      {
        chapter: 'Quête · Cauchemar infini & La Nuit-qui-rugit',
        title: 'La déesse oubliée',
        description:
          "Les nuits de Tylezia sont hantées par Oyukipoca. Guidé par Draconiros dans les Songes Infinis, l'aventurier recueille les fragments de cette mémoire, puis convainc la déesse lunaire Ixchelonia de rendre à Oyukipoca sa place dans le panthéon de Crocuzko.",
      },
      {
        chapter: 'Quête · Le temps des secrets',
        title: 'Ce que cachait le dieu des bêtes',
        description:
          "Les raisons de la colère se dévoilent : le meurtre de Tyzerion, le vol de l'Ocre, la mort de Terrakourial — tout ramène à Osamodas. Le secret percé, Tylezia remet le Vulbis à celui qui a eu le courage de le lui dire.",
      },
    ],
    relations: [
      { targetName: 'tylezia', label: 'Dragonne créatrice', kind: 'family' },
      { targetName: 'crocabulia', label: 'Gardienne, meurtrière de Tyzerion', kind: 'enemy' },
      { targetName: 'terrakourial', label: 'Père de Tylezia', kind: 'family' },
      { targetName: 'draconiros', label: 'Guide dans les Songes Infinis', kind: 'ally' },
    ],
  },

  'dofus-abyssal': {
    epithet: 'L’Œuf des profondeurs de Sufokia',
    quote: '« Il y a des choses, au fond, qui glougloutent dans les ténèbres. Mieux vaut ne pas leur répondre. »',
    summary:
      "Officiellement, le Dofus Abyssal est une création des Steamers de Sufokia, et non un œuf de dragon. Officieusement, personne ne sait vraiment ce qu'il y a au fond. Sous la baie s'étend un monde que les Sufokiens explorent à peine : les Trithons de la reine Dantinéa, les Mercemers du cartographe Merkator, le vaisseau fantôme du capitaine Meno et, sur le plateau de R'lyugluglu, le temple de Koutoulou.\n\nL'œuf récompense celui qui descend plus bas que tous les autres — et qui en remonte.",
    storyEntries: [
      {
        chapter: 'Succès · La mer en héritage',
        title: 'Son nom est Personne',
        description:
          "Une porte vers le passé, un petit robot nommé Topo, un piège de cristal : la baie de Sufokia cache des vestiges que le capitaine Meno — dont le nom signifie « Personne » en vieux sufokien — exige qu'on cesse de fouiller.",
      },
      {
        chapter: 'Succès · La guerre des profondeurs',
        title: 'La reine des Trithons',
        description:
          "Dantinéa capture Dame Askina, émissaire de Sufokia, pour rallumer la guerre et réveiller les Léviathons. Rançon, stratégie en eaux troubles et descente dans la gueule de l'enfer.",
      },
      {
        chapter: 'Succès · L’appel de Koutoulou',
        title: 'Fhtagn !',
        description:
          "Un culte s'éveille quand les astres sont propices. Koutoulou, dieu né de l'union interdite de Hulhu et d'Ansôh, banni dans la dimension abyssale par Oktapodas, a encore des fidèles. Sa larve garde le temple.",
      },
      {
        chapter: 'Succès · Silence on coule',
        title: 'Les sept Mercemers',
        description:
          "Merkator, qui n'est pas remonté à la surface depuis des siècles, envoie ses mercenaires saboter les expéditions du Conseil des mers. Le démanteler ouvre enfin les dernières profondeurs — et l'œuf.",
      },
    ],
    relations: [
      { targetName: 'merkator', label: 'Seigneur des Mercemers', kind: 'enemy' },
      { targetName: 'dantinéa', label: 'Reine des Trithons', kind: 'enemy' },
      { targetName: 'capitaine meno', label: 'Navigateur légendaire', kind: 'mystery' },
      { targetName: 'larve de koutoulou', label: 'Gardienne du temple', kind: 'enemy' },
    ],
  },

  'dofus-veilleurs': {
    summary:
      "Le Dofus des Veilleurs est un faux Dofus, façonné par magie d'après le souvenir nébuleux d'un véritable œuf de dragon. Le toucher ravive la mémoire : l'arrivée sur Incarnam, le premier bouftou abattu.\n\nIl récompense les recrues des Voyageurs Dimensionnels, l'ordre qui ouvre et surveille les portails vers Enutrosor, Srambad et le Xélorium. Un ordre respectable en apparence — sauf que son chef, l'Explorancienne, est accusée par l'assassin Gein d'accumuler de l'orichor à des fins inavouables.",
    storyEntries: [
      {
        chapter: 'Succès · D’un monde à l’autre',
        title: 'La porte d’Enutrosor',
        description:
          "Les Voyageurs envoient l'aventurier dans la dimension du dieu des mineurs, où l'orichor rend fou quiconque s'en approche.",
      },
      {
        chapter: 'Succès · Aux portes de la nuit',
        title: 'La cité de l’indicible mal',
        description:
          "À Srambad, la cité des voleurs, un messager clandestin et la voix d'un maître caché. C'est ici que s'est réfugié Gein, fils de Sram, après avoir tenté d'assassiner l'Explorancienne.",
      },
      {
        chapter: 'Succès · Par-delà les apparences',
        title: 'Crise d’identité',
        description:
          "Un disparu de Sufokia, un rendez-vous avec la mort, un secret de fabrication : Gein avait raison. L'Explorancienne s'appelle en réalité Echo, meneuse de la Fratrie des Oubliés, et se sert des Voyageurs pour amasser l'orichor nécessaire à une boîte destinée à enfermer un pouvoir divin.",
      },
    ],
    relations: [
      { targetName: "l'explorancienne", label: 'Chef des Voyageurs, alias Echo', kind: 'mystery' },
      { targetName: 'gein le silencieux', label: 'Accusateur de l’Explorancienne', kind: 'mystery' },
      { targetName: 'roi nidas', label: 'Souverain d’Enutrosor', kind: 'rival' },
      { targetName: 'reine des voleurs', label: 'Souveraine de Srambad', kind: 'rival' },
    ],
  },

  'dofus-nebuleux': {
    epithet: 'L’Œuf de Khelebragon, concentré de nostalgie',
    origin: 'Pondu par Khelebragon pour la prêtresse Méthée',
    summary:
      "Le Dofus Nébuleux fut pondu par le dragon Khelebragon, par amour pour la prêtresse Méthée. De cet amour, il ne reste qu'un œuf brumeux qui fait monter les larmes à quiconque le contemple trop longtemps : un concentré de nostalgie.\n\nC'est l'aboutissement des expéditions dans les Dimensions Divines. Il faut avoir parcouru Enutrosor, Srambad et le Xélorium, s'être présenté à chacun des dieux qui y règnent, et avoir suivi l'oiseau du temps.",
    storyEntries: [
      {
        chapter: 'Légende · Khelebragon & Méthée',
        title: 'Un amour fait d’œuf',
        description:
          "On ne sait presque rien de Méthée, sinon qu'un dragon l'aima assez pour pondre un Dofus. Son nom subsiste dans la brume qui tourbillonne sous la coquille.",
      },
      {
        chapter: 'Dimensions Divines · Les trois royaumes',
        title: 'Parler aux dieux',
        description:
          "Achever toutes les quêtes d'Enutrosor, de Srambad et du Xélorium, puis se tenir devant Enutrof, Sram et Xélor. Peu de mortels reviennent de ces audiences avec leur fierté intacte.",
      },
      {
        chapter: 'Xélorium · L’oiseau du temps',
        title: 'Le balancier',
        description:
          "La dernière épreuve suit l'oiseau du temps à travers les âges brisés du Xélorium. Au bout, le Nébuleux, dont la force oscille comme un pendule : tantôt frapper, tantôt soigner.",
      },
    ],
    relations: [
      { targetName: 'roi nidas', label: 'Souverain d’Enutrosor', kind: 'rival' },
      { targetName: 'reine des voleurs', label: 'Souveraine de Srambad', kind: 'rival' },
      { targetName: "l'explorancienne", label: 'Voyageurs Dimensionnels', kind: 'mystery' },
    ],
  },

  'dofus-cawotte': {
    summary:
      "Le Dofus Cawotte n'est pas un œuf : c'est une cawotte enchantée par le Wa Wabbit. Le tyran de l'île des Wabbits s'en sert comme d'un appât pour attirer les chasseurs de Dofus dans son château et les dépouiller de leur équipement. Il n'empêche : la cawotte est réellement puissante et rend son porteur plus sage.\n\nPour beaucoup, c'est le premier « Dofus » d'une carrière d'aventurier, et une leçon à retenir : dans le Monde des Douze, tout ce qui brille n'a pas été pondu par un dragon.",
    storyEntries: [
      {
        chapter: 'Succès · Rusé comme une Lenalde',
        title: 'Voyage au centre du Wabbit',
        description:
          "Sur l'île envahie par les Wabbits, la résistance lenalde de Lilou cherche des alliés. Sauver l'espèce, déjouer des pwinces pas très charmants et comprendre pourquoi tout, ici, sent la cawotte.",
      },
      {
        chapter: 'Succès · Un Wa de pacotille',
        title: 'L’œuf ou la cawotte ?',
        description:
          "Le château du Wa se mérite en trois tentatives au moins. Au bout, la vérité : le fameux Dofus de l'île n'est qu'un légume enchanté.",
      },
      {
        chapter: 'Succès · Poil de Cawotte',
        title: 'Le Gawdien du Dofus',
        description:
          "Au fond du terrier du Wa Wabbit, il faut se présenter au Gawdien vêtu de la couronne, du bâton et de la cape du Wa. Déguisé en tyran, l'aventurier repart avec la cawotte.",
      },
    ],
    relations: [
      { targetName: 'wa wabbit', label: 'Créateur du piège', kind: 'enemy' },
      { targetName: 'lilou la lenalde', label: 'Résistance lenalde', kind: 'ally' },
      { targetName: 'wa wobot', label: 'Double mécanique', kind: 'enemy' },
    ],
  },

  'dofus-argente': {
    epithet: 'L’œuf né du chagrin de Rathrosk',
    origin: 'Soufflé par Rathrosk au pied du Grand Arbre',
    firstAppearance: '« Souvenirs d’entre les mondes »',
    quote: '« Seules les Nordes et le dieu Xélor savent de quoi l’avenir sera fait. »',
    summary:
      "Le Dofus Argenté n'est pas né de l'amour d'un dragon pour sa descendance, mais de son chagrin. Rathrosk le Vagabond, dragon gris fils de la reine Thanatena, avait vu naître d'une florétoile du Grand Arbre une phénix dont le premier mot fut son nom. Il l'appela Aure. Ensemble, ils parcoururent le Krosmoz ; puis Rathrosk devint la Main Grise, l'exécuteur des Dix, et Aure, refusant de vivre auprès d'un bourreau, s'envola vers les étoiles.\n\nQuand sa lumière s'éteignit, le dragon arpenta le Pays Gris malgré les avertissements de sa mère, menaça les dieux et implora les trois Nordes. Rien n'y fit. Revenu au Grand Arbre, il souffla sur les cendres de la florétoile un œuf d'argent : les braises se ranimèrent, et Aure renaquit.\n\nDes millénaires plus tard, c'est le premier Dofus de bien des aventuriers, gagné sur Incarnam puis dans les rues d'Astrub, la cité que Rathrosk protégea jadis. Fidèle à son origine, il rend un souffle de vie à son porteur quand il faiblit.",
    storyEntries: [
      {
        chapter: 'Souvenirs d’entre les mondes · Tome I',
        title: 'La phénix et le Vagabond',
        description:
          "Caché sous la forme d'un écureuil dans le Grand Arbre, Rathrosk voit éclore une florétoile. La phénix qui en naît prononce son nom ; il la nomme Aure. Ensemble, ils explorent le Krosmoz, et la lumière d'Aure s'éteint puis se rallume plusieurs fois.",
      },
      {
        chapter: 'Souvenirs d’entre les mondes · Tome II',
        title: 'La Main Grise',
        description:
          "En Externam, Aure apprend auprès de Thanatena l'importance du destin, et des statues de phénix guident désormais les âmes perdues. Conseillé par Enutrof, Rathrosk jure fidélité aux Dix et devient leur exécuteur. Quand il tue un dieu mineur, Aure le quitte pour la lumière des étoiles.",
      },
      {
        chapter: 'Le Pays Gris · Les Nordes',
        title: 'L’œuf d’argent',
        description:
          "Aure s'éteint. Rathrosk erre au Pays Gris, menace les dieux, supplie les Nordes ; seule Atroskulda sourit. Au Grand Arbre, il souffle sur les cendres de la florétoile un œuf d'argent, et la phénix renaît.",
      },
      {
        chapter: 'Incarnam & Astrub',
        title: 'Le premier Dofus',
        description:
          "L'âme fraîchement incarnée affronte le spectre Kardorim, descend à Astrub, gagne la confiance du conseiller Fallanster et déjoue escrocs et mercenaires. Au bout de la route l'attend l'œuf argenté.",
      },
    ],
    relations: [
      { targetName: 'rathrosk', label: 'Son créateur', kind: 'family' },
      { targetName: 'aure', label: 'Ramenée à la vie par l’œuf', kind: 'family' },
      { targetName: 'fac-nordes', label: 'Ont refusé le retour d’Aure', kind: 'rival' },
      { targetName: 'god-xelor', label: 'Seul, avec les Nordes, à connaître l’avenir', kind: 'mystery' },
      { targetName: 'fallanster', label: 'Conseiller d’Astrub', kind: 'ally' },
      { targetName: 'kardorim', label: 'Première épreuve d’Incarnam', kind: 'enemy' },
      { targetName: 'kerubim crépin', label: 'Figure d’Astrub', kind: 'ally' },
    ],
  },

  // ─────────────────────────── Dragons & tragédie de Bolgrot ───────────────────────────
  'myth-bolgrot': {
    epithet: 'Le dragon né d’une ruse de Djaul',
    origin: 'Éclos d’un œuf turquoise d’Aguabrial (An 10)',
    firstAppearance: 'An 10 · Mort en l’An 130',
    traits: ['Né d’un Dofus', 'Six Primordiaux', 'An 130'],
    quote: '« Il s’est agenouillé devant moi au lieu de me dévorer. Je n’ai jamais compris pourquoi… jusqu’au jour où il l’a tuée. » — Rykke Errel, selon Fécaline la Sage',
    summary:
      "Bolgrot n'aurait jamais dû naître. En l'an 10, Djaul fit apparaître une ondine pour séduire Aguabrial et lui soutirer un œuf ; l'alchimiste Ereziah Melkewel démasqua la ruse, et le dragon de l'Eau, humilié, voulut détruire la preuve de sa naïveté. Pendant qu'Ereziah le raisonnait, l'œuf éclot. Sa naissance brisa l'harmonie des Dofus primordiaux.\n\nDevenu un dragon redouté de tous, Bolgrot finit par avaler les six Dofus — et ils le rendirent fou. Quand le Iop Rykke Errel vint le défier, le dragon s'agenouilla et les deux devinrent amis. Puis Rykke lui présenta Helséphine. Pris de jalousie, Bolgrot la tua. La traque s'acheva en l'an 130 par un combat dont aucun des deux ne sortit vivant.",
    storyEntries: [
      {
        chapter: 'An 10 · Le Long Descendre',
        title: 'Un œuf qu’on voulait détruire',
        description:
          "Ereziah enchaîne l'ondine de Djaul avec des menottes magiques ; Aguabrial déchaîne des pluies diluviennes. L'alchimiste plaide pour l'innocence de l'œuf, et l'œuf éclot dans le froid de l'hiver que Djaul vient d'imposer au monde.",
      },
      {
        chapter: 'An 130 · La Légende de Rykke Errel',
        title: 'L’ami, la belle et le dragon',
        description:
          "Une amitié improbable, un meurtre, une poursuite à travers le monde. Dans le ventre du dragon abattu, les sages d'Amakna trouvent les six Dofus primordiaux et décident de les séparer dans le plus grand secret.",
      },
      {
        chapter: 'Post mortem · Ans 492 et suivants',
        title: 'Un esprit entre deux mondes',
        description:
          "N'ayant jamais pondu de Dofus, Bolgrot ne peut se réincarner. Bethel Akarna tente de le ressusciter pour libérer Koutoulou ; Furye, fille de Mériana, reprend le flambeau et en meurt. L'esprit du dragon garde son âme prisonnière en Externam, jusqu'à ce qu'un aventurier vienne l'affronter sur le plan astral.",
      },
    ],
    chroniclerNote:
      "Les bardes chantent Rykke Errel comme un tueur de dragon. Fécaline la Sage, qui a recueilli la légende, rappelle que ce dragon-là s'était d'abord agenouillé.",
    relations: [
      { targetName: 'aguabrial', label: 'Père qui voulut détruire son œuf', kind: 'family' },
      { targetName: 'djaul', label: 'Instigateur de sa naissance', kind: 'enemy' },
      { targetName: 'rykke errel', label: 'Ami devenu meurtrier', kind: 'rival' },
      { targetName: 'helséphine', label: 'Sa victime', kind: 'enemy' },
      { targetName: 'bethel akarna', label: 'A voulu le ressusciter', kind: 'mystery' },
      { targetName: 'mériana', label: 'A dû tuer sa fille à cause de lui', kind: 'enemy' },
    ],
  },

  'myth-julith': {
    origin: 'Brâkmar · Née Abigor',
    quote: '« Il m’a combattue pendant soixante-huit jours. Le soixante-neuvième, je ne voulais plus gagner. »',
    summary:
      "On l'appelait la « bouchère de Brâkmar ». Formée chez les Huppermages en même temps que Jahash Jurgen, Julith Abigor devint gardienne du Dofus Ébène et voulut s'en servir pour raser Bonta. Jahash, gardien de l'Ivoire, se dressa contre elle : leur combat dura soixante-huit jours. Le soixante-neuvième, ils tombèrent amoureux, cessèrent de se battre et se marièrent. Ils eurent un fils, Joris.\n\nUn soir, l'Ébène, fragilisé par un choc contre l'Ivoire, devint instable. Les gardes de Bonta crurent à une attaque ; Jahash se sacrifia pour neutraliser l'œuf. Julith survécut, gravement blessée, et passa dix ans à bâtir une machine pour ressusciter son mari — une machine qui exigeait l'essence du dragon noir et les âmes de milliers d'innocents.",
    storyEntries: [
      {
        chapter: 'Bonta · Soixante-huit jours',
        title: 'L’ennemie qui devint épouse',
        description:
          "Deux gardiens de Dofus, deux cités, un duel sans fin. La guerre s'arrête parce que les deux champions refusent de la poursuivre. Bonta n'oubliera jamais que l'épouse de son héros fut autrefois sa pire menace — Bakara, la sœur de Jahash, encore moins.",
      },
      {
        chapter: 'Film · Livre I : Julith',
        title: 'La boutique de Kérubim',
        description:
          "Ayant appris que Kérubim cache le porteur de l'âme de Grougalorasalar, Julith l'attaque et le tue dans sa boutique, sans savoir qu'il a élevé son fils. Joris voit sa mère assassiner son père adoptif. Elle tente ensuite de se rapprocher de lui.",
      },
      {
        chapter: 'Dénouement · Le regard de Jahash',
        title: 'Une résurrection refusée',
        description:
          "Joris découvre le prix de la machine et tente de l'arrêter, en vain. C'est Jahash lui-même, revenu à forme humaine, qui l'arrête d'un regard : il ne veut pas vivre au détriment d'autrui. Julith annule la résurrection au prix de sa propre vie et rejoint son époux dans la mort.",
      },
    ],
    chroniclerNote:
      "À Bonta, on maudit encore la Bouchère. On oublie qu'elle est morte pour ne pas avoir à tuer.",
    relations: [
      { targetName: 'jahash jurgen', label: 'Ennemi juré puis époux', kind: 'family' },
      { targetName: 'joris jurgen', label: 'Son fils', kind: 'family' },
      { targetName: 'kerubim crépin', label: 'Tué de sa main', kind: 'enemy' },
      { targetName: 'bakara jurgen', label: 'Belle-sœur hostile', kind: 'rival' },
      { targetName: 'dofus ébène', label: 'Dofus dont elle fut gardienne', kind: 'mystery' },
      { targetName: 'grougalorasalar', label: 'Convoitait son essence', kind: 'mystery' },
    ],
  },

  'myth-jahash': {
    quote: '« Esprit de la Balance, éclaire-moi de ta lumière. Et si je croise le chemin de la Bouchère de Brâkmar… donne-moi la force de l’affronter. »',
    summary:
      "Élevé à la campagne avec sa sœur Bakara, loin des Huppermages de Bonta, Jahash Jurgen fut un jour rappelé en ville pour intégrer leur école. Il n'était pas doué pour la magie, mais sa force colossale lui fit une place parmi eux. C'est là qu'il rencontra Julith.\n\nDevenu gardien du Dofus Ivoire et protecteur de Bonta, il affronta Julith, gardienne de l'Ébène, pendant soixante-huit jours, avant de l'épouser. Le soir où l'Ébène s'emballa au-dessus de la cité, il confia son fils Joris à son ami Kérubim et s'élança. L'Ivoire neutralisa l'Ébène ; l'explosion tua Jahash et une bonne partie des habitants. Dix ans plus tard, il refusa la vie que sa femme voulait lui rendre.",
    storyEntries: [
      {
        chapter: 'Jeunesse · Bakara et la campagne',
        title: 'Le plus fort, pas le plus doué',
        description:
          "Jahash accepte de rejoindre l'école des Huppermages pour aider sa famille. Ce qu'il n'a pas en talent magique, il le compense par une puissance physique qui force le respect.",
      },
      {
        chapter: 'Bonta · L’Ivoire contre l’Ébène',
        title: 'Soixante-neuf jours',
        description:
          "Le gardien de l'Ivoire contre la gardienne de l'Ébène : soixante-huit jours de combat, un mariage le soixante-neuvième. Un fils naît, Joris.",
      },
      {
        chapter: 'Le soir de l’explosion',
        title: 'Le dernier service rendu à Bonta',
        description:
          "Les gardes attaquent Julith, croyant qu'elle menace la ville alors qu'elle tente de contenir son œuf. Jahash confie Joris à Kérubim, neutralise l'Ébène avec l'Ivoire, et disparaît dans la déflagration. Ramené un instant à la vie par la machine de Julith, il lui fait comprendre d'un regard qu'il ne veut pas de ce prix.",
      },
    ],
    chroniclerNote:
      "Jahash n'était pas un grand mage. C'était un homme bon, et à Bonta on finit par comprendre que c'était plus rare.",
    relations: [
      { targetName: 'julith jurgen', label: 'Ennemie jurée puis épouse', kind: 'family' },
      { targetName: 'joris jurgen', label: 'Son fils', kind: 'family' },
      { targetName: 'bakara jurgen', label: 'Sa sœur', kind: 'family' },
      { targetName: 'kerubim crépin', label: 'Ami à qui il confia Joris', kind: 'ally' },
      { targetName: 'dofus ivoire', label: 'En fut le gardien', kind: 'ally' },
      { targetName: 'dofus ébène', label: 'Mort en le neutralisant', kind: 'mystery' },
    ],
  },

  'myth-aerafal': {
    epithet: 'Dragon élémentaire de l’Air',
    faction: 'Dragons élémentaires',
    origin: 'Né du souffle de Spiritia',
    firstAppearance: 'Âge primitif · Dofus Émeraude',
    quote: '« J’ai pondu un œuf par amour. Les hommes en ont fait un motif de massacre. »',
    summary:
      "Aerafal est le dragon élémentaire de l'Air, né comme ses frères du souffle de Spiritia. Il pondit le Dofus Émeraude par amour pour Razériane, l'une des poupées que le dieu Sadida avait créées pour séduire les dragons.\n\nSon œuf fut confié aux habitants du Village des Prunes Bleues, jusqu'à l'invasion des Shushus de l'an 24 et la naissance du Dark Vlad. Depuis, l'Émeraude est passé de Goultard à Nabur, de Nabur à Kérubim, puis de nouveau au Dark Vlad le Jour Maudit. Le dragon, lui, s'est retiré dans les hauteurs du cirque de Cania.",
    storyEntries: [
      {
        chapter: 'An -211 · Les poupées de Sadida',
        title: 'Razériane',
        description:
          "Sur les conseils de Sram et d'Enutrof, Sadida façonne dix poupées pour séduire les dix dragons primordiaux. Six d'entre eux pondent un Dofus ; Aerafal est de ceux-là. Les six œufs battent à l'unisson et ouvrent l'âge des Dofus.",
      },
      {
        chapter: 'An 24 · Les Prunes Bleues',
        title: 'Le village gardien',
        description:
          "Le Dofus d'Aerafal repose chez les villageois quand les Shushus attaquent. Le meurtre d'Algathe et la fureur du Dark Vlad effacent le village de la carte.",
      },
      {
        chapter: 'Aujourd’hui · Le cirque de Cania',
        title: 'Le dragon caché',
        description:
          "Aerafal vit à l'écart, au-dessus des plaines de Cania. Ceux qui ont libéré Goultard de sa malédiction savent que le dragon n'est jamais très loin de son œuf.",
      },
    ],
    chroniclerNote:
      "Les érudits d'Amakna prétendent qu'un courant d'air chaud en plein hiver annonce le passage d'Aerafal au-dessus des nuages. Les érudits d'Amakna prétendent beaucoup de choses.",
    relations: [
      { targetName: 'dofus émeraude', label: 'Son Dofus', kind: 'family' },
      { targetName: 'dark vlad', label: 'A pris son œuf', kind: 'enemy' },
      { targetName: 'goultard', label: 'Porteur maudit de son œuf', kind: 'mystery' },
      { targetName: 'ignemikhal', label: 'Frère élémentaire', kind: 'family' },
    ],
  },

  'myth-ignemikhal': {
    epithet: 'Dragon élémentaire du Feu',
    faction: 'Dragons élémentaires',
    origin: 'Né du souffle de Spiritia',
    firstAppearance: 'Âge primitif · Dofus Pourpre',
    quote: '« Entre dans mon antre pour m’abattre, si tu veux. Tu en ressortiras peut-être. Pas ta raison. »',
    summary:
      "Ignemikhal est le dragon élémentaire du Feu, né du souffle de Spiritia. Il pondit le Dofus Pourpre par amour pour la poupée Ladysally. Son antre se trouve quelque part dans les Larmes d'Ouronigride, et ceux qui s'y aventurent en reviennent rarement intacts : le chasseur Litten, qui voulait l'abattre, y perdit la raison.\n\nOn raconte aussi que Dame Viviane, disciple de Bazûkana, forgea une épée indestructible en mêlant son souffle à l'eau d'un lac enchanté. Le dragon, lui, n'a jamais revu son œuf, passé d'Ereziah à Bolgrot, du Minotot à la citadelle Osamodas.",
    storyEntries: [
      {
        chapter: 'An -211 · Ladysally',
        title: 'Un œuf de braise',
        description:
          "Séduit par la poupée de Sadida, Ignemikhal pond le Pourpre, l'œuf qui décuple la fureur de son porteur.",
      },
      {
        chapter: 'Les Larmes d’Ouronigride',
        title: 'Le chasseur Litten',
        description:
          "Litten pénètre dans le repaire du dragon pour en ramener la tête. Il n'en ramène qu'une folie dont personne n'a su le guérir.",
      },
      {
        chapter: 'Légende · Dame Viviane',
        title: 'L’épée du lac',
        description:
          "Une disciple de Bazûkana aurait trempé une lame dans un lac enchanté au souffle d'Ignemikhal. L'épée serait indestructible ; personne ne sait où elle se trouve.",
      },
    ],
    chroniclerNote:
      "Les forgerons de Brâkmar jurent que leurs meilleures lames ont été trempées dans des cendres effleurées par Ignemikhal. Les forgerons de Bonta jurent la même chose.",
    relations: [
      { targetName: 'dofus pourpre', label: 'Son Dofus', kind: 'family' },
      { targetName: 'minotot', label: 'Voleur de son œuf', kind: 'enemy' },
      { targetName: 'aerafal', label: 'Frère élémentaire', kind: 'family' },
      { targetName: 'terrakourial', label: 'Frère élémentaire', kind: 'family' },
    ],
  },

  'myth-aguabrial': {
    epithet: 'Dragon élémentaire de l’Eau',
    faction: 'Dragons élémentaires',
    origin: 'Né du souffle de Spiritia · Îlots de la mer d’Asse',
    quote: '« J’ai voulu détruire cet œuf. Un ami m’en a empêché. Je ne sais toujours pas s’il a eu raison. »',
    summary:
      "Aguabrial est le dragon élémentaire de l'Eau, né du souffle de Spiritia. Envoûté par la poupée Dathura, il pondit le Dofus Turquoise ; il aurait aussi pondu le Dofus des Glaces, un jour où il était enrhumé. Son repaire se cache sur une île mystérieuse des îlots de la mer d'Asse.\n\nEn l'an 10, l'ondine de Djaul lui soutira un second œuf. Son ami l'alchimiste Ereziah Melkewel découvrit la ruse ; furieux, Aguabrial noya le monde sous des pluies diluviennes et voulut détruire l'œuf. Ereziah le raisonna. L'œuf éclot : c'était Bolgrot.",
    storyEntries: [
      {
        chapter: 'An 10 · La Shuccube',
        title: 'La colère des eaux',
        description:
          "Trompé et humilié, Aguabrial veut effacer la preuve de sa naïveté. Ereziah plaide pour l'innocence de l'œuf : le dragon cède, et le monde y gagne un fléau.",
      },
      {
        chapter: 'Jour Maudit · Le retour du Turquoise',
        title: 'Une promesse pour Furye',
        description:
          "Volé en 634 et gardé par le Dragon Cochon et le Chêne Mou, le Turquoise est rendu au dragon par Ereziah. Aguabrial le promet à quiconque libérera l'âme de Furye, la fille de Mériana, de l'emprise de Bolgrot.",
      },
      {
        chapter: 'Ère du Wakfu · Le vaisseau Zinit',
        title: 'Sous l’emprise d’Ogrest',
        description:
          "Mille ans plus tard, Aguabrial et ses frères sont asservis par Ogrest. Gardien de l'Hyperzaap du Zinit, il attaque la Confrérie du Tofu avant d'être apaisé par maître Joris.",
      },
    ],
    chroniclerNote:
      "La légende dit que le Dofus des Glaces est sorti d'Aguabrial un jour de rhume. Elle ne précise pas qui a eu le courage de le ramasser.",
    relations: [
      { targetName: 'dofus turquoise', label: 'Son Dofus', kind: 'family' },
      { targetName: 'dofus des glaces', label: 'Second œuf présumé', kind: 'family' },
      { targetName: 'bolgrot', label: 'Né d’un œuf qu’il voulait détruire', kind: 'family' },
      { targetName: 'djaul', label: 'L’a piégé par ruse', kind: 'enemy' },
      { targetName: 'ogrest', label: 'L’a asservi', kind: 'enemy' },
      { targetName: 'joris jurgen', label: 'L’a apaisé', kind: 'ally' },
    ],
  },

  'myth-terrakourial': {
    epithet: 'Dragon élémentaire de la Terre',
    faction: 'Dragons élémentaires',
    origin: 'Né du souffle de Spiritia · Île d’Otomaï',
    firstAppearance: 'Âge primitif · Dofus Ocre',
    status: 'vivant',
    quote: '« Un dieu m’a volé mon œuf, et un monstre m’a tué pour lui. Je suis revenu. Le dieu, lui, n’a jamais rien avoué. »',
    summary:
      "Terrakourial est le dragon élémentaire de la Terre, né du souffle de Spiritia. Il pondit le Dofus Ocre par amour pour la poupée Maminala, sur la cime de l'Arbre Hakam, et fut le père de Tylezia, la dragonne de rubis.\n\nÀ l'âge primitif, la Reine Cornue massacra des innocents pour attirer son attention ; le dragon la défendit contre Rathrosk, le bourreau des dieux, avant de l'emprisonner lui-même dans l'ambre de la Forêt Maléfique. Plus tard, le dieu Osamodas lui vola son œuf et le confia au Kralamoure Géant, qui le tua quand il voulut le reprendre. Terrakourial est revenu à la vie grâce à son Dofus et a regagné l'île d'Otomaï.",
    storyEntries: [
      {
        chapter: 'Âge primitif · La Reine Cornue',
        title: 'Un amour qu’il fallut enfermer',
        description:
          "La démone tue pour plaire au dragon. Quand les dieux envoient Rathrosk, la Main Grise, Terrakourial la défend et manque d'y laisser la vie. Après de longues négociations avec les Dix, il l'enferme dans l'ambre.",
      },
      {
        chapter: 'Arbre Hakam · Le Kralamoure',
        title: 'Le mensonge du vent',
        description:
          "On dit que le vent emporta l'Ocre dans l'antre du Kralamoure. C'est Osamodas qui l'a volé, pour créer les Dragœufs avec le Vulbis. Son squelette est resté longtemps exposé près de l'antre.",
      },
      {
        chapter: 'Quête · Le temps des secrets',
        title: 'Ce que Tylezia ignorait',
        description:
          "La fille du dragon, adoptée par Osamodas, n'a jamais su qui avait causé la mort de son père — ni pourquoi Crocabulia avait tué son fils. C'est en remontant le temps que l'aventurier lui rend la vérité.",
      },
    ],
    chroniclerNote:
      "On croit Terrakourial lent et pacifique comme une colline d'Amakna. Les collines aussi ont des secrets, et celle-ci en a enfoui beaucoup.",
    relations: [
      { targetName: 'dofus ocre', label: 'Son Dofus', kind: 'family' },
      { targetName: 'tylezia', label: 'Sa fille', kind: 'family' },
      { targetName: 'dofus vulbis', label: 'Œuf de sa fille', kind: 'family' },
      { targetName: 'otomaï', label: 'Voisin de l’île, gardien de l’Ocre', kind: 'ally' },
    ],
  },

  'myth-dardondakal': {
    epithet: 'Dragon blanc, dit le Sage',
    faction: 'Dragons',
    origin: 'Fils d’Helioboros',
    firstAppearance: 'Âge primitif · Mort en 132, réincarné en 647',
    status: 'vivant',
    quote: '« Mon frère dort dans le corps d’un enfant. Je confierai pourtant mon œuf à cet enfant. Qui d’autre comprendrait les deux ? »',
    summary:
      "Dardondakal le Sage est un dragon blanc, fils d'Helioboros, incarné pour la neuvième fois de son existence célestielle lors de la création du Monde des Dix. Il pondit le Dofus Ivoire par amour pour la poupée Ibago.\n\nEn l'an 132, il tomba face à Hyrkul, possédé par Celui-Dont-On-Tait-Le-Nom ; Brâkmar exposa son crâne et son âme se réfugia dans le Dofus. En l'an 400, il accepta que Joris devienne le gardien de l'Ivoire, alors même que l'enfant abritait l'âme de son frère, Grougalorasalar. Il ne se réincarna qu'en 647, quand les Nordes acceptèrent de réécrire son destin.",
    storyEntries: [
      {
        chapter: 'An 132 · Hyrkul',
        title: 'Le crâne de Brâkmar',
        description:
          "Le guerrier possédé abat le dragon blanc. Le trophée de Brâkmar rappellera pendant des siècles que même la lumière peut tomber.",
      },
      {
        chapter: 'An 400 · Ecaflipus',
        title: 'Le gardien inattendu',
        description:
          "Joris récupère l'Ivoire dans la dimension d'Ecaflip. L'esprit du dragon blanc le reconnaît comme gardien, sans ignorer que l'âme de Grougalorasalar vit en lui.",
      },
      {
        chapter: 'An 647 · Il est temps de mourir',
        title: 'Le destin réécrit',
        description:
          "Avec le soutien de la reine des morts Thanatena, les Nordes acceptent de changer le destin du dragon. La défaite d'Hyrkul lui rend la vie.",
      },
    ],
    chroniclerNote:
      "Quiconque a levé les yeux vers son crâne, à Brâkmar, comprend pourquoi les deux cités ne connaîtront jamais une paix facile.",
    relations: [
      { targetName: 'dofus ivoire', label: 'Son Dofus', kind: 'family' },
      { targetName: 'hyrkul', label: 'Son meurtrier en 132', kind: 'enemy' },
      { targetName: 'grougalorasalar', label: 'Son frère', kind: 'family' },
      { targetName: 'joris jurgen', label: 'Gardien de son œuf', kind: 'ally' },
      { targetName: 'reine thanatena', label: 'A soutenu sa réincarnation', kind: 'ally' },
      { targetName: 'jahash jurgen', label: 'Ancien gardien de son œuf', kind: 'ally' },
    ],
  },

  'myth-grougalorasalar': {
    epithet: 'Le dragon noir, père de Crocoburio',
    faction: 'Dragons',
    origin: 'Fils d’Ouronigride',
    firstAppearance: 'Âge des Dofus · Drame de Bonta',
    status: 'vivant',
    quote: '« J’ai vécu dans un enfant parce que j’avais peur. Il a grandi. Moi, je suis resté un dragon. »',
    summary:
      "Grougalorasalar est un dragon noir, fils d'Ouronigride, le dragon d'Osamodas, et le créateur du Dofus Ébène. Séduit par Crocabulia, il engendra avec elle le terrible Crocoburio, à qui il offrit l'épée Crocobur sertie d'une gemme de résurrection. Il mourut lors de l'attaque de Bonta, abattu par le dragon blanc Croulaklakoss.\n\nQuand l'Ébène de Julith s'emballa au-dessus de la cité blanche, l'âme du dragon prit peur et se réfugia dans le corps du bébé Joris. Ils partagèrent la même chair pendant des années, puis se séparèrent : ils ne voyaient plus le monde de la même façon. Le dragon noir vit désormais en exil dans un temple de Crocatan, sur l'archipel des Écailles.",
    storyEntries: [
      {
        chapter: 'Âge des Dofus · Crocoburio',
        title: 'Un coup de patte dans l’ombre',
        description:
          "Il admire la hargne de son fils et l'accompagne en secret, étendant l'influence des Crocodailles. Devant Bonta, Croulaklakoss le Sage profite du chaos pour lui porter un coup fatal.",
      },
      {
        chapter: 'Bonta · L’enfant-réceptacle',
        title: 'La peur d’un dragon',
        description:
          "Fragilisé par une collision avec l'Ivoire, l'Ébène menace d'exploser. Jahash sauve la ville, et l'âme terrifiée de Grougalorasalar se cache dans Joris.",
      },
      {
        chapter: 'Quête · Noir d’Ébène',
        title: 'L’exil de Crocatan',
        description:
          "Séparé de Joris, le dragon veille sur son œuf parmi les Crocodailles. Son œil, gardé à Bonta, a été dérobé par Ombre, qui compte s'en servir pour lever une armée.",
      },
    ],
    chroniclerNote:
      "Les mères bontariennes font peur aux enfants avec son nom. Joris, qui l'a porté en lui, sait que la nuit protège autant qu'elle effraie.",
    relations: [
      { targetName: 'dofus ébène', label: 'Son Dofus', kind: 'family' },
      { targetName: 'joris jurgen', label: 'A partagé son corps', kind: 'mystery' },
      { targetName: 'crocabulia', label: 'Mère de son fils Crocoburio', kind: 'family' },
      { targetName: 'dardondakal', label: 'Son frère', kind: 'family' },
      { targetName: 'julith jurgen', label: 'Ancienne gardienne de son œuf', kind: 'mystery' },
      { targetName: 'ombre', label: 'Voleur de son œil', kind: 'enemy' },
    ],
  },

  // ─────────────────────────── Corrections ponctuelles ───────────────────────────
  'npc-2051': {
    // Jiva : Ilyzaelle garde le Belvédère, sans lien avec la quête de l'Ivoire.
    textFixes: [
      ["Son autorité sur Bonta et son lien indéfectible avec la Lumière placent la protectrice au cœur des épreuves menant au Dofus Ivoire.", "Chaque jour, la sentinelle résiste à leur corruption ; Jiva sait qu'elle lui a demandé là un sacrifice sans fin."],
      ['Ilyzaelle et le Serment du Dofus Ivoire', 'Ilyzaelle et le serment du Belvédère'],
      ['un hiver séculaire', 'un hiver éternel'],
    ],
  },

  'npc-2052': {
    // Djaul : la malédiction de Frigost date de 552 ; citation propre.
    quote: '« Un hiver éternel commence toujours par un premier frisson bien placé. »',
    textFixes: [['la glaciation vengeresse de Frigost en 550', 'la glaciation vengeresse de Frigost en 552']],
  },

  'npc-5560': {
    // Daimya Hikomi : les « cinq griffes » sont un grade du Pandawushu, pas la quête du Domakuro.
    textFixes: [
      ["En les aidant à rassembler les cinq griffes élémentaires auprès des grands esprits, elle ouvre la voie vers le Domakuro et renforce la légitimité spirituelle du trône de bambou.", "Lorsque l'île s'éveille et que les esprits débordent sur le monde des vivants, elle soutient ceux qui rétablissent l'équilibre des forces — la quête qui mène au Domakuro, arraché à l'emprise de Maître Pandore."],
      ['Les Cinq Griffes', 'Le Réveil de Pandala'],
      ["L’Éveil des Grands Esprits et du Dofus Encre", 'Les grands esprits se rencontrent'],
    ],
    relations: [
      { targetName: 'domakuro', label: 'Soutient la quête du Dofus d’encre', kind: 'ally' },
      { targetName: 'surivitna', label: 'Chaman et conseiller spirituel', kind: 'ally' },
      { targetName: 'maître du pandawushu', label: 'Maître martial du village', kind: 'ally' },
      { targetName: 'shogun tofugawa', label: 'Menace pour l’île', kind: 'enemy' },
    ],
  },

  'boss-3476': {
    // Le « maître des pantins » est le surnom de Dramak lui-même (wiki : Dramak).
    epithet: 'Dramak le Manigancien, marionnettiste de Kartonpath',
    origin: 'Île de Kartonpath',
    quote: '« Toute la cour d’Amakna danse au bout de mes fils. Elle ne le sait simplement pas encore. »',
    summary:
      "On l'appelle le Maître des Pantins, mais son vrai nom est Dramak, dit le Manigancien : un marionnettiste capable de prendre le contrôle de l'esprit de ses victimes. Ancien ennemi du Captain Amakna, il s'empara jadis de l'esprit de Gadoo, comédien de la cour d'Allister, pour voler les têtes à clic et à clac. Démasqué, il se réfugia sur Kartonpath, une île entièrement camouflée par des décors de théâtre, et y recruta l'ancienne milicienne Naganita.\n\nDe là, il tira les ficelles de la « Comédie douzienne » : il manipula Makia Vhel, conseillère du roi, pour organiser le Traité des Six — l'Édit de Vhel de 643 — dans l'espoir de faire régner le chaos. Seul Fallanster, protégé par son bâton béni de Féca, résista à son emprise. Ce sont finalement des Wabbits et leur foreuse qui, en abîmant sa machinerie, révélèrent l'existence de l'île.",
    storyEntries: [
      {
        chapter: 'Cour d’Amakna · Gadoo',
        title: 'Le comédien possédé',
        description:
          "Dramak glisse ses fils dans l'esprit d'un comédien de la cour pour s'emparer des têtes à clic et à clac. Le Captain Amakna déjoue le plan ; le marionnettiste disparaît derrière un décor.",
      },
      {
        chapter: 'An 643 · L’Édit de Vhel',
        title: 'La Comédie douzienne',
        description:
          "Bonta, Brâkmar, Pandala, Sufokia, Frigost et Amakna signent un traité qui confie les conquêtes aux alliances. Une avancée diplomatique, dit-on. Derrière Makia Vhel, c'est Dramak qui écrivait le texte, en espérant que tout le monde se déchire.",
      },
      {
        chapter: 'Kartonpath · Le Théâtre',
        title: 'Le dernier acte',
        description:
          "La foreuse des Wabbits a percé le décor. Dramak attend désormais le Captain Amakna parmi ses pantins ; ce sont des aventuriers qui montent sur scène à sa place.",
      },
    ],
    relations: [
      { targetName: 'roi allister', label: 'A manipulé sa conseillère', kind: 'enemy' },
      { targetName: 'fallanster', label: 'A résisté à son emprise', kind: 'enemy' },
      { targetName: 'wa wabbit', label: 'Ses Wabbits ont percé l’île', kind: 'mystery' },
    ],
  },

  'boss-5806': {
    relations: [
      { targetName: 'dofus vulbis', label: 'Intermédiaire d’Ixchelonia dans la quête', kind: 'mystery' },
      { targetName: 'tylezia', label: 'Liée au panthéon de Crocuzko', kind: 'mystery' },
    ],
  },

  // ─────────────────────────── Ogrest & Dathura : moins de redites ───────────────────────────
  'myth-ogrest': {
    summary:
      "Une petite créature verte aux longues oreilles, née d'une maladresse au-dessus d'un chaudron. Un estomac sans fond, des larmes capables de noyer une vallée, et un corps qui grandit — et s'enlaidit — à chaque Dofus avalé. Ogrest n'a jamais voulu conquérir le monde : il voulait réparer le cœur d'une poupée.\n\nPour elle, il a servi la Fratrie des Oubliés, pris d'assaut la citadelle Osamodas, défié les Dieux et englouti les six Primordiaux. Quand elle lui échappa au sommet du mont Zinit, son chagrin mit fin à l'Âge des Dofus. Ce que l'histoire appelle « le Chaos d'Ogrest » est d'abord le deuil d'un enfant.",
    storyEntries: [
      {
        chapter: 'An 626 · Île d’Otomaï',
        title: 'L’enfant de l’Ogrine',
        description:
          "Stone et Rochette, les assistants d'Otomaï, renversent des ingrédients dans une préparation à base d'Ogrine. Il en sort un bébé affamé que l'alchimiste choisit d'aimer comme son fils. Des années plus tard, Ogrest surprend son père en train de cacher le Dofus Ocre dans le corps de Dathura, et se croit trahi.",
      },
      {
        chapter: 'Ans 666 à 788 · La glace et le double',
        title: 'Cent vingt-trois ans de froid',
        description:
          "Dathura disparaît. La Fratrie promet à Ogrest que les Dofus la lui rendront et organise un tournoi au château d'Harebourg pour désigner son champion. Ogrest le remporte, mais reste pris dans la glace en voulant saisir le Dofus des Glaces. Pendant 123 ans, le dragon Sipho porte son visage et sème la terreur en son nom.",
      },
      {
        chapter: 'Ans 788–789 · Le mont Zinit',
        title: 'Les larmes qui noyèrent le monde',
        description:
          "Libéré, Ogrest arrache les Primordiaux à la citadelle Osamodas et les avale. Dathura lui livre le dernier, l'Ocre, au sommet du mont Zinit, puis appelle Sadida. Quand le dieu l'emporte, Ogrest frappe si fort que la montagne s'enfonce dans l'océan, entraînant la poupée dans l'abîme. Il pleure, et ses larmes inondent le Monde des Douze.",
      },
    ],
  },

  'myth-dathura': {
    summary:
      "Dixième poupée du dieu Sadida, et la plus réussie : de son charme naquit le premier Dofus Turquoise. Mais Dathura ne voulait pas être une poupée. Elle quitta Aguabrial pour chercher le moyen de devenir humaine, et sa sœur Lacrima, jalouse d'avoir perdu la faveur de leur créateur, la poussa d'un précipice. Son cœur se brisa ; Sadida continua de l'appeler à la flûte, sans jamais un regard pour Lacrima.\n\nMille ans plus tard, un ogre la réveilla d'une larme. Ce qu'elle fut ensuite — victime, amante ou manipulatrice — les chroniques ne s'accordent pas. Elles s'accordent sur une chose : c'est sa chute qui noya le monde.",
    storyEntries: [
      {
        chapter: 'Aube des âges · Les poupées de Sadida',
        title: 'Ce que Lacrima comprit trop tard',
        description:
          "Après le meurtre, Lacrima espère reprendre sa place auprès de Sadida. Le dieu ne pense qu'à Dathura. Lacrima réalise alors qu'elle vient de tuer la seule personne qui avait été gentille avec elle.",
      },
      {
        chapter: 'Île d’Otomaï · Un cœur d’Ogrine',
        title: 'La poupée sans souvenirs',
        description:
          "Otomaï échoue à réparer son cœur ; Ogrest y place un saphir, et une seule de ses larmes le change en Ogrine. Dathura se réveille sans mémoire et choisit de vivre avec l'ogre. Otomaï, lui, cache l'Ocre dans son corps.",
      },
      {
        chapter: 'Ans 666 à 789 · La flûte et l’abîme',
        title: 'Le dernier Dofus',
        description:
          "Envoûtée par Lacrima grâce à la flûte de Sadida, elle disparaît en 666. Au mont Zinit, en 789, elle libère l'Ocre qu'elle portait en elle et demande à Sadida de la réparer. Le dieu l'emporte ; la colère d'Ogrest enfonce la montagne dans l'océan, et Dathura avec elle.",
      },
    ],
  },
};

/**
 * Relations judged as filler during the lore review (no source links the two
 * figures, or the label is pure speculation). [source name, target name].
 */
export const DROP_RELATIONS: Array<[string, string]> = [
  ['Maître du Pandawushu', 'Shihan'],
  ['Docteur Nauh', 'Corailleur Magistral'],
  ['Docteur Nauh', 'Silf le Rasboul Majeur'],
  ['Mulic Bere', 'Oto Mustam'],
  ['Mulic Bere', 'Kaffra Kyper'],
  ['Mulic Bere', 'Amayiro'],
  ['Alain Deix', 'Dofus Émeraude'],
  ['Lorie Culère', 'Dofus Turquoise'],
  ['Thelma Geur', 'Dofus Ocre'],
  ['Merlan l\'Enchaîneur', 'Oto Mustam'],
  ['Kaffra Kyper', 'Amayiro'],
  ['Divad Dleifrepok', 'Danathor'],
  ['Maître des clefs', 'Metag Robill'],
  ['Rimanda', 'Daimya Hikomi'],
  ['Chalcas', 'Dofus Ébène'],
  ['Kosuke Ichazum', 'Amayiro'],
  ['Kosuke Ichazum', 'Mulic Bere'],
  ['Kosuke Ichazum', 'Rish Claymore'],
  ['Zeurg', 'Oto Mustam'],
  ['Zeurg', 'Divad Dleifrepok'],
  ['Hanniboul Smisse', 'Kosuke Ichazum'],
  ['Hanniboul Smisse', 'Comte Harebourg'],
  ['Zrid Rahys', 'Solar'],
  ['Graham Finame', 'Oto Mustam'],
  ['Graham Finame', 'Kosuke Ichazum'],
  ['Larry Poller', 'Danathor'],
  ['Larry Poller', 'Oto Mustam'],
  ['Marge Gondersun', 'Amayiro'],
  ['Milone Corichel', 'Oto Mustam'],
  ['Milone Corichel', 'Amayiro'],
  ['Nistracolamus', 'Fallanster'],
  ['Pinke Tada', 'Dofus Abyssal'],
  ['Yova Etna', 'Amayiro'],
  ['Tatine', 'Roi Nidas'],
  ['Maha Shoja', 'Surivitna'],
  ['Maha Shoja', 'Mulic Bere'],
  ['La Voix des Douze', 'Chalcas'],
  ['La Voix des Douze', 'Coqueline'],
  ['Metag Robill', 'Goultard'],
  ['Metag Robill', 'Rish Claymore'],
  ['Nafd', 'Prim'],
  ['Nafd', 'Pinke Tada'],
  ['Harry Stote', 'Oto Mustam'],
  ['Tournesol Affamé', 'Aisling'],
  ['Scarabosse Doré', 'Roi Allister'],
  ['Scarabosse Doré', 'Oto Mustam'],
  ['Batofu', 'Roi Allister'],
  ['Coffre des Forgerons', 'Amayiro'],
  ['Coffre des Forgerons', 'Kosuke Ichazum'],
  ['Blop Coco Royal', 'Amayiro'],
  ['Mawabouaino', 'Lilou la Lenalde'],
  ['Mawabouaino', 'Wa Wobot'],
  ['Damadrya', 'Dofus Sylvestre'],
  ['Royalmouth', 'Albert Paisse'],
  ['Nagate', 'Daimya Hikomi'],
  ['Nagate', 'Shihan'],
  ['Nagate', 'Imagiro'],
  ['Mansot Royal', 'Éric Azaraille'],
  ['Shihan', 'Maître du Pandawushu'],
  ['Shihan', 'Nagate'],
  ['Shihan', 'Daimya Hikomi'],
  ['Founoroshi', 'Daimya Hikomi'],
  ['Founoroshi', 'Tengu Givrefoux'],
  ['Tengu Givrefoux', 'Founoroshi'],
  ['Sphincter Cell', 'Roi Allister'],
  ['Obsidiantre', 'Clyde Parker'],
  ['Koumiho', 'Imagiro'],
  ['Protozorreur', 'Comte Harebourg'],
  ['Capitaine Meno', 'Docteur Hou'],
  ['Dantinéa', 'Pinke Tada'],
  ['Dazak Martegel', 'Korriandre'],
  ['Dazak Martegel', 'Comte Harebourg'],
  ['Kabahal', 'Daimya Hikomi'],
  ['Belladone', 'Damadrya'],
  ['Directeur Grunob', 'Bworkette'],
  ['Bworkette', 'Directeur Grunob'],
  ['Kosuke Ichazum', 'Rish Claymore'],
];
