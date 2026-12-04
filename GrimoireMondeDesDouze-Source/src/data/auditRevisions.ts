import type { Revision } from './revisions';

/**
 * Sheets rewritten during the pre-release audit: each one was checked
 * against the wiki and the characters' own lines, and anything those don't
 * support was removed. Applied on top of REVISIONS.
 */
export const AUDIT_REVISIONS: Record<string, Revision> = {
  // ───────────── La confrérie des chercheurs de Dofus (les cinq doigts) ─────────────
  'npc-1577': {
    epithet: 'Sacrieuse à la tête de la confrérie des chercheurs de Dofus',
    faction: 'Confrérie des chercheurs de Dofus',
    origin: 'Astrub',
    summary:
      "Emma Tompouce est une Sacrieuse qui dirige une confrérie partie à la recherche des Dofus. Pour elle, les démons restent le pire fléau du Monde des Douze, et seuls l'aide des dieux et la puissance des Dofus peuvent garantir la sécurité du monde.\n\nAprès des années d'études, la confrérie est arrivée à une conclusion : les Dofus ont de fortes chances d'être détenus par les gardiens des donjons. Emma confie donc des clefs de donjon aux aventuriers pour vérifier cette théorie, et envoie ses recrues fouiller les repaires vaincus.",
    storyEntries: [
      {
        chapter: 'Astrub • La confrérie',
        title: 'Une théorie à vérifier',
        description:
          "Emma offre la clef de plusieurs donjons aux aventuriers. Chacun revient avec le même verdict : pas le moindre Dofus. Elle ne se décourage pas pour autant. Thibaut Truche lui envoie régulièrement de nouvelles recrues, qu'elle charge par exemple de fouiller de fond en comble le château de sable de Mob l'Éponge une fois celui-ci vaincu.",
      },
      {
        chapter: 'Astrub • La confrérie',
        title: 'Les cinq doigts de la main',
        description:
          "Ses agents portent des noms de doigts : Alain Deix, Thelma Geur, Anne Ullaire et Lorie Culère, Emma faisant office de pouce. Chacun mène l'enquête dans sa région et envoie l'aventurier vérifier si tel ou tel gardien cache un Dofus.",
      },
    ],
    quote:
      '« Les démons sont le pire fléau du Monde des Douze. L’aide des dieux et la puissance des Dofus sont les seules armes fiables pouvant garantir la sécurité de notre monde. »',
    chroniclerNote:
      "Note en marge : son nom fait « hématome ». Pour une Sacrieuse, on ne pouvait guère trouver plus juste.",
    traits: ['Sacrieuse', 'Chercheuse de Dofus', 'Opiniâtre'],
    relations: [
      { targetName: 'Alain Deix', label: 'Agent de la confrérie', kind: 'ally' },
      { targetName: 'Thelma Geur', label: 'Agente de la confrérie', kind: 'ally' },
      { targetName: 'Anne Ullaire', label: 'Agente de la confrérie', kind: 'ally' },
      { targetName: 'Lorie Culère', label: 'Agente de la confrérie', kind: 'ally' },
      { targetName: "Mob l'Éponge", label: 'Gardien dont elle fait fouiller le château', kind: 'mystery' },
    ],
  },
  'npc-1578': {
    epithet: 'L’index de la confrérie des chercheurs de Dofus',
    faction: 'Confrérie des chercheurs de Dofus',
    origin: "Taverne d'Amakna",
    summary:
      "Alain Deix est un Zobal de la confrérie d'Emma Tompouce. Installé dans la taverne d'Amakna, il ne lève pas le petit doigt pour qui n'a pas d'informations exclusives sur les Dofus. Ses phrases sont truffées d'expressions sur les doigts, à commencer par son propre nom.\n\nIl envoie l'aventurier enquêter sur les créatures qu'il soupçonne de tirer leur puissance d'un Dofus : les Blops géants du Clos des Blops, le Kanniboul Ebil de l'île de Moon, puis le terrier du Wa Wabbit.",
    storyEntries: [
      {
        chapter: "Amakna • Taverne d'Amakna",
        title: 'Les Blops Royaux',
        description:
          "D'après des renseignements glanés dans la taverne, il existerait des Blops de taille démesurée. Alain Deix y voit l'effet d'un Dofus et envoie l'aventurier dans le Clos des Blops jusqu'à la salle d'un Blop Royal. Verdict : les Blops ne possèdent aucun Dofus.",
      },
      {
        chapter: 'Île de Moon',
        title: 'Le Kanniboul Ebil',
        description:
          "Les aventuriers qu'il avait engagés pour prendre contact avec le Kanniboul Ebil ont fini en civet. L'aventurier prend la relève dans le Village Kanniboul. Plus tard, son expédition sur l'île des Wabbits passe « à deux doigts » du Dofus du Wa Wabbit.",
      },
    ],
    quote:
      '« Tu as en ta possession des informations exclusives sur les Dofus ? Si ce n’est pas le cas, tu peux passer ton chemin. Je ne lèverai pas le petit doigt pour toi. »',
    chroniclerNote: 'Note en marge : Alain Deix, « à l’index ». Il m’a désigné la sortie du doigt.',
    traits: ['Zobal', 'Méfiant', 'Exigeant'],
    relations: [
      { targetName: 'Emma Tompouce', label: 'Dirige la confrérie', kind: 'ally' },
      { targetName: 'Anne Ullaire', label: 'Consœur de la confrérie', kind: 'ally' },
      { targetName: 'Blop Multicolore Royal', label: 'Suspect : un Dofus derrière sa taille ?', kind: 'mystery' },
      { targetName: 'Kanniboul Ebil', label: 'Suspect sur l’île de Moon', kind: 'mystery' },
      { targetName: 'Wa Wabbit', label: 'Suspect sur l’île des Wabbits', kind: 'mystery' },
    ],
  },
  'npc-1580': {
    epithet: 'L’annulaire de la confrérie des chercheurs de Dofus',
    faction: 'Confrérie des chercheurs de Dofus',
    origin: 'Village côtier, île de Moon',
    summary:
      "Anne Ullaire, de la confrérie d'Emma Tompouce, se trouve « plus maligne que ses consœurs » : pendant qu'elles travaillent dans des endroits peu fréquentables, elle enquête en se dorant au soleil du village côtier.\n\nLes Kannibouls prêtent à Moon des pouvoirs quasi divins, et seuls des Dofus peuvent conférer de tels pouvoirs. Elle envoie donc l'aventurier affronter le maître de l'île. Moon n'a manifestement pas de Dofus, ou ne s'en est pas servi. Elle réunit ensuite ses agents pour enquêter sur le Dofus d'Otomaï et transmet leurs informations à Lorie Culère.",
    storyEntries: [
      {
        chapter: 'Île de Moon',
        title: 'Les pouvoirs de Moon',
        description:
          "Anne espérait réussir là où Alain Deix avait échoué. Après le combat, elle reste perplexe : Moon cachait peut-être bien son jeu, ou n'a pas voulu utiliser les pouvoirs d'un Dofus.",
      },
      {
        chapter: 'Sufokia',
        title: 'Relais vers Lorie Culère',
        description:
          "Lorie Culère réclamant des aventuriers expérimentés à Sufokia, Anne lui recommande l'aventurier et chante ses louanges, puis rassemble ses propres agents autour du Dofus d'Otomaï.",
      },
    ],
    quote:
      '« Je suis plus maligne que mes consœurs. Tandis qu’elles travaillent dans des endroits peu fréquentables, moi je travaille en me faisant dorer la pilule au soleil. »',
    chroniclerNote: 'Note en marge : Anne Ullaire, l’annulaire. Elle porte d’ailleurs plus de bagues que de soucis.',
    traits: ['Maligne', 'Insouciante', 'Chercheuse de Dofus'],
    relations: [
      { targetName: 'Emma Tompouce', label: 'Dirige la confrérie', kind: 'ally' },
      { targetName: 'Alain Deix', label: 'Confrère qui avait échoué avant elle', kind: 'ally' },
      { targetName: 'Lorie Culère', label: 'Consœur à qui elle envoie l’aventurier', kind: 'ally' },
      { targetName: 'Moon', label: 'Suspect : des pouvoirs quasi divins', kind: 'mystery' },
    ],
  },
  'npc-1581': {
    epithet: 'L’auriculaire de la confrérie des chercheurs de Dofus',
    faction: 'Confrérie des chercheurs de Dofus',
    origin: 'Baie de Sufokia',
    summary:
      "Lorie Culère est une Xélor de la confrérie d'Emma Tompouce, en poste dans la baie de Sufokia. Elle a hâte de finir son travail : elle ne supporte plus la brise marine et ses relents de pichon qui imprègnent ses bandelettes.\n\nSur la foi d'un « témoin auriculaire », elle envoie l'aventurier dans le Donjon des Rats du château d'Amakna, piste qui se révèle n'être qu'un récit de poivrots. Elle s'intéresse surtout aux pirates des profondeurs qui attaquent les archéologues sufokiens : leur technologie dépasse celle des Steamers, ce qui suppose une immense source d'énergie, peut-être un ou plusieurs Dofus.",
    storyEntries: [
      {
        chapter: "Château d'Amakna",
        title: 'Les rats géants',
        description:
          "D'anciens dératiseurs du château parlaient de rats géants aux techniques de combat effroyables, qui ne pouvaient être d'origine naturelle. L'enquête dans le Donjon des Rats ne donne rien : « du temps de perdu ».",
      },
      {
        chapter: 'Sufokia',
        title: 'Les pirates des profondeurs',
        description:
          "Les Sufokiens rapportent que des pirates des profondeurs sévissent sur les sites de fouilles. Lorie soupçonne qu'ils ont mis la main sur un ou plusieurs Dofus pour atteindre un tel niveau technologique.",
      },
    ],
    quote:
      '« Vivement que je finisse mon travail ici. Je ne supporte plus la brise marine et ses relents de pichons qui imprègnent mes bandelettes. »',
    chroniclerNote: 'Note en marge : Lorie Culère, l’auriculaire. Elle a l’oreille fine, ce qui explique son « témoin auriculaire ».',
    traits: ['Xélor', 'Méthodique', 'Ronchonne'],
    relations: [
      { targetName: 'Emma Tompouce', label: 'Dirige la confrérie', kind: 'ally' },
      { targetName: 'Anne Ullaire', label: 'Consœur qui lui envoie des renforts', kind: 'ally' },
      { targetName: 'Rat Blanc', label: 'Piste des rats géants du château', kind: 'mystery' },
    ],
  },
  'npc-1579': {
    epithet: 'Le majeur de la confrérie des chercheurs de Dofus',
    faction: 'Confrérie des chercheurs de Dofus',
    origin: 'Montagne des Koalaks',
    summary:
      "Thelma Geur est une Iop de la confrérie d'Emma Tompouce. Elle est persuadée qu'un Dofus se cache dans la montagne des Koalaks et cherche à mettre la main sur le Dofus Kalyptus du Koulosse. Elle n'a aucune intention d'en dire plus à une recrue.\n\nCassante avec ses employés, elle les envoie interroger les gardiens qu'elle soupçonne : Gourlo le Terrible sous son arche de l'île d'Otomaï, puis le Chouque, car tout pirate qui se respecte cache un trésor. Elle reste aussi persuadée que les sables de Saharach cachent quelque chose.",
    storyEntries: [
      {
        chapter: 'Montagne des Koalaks',
        title: 'Le Dofus Kalyptus',
        description:
          "Ses employés reviennent bredouilles du Donjon du Koulosse : le Dofus Kalyptus ne serait plus en possession de son gardien. Thelma n'y croit pas : « Foutaises ! »",
      },
      {
        chapter: 'Île d’Otomaï',
        title: 'Gourlo et le Chouque',
        description:
          "S'il avait un Dofus, Gourlo le Terrible s'en serait déjà servi pour quitter son arche, mais il peut l'avoir caché ailleurs. L'aventurier va donc lui faire cracher le morceau. Plus tard, le trésor du Chouque s'avère ridicule, et sans le moindre Dofus.",
      },
    ],
    quote:
      '« Un Dofus se cache dans ces montagnes, c’est certain. Si tu crois que je vais te dévoiler quoi que ce soit à ce sujet, tu te fourres le doigt dans l’œil. »',
    chroniclerNote: 'Note en marge : Thelma Geur, le majeur. Je n’ai pas osé lui demander de quel geste elle tenait son nom.',
    traits: ['Iop', 'Cassante', 'Têtue'],
    relations: [
      { targetName: 'Emma Tompouce', label: 'Dirige la confrérie', kind: 'ally' },
      { targetName: 'Alain Deix', label: 'Confrère de l’expédition chez les Wabbits', kind: 'ally' },
      { targetName: 'Koulosse', label: 'Gardien du Dofus Kalyptus', kind: 'mystery' },
      { targetName: 'Gourlo le Terrible', label: 'Suspect interrogé sur l’île d’Otomaï', kind: 'mystery' },
      { targetName: 'Le Chouque', label: 'Pirate soupçonné de cacher un Dofus', kind: 'mystery' },
    ],
  },

  'npc-930': {
    epithet: 'Savant de l’île d’Otomaï, père maladroit',
    summary:
      "Le Docteur Nauh fait partie des confrères qui ont assisté Otomaï pendant des années dans ses recherches. Otomaï s'en sent redevable et demande aux aventuriers de l'aider.\n\nIl l'avoue lui-même : il n'est pas expert en relations humaines, et c'est pour cela qu'il a autant de problèmes avec son fils. Jean Nauh, qu'il appelle « mon petit wabbit », s'est enfermé dans un laboratoire abandonné et refuse d'en sortir. Le docteur n'ose pas aller le chercher lui-même, de peur des créatures qui y rôdent.",
    storyEntries: [
      {
        chapter: 'Île d’Otomaï',
        title: 'Le petit wabbit',
        description:
          "L'aventurier retrouve Jean Nauh dans sa cachette. Le fils ne supporte plus que son père l'appelle « mon wabbit », surtout devant ses copines. Le docteur retient la leçon et promet de ne plus jamais employer ce surnom.",
      },
      {
        chapter: 'Enutrosor',
        title: 'Les phorreurs',
        description:
          "Le docteur s'intéresse aux phorreurs, ces étranges animaux capables de creuser la roche. Dyane Phossé, l'une des premières Douziennes à avoir exploré l'Enutrosor, l'a beaucoup aidé à collecter des informations, et il aimerait l'aider en retour.",
      },
    ],
    quote:
      '« Je ne suis pas expert en relations humaines, c’est d’ailleurs pour cela que j’ai autant de problèmes avec mon fils. »',
    chroniclerNote: "Note en marge : je l'ai entendu dire « mon petit wa… » puis se reprendre. Les progrès sont lents mais réels.",
    traits: ['Savant', 'Maladroit', 'Père inquiet'],
    relations: [{ targetName: 'Otomaï', label: 'Confrère qui lui est redevable', kind: 'ally' }],
  },
  'npc-140': {
    epithet: 'Alchimiste lenalde restée sur son île',
    summary:
      "Lilou est une alchimiste lenalde, l'une des rares de son espèce à être restées sur leur île natale après l'arrivée des Wabbits. Le 15 Descendre 634, ceux-ci débarquèrent sur l'île des Lenalds par des galeries creusées sous la mer d'Asse. Accueillis avec ferveur, ils se mirent à massacrer les habitants, et la plupart des Lenalds prirent l'exil.\n\nComme tous les Lenalds, elle prononce les « r » comme des « l ». Elle prévient chaque visiteur : sans remède contre la myxomawose, on finit aveugle, couvert de tumeurs, puis on meurt dans d'atroces souffrances. Son grand projet est un breuvage capable d'inhiber les ardeurs belliqueuses des Wabbits en passant par les cawottes qu'ils mangent.",
    storyEntries: [
      {
        chapter: 'Île des Wabbits',
        title: 'La potion des cawottes',
        description:
          "Pour son breuvage, Lilou réclame un œuf de Wabbit caché derrière un tableau de cawotte, une cawotte mûre poussant au centre de l'île, du jus de cawotte râpée de la fabrique et un Black Wabbit écrasé. Il faut le verser avant que les cawottes n'arrivent à maturité et que les Wabbits ne les mangent.",
      },
      {
        chapter: 'Île des Wabbits',
        title: 'Les Wabbits squelettes',
        description:
          "Un imprévu : les Wabbits squelettes ne mangent pas de cawotte, et la potion n'aura aucun effet sur eux. Lilou les croit victimes d'une malédiction qui les empêche de se réincarner pour expier leurs péchés, et envoie l'aventurier découvrir leur origine.",
      },
    ],
    quote: '« Bonne chance, et que la glande queue du dieu Lenald soit avec vous. »',
    chroniclerNote: 'Note en marge : j’ai mis une heure à comprendre qu’elle parlait de « remède » et non de « lemède ».',
    traits: ['Lenalde', 'Alchimiste', 'Obstinée'],
    relations: [
      { targetName: 'Wa Wabbit', label: 'Chef des Wabbits qui ont envahi son île', kind: 'enemy' },
      { targetName: 'Otomaï', label: 'L’un de ses assistants fabrique le remède', kind: 'ally' },
    ],
  },
  'npc-4197': {
    epithet: 'Porte-parole du Culte des Douze',
    faction: 'Culte des Douze',
    origin: 'Inglorium',
    summary:
      "La Voix des Douze parle au nom du Culte des Douze, depuis l'Inglorium. Elle appelle dieux et mortels à s'unir contre la Fratrie des Oubliés, qui cherche à détruire ce qu'ils ont bâti depuis des siècles, et contre son armée de Trépamorts.\n\nLa Fratrie lève une armée contre nature, au mépris des règles les plus sacrées, et envoie des assassins contre les représentants des Douze. La Voix des Douze charge alors son forgeron d'armer ceux qui oseront se dresser face à eux.",
    storyEntries: [
      {
        chapter: 'Inglorium',
        title: 'L’appel aux armes',
        description:
          "« Le temps est venu de nous rassembler. » Face à la menace des Trépamorts, la Voix des Douze recrute des volontaires et confie au plus prometteur des missions contre les assassins de la Fratrie.",
      },
    ],
    quote:
      '« La Fratrie des Oubliés cherche à détruire ce que les dieux et les mortels ont édifié depuis des siècles. Nous devons unir nos forces pour mettre fin à la menace des Trépamorts ! »',
    chroniclerNote: 'Note en marge : elle parle si fort qu’on l’entend sans doute jusque chez les Douze.',
    traits: ['Solennelle', 'Fervente', 'Porte-parole'],
    relations: [{ targetName: 'Fratrie des Oubliés', label: 'Ennemie du Culte des Douze', kind: 'enemy' }],
  },
  'npc-4370': {
    epithet: 'Gardien d’une relique de famille',
    origin: 'Astrub',
    summary:
      "Metag Robill est un vétéran d'Astrub qui ne trouve autour de lui que des faibles. Il détient une puissante relique familiale, transmise de père en fils de génération en génération. La tradition permet aussi de la confier à un puissant guerrier, mais Metag ne croit pas l'aventurier capable de réussir.\n\nIl lui impose une série d'épreuves, en fête chaque réussite, puis l'envoie au Maître des clefs pour la suite.",
    storyEntries: [
      {
        chapter: 'Astrub',
        title: 'Les épreuves de Metag',
        description:
          "« Tu as survécu à cette première épreuve et tu mérites à présent mon attention. » Après chaque victoire, Metag invite l'aventurier à se reposer et à fêter cela : rien ne dit que l'occasion se représentera lors des épreuves suivantes.",
      },
    ],
    quote: '« Le monde est peuplé de faibles. Y a-t-il un véritable guerrier quelque part ? »',
    chroniclerNote: 'Note en marge : il m’a regardé comme on regarde un Bouftou égaré. Je n’ai pas demandé à voir la relique.',
    traits: ['Vétéran', 'Exigeant', 'Fier de sa lignée'],
    relations: [{ targetName: 'Maître des clefs', label: 'Lui confie la suite des épreuves', kind: 'ally' }],
  },
  'npc-813': {
    epithet: 'Celui qui met à l’épreuve les héritiers de Metag',
    summary:
      "Quand Metag Robill lui envoie un aventurier à éprouver, le Maître des clefs lui confie « l'œuvre de toute sa vie » : une tâche longue, difficile et extrêmement dangereuse, qui peut prendre toute une vie.\n\nLe principe est simple. Il remet une clef. Il faut trouver la porte qu'elle ouvre, aller au fond de l'endroit découvert, affronter le maître des lieux et revenir le voir. Puis on recommence.",
    storyEntries: [
      {
        chapter: 'Amakna',
        title: 'Une clef, une porte',
        description:
          "« Sois bien attentif, je ne te le dirai qu'une fois. » Quand l'aventurier se décourage, le Maître des clefs lui rappelle que le miroitement de l'artefact de Metag doit le mener de l'avant.",
      },
    ],
    quote: '« Je comprends que c’est une tâche ardue, mais le miroitement de l’artefact de Metag doit te mener de l’avant. »',
    chroniclerNote: 'Note en marge : son trousseau tinte à chaque pas. On l’entend venir de loin.',
    traits: ['Patient', 'Exigeant', 'Infatigable'],
    relations: [{ targetName: 'Metag Robill', label: 'Lui envoie les guerriers à éprouver', kind: 'ally' }],
  },
  'npc-4896': {
    epithet: 'Savant des familiers, sur la piste du Bébémoth',
    summary:
      "Nafd est un savant passionné par les créatures. Plusieurs vies ne suffiraient pas, dit-il, à toutes les étudier. Des brutes l'ont enlevé parce qu'elles avaient eu vent de ses recherches sur le Bébémoth, un familier légendaire. Elles refusaient de croire qu'il ignorait où se cachait la bête et espéraient la capturer. En vérité, on a perdu sa trace depuis des siècles.\n\nLibéré par l'aventurier, Nafd lui propose de transmettre son savoir-faire, pour ne pas disparaître sans l'avoir légué à personne.",
    storyEntries: [
      {
        chapter: 'Enlèvement',
        title: 'Aux mains des brutes',
        description:
          "« Ces brutes sans cervelle m'ont enlevé et me retiennent prisonnier contre ma volonté. » Une fois délivré, Nafd n'en peut plus de leur haleine chargée d'alcool et donne rendez-vous chez lui.",
      },
      {
        chapter: 'Apprentissage',
        title: 'Un élève prometteur',
        description:
          "L'aventurier progresse bien plus vite que la plupart des gens, et Nafd comprend pourquoi certains le qualifient de héros. Il l'envoie dans la fournaise d'un volcan, puis affronter la glaciation éternelle.",
      },
    ],
    quote: '« Il existe tant de créatures fascinantes que plusieurs vies ne suffiraient pas à toutes les étudier. »',
    chroniclerNote: 'Note en marge : il m’a demandé si j’avais vu un Bébémoth. J’ai vu des Bworks, c’est déjà beaucoup.',
    traits: ['Savant', 'Passionné', 'Transmetteur'],
    relations: [],
  },
  'npc-2656': {
    epithet: 'Hibou gardien du Muséum du Xélorium',
    origin: 'Xélorium',
    summary:
      "La Gardienne du Muséum appartient aux Hiboux du Xélorium. À l'origine, raconte-t-elle, ils volaient dans l'éternuitée, l'immense obscurité entre les étoiles. Les plus curieux suivirent le sillage des dragons : certains se posèrent sur le Monde des Douze, d'autres dans l'Inglorium. Guidés par le Grand Oiseau du Temps, ils devinrent tout naturellement les gardiens du Xélorium.\n\nLe Muséum regroupe trésors et témoignages accumulés au fil du temps. Pour la Gardienne, le Jour Maudit n'est pas celui où les six Dofus disparurent, mais celui où les Hordémons envahirent le Xélorium. Le vol infini du Grand Oiseau du Temps efface les dégâts qu'ils causent aux collections, mais les démons recommencent, inévitablement.",
    storyEntries: [
      {
        chapter: 'Xélorium • Muséum',
        title: 'Le dévoreur de livres',
        description:
          "« Par le Grand Oiseau du Temps ! » La Gardienne vient d'expulser un Hordémon dévoreur de livres. Il a eu le temps d'arracher une page, qu'il faut récupérer avant qu'il soit trop tard. La magie du Xélorium finit par rendre au livre son intégrité, mais cela peut prendre un certain temps.",
      },
      {
        chapter: 'Xélorium',
        title: 'Les Hiboux de Harebourg',
        description:
          "Jacquemart Tocante de Harebourg était le plus grand chronomage de son temps, et de nombreux Hiboux travaillaient à ses côtés. Ils partirent vers des cieux plus cléments après la glaciation, et le Comte fabriqua les Sinistros pour les remplacer.",
      },
    ],
    quote:
      '« Les Douziens qualifient de « maudit » le jour où les six Dofus ont disparu. Pour ma part, le Jour Maudit est celui où les Hordémons ont envahi le Xélorium. »',
    chroniclerNote: 'Note en marge : elle m’a fixé sans cligner des yeux pendant toute ma visite. C’est un hibou, après tout.',
    traits: ['Hibou du Xélorium', 'Gardienne', 'Sévère'],
    relations: [
      { targetName: 'Doc Emiette Borgne', label: 'A déjà travaillé avec elle', kind: 'ally' },
      { targetName: 'Comte Harebourg', label: 'Chronomage que servaient les Hiboux', kind: 'mystery' },
      { targetName: 'Xélor', label: 'Dieu du Xélorium', kind: 'ally' },
    ],
  },
  'npc-6366': {
    epithet: 'Cuisinier de la milice de Bonta',
    faction: 'Milice de Bonta',
    origin: 'Bonta',
    summary:
      "Rei Nisuc règne sur les cuisines de la milice de Bonta et ne supporte pas qu'on y entre les mains sales. Pour ses festins, il envoie les aventuriers chercher des ingrédients improbables : cervelle de tortue de l'île de Moon, à cuisiner dans les cinq minutes, boules de Trukikol, viande avariée, ou encore 250 pods de pommes de terre à éplucher.\n\nLes membres du Grand Conseil raffolent de ses entrées, et l'intendant de ses dés de cervelle en gelée. C'est Amayiro qui lui envoie de l'aide quand il est débordé.",
    storyEntries: [
      {
        chapter: 'Bonta • Milice',
        title: 'Leçon de cuisine',
        description:
          "Sur les conseils d'Amayiro, l'aventurier part pour la jungle de Moon chercher des boules de Trukikol, puis une cervelle de tortue à rapporter avant qu'elle ne pourrisse. Sinon : « elle est bonne à jeter aux ordures, et tu ne vas pas tarder à la suivre ».",
      },
    ],
    quote: '« Bas les pâtes de ma cuisine ! Va te laver les mains avant de toucher quoi que ce soit. »',
    chroniclerNote: 'Note en marge : j’ai épluché trois patates. Il m’a dit que je les avais coupées au sabre.',
    traits: ['Cuisinier', 'Exigeant', 'Soupe au lait'],
    relations: [
      { targetName: 'Amayiro', label: 'Lui envoie des aides en cuisine', kind: 'ally' },
      { targetName: 'Bonta, la Cité Lumineuse', label: 'Cité dont il nourrit la milice', kind: 'ally' },
    ],
  },
  'npc-277': {
    epithet: 'Bijoutier enutrof de Brâkmar',
    origin: 'Brâkmar',
    summary:
      "Milone Corichel est un Enutrof de Brâkmar qui ne jure que par l'argent : avec lui, on peut tout acheter, pouvoir comme amis. Gare à qui songerait à le voler.\n\nBijoutier, il travaille pour Oto Mustam, le chef de la milice brâkmarienne. On lui a commandé un bijou destiné à corrompre un Bontarien, à remettre lors d'un rendez-vous à la Tour de Bonta. Il refuse en revanche de travailler la Corruptite, une pierre trop instable qui se désagrège au contact de l'air.",
    storyEntries: [
      {
        chapter: 'Brâkmar',
        title: 'Les cambrioleurs',
        description:
          "Prévenu par un message d'Oto que des voleurs vont s'introduire chez lui, Milone voit l'aventurier les repousser. Le bijou qu'il portait était de toute façon un faux, mais un voleur a laissé tomber un papier : il va falloir faire du ménage dans la milice.",
      },
      {
        chapter: 'Brâkmar',
        title: 'Un Bontarien à Brâkmar',
        description:
          "Face à un espion bontarien, Milone préfère monnayer l'information plutôt qu'appeler la garde : un protégé d'Oto Mustam a trouvé quelqu'un à corrompre à Bonta, et c'est lui qui fabrique le bijou du marché.",
      },
    ],
    quote: '« Qu’est-ce que tu veux, fiston ? J’ai tout ce que tu désires ici : l’argent, l’argent et l’argent ! »',
    chroniclerNote: 'Note en marge : il a compté mes kamas du regard avant même que je dise bonjour.',
    traits: ['Enutrof', 'Bijoutier', 'Vénal'],
    relations: [
      { targetName: 'Oto Mustam', label: 'Chef de la milice pour qui il travaille', kind: 'ally' },
      { targetName: 'Kaffra Kyper', label: 'Il se souvient de sa mère', kind: 'mystery' },
    ],
  },
  'npc-4211': {
    epithet: 'Alchimiste qui veut tenir la mort en échec',
    summary:
      "Zrid Rahys est un alchimiste pour qui la vieillesse n'est qu'une « erreur de conception dans le cycle de la vie ». Il étudie les Trépamorts, preuve vivante que la mort peut être tenue en échec, même si leur condition est loin d'être parfaite : à quoi bon être immortel sans en avoir conscience ?\n\nIl paie grassement des manutentionnaires pour prélever des cellules organiques sur la tour, au milieu des Submergés, et attend de ses succès la notoriété qui lui ouvrira de nouveaux fonds.",
    storyEntries: [
      {
        chapter: 'Épaves silencieuses',
        title: 'L’âme de Clarisse',
        description:
          "Ému par l'histoire de Talmon, Zrid accepte d'aider sa bien-aimée Clarisse, dont l'âme est prisonnière d'un corps d'emprunt. Il freine la transformation, absorbe les âmes des fantômes des épaves dans une perle née du feu blanc et tente de lui rendre son corps d'origine.",
      },
      {
        chapter: 'Épaves silencieuses',
        title: 'Un échec instructif',
        description:
          "L'expérience tourne mal : Zrid reconnaît avoir sous-estimé le lien entre le feu noir et le feu blanc, ainsi que la magie qui émane de la tour. « Les imperfections sont difficiles à corriger et les échecs courants. »",
      },
    ],
    quote: '« La vieillesse n’est qu’une étape superflue, une erreur de conception dans le cycle de la vie. »',
    chroniclerNote: 'Note en marge : il m’a demandé mon âge, puis a noté quelque chose dans son carnet. Je n’ai pas aimé ça.',
    traits: ['Alchimiste', 'Ambitieux', 'Curieux'],
    relations: [],
  },
  'npc-62': {
    epithet: 'Forgeron d’Amakna, pourfendeur de monstres',
    faction: 'Forgerons',
    origin: 'Amakna',
    summary:
      "« Je suis Graham Finame, tout le monde me connaît ici. » Forgeron d'Amakna, il vend tout le nécessaire au métier et rappelle qu'il faut beaucoup de pratique, des métaux, des essences de bois et parfois des pierres précieuses ou des métaux rares pour forger les meilleures armes.\n\nIl a ses principes : ses armes servent à pourfendre les monstres et ses armures à s'en protéger, jamais à ce que des hommes s'étripent entre eux. Il connaît aussi l'histoire des Chus, une branche dissidente des Falistos qui forgeait des lames destinées à semer le chaos.",
    storyEntries: [
      {
        chapter: 'Amakna',
        title: 'Le slip du Captain Chafer',
        description:
          "Avant de forger les épées de l'aventurier, Graham réclame un service : un slip neuf, et qui ait de la classe, pour la Fête du Slip du Captain Chafer. C'est Alit Elfminate, le célèbre tailleur d'Astrub, qui le lui confectionne. « Il est beau… et extensible de surcroît. »",
      },
      {
        chapter: 'Amakna',
        title: 'Les Chus',
        description:
          "Les Chus étaient des Falistos en désaccord sur la manière d'apporter le chaos. Excellents forgerons, ils fabriquaient des marteaux pour forger des lames de désolation. Graham ignore ce que sont devenues leurs armes : sans doute détruites lors de leur bannissement sous terre.",
      },
    ],
    quote: '« Je suis Graham Finame, tout le monde me connaît ici, et les monstres qui ont connu le tranchant de mes lames sont tous morts. »',
    chroniclerNote: 'Note en marge : il refuse de forger pour les guerres entre hommes. Un forgeron à principes, ça existe donc.',
    traits: ['Forgeron', 'Fier', 'À principes'],
    relations: [],
  },
  'npc-241': {
    epithet: 'Propriétaire de la bijouterie Bagdoré',
    faction: 'Bijouterie Bagdoré',
    origin: 'Bonta',
    summary:
      "Marge Gondersun tient à Bonta la bijouterie Bagdoré, qu'elle a reprise de sa mère. Elle rend volontiers service à Amayiro, pourvu qu'on la prévienne un jour à l'avance pour fermer boutique.\n\nAvant cela, elle a travaillé trois ans comme fille au pair chez Xephirès, à ses débuts dans les affaires. Elle y a surpris des discussions sur des affaires pas très claires et vu passer des gens louches. En quelques mois, les soucis d'argent de Xephirès se sont envolés, et il s'est acheté une place confortable dans la société bontarienne.",
    storyEntries: [
      {
        chapter: 'Bonta',
        title: 'Les confidences de Marge',
        description:
          "D'abord méfiante, Marge finit par se confier à l'aventurier enquêtant sur Xephirès. Il affectionne les métaux précieux, les diamants et les rubis, mais a surtout un faible pour les objets exotiques. Il passe encore de temps en temps lui commander un bijou.",
      },
      {
        chapter: 'Bonta',
        title: 'La lettre du Xélor',
        description:
          "Quand l'aventurier vient chercher un bijou pour Amayiro, Marge lui remet aussi une lettre qu'un Xélor vient de déposer à l'intention du prochain client.",
      },
    ],
    quote: '« Bonjour, je suis la propriétaire de la bijouterie Bagdoré, que puis-je faire pour vous ? »',
    chroniclerNote: 'Note en marge : 1000 kamas pour réparer un collier. À ce prix-là, je garde le mien cassé.',
    traits: ['Bijoutière', 'Prudente', 'Bien informée'],
    relations: [{ targetName: 'Amayiro', label: 'Elle lui rend service', kind: 'ally' }],
  },
  'npc-3109': {
    epithet: 'Savant d’Ecaflipus, mort et vivant à la fois',
    faction: 'Ordre des Voyageurs Dimensionnels',
    origin: 'Ecaflipus',
    summary:
      "Le Professeur Groschinder se livre à une expérience de pensée. Son chacha ayant refusé d'entrer dans la boîte, il a tenté le test sur lui-même. Résultat : il est probablement un peu mort et un peu vivant à la fois. « C'est déstabilisant au début, mais on finit par s'y faire. »\n\nIl étudie la felithropie, qui mêle réactions physiques et magiques et serait bien plus qu'une simple malédiction. Il lutte aussi contre les ecaflipuces, avec des assistants gobelins aux « fonctions cognitives laissant à désirer ».",
    storyEntries: [
      {
        chapter: 'Ecaflipus',
        title: 'La guerre des puces',
        description:
          "Boucliers en laine de bouftou, robot « pousse-puce », etork produit en grandes quantités : Groschinder multiplie les prototypes contre les ecaflipuces. Quand l'un d'eux est réduit en miettes, il soupçonne un défaut de programme, voire un suicide de son intelligence artificielle.",
      },
      {
        chapter: 'Ecaflipus',
        title: 'L’agent Zym',
        description:
          "Le bouclier a bien résisté à la confrontation, contrairement à l'agent Zym. Groschinder s'en réjouit à voix haute, avant de se reprendre : « quelle tragédie ».",
      },
    ],
    quote: '« Suis-je mort ou vivant ? Probablement un peu des deux à la fois… C’est déstabilisant au début, mais on finit par s’y faire. »',
    chroniclerNote: 'Note en marge : je lui ai demandé s’il était là. Il m’a répondu « oui et non ».',
    traits: ['Savant', 'Distrait', 'Expérimentateur'],
    relations: [],
  },
  'npc-2880': {
    epithet: 'Chef de la Milice Céleste d’Incarnam',
    faction: 'Milice des Kerubims',
    origin: 'Incarnam',
    summary:
      "Le capitaine des Kerubims commande la Milice Céleste d'Incarnam, dont les soldats veillent sur la sécurité des habitants de l'île. Il a succédé à Kardorim, victime de la malédiction des Chafers. Les Kerubims doivent leur nom aux exploits du demi-dieu Kerubim Crépin.\n\nIl recrute les aventuriers débutants comme suppléants et les envoie pousser à la réincarnation les esprits qui traînent sur l'île, tofus chimériques ou bouftous nuageux. Sans cela, Incarnam serait envahie de fantômes mélancoliques.",
    storyEntries: [
      {
        chapter: 'Incarnam',
        title: 'Le service chez les Kerubims',
        description:
          "Gloots trop enthousiastes, à l'origine de cas de noyade, ou chapardams qui tourmentent les feux spirituels de la forêt : le capitaine confie à ses recrues des missions de plus en plus rudes avant qu'elles ne partent mener leur propre quête.",
      },
    ],
    quote: '« La gloire ne nous intéresse pas : nous vivons pour protéger les habitants d’Incarnam. »',
    chroniclerNote: 'Note en marge : « Garde à vous ! » J’ai sursauté et renversé mon encrier.',
    traits: ['Militaire', 'Modeste', 'Protecteur'],
    relations: [
      { targetName: 'Kardorim', label: 'Prédécesseur, victime de la malédiction des Chafers', kind: 'mystery' },
      { targetName: 'Kerubim Crépin', label: 'Demi-dieu qui donne son nom à la milice', kind: 'ally' },
    ],
  },
  'npc-3046': {
    epithet: 'Forgemage huppermage de l’île de Rok',
    faction: 'Temple Huppermage',
    origin: 'Île de Rok',
    summary:
      "Maha Shoja tient l'atelier de forgemagie de l'île de Rok. Elle affirme que ce sont les Huppermages, et non Hel Munster, qui ont inventé la forgemagie. Si la plupart des Huppermages tirent des runes élémentaires des effets magiques bruts, elle s'en sert pour créer de puissants objets.\n\nAprès un si long isolement de son peuple, elle ne se lasse pas de voir de nouvelles têtes. Au nom de l'équilibre, elle aide tous ceux qui le lui demandent, y compris un Brâkmarien venu la voir quelques semaines avant l'aventurier.",
    storyEntries: [
      {
        chapter: 'Île de Rok',
        title: 'Les recherches de Nileza',
        description:
          "N'ayant pas l'expérience de Rob Mirbelec, Maha a besoin des anciennes recherches de l'alchimiste Nileza. Celui-ci a séjourné un temps sur l'îlot Estitch avant d'embarquer pour Frigost.",
      },
    ],
    quote: '« Nous avons été isolés si longtemps que je ne suis pas prête de me lasser de voir régulièrement de nouvelles têtes. »',
    chroniclerNote: 'Note en marge : elle m’a fait remarquer que mes vêtements n’étaient pas enchantés. J’ai pris ça comme un compliment.',
    traits: ['Huppermage', 'Forgemage', 'Équitable'],
    relations: [{ targetName: 'Huppermages', label: 'Son peuple', kind: 'ally' }],
  },
  'npc-6365': {
    epithet: 'Mage de Bonta, éternel second du concours d’alchimie',
    faction: 'Bonta',
    origin: 'Bonta',
    summary:
      "Merlan l'Enchaîneur est un mage de Bonta, compté parmi les plus grands du Monde des Douze, et capable de parler aux animaux. Depuis l'atelier des alchimistes, il tente de mettre au point une potion d'invincibilité. Il n'avance guère, tant on le sollicite sans arrêt : « Merlan fais-moi ceci, Merlan j'ai mal aux dents. »\n\nAmayiro et le conseil de Bonta estiment beaucoup ses travaux. Sa grande rancœur : le concours annuel d'alchimie, toujours remporté par le Mage Ax.",
    storyEntries: [
      {
        chapter: 'Bonta',
        title: 'La dernière fois, promis',
        description:
          "Merlan jure qu'il ne fait plus rien pour personne, puis cède devant un air triste. Sort de Transgénèse, potion de sésanabolisant, champignons à brûler dans l'antre du Koulosse : il aide, en râlant, et laisse souvent l'aventurier finir le travail.",
      },
    ],
    quote: '« Le concours annuel d’alchimie est à chaque fois remporté par le Mage Ax. Il faut que ça change ! »',
    chroniclerNote: 'Note en marge : je n’ai rien osé lui demander. Il avait l’air d’avoir déjà trop de clients.',
    traits: ['Mage', 'Bourru', 'Rancunier'],
    relations: [
      { targetName: 'Mage Ax', label: 'Rival qui gagne toujours le concours', kind: 'rival' },
      { targetName: 'Amayiro', label: 'Estime ses travaux', kind: 'ally' },
      { targetName: 'Ougah', label: 'Détient l’ougahstrique', kind: 'mystery' },
    ],
  },
  'npc-42': {
    epithet: 'Maître du temple Osamodas, amateur de fouet',
    faction: 'Temple Osamodas',
    origin: 'Amakna',
    summary:
      "Zeurg est une petite créature bleue, cornue, ailée et à la queue fourchue, maître du temple Osamodas. Il adore les coups de fouet, au point de passer ses nuits à fouetter ses propres ailes. Il a instauré au temple un rituel douloureux : s'asseoir sur une pointe osseuse de Grasmera jusqu'à la faire disparaître. Les cris des disciples ont longtemps nourri de terribles légendes.\n\nIl se sent des affinités avec les Brâkmariens. Son disciple Abrazelon Sixgriffe accueille à Astrub les Osamodas fraîchement descendus d'Incarnam.",
    storyEntries: [
      {
        chapter: 'Temple Osamodas',
        title: 'Un nouveau knout',
        description:
          "Zeurg frémit d'impatience devant le knout neuf que lui apporte l'aventurier. Mais le frapper reste « un privilège qu'il faut mériter », réservé à qui a une queue fourchue et des cornes.",
      },
      {
        chapter: 'Temple Osamodas',
        title: 'Les psychines',
        description:
          "Interrogé sur les psychines, Zeurg renvoie vers Pouere Fettard, expert en dragonologie établi au village des éleveurs, qui lui en a parlé lors d'une orgie et lui doit encore dix coups de fouet.",
      },
    ],
    quote: '« Ah je souffre, que c’est délectable, huhu, mes ailes me font mal, j’ai passé la nuit à les fouetter brrrr… »',
    chroniclerNote: 'Note en marge : il m’a proposé un coup de fouet en guise de bonjour. J’ai décliné poliment.',
    traits: ['Osamodas', 'Maître de temple', 'Masochiste'],
    relations: [{ targetName: 'Osamodas', label: 'Dieu de son temple', kind: 'ally' }],
  },
  'npc-365': {
    epithet: 'Forgeron de Brâkmar au service d’Oto Mustam',
    faction: 'Brâkmar',
    origin: 'Brâkmar',
    summary:
      "Mulic Bere se vante de forger les armes les plus puissantes du Monde des Douze, mais tout a un prix. À Brâkmar, il travaille pour Oto Mustam, le chef de la milice, et c'est à lui que revient la tâche de forger son épée maléfique.\n\nPour cela, il lui faut du fer, un Esprit de Lave, un marteau hors du commun, les trois Maîtres d'Ordre de la cité et les talents de forgemage de Sotsiah Peh. Tous se retrouvent dans sa forge, accessible par un levier.",
    storyEntries: [
      {
        chapter: 'Brâkmar',
        title: 'L’épée maléfique d’Oto Mustam',
        description:
          "« Avec ce que tu m'apportes, je vais forger l'une des armes les plus puissantes du Monde des Douze. » Mulic doute qu'un marteau classique suffise et renvoie l'aventurier vers son chef, qui détient les documents sur l'épée.",
      },
    ],
    quote: '« Je suis capable de forger les plus puissantes des armes. Rien ne leur résiste. Mais tout a un prix, héhé. »',
    chroniclerNote: 'Note en marge : il m’a demandé si j’étais en vacances. J’avais juste pris un peu de retard.',
    traits: ['Forgeron', 'Vénal', 'Talentueux'],
    relations: [{ targetName: 'Oto Mustam', label: 'Chef de la milice pour qui il forge l’épée maléfique', kind: 'ally' }],
  },
  'npc-201': {
    epithet: 'Gentil sorcier de Bonta',
    faction: 'Milice de Bonta',
    origin: 'Bonta',
    summary:
      "Larry Poller est un sorcier féca de Bonta, accompagné d'une chouette blanche. Il veut rendre leur bonne image aux sorciers : la plupart n'ont pas le côté mauvais que leur prête la réputation, assure-t-il.\n\nAu service de la milice de Bonta, il garde à l'abri des Brâkmariens les documents qu'Amayiro lui confie, et vend du matériel d'alchimie au pied de la Tour des Ordres.",
    storyEntries: [
      {
        chapter: 'Bonta',
        title: 'De sombres présages',
        description:
          "Inquiet de sombres présages, Larry convoque l'aventurier pour les faire interpréter. Il aurait bien demandé à Paro Cabanne, mais ils se sont brouillés récemment.",
      },
    ],
    quote: '« N’ayez pas peur surtout, je ne suis pas méchant. Je suis un gentil sorcier. »',
    chroniclerNote: 'Note en marge : sa chouette m’a fixé tout le long de la conversation. Je crois qu’elle me jugeait.',
    traits: ['Féca', 'Sorcier', 'Bienveillant'],
    relations: [
      { targetName: 'Amayiro', label: 'Il garde ses documents', kind: 'ally' },
      { targetName: 'Bonta, la Cité Lumineuse', label: 'Cité qu’il sert', kind: 'ally' },
    ],
  },
  'npc-2646': {
    epithet: 'Caporale de l’avant-poste du Xélorium',
    faction: 'Ordre des Voyageurs Dimensionnels',
    origin: 'Xélorium',
    summary:
      "La Caporale Tarte, une Kael des Voyageurs Dimensionnels, tient l'avant-poste du Xélorium en l'absence du Sergent Zetroc. Entre l'afflux massif d'aventuriers et les Hordémons tout proches, elle exige de la discipline : « un seul pet de travers et je te colle de corvée de patates ».\n\nElle relaie les missions du Doc Emiette Borgne. Les savants de l'avant-poste ont découvert que l'orichor du Xélorium est altéré par un long séjour dans le flux temporel, et certains prélèvements révèlent des propriétés particulières.",
    storyEntries: [
      {
        chapter: 'Xélorium • Avant-poste',
        title: 'Les stabilisateurs spatio-temporels',
        description:
          "Le déploiement des stabilisateurs a mal tourné : plusieurs agents ont été projetés à d'autres époques, d'autres sont restés figés dans le temps. La Caporale compte sur le Doc pour les rapatrier dans le présent.",
      },
    ],
    quote: '« Un seul pet de travers et je te colle de corvée de patates. »',
    chroniclerNote: 'Note en marge : j’ai salué trop mollement. Une heure d’épluchage.',
    traits: ['Kael', 'Autoritaire', 'Disciplinée'],
    relations: [
      { targetName: 'Doc Emiette Borgne', label: 'Savant de l’avant-poste', kind: 'ally' },
      { targetName: 'Ordre des Voyageurs Dimensionnels', label: 'Son ordre', kind: 'ally' },
    ],
  },
  'npc-256': {
    epithet: 'Le plus célèbre forgeur de lames de Bonta',
    faction: 'Bonta',
    origin: 'Bonta',
    summary:
      "Kosuke Ichazum se présente comme « Kosuke le forgeur de lames », le plus célèbre de Bonta. Il ne décolère pas : c'est Latem Sa, un jeune Osamodas incapable de dresser un Tofu, qui a obtenu l'exclusivité de l'équipement de la milice, uniquement parce que son père est en affaires avec l'intendant. Kosuke n'a pas voulu de lui dans sa forge, et Latem Sa est apprenti à Astrub.\n\nPour lui, il n'y a guère que Hanniboul Smisse qui vaille la peine. Ils ont travaillé ensemble pour la milice de Bonta, avant que celui-ci ne déserte.",
    storyEntries: [
      {
        chapter: 'Bonta',
        title: 'Une lame d’Ecaflip',
        description:
          "Traces de griffes et poils sur la poignée et le pommeau : Kosuke reconnaît une épée maniée par un Ecaflip, mais renvoie l'aventurier vers les guerriers de ce dieu. Il est expert en lames, pas en Ecaflips.",
      },
    ],
    quote: '« Encore une fois, le copinage est passé avant les compétences et nous voyons le résultat. »',
    chroniclerNote: 'Note en marge : je lui ai demandé pour qui il travaillait. « Ne sommes-nous pas à Bonta ? » Question stupide, en effet.',
    traits: ['Forgeur de lames', 'Fier', 'Amer'],
    relations: [{ targetName: 'Bonta, la Cité Lumineuse', label: 'Cité qu’il sert', kind: 'ally' }],
  },
  'npc-3253': {
    epithet: 'Steamer de la baie de Sufokia, marchande d’équipement de plongée',
    faction: 'Sufokia',
    origin: 'Baie de Sufokia',
    summary:
      "Pinke Tada est une Steamer de la baie de Sufokia. Elle troque des perles des profondeurs, monnaie très prisée des fondateurs de Sufokia, ou de l'ambre des profondeurs contre des ressources et des pièces détachées utiles à l'exploration sous-marine.\n\nUn scaphandre ne suffit pas pour certaines régions, rappelle-t-elle : il faut un sceau des fondateurs, un volant hydraulique, un accélérateur de propulsion, un lest anti-tourbillon, un attrape-peur et une statuette de Snedon. L'attrape-peur, fabriqué par les sculpteurs, capture cauchemars et phobies : sans lui, impossible d'explorer les profondeurs de R'lyugluglu.",
    storyEntries: [
      {
        chapter: 'Baie de Sufokia',
        title: 'Vers la faille',
        description:
          "Stim Power a mis au point une technomagie permettant une descente individuelle dans la faille. Ses recherches l'ont mené dans la base abyssale de Merkator, et Pinke met l'aventurier en garde : les Mercemers ne sont pas des tendres.",
      },
      {
        chapter: 'Baie de Sufokia',
        title: 'Écailles de Léviathon',
        description:
          "Seuls les plus anciens Léviathons portaient de telles écailles. Ces créatures gigantesques ne sont plus une menace depuis qu'elles se sont entretuées, ce qui rend leurs écailles plus rares encore.",
      },
    ],
    quote: '« Les perles des profondeurs sont une monnaie d’échange très prisée des fondateurs de Sufokia. »',
    chroniclerNote: 'Note en marge : elle m’a vendu un attrape-peur. Je dors beaucoup mieux depuis.',
    traits: ['Steamer', 'Marchande', 'Prévoyante'],
    relations: [{ targetName: 'Merkator', label: 'Seigneur de la base abyssale', kind: 'mystery' }],
  },
  'npc-1574': {
    epithet: 'Gobelin imprimeur d’Astrub',
    faction: 'Astrub',
    origin: 'Astrub',
    summary:
      "Prim est un gobelin d'Astrub qui, contrairement à ses congénères, sait lire et parler correctement. Son cousin Cortek lui a donné le goût de la lecture : grimoires, parchemins, codex, enluminures. C'est ce qui l'a fait devenir imprimeur. Rien ne lui donne plus de cœur à l'ouvrage que le parfum des livres anciens.\n\nC'est son imprimerie qui a imprimé la prophétie wabbit, et il a déjà imprimé des grimoires pour le Mage Ax.",
    storyEntries: [
      {
        chapter: 'Astrub',
        title: 'Les pages ensorcelées',
        description:
          "Un livre sorti de ses presses s'avère défectueux. « Mille chiures de Mosquito ! Je suis un honnête artisan ! » Une poudre préparée avec l'aventurier répare l'ouvrage acheté à Virgil et sauve sa réputation. Prim n'aura pas à craindre qu'Herdegrize lui jette un sort en représailles.",
      },
    ],
    quote: '« Nous ne sommes pas tous analphabètes ! Mon cousin Cortek m’a donné le goût de la lecture. »',
    chroniclerNote: 'Note en marge : il m’a raconté qu’enfant, il chassait les insectes pour faire de la tarte aux moskitos. Je n’ai pas demandé la recette.',
    traits: ['Gobelin', 'Imprimeur', 'Bibliophile'],
    relations: [{ targetName: 'Mage Ax', label: 'Client pour qui il a imprimé des grimoires', kind: 'ally' }],
  },
  'npc-127': {
    epithet: 'Hibou bibliothécaire du village d’Amakna',
    faction: "Bibliothèque d'Amakna",
    origin: "Village d'Amakna",
    summary:
      "Harry Stote est un hibou, spécialiste de l'histoire d'Amakna et bibliothécaire du village. Il ne tolère aucun bruit dans sa bibliothèque : on lui parle en chuchotant, ou pas du tout. Son nom fait écho à celui du philosophe Aristote.\n\nIl ne sort jamais de sa bibliothèque, mais sa mémoire est sans faille. Il connaît l'histoire des origines de la corne magique dont on parle à Sufokia, et reconnaît dans le nom d'Astirite un nom très ancien, antérieur à l'Horloge de Xélor.",
    storyEntries: [
      {
        chapter: "Village d'Amakna",
        title: 'La larve dorée',
        description:
          "Selon la légende, une larve dorée n'est qu'un bébé. Harry presse l'aventurier de la ramener à ses parents avant qu'ils ne viennent la chercher eux-mêmes.",
      },
    ],
    quote: '« Chut. Silence. C’est une bibliothèque ici. Si vous avez besoin d’un livre, venez me demander. Mais pas un mot ! »',
    chroniclerNote: 'Note en marge : j’ai éternué. Il m’a regardé comme si j’avais incendié la réserve.',
    traits: ['Hibou', 'Érudit', 'Silencieux'],
    relations: [],
  },
  'npc-2348': {
    epithet: 'Archiviste des trésors, épouse de Dhain',
    faction: 'Chasse aux trésors',
    summary:
      "Tatine a épousé Dhain il y a de nombreuses années. Enutrof leur a confié l'organisation de la chasse aux trésors, et son rôle à elle est de répertorier tous les trésors connus. Elle étudie mythes et légendes pour en savoir plus sur les objets cachés au fil des siècles : pour elle, les chasseurs de trésors sont les archéologues du Monde des Douze.\n\nCertains objets restent hors de portée : sacrés, les simples mortels n'ont pas le droit de les convoiter. Elle correspond avec son ami Vardo, un Steamer qui cherche depuis des années à percer les secrets de la baie de Sufokia.",
    storyEntries: [
      {
        chapter: 'Chasse aux trésors',
        title: 'Le trésor de Totankama',
        description:
          "Tatine confie une tablette gravée qui mène au légendaire trésor de Totankama. Les anciens écrits parlent d'un masque maudit, gardé par une créature redoutable. Il faut d'abord réunir les cinq Pierres Sacrées d'Araknas.",
      },
      {
        chapter: 'Bonta',
        title: 'Les latrines de Bonta',
        description:
          "Si elle mettait la main sur la relique Xélor qui permet de voyager dans le temps, Tatine empêcherait Dhain de boucher les latrines publiques de Bonta. La montée des eaux qui s'ensuivit sinistra le quartier des pêcheurs pendant un mois.",
      },
    ],
    quote: '« T’es-tu déjà dit que tous les trésors avaient une histoire ? »',
    chroniclerNote: 'Note en marge : elle m’a parlé de Dhain avec tendresse, puis des latrines avec beaucoup moins de tendresse.',
    traits: ['Archiviste', 'Érudite', 'Dévote d’Enutrof'],
    relations: [{ targetName: 'Enutrof', label: 'Dieu qui lui a confié la chasse aux trésors', kind: 'ally' }],
  },
  'npc-4344': {
    epithet: 'Alchimiste eniripsa d’Astrub, toujours à court de philtres',
    faction: 'Astrub',
    origin: 'Astrub',
    summary:
      "Nibé Lulle est un alchimiste eniripsa qui travaille à l'atelier des alchimistes d'Astrub. Très sollicité, il est toujours à court de stock et demande souvent à ses clients d'apporter eux-mêmes les ingrédients.\n\nIl travaille aussi pour le conseil de la cité. En analysant des échantillons, il découvre une contamination par une moisissure d'origine minérale. Elle survient comme par hasard quelques jours après le refus du conseil de subventionner l'exploitation de la carrière habitée par les Sidoas.",
    storyEntries: [
      {
        chapter: 'Astrub',
        title: 'Le vermifuge',
        description:
          "Débordé par les travaux en cours, Nibé met au point un vermifuge si délicat qu'un degré de trop ou un ingrédient ajouté trop tard oblige à tout recommencer. Le premier essai est « loin d'être au point ».",
      },
    ],
    quote: '« Je suis un peu à court de philtres ces temps-ci, beaucoup de gens m’en demandent… ahem ! »',
    chroniclerNote: 'Note en marge : il m’a demandé 500 kamas « pour les composants ». Il paraît que les kamas en font partie.',
    traits: ['Eniripsa', 'Alchimiste', 'Débordé'],
    relations: [],
  },
  'npc-2344': {
    epithet: 'Agent de terrain, ennemi juré des gadgets du major Qiu',
    faction: 'Ordre des Voyageurs Dimensionnels',
    summary:
      "Zap Gobdon est un agent qui jure « par les fesses de la Bworkette » chaque fois qu'un gadget du major Qiu le lâche. Le transmogrificateur eidolonique triphasé n'est à ses yeux que de la crotte de trool, et le voile de camouflage l'a laissé figé sur place pendant ses relevés pour Megisthe.\n\nAncien compagnon de l'aventurier en Enutrosor, il le retrouve à Srambad. Avec Belle, ils s'aventurent dans l'impasse des Comploteurs puis jusqu'à une raffinerie gardée par les Enutrofors.",
    storyEntries: [
      {
        chapter: 'Srambad',
        title: 'Entre collègues',
        description:
          "Zap arrive juste à temps pour épargner à l'aventurier une bande de petites frappes : il lui rend la pareille pour son aide en Enutrosor. Le coffre qu'ils forcent ensemble ne contient qu'une vieille culotte à pois rouges.",
      },
      {
        chapter: 'Srambad',
        title: 'La raffinerie',
        description:
          "Repérés, ils voient débarquer le service de sécurité de la raffinerie. Zap et Belle retiennent les Enutrofors pendant que l'aventurier file.",
      },
    ],
    quote: '« Par les fesses de la Bworkette ! Le major m’a encore refilé de la camelote… »',
    chroniclerNote: 'Note en marge : il m’a montré un gadget du major Qiu. Je me suis éloigné, par prudence.',
    traits: ['Agent de terrain', 'Râleur', 'Loyal'],
    relations: [
      { targetName: 'Major Qiu', label: 'Inventrice des gadgets qu’il maudit', kind: 'mystery' },
      { targetName: 'Ordre des Voyageurs Dimensionnels', label: 'Son ordre', kind: 'ally' },
    ],
  },
  'npc-2218': {
    epithet: 'Apprentie de Surivitna sur l’île de Pandala',
    faction: 'Pandala',
    origin: 'Île de Pandala',
    summary:
      "Toungousa est une Pandawa, apprentie du chaman Surivitna. Pour la dernière étape de sa formation, elle doit vaincre une âme tourmentée, celle du voleur d'âmes Tonam Etamwa. Les esprits de Pandala sont partout, dit-elle, mais seuls les initiés peuvent les voir.\n\nSon premier rituel échoue : elle n'était pas prête et a encore beaucoup à apprendre avant d'être digne de son maître. Elle progresse ensuite, en partie grâce à l'aventurier, qui lui a montré ses limites.",
    storyEntries: [
      {
        chapter: 'Pandala',
        title: 'Le Iop aux cheveux de feu',
        description:
          "À la lisière de la forêt, Toungousa a vu un Iop aux cheveux de feu s'avancer vers la côte et regarder vers Grobe en chuchotant avec un esprit, avant d'éclater de rire. S'il l'avait vue, dit-elle, il l'aurait réduite en cendres.",
      },
      {
        chapter: 'Quête du Dofus Ocre',
        title: 'L’âme de Terrakourial',
        description:
          "En touchant un crâne, Toungousa sent l'âme de Terrakourial, à la fois proche et lointaine. Le dragon est toujours de ce monde, car une partie de lui s'est réfugiée dans le Dofus Ocre.",
      },
    ],
    quote: '« Le monde des esprits est aussi réel que le nôtre… voire même davantage, car il s’affranchit des frontières illusoires entre la vie et la mort. »',
    chroniclerNote: 'Note en marge : elle m’a fait respirer des herbes brûlées « pour ouvrir mon esprit ». J’ai surtout ouvert la fenêtre.',
    traits: ['Pandawa', 'Chamane', 'Persévérante'],
    relations: [
      { targetName: 'Surivitna', label: 'Son maître chaman', kind: 'ally' },
      { targetName: 'Dark Vlad', label: 'Le Iop aux cheveux de feu tourné vers Grobe', kind: 'enemy' },
      { targetName: 'Terrakourial', label: 'Dragon dont elle sent l’âme', kind: 'mystery' },
      { targetName: 'Dofus Ocre', label: 'Refuge d’une part de Terrakourial', kind: 'mystery' },
    ],
  },
  'npc-383': {
    epithet: 'Pilote des transporteurs brigandins',
    faction: 'Brigandins',
    summary:
      "Girle Pylote adore voyager, au point de proposer un transport gratuit à tous les amis et membres de son village. Pour elle, les Brigandins ne sont pas seulement les rois de la bricole : ce sont aussi les maîtres des airs, et leurs transporteurs atteignent des lieux inaccessibles.\n\nElle ne jure que par les engins mécaniques, au grand dam de Brik Enbroc, qui fabriquait des potions pour aller plus vite qu'une rafale. Pendant la quête du Dofus Turquoise, c'est elle qui conduit l'aventurier jusqu'au sanctuaire d'Aguabrial.",
    storyEntries: [
      {
        chapter: 'Quête du Dofus Turquoise',
        title: 'Cap sur l’île mystérieuse',
        description:
          "Tant que les vents sont favorables, Girle emmène l'aventurier sur un « rocher de malheur » en priant pour éviter la tempête. Pour Saharach, ancien point d'eau aujourd'hui à sec, elle ne peut rien : les vents hurlants l'en empêchent, il faut prendre le bateau du capitaine Nérée.",
      },
    ],
    quote: '« Les Brigandins ne sont pas seulement les rois de la bricole, ils sont aussi les maîtres des airs ! »',
    chroniclerNote: 'Note en marge : elle m’a fait monter dans son transporteur. Je n’ai rouvert les yeux qu’à l’atterrissage.',
    traits: ['Brigandine', 'Pilote', 'Voyageuse'],
    relations: [
      { targetName: 'Aguabrial', label: 'Elle mène l’aventurier à son sanctuaire', kind: 'ally' },
      { targetName: 'Mériana', label: 'L’envoie conduire l’aventurier auprès d’Aguabrial', kind: 'ally' },
    ],
  },
  'npc-4321': {
    epithet: 'Prêtre des champs de repos d’Astrub',
    faction: 'Astrub',
    origin: 'Astrub',
    summary:
      "Nistracolamus est un prêtre des champs de repos d'Astrub, dont le nom fait écho à Nostradamus. Il appelle les esprits à grands cris de latin approximatif, les guide vers Externam pour qu'ils trouvent le repos, et aide ceux dont l'heure n'est pas venue à retrouver leur corps grâce à la magie des phénix. Ce miracle a un coût.\n\nC'est lui qui veille sur la sépulture du Chevalier de l'automne, l'ancien protecteur d'Astrub. Elle est protégée par de puissants enchantements, et la réveiller demande plus que de l'eau bénite.",
    storyEntries: [
      {
        chapter: 'Champs de repos d’Astrub',
        title: 'Le Dark Vlad au cimetière ?',
        description:
          "D'abord incrédule, Nistracolamus finit par se persuader que l'agitation des esprits vient du seigneur de la forêt Maléfique : « Le Dark Vlad a envahi le cimetière ! Les prêtres, les femmes et les enfants d'abord ! »",
      },
      {
        chapter: 'Champs de repos d’Astrub',
        title: 'L’eau bénite',
        description:
          "Pour approcher la tombe du Chevalier de l'automne, Nistracolamus prépare une eau bénite dans un calice en or, avec de la poudre de perlinpainpain et force litanies.",
      },
    ],
    quote: '« Mundi placet et spiritus minima ! Venez à moi, esprits ! Ohé ! »',
    chroniclerNote: 'Note en marge : il m’a laissé en plan pour « un spectre en double appel ».',
    traits: ['Prêtre', 'Médium', 'Excentrique'],
    relations: [
      { targetName: 'Chevalier de l’automne', label: 'Ancien protecteur d’Astrub dont il garde la tombe', kind: 'mystery' },
      { targetName: 'Reine Thanatena', label: 'Reine d’Externam, où il guide les fantômes', kind: 'mystery' },
    ],
  },
  'npc-2823': {
    epithet: 'L’assassin qui a démasqué l’Explorancienne',
    faction: 'Srambad',
    origin: 'Srambad',
    summary:
      "Gein le Silencieux ne parle presque jamais : il observe, s'incline et tend de petits papiers. On le connaît d'abord pour avoir tenté d'assassiner l'Explorancienne, fondatrice des Voyageurs Dimensionnels, avant de se réfugier à Srambad.\n\nIl avait ses raisons. Grâce à une disciple de Sram infiltrée chez les Voyageurs, il a découvert que l'Explorancienne s'appelle en réalité Écho, cheffe de la Fratrie des Oubliés, et qu'elle veut voler le pouvoir des dieux.",
    storyEntries: [
      {
        chapter: 'Srambad',
        title: 'Les preuves de la supercherie',
        description:
          "Pour convaincre les Voyageurs, Gein réunit des preuves : rapports des espions d'Écho récupérés à Srambad auprès d'Anne Saulo, et témoignage de l'agent Bloude sur une confrérie d'Enutrosor. La rune gravée sur l'orichor correspond aux signes du Dodécariam : Écho veut fabriquer une boîte pour s'emparer du pouvoir de Sram et des autres dieux.",
      },
      {
        chapter: 'Quartier général des Voyageurs',
        title: 'La vérité',
        description:
          "Gein se présente devant les officiers des Voyageurs, non pour se battre mais pour révéler « une vérité qui vous est cachée depuis le début », puis pointe sa dague vers Écho.",
      },
    ],
    quote: '« L’Explorancienne, la fondatrice de votre ordre, n’est pas celle qu’elle prétend. Son véritable nom est Écho, chef de la Fratrie des Oubliés. »',
    chroniclerNote: 'Note en marge : il m’a tendu un papier où il était écrit « Belle journée pour mourir ! ». J’ai préféré croire à une formule de politesse.',
    traits: ['Sram', 'Silencieux', 'Implacable'],
    relations: [
      { targetName: "L'Explorancienne", label: 'Cible qu’il démasque', kind: 'enemy' },
      { targetName: 'Dame Echo', label: 'Véritable identité de l’Explorancienne', kind: 'enemy' },
      { targetName: 'Fratrie des Oubliés', label: 'Organisation qu’il combat', kind: 'enemy' },
      { targetName: 'Sram', label: 'Dieu dont Écho veut voler le pouvoir', kind: 'ally' },
    ],
  },
  'npc-2437': {
    epithet: 'Chef de l’avant-poste des Voyageurs à Srambad',
    faction: 'Ordre des Voyageurs Dimensionnels',
    origin: 'Srambad',
    summary:
      "Le Sergent Raskzac, un Kael, dirige l'avant-poste des Voyageurs Dimensionnels à Srambad. Il accueille les nouveaux venus sans ménagement : la cité des voleurs n'est pas faite pour les hypersensibles, et ses hommes ont mieux à faire que protéger des touristes.\n\nIl demande aux aventuriers de contenir les Nécrotiques des catacombes. La technologie de l'Ordre lui échappe : il peine à utiliser les Krosmoglobs et appelle les outils des Voyageurs des « machins » ou des « bidules ».",
    storyEntries: [
      {
        chapter: 'Srambad',
        title: 'Le générateur de Qiu',
        description:
          "« Par la bedaine du colonel Oneuil ! » Un générateur eidolonique conçu par le major Qiu fait d'abord prendre l'aventurier pour quelqu'un d'autre. Raskzac s'en débarrasse avant qu'un incident regrettable n'arrive.",
      },
    ],
    quote: '« Alors mauviette, tu t’es perdue ? La cité des voleurs n’est pas faite pour les hypersensibles. »',
    chroniclerNote: 'Note en marge : il a appelé mon encrier un « bidule ». Je n’ai pas corrigé.',
    traits: ['Kael', 'Bourru', 'Technophobe'],
    relations: [
      { targetName: 'Kathy Brennan', label: 'Collègue de l’avant-poste de Srambad', kind: 'ally' },
      { targetName: 'Major Qiu', label: 'Inventrice du générateur eidolonique', kind: 'mystery' },
      { targetName: 'Ordre des Voyageurs Dimensionnels', label: 'Son ordre', kind: 'ally' },
    ],
  },
  'npc-4323': {
    epithet: 'Chef des mercenaires d’Astrub',
    faction: "Mercenaires d'Astrub",
    origin: 'Astrub',
    summary:
      "Badufron est le chef des mercenaires d'Astrub. Il surveille les prisonniers de la cité, répond aux plaintes des habitants et renseigne les aventuriers en échange d'un coup de main aux tâches quotidiennes de ses hommes. Il a la fâcheuse habitude de boire des bières pendant son service.\n\nLes citoyens réclament les mercenaires pour tout et n'importe quoi, et il fait avec ce qu'il a. Cindy Cah réclame comme d'habitude plus de mercenaires, mais elle n'est pas la seule à en avoir besoin.",
    storyEntries: [
      {
        chapter: 'Astrub',
        title: 'Les demandes des citoyens',
        description:
          "Badufron remet à l'aventurier une liste de noms et d'adresses. Il faut régler leurs problèmes sans oublier qu'on représente les mercenaires de la cité, puis venir faire son rapport.",
      },
    ],
    quote: '« Si tu cherches un endroit où dormir, il reste de la place dans une de nos cellules… Pas de crise du logement à la prison d’Astrub ! »',
    chroniclerNote: 'Note en marge : il m’a offert une bière pendant son service. J’ai refusé, lui non.',
    traits: ['Chef des mercenaires', 'Pragmatique', 'Bon vivant'],
    relations: [{ targetName: 'Conseil d’Astrub', label: 'Cité qu’il protège', kind: 'ally' }],
  },
  'npc-2438': {
    epithet: 'Anthropologue judiciaire des Voyageurs à Srambad',
    faction: 'Ordre des Voyageurs Dimensionnels',
    origin: 'Srambad',
    summary:
      "Kathy Brennan, une Kael, a quitté son poste à Brâkmar pour rejoindre les Voyageurs Dimensionnels. Elle ne pensait pas trouver une cité avec autant de meurtres non élucidés : pour une anthropologue judiciaire, Srambad est un paradis, où chaque jour apporte son lot de cadavres.\n\nElle soupçonne certains Voyageurs d'être corrompus, sans preuve ni indice pour les identifier. Elle charge donc une personne de confiance d'infiltrer un groupe criminel local.",
    storyEntries: [
      {
        chapter: 'Srambad',
        title: 'Le traître',
        description:
          "L'infiltration démasque un Voyageur passé à l'ennemi. Kathy compte exploiter cette duplicité à l'avantage de l'Ordre, et l'opération sauve plusieurs Voyageurs. Le Krosmoglob du major Qiu en hurle depuis des heures.",
      },
      {
        chapter: 'Srambad',
        title: 'Les enfants',
        description:
          "Une autre affaire libère des enfants promis à une vie d'esclave. « Nous devrions tous avoir le choix de ce que nous souhaitons devenir. »",
      },
    ],
    quote: '« Voir qu’un tel paradis existe en dehors du Monde des Douze est une véritable aubaine pour une anthropologue judiciaire. »',
    chroniclerNote: 'Note en marge : elle m’a diagnostiqué un « besoin de reconnaissance ». Je l’ai noté ici, pour qu’on le reconnaisse.',
    traits: ['Kael', 'Anthropologue', 'Brillante'],
    relations: [
      { targetName: 'Sergent Raskzac', label: 'Chef de l’avant-poste de Srambad', kind: 'ally' },
      { targetName: 'Major Qiu', label: 'Supérieure de l’Ordre', kind: 'ally' },
      { targetName: 'Ordre des Voyageurs Dimensionnels', label: 'Son ordre', kind: 'ally' },
    ],
  },
  'npc-1253': {
    epithet: 'Chasseur crâ de la Bourgade de Frigost',
    faction: 'Frigost',
    origin: 'Île de Frigost',
    summary:
      "Clyde Parker est un Crâ chargé de débarrasser Frigost des animaux et des monstres qui troublent sa quiétude. Il a succédé à Seth Leurse, à qui il reproche de n'avoir jamais fait poser de verrou sur la porte, et accueille les visiteurs d'un « encore un touriste… ».\n\nIl tient la boutique avec Bonnie Barrow. Il a de l'humour, souvent noir : il se voit mal annoncer à Madame le maire qu'un autre touriste est mort par sa faute.",
    storyEntries: [
      {
        chapter: 'Frigost',
        title: 'La disparition de Gérard',
        description:
          "Partis chasser la mamansot cendrée, Clyde et ses copains ont perdu Gérard, arrêté derrière un arbre pour se soulager. L'enquête mène à un élevage clandestin de mansots. « Foi de Crâ, ça ne va pas se passer comme ça ! » Quant à Gérard : « il est mort comme il a vécu, comme un gland ».",
      },
    ],
    quote: '« Encore un touriste… Tu as vu de la lumière alors tu es entré, c’est ça ? »',
    chroniclerNote: 'Note en marge : il m’a proposé de partager son repas juste après avoir parlé de Gérard. J’ai décliné.',
    traits: ['Crâ', 'Chasseur', 'Pince-sans-rire'],
    relations: [],
  },
  'npc-1260': {
    epithet: 'Alchimiste de Frigost en quête d’engrais miracle',
    faction: 'Frigost',
    origin: 'Île de Frigost',
    summary:
      "Éric Azaraille garde ses distances avec les malades et les envoie aussitôt chez Albert Paisse, le médecin de la Bourgade. Une fois rassuré, il accueille les visiteurs dans son atelier avec une tisane, et parfois une invitation appuyée à poursuivre la discussion dans ses appartements.\n\nIl met au point de nouveaux engrais à base de plantes. Le jour où Frigost sera débarrassée du Comte Harebourg et de son maudit hiver, ils relanceront l'agriculture, et le conseil municipal lui devra des excuses. Avant la glaciation, il se ravitaillait sur le continent auprès de Zeurg, le maître du temple Osamodas.",
    storyEntries: [
      {
        chapter: 'Frigost',
        title: 'Les larmes d’Ouronigride',
        description:
          "Devant une créature trouvée dans les larmes d'Ouronigride, Éric s'extasie, puis avoue n'être pas expert en créatures et doute qu'un autre alchimiste de Frigost puisse aider.",
      },
    ],
    quote: '« Lorsque nous serons débarrassés du Comte Harebourg et de ce maudit hiver, nous pourrons enfin relancer l’agriculture. »',
    chroniclerNote: 'Note en marge : « Ces fleurs sont douces et fragiles, un peu comme moi. » J’ai noté la phrase, pas l’invitation.',
    traits: ['Alchimiste', 'Charmeur', 'Hypocondriaque'],
    relations: [
      { targetName: 'Albert Paisse', label: 'Médecin vers qui il envoie les malades', kind: 'ally' },
      { targetName: 'Comte Harebourg', label: 'Responsable de l’hiver qui ruine l’agriculture', kind: 'enemy' },
      { targetName: 'Zeurg', label: 'Son fournisseur d’avant la glaciation', kind: 'ally' },
    ],
  },
  'npc-3093': {
    epithet: 'Sergente de l’avant-poste d’Ecaflipus',
    faction: 'Ordre des Voyageurs Dimensionnels',
    origin: 'Ecaflipus',
    summary:
      "La Sergente Baste, une Ecaflip, dirige l'avant-poste des Voyageurs Dimensionnels à Ecaflipus. Elle roule les « r » comme un ronronnement, et son nom évoque Bastet, la déesse égyptienne à tête de chat. Elle aime ce lieu, sa chaleur, ses matougarous et ses trèfles à quatre feuilles. Dommage que les ecaflipuces gâchent la fête.\n\nSa mission principale reste la collecte d'orichor et la sécurité de l'avant-poste. Elle a été surprise d'apprendre qu'il avait été construit sur l'ancienne litière des Matougarous.",
    storyEntries: [
      {
        chapter: 'Ecaflipus',
        title: 'Chester',
        description:
          "Plusieurs agents ont tenté en vain de ramener Chester à l'avant-poste. Le chacha est signalé à plusieurs reprises, mais reste introuvable.",
      },
    ],
    quote: '« Rrrr… J’aime cet endrroit… La chaleurr de la lumièrre apaisante, le miaulement des matougarrous dans le lointain… »',
    chroniclerNote: 'Note en marge : elle a ronronné pendant tout mon rapport. C’était plutôt apaisant.',
    traits: ['Ecaflip', 'Féline', 'Consciencieuse'],
    relations: [
      { targetName: 'Professeur Groschinder', label: 'Savant de l’avant-poste', kind: 'ally' },
      { targetName: 'Major Qiu', label: 'Recrute les agents de l’Ordre', kind: 'ally' },
      { targetName: 'Ordre des Voyageurs Dimensionnels', label: 'Son ordre', kind: 'ally' },
    ],
  },
  'npc-393': {
    epithet: 'Voyante sadida de la Foire du Trool',
    faction: 'Foire du Trool',
    summary:
      "Yova Etna est une voyante sadida de la Foire du Trool, autrice de livres sur le Doziak. Elle sait déjà ce qu'on va lui demander : « Tu es si prévisible… ». Et rien ne se fait sans ticket : pas de ticket, pas de vision.\n\nElle respecte le règlement à la lettre, avec au moins une journée entre deux consultations, pour ne pas avoir sur le dos le syndicat des oracles et des haruspices. Les horoscopes de charlatans l'exaspèrent.",
    storyEntries: [
      {
        chapter: 'Foire du Trool',
        title: 'La boule de cristal',
        description:
          "Pour orienter sa divination, Yova a besoin d'un lieu précis. Elle finit par confier sa boule de cristal à l'aventurier, apte selon elle à s'en servir « sans que ses globes oculaires ne se mettent à fumer ».",
      },
    ],
    quote: '« Je sais déjà ce que tu vas me demander. Tu es si prévisible… »',
    chroniclerNote: 'Note en marge : elle m’a réclamé un ticket avant même que j’ouvre la bouche. J’ai été prévisible.',
    traits: ['Sadida', 'Voyante', 'Pointilleuse'],
    relations: [],
  },
  'npc-2933': {
    epithet: 'Roi de Bonta, de la lignée des Sheran Sharm',
    faction: 'Bonta',
    origin: 'Bonta',
    summary:
      "Le roi Beldarion descend de la lignée des Sheran Sharm, celle de Léorictus. Il reconnaît qu'il reste beaucoup à faire pour rendre à Bonta ses lettres de noblesse, mais se veut accessible à quiconque le demande, et a encore du mal avec les formalités administratives.\n\nAvant de monter sur le trône, il a fréquenté et beaucoup appris de l'alchimiste Ereziah Melkewel. Il tient Dardondakal pour un allié précieux de Bonta.",
    storyEntries: [
      {
        chapter: 'Bonta',
        title: 'Uk’Not’Allag',
        description:
          "Quand les soupçons de la milice se portent sur Ereziah Melkewel, le roi s'en étonne : il le connaît trop bien. L'affaire est tirée au clair, sans pour autant qu'il y ait de quoi se réjouir : les Brâkmariens ont réussi à libérer le démon Uk'Not'Allag de ses entraves.",
      },
    ],
    quote: '« Il reste encore beaucoup à faire pour redonner à Bonta ses lettres de noblesse, mais je reste accessible pour quiconque en fait la demande. »',
    chroniclerNote: 'Note en marge : il m’a conseillé de manger des patates « pour remplir mes vêtements ». Un roi attentif.',
    traits: ['Roi', 'Accessible', 'Loyal à ses alliés'],
    relations: [
      { targetName: 'Léorictus', label: 'Ancêtre de la lignée des Sheran Sharm', kind: 'family' },
      { targetName: 'Ereziah Melkewel', label: 'Alchimiste auprès de qui il a appris', kind: 'ally' },
      { targetName: 'Dardondakal', label: 'Allié précieux de Bonta', kind: 'ally' },
      { targetName: 'Uk’Not’Allag', label: 'Démon libéré par les Brâkmariens', kind: 'enemy' },
      { targetName: 'Bonta, la Cité Lumineuse', label: 'Son royaume', kind: 'ally' },
    ],
  },
  'npc-3712': {
    epithet: 'Maître du temple Ouginak',
    faction: 'Temple Ouginak',
    origin: 'Saharach',
    summary:
      "Chalcas, dont le nom est l'anagramme de « chacals », est le maître du temple Ouginak. Après avoir été oublié, le grand temple est de nouveau fréquenté : les tribus ont répondu à l'appel du Maître de la Meute, et ceux qui en sont jugés dignes goûtent à la moelle de l'os du dieu mort.\n\nIl regrette le départ des Ouginaks qui ont renoncé aux traditions pour vivre en ville. Il soupçonne la demi-déesse Imaguni de détourner des tribus entières des préceptes du Grand Limier au profit de la Fratrie des Oubliés.",
    storyEntries: [
      {
        chapter: 'Temple Ouginak',
        title: 'Les assassins de Toxine',
        description:
          "Prévenu par un message de Kerubim, Chalcas se prépare à une attaque d'assassins. Les dagues noires de Toxine et le pouvoir des magypus pourraient percer les boucliers qui protègent les maîtres des temples. Des épées nécronyx sont apparues dans l'armurerie pour y faire face.",
      },
    ],
    quote: '« Les Ouginaks errent depuis des millénaires, sans entrave, refusant de ployer sous le joug de la fatalité. »',
    chroniclerNote: 'Note en marge : il m’a prévenu que je le prendrais pour un barbare. Il avait raison, mais je ne l’ai pas dit.',
    traits: ['Ouginak', 'Maître de temple', 'Traditionaliste'],
    relations: [
      { targetName: 'Ouginak', label: 'Dieu de son temple', kind: 'ally' },
      { targetName: 'Imaguni', label: 'Demi-déesse qu’il soupçonne', kind: 'enemy' },
      { targetName: 'Toxine', label: 'Commanditaire des assassins', kind: 'enemy' },
      { targetName: 'Kerubim Crépin', label: 'L’a prévenu de l’attaque', kind: 'ally' },
    ],
  },
  'npc-4310': {
    epithet: 'Bibliothécaire d’Astrub',
    faction: "Bibliothèque d'Astrub",
    origin: 'Astrub',
    summary:
      "Aisling est la bibliothécaire d'Astrub. La bibliothèque est née du projet de l'érudit Manu Scrit, qui a rassemblé des ouvrages venus de tout le Monde des Douze, complétés par les dons de généreux mécènes. Aisling a reçu la lourde tâche de mettre de l'ordre dans ces documents et de les ouvrir au public, et elle est fière de travailler au milieu de tous ces trésors.\n\nElle aide les aventuriers à percer les légendes du passé : le Chevalier de l'automne, l'invasion des Shushus en Amakna, l'histoire des Nimbos. Elle possède une chouette, Neria, qu'elle semble seule à comprendre.",
    storyEntries: [
      {
        chapter: 'Bibliothèque d’Astrub',
        title: 'Rathrosk',
        description:
          "En lisant un ouvrage retrouvé, Aisling découvre que Rathrosk aurait protégé la cité pendant plus de deux cents ans, et que sa mort semble avoir marqué la fin d'un empire. « Tant d'événements ont été oubliés… »",
      },
      {
        chapter: 'Bibliothèque d’Astrub',
        title: 'Les antiquités',
        description:
          "Un antiquaire lui a vendu tout un stock de livres sur une civilisation ancienne : des dizaines de volumes qui tombent en miettes. Elle confie les plus abîmés au Mage Ax, qui travaille à l'atelier des alchimistes quand il n'est pas en voyage astral.",
      },
    ],
    quote: '« Grâce aux livres de la bibliothèque, les citoyens d’Astrub peuvent regarder vers l’avenir en prenant connaissance du passé… »',
    chroniclerNote: 'Note en marge : elle n’aime guère la violence, mais a lu une incantation contre des élémentaires d’une voix rauque qui m’a glacé.',
    traits: ['Bibliothécaire', 'Érudite', 'Passionnée'],
    relations: [
      { targetName: 'Mage Ax', label: 'Examine les ouvrages anciens qu’elle lui confie', kind: 'ally' },
      { targetName: 'Rathrosk', label: 'Ancien protecteur d’Astrub dont elle exhume l’histoire', kind: 'mystery' },
      { targetName: 'Chevalier de l’automne', label: 'Légende qu’elle aide à comprendre', kind: 'mystery' },
    ],
  },
  'npc-5561': {
    epithet: 'Chaman guérisseur de Pandala',
    faction: 'Pandala',
    origin: 'Pandala',
    summary:
      "Surivitna est un chaman de Pandala. Il soigne les blessés et les malades de l'île, et il est célèbre pour avoir trouvé un remède contre la Pandarista. Pour lui, les esprits sont partout : sous les pierres et l'écorce, dans les eaux immobiles et les flammes crépitantes, autour de nous et en nous.\n\nQuand les méthodes conventionnelles échouent, il fait entrer ses patients en transe. Il goûte les encens avant de les préparer, et les recrache parfois. Il envoie aussi les aventuriers enquêter sur les Yokaïs de l'île.",
    storyEntries: [
      {
        chapter: 'Pandala',
        title: 'L’héritage de Tonam',
        description:
          "Surivitna raconte Tonam, mort il y a plus de deux cents ans : sans doute le plus puissant chaman de son temps, mais une âme tourmentée, perdue par de mauvaises alliances. Son héritage est le sortilège de capture d'âme. Apprendre qu'il s'intéressait au réceptacle le laisse inquiet.",
      },
    ],
    quote: '« Les esprits sont partout. »',
    chroniclerNote: 'Note en marge : il a léché mon échantillon d’encens avant de le recracher. Diagnostic : prometteur.',
    traits: ['Chaman', 'Guérisseur', 'Mystique'],
    relations: [{ targetName: 'Tonam Etamwa', label: 'Chaman d’autrefois dont il connaît l’héritage', kind: 'mystery' }],
  },
  'npc-6393': {
    epithet: 'Maître de l’Ordre du Cœur Saignant',
    faction: 'Ordre du Cœur Saignant',
    origin: 'Brâkmar, la Cité Sombre',
    summary:
      "Kaffra Kyper dirige les guerriers de l'Ordre du Cœur Saignant. Combattant dangereux, grisé par le sang et l'adrénaline, il impose à ses soldats un entraînement si intensif que de jeunes recrues meurent parfois pendant l'échauffement.\n\nFervent disciple de Djaul et proche d'Oto Mustam, il ne vit que pour la destruction de Bonta. Domen le juge aussi inconscient qu'Oto Mustam, et Ledrob Tercesec, maître de l'Œil Putride, le trouve trop impulsif et indiscipliné.",
    storyEntries: [
      {
        chapter: 'Brâkmar',
        title: 'L’accueil des recrues',
        description:
          "Aux Bontariens égarés, il demande s'ils ont envie de se faire saigner. À ceux qui hésitent entre le bien et le mal, il conseille d'aller voir Oto Mustam. Et à ceux qui le quittent : « Je pourrais prétendre que mon cœur saigne de te voir partir, mais je mentirais. »",
      },
    ],
    quote: '« La destruction de la cité du bien est proche, au nom de Djaul, Brâkmar vaincra. »',
    chroniclerNote: 'Note en marge : je me suis présenté de loin. De très loin.',
    traits: ['Guerrier', 'Fanatique', 'Sanguinaire'],
    relations: [
      { targetName: 'Djaul', label: 'Démon dont il est le fervent disciple', kind: 'ally' },
      { targetName: 'Oto Mustam', label: 'Allié dans la haine de Bonta', kind: 'ally' },
      { targetName: 'Domen', label: 'Le juge inconscient et dangereux', kind: 'rival' },
      { targetName: 'Bonta, la Cité Lumineuse', label: 'Cité dont il veut la destruction', kind: 'enemy' },
    ],
  },
  'npc-783': {
    epithet: 'Archéologue énutrof du labyrinthe du Minotoror',
    faction: 'Île du Minotoror',
    origin: 'Île du Minotoror',
    summary:
      "Lorkos, un Énutrof, se dit le meilleur archéologue de l'île du Minotoror. Il a de bonnes raisons de le croire : tous les autres ont disparu dans le labyrinthe. Il en explique les règles à l'entrée (vingt-cinq salles en un grand carré, des portes qu'on ne peut pas ouvrir soi-même) et a même fait un dessin au tableau.\n\nIl assure avoir combattu le Minotoror dans sa jeunesse. Il n'en garde aucun souvenir, car il était saoul, et les seuls témoins se sont perdus dans le dédale. Son nom est un clin d'œil à Lorko, directeur artistique chez Ankama.",
    storyEntries: [
      {
        chapter: 'Labyrinthe du Minotoror',
        title: 'La clef et les reliques',
        description:
          "Pour affronter le Minotoror, il faut une clef du labyrinthe et les reliques du Mominotor et du Déminoboule, dont le caractère est « encore plus déplorable que le tien ». À ceux qui réussissent, Lorkos ouvre discrètement le chemin de l'antichambre. Ceux que le Minotot a trompés retournent à la case départ.",
      },
    ],
    quote: '« Tu vas, comme tant d’autres, t’y perdre, et ne compte pas sur moi pour venir te chercher ! »',
    chroniclerNote: 'Note en marge : il a voulu me choisir un point de sauvegarde. Il a rejeté une vessie géante pour cause d’humidité.',
    traits: ['Énutrof', 'Archéologue', 'Vantard'],
    relations: [
      { targetName: 'Minotoror', label: 'Prétend l’avoir affronté, saoul', kind: 'enemy' },
      { targetName: 'Minotot', label: 'Gardien qui ne tient pas sa parole', kind: 'mystery' },
    ],
  },
  'npc-6391': {
    epithet: 'Disciple de Brumaire et ancien membre du Triumvirat',
    faction: "Ordre de l'Œil Putride",
    origin: 'Brâkmar, la Cité Sombre',
    summary:
      "Domen, dit le Sombre, a siégé au Triumvirat qui dirigeait Brâkmar. Disciple de Brumaire, lié à l'Ordre de l'Œil Putride, l'ordre des espions de la cité, il garde une profonde amertume de la défaite de Brâkmar lors de l'Aurore Pourpre.\n\nÉloquent, il croit à une morale de la politique, ce qui le place à contre-courant de Djaul. Il craint que la soif de carnage des partisans du démon ne perde Brâkmar : Kaffra Kyper et Oto Mustam font prendre des risques inconsidérés à leurs troupes et détournent la jeunesse des anciennes traditions.",
    storyEntries: [
      {
        chapter: 'Tour des ordres',
        title: 'Les contrebandiers',
        description:
          "Ses espions lui rapportent que des contrebandiers brâkmariens vendent à la milice de Bonta les précieux minerais des sous-sols de la cité et des landes de Sidimote. Pour Domen, chaque ressource vendue à l'ennemi manque à la milice de Brâkmar.",
      },
      {
        chapter: 'Tour des ordres',
        title: 'La rumeur',
        description:
          "Il envoie un jeune disciple d'Oto Mustam à la Taverne de la Misère, pour y lancer une rumeur : des extrémistes du Cœur Saignant prépareraient un mauvais coup.",
      },
    ],
    quote: '« Certaines choses te sont ENCORE cachées. Quelques explications pourraient changer ta façon de voir la cité sombre. »',
    chroniclerNote: 'Note en marge : je l’ai trouvé rêveur, à flâner dans la tour. Puis il a parlé, et je ne l’ai plus trouvé rêveur du tout.',
    traits: ['Politique', 'Éloquent', 'Amer'],
    relations: [
      { targetName: 'Brumaire', label: 'Protecteur dont il est le disciple', kind: 'ally' },
      { targetName: 'Djaul', label: 'Démon dont il rejette la soif de carnage', kind: 'rival' },
      { targetName: 'Kaffra Kyper', label: 'Qu’il juge inconscient', kind: 'rival' },
      { targetName: 'Oto Mustam', label: 'Qu’il juge inconscient', kind: 'rival' },
      { targetName: 'Mulic Bere', label: 'Destinataire de l’eau qu’il purifie', kind: 'ally' },
    ],
  },
  'npc-58': {
    epithet: 'Forgeron roublard et patron de l’Agence Touriste',
    faction: 'Agence Touriste',
    origin: 'Amakna',
    summary:
      "Hanniboul Smisse est un Roublard : ancien milicien, forgeron et patron de l'Agence Touriste. Il aime quand un plan se déroule sans accroc, ce qui n'étonnera personne, son nom faisant écho à Hannibal Smith, le chef de L'Agence tous risques.\n\nAyant amassé pas mal de kamas grâce à sa famil… à son métier de forgeron, il a racheté des parts de l'Agence. Celle-ci ne faisait plus de profit depuis la redécouverte de Frigost et la concurrence d'Asfog et Fils. Sa solution : des « Destinations Aventure » pour ceux qui veulent de la bagarre et des sensations fortes.",
    storyEntries: [
      {
        chapter: 'Amakna',
        title: 'Plus jamais l’armée',
        description:
          "Hanniboul a quitté l'armée il y a quelques années et s'est installé au village d'Amakna pour être au calme. Il se moque des miliciens qui s'affrontent entre le zaap et le Kanojedo et jure ne travailler pour personne, Bonta compris : « au fond je suis un sentimental ».",
      },
    ],
    quote: '« J’aime quand un plan se déroule sans accroc. »',
    chroniclerNote: 'Note en marge : il m’a offert un bon pour les coquetels de Vulkania. L’archipel n’ouvre que deux mois par an.',
    traits: ['Roublard', 'Forgeron', 'Homme d’affaires'],
    relations: [{ targetName: 'Clan des Roublards', label: 'Son clan', kind: 'ally' }],
  },
  'npc-5560': {
    epithet: 'Souveraine de Pandala',
    faction: 'Pandassemblée',
    origin: 'Palais de bambou, Pandala',
    summary:
      "La Daimya Hikomi est la souveraine de Pandala. Elle préside la Pandassemblée, où les hauts dignitaires prennent les décisions importantes pour l'île, et s'entretient régulièrement avec la forme astrale du Grandapan. Elle a pris ses fonctions au réveil de Pandala, quand le peuple pandawa a retrouvé ses racines.\n\nPeu après son accession, les Pandikazes tentent un coup d'État et attaquent le palais de bambou. Hikomi n'échappe à l'assaut qu'en se cachant parmi ses suivantes. Elle descend de l'impératrice Ginju, et a longtemps cru la Pandalousie n'être qu'une légende.",
    storyEntries: [
      {
        chapter: 'Quête du Domakuro',
        title: 'Les griffes élémentaires',
        description:
          "La Daimya aide les aventuriers à rassembler les cinq griffes élémentaires auprès des grands esprits de Pandala pour obtenir le Dofus Encre. Elle s'inquiète du silence de l'esprit du Vent, et découvre avec consternation la faute commise envers l'esprit du Bois.",
      },
      {
        chapter: 'Pandala',
        title: 'Le pacte',
        description:
          "Le Grandapan a entendu la Déesse lui demander de conclure un pacte avec les autres chefs du Monde des Douze. Le lait de bambou sacré a coulé à flots, et il a eu mal au crâne après avoir donné son accord, « ce qui est bon signe ».",
      },
    ],
    quote: '« Sous la protection enivrante de la Déesse, nous allons prospérer de nouveau, et nous préparer pour les temps difficiles qui s’annoncent. »',
    chroniclerNote: 'Note en marge : son titre renvoie aux daimyos du Japon, et son nom à la reine Himiko.',
    traits: ['Souveraine', 'Pandawa', 'Avisée'],
    relations: [
      { targetName: 'Le Grandapan', label: 'Conseiller astral qu’elle consulte', kind: 'ally' },
      { targetName: 'Domakuro', label: 'Elle guide la quête du Dofus Encre', kind: 'ally' },
      { targetName: 'Pandikazes', label: 'Auteurs du coup d’État contre elle', kind: 'enemy' },
      { targetName: 'Pandassemblée', label: 'Assemblée qu’elle préside', kind: 'ally' },
    ],
  },
  'boss-1179': {
    epithet: 'Gardien de la grotte de Nowel',
    faction: 'Île de Nowel',
    summary:
      "Les Sapiks sont les sapins vivants de l'île de Nowel. Selon Hector Nowel, l'île ressemble plutôt à un glaçon géant qui dérive sur l'eau, couvert de trésors au pied d'abraknydes bizarres. Le plus redoutable d'entre eux garde le Donjon de Nowel.\n\nCe donjon était au départ une grotte que les enfants voulaient visiter. Les habitants en ont fait une attraction, mais beaucoup de mouflets y ont disparu. Depuis, on y envoie les aventuriers, à condition qu'ils apportent une clef.",
    storyEntries: [
      {
        chapter: 'Île de Nowel',
        title: 'Les dragons',
        description:
          "Chassés de la presqu'île des Dragoeufs, Grozilla et Grasmera ont débarqué sur l'île avec leurs krokilles et massacré Sapiks et Mininuits, jusqu'à ce que les krokilles cachées dans une caverne explosent toutes en même temps.",
      },
      {
        chapter: 'Donjon de Nowel',
        title: 'La coupe du Sapik',
        description:
          "Une fois le Sapik abattu, Hector félicite l'aventurier pour sa « coupe de sapik » et propose de le recommander à son cousin, qui tient une scierie. Ce n'est qu'après cette victoire qu'il ouvre la Caverne de Nowel.",
      },
    ],
    quote: '« Tu t’débrouilles pas trop mal dans la coupe de sapik. » (Hector Nowel)',
    chroniclerNote: 'Note en marge : Hector a fait repartir une vingtaine de Iops en pleurs. Je n’en faisais pas partie, de justesse.',
    traits: ['Sapin vivant', 'Gardien', 'Hivernal'],
    relations: [{ targetName: 'Grozilla', label: 'Dragonne qui a massacré les Sapiks', kind: 'enemy' }],
  },
  'boss-1087': {
    epithet: 'Créature végétale du laboratoire d’Otomaï',
    faction: 'Laboratoire du Tynril',
    summary:
      "Le Tynril est une créature végétale élevée dans un laboratoire de la jungle obscure de l'île d'Otomaï. L'alchimiste a abandonné les lieux après une expérience qui lui avait échappé. Mulèze, ancienne alchimiste du laboratoire, en est désormais la gardienne.\n\nLe Tynril se dédouble selon ses humeurs, d'où ses quatre visages au combat. Il a créé la plupart des plantes vivantes de la forêt : chaque pétale, étamine ou grain de pollen qu'il perd donne naissance à une créature. Sauvage et lunatique plus que dangereux, il est devenu incontrôlable et semble se prendre pour le roi de la jungle sombre.",
    storyEntries: [
      {
        chapter: 'Laboratoire du Tynril',
        title: 'Le remède de Mulèze',
        description:
          "Le Tynril ne cherche plus à perpétuer correctement son espèce. Mulèze espère qu'une défaite lui rendra son ardeur d'antan et le poussera à faire évoluer sa progéniture. Elle ne laisse entrer que les aventuriers les plus valeureux.",
      },
      {
        chapter: 'Jungle obscure',
        title: 'La canopée',
        description:
          "Au pied de l'arbre Hakam, le portier Chachka ne laisse monter vers la canopée du Kimbo que les aventuriers qui ont vaincu le Tynril.",
      },
    ],
    quote: '« Tu nous as démontré que la nature elle-même est capable de se méprendre. » (Mulèze)',
    chroniclerNote: 'Note en marge : il y avait quatre Tynril quand je suis entré. Je n’ai pas compté en sortant.',
    traits: ['Végétal', 'Lunatique', 'Prolifique'],
    relations: [
      { targetName: 'Otomaï', label: 'Alchimiste dont il est l’expérience', kind: 'mystery' },
      { targetName: 'Kimbo', label: 'Le vaincre ouvre la voie vers sa canopée', kind: 'mystery' },
    ],
  },
  'boss-5666': {
    epithet: 'Chocomancienne, ancienne de l’Ordre des Chocolatiers',
    faction: 'Chocomanciens',
    origin: 'Île de Pwâk',
    summary:
      "La Prêtresse de Kao a appartenu à l'Ordre des Chocolatiers de l'île de Pwâk. Elle est réputée pour sa maîtrise de la spatule, qui lui permet d'incorporer la magie dans ses préparations : à dosage égal, ses friandises sont plus puissantes que celles de la fonderie.\n\nLes chocolatiers utilisent chaque jour la magie de Kao mais refusent d'admettre son existence, et la chocomancie pratiquée au grand jour attire les critiques. Elle a donc quitté l'Ordre avec quelques autres.",
    storyEntries: [
      {
        chapter: 'Île de Pwâk',
        title: 'La rupture',
        description:
          "Quand les chocolatiers ont voulu chasser les dissidents de l'île, des affrontements ont éclaté. Les chocomanciens ont alors découvert que l'adrénaline du combat décuplait les effets de leurs chocolats et rendait la présence de Kao plus sensible. Ils sont restés pour de bon, au Temple du dieu Kao.",
      },
    ],
    quote: '« Si tu m’as vaincue aujourd’hui, c’est uniquement parce que c’était la volonté de Kao. »',
    chroniclerNote: 'Note en marge : elle m’a ordonné d’ôter ce sourire de mes lèvres. Je n’en avais pas.',
    traits: ['Chocomancienne', 'Fervente', 'Orgueilleuse'],
    relations: [],
  },
  'boss-5653': {
    epithet: 'Waddict récalcitrant de la fonderie',
    faction: 'Waddicts',
    origin: 'Île de Pwâk',
    summary:
      "Mawabouaino est un Waddict de l'île de Pwâk, première île flottante et ambulante du Monde des Douze, où trône la Chocolaterie. Les Waddicts y travaillent pour la boutique de chocolat. Révolutionnaires dans l'âme, ils élisent chaque semaine un nouveau chef pour défendre leurs droits, sans succès.\n\nAu fond de la fonderie, les Waddicts refusent de se mettre au travail, et la Chocolaterie risque de manquer de matière première. Pour Lilivonne Kah, il faut convaincre Mawabouaino, une vraie tête de mule, sans doute par la manière forte.",
    storyEntries: [
      {
        chapter: 'Fonderie des Waddicts',
        title: 'La grève',
        description:
          "Au combat, Mawabouaino pose des glyphes de Chocomatose. Ils disparaissent avec lui : quiconque veut en profiter doit le faire avant de l'abattre.",
      },
    ],
    quote: '« Ce waddict est une véritable tête de mule, il faudra sans doute utiliser la méthode musclée. » (Lilivonne Kah)',
    chroniclerNote: 'Note en marge : j’ai demandé à un Waddict qui était le chef. Il m’a répondu « cette semaine ? ».',
    traits: ['Waddict', 'Gréviste', 'Tête de mule'],
    relations: [],
  },
  'boss-5664': {
    epithet: 'Croquant qui retient les visiteurs de la Croquanterie',
    faction: 'Croquanterie',
    origin: 'Île de Pwâk',
    summary:
      "Le Croqueleur est un Croquant de l'île de Pwâk, la plus massive des friandises vivantes de la Croquanterie. La Chocolaterie propose à ses visiteurs des animations gourmandes, mais le Croqueleur refuse de les laisser ressortir.\n\nLilivonne Kah, à l'accueil, n'y voit qu'une solution : la méthode musclée, pour libérer ces pauvres gens. Les Croquants « ne se laissent pas manger si facilement », reconnaît Jeanne Nœud-Os, surtout le Croqueleur.",
    storyEntries: [
      {
        chapter: 'Croquanterie',
        title: 'Un petit creux',
        description:
          "Après la victoire, Jeanne Nœud-Os demande si « c'était bon », et invite l'aventurier à revenir quand il aura un petit creux.",
      },
    ],
    quote: '« Il ne se laissent pas manger si facilement, surtout le Croqueleur, mais ils n’ont pas pu vous résister. » (Jeanne Nœud-Os)',
    chroniclerNote: 'Note en marge : je n’ai pas su dire si j’avais combattu le Croqueleur ou si je l’avais goûté.',
    traits: ['Croquant', 'Massif', 'Gourmand'],
    relations: [],
  },
  'boss-4726': {
    epithet: 'Le plus grand ver des sables de Saharach',
    faction: 'Vers des sables',
    origin: 'Désert de Saharach',
    summary:
      "Le Père Ver est le plus grand spécimen connu de vers des sables de Saharach. Son boyau forme un donjon, dans lequel on entre par la bouche.\n\nLa chercheuse Sedierta Otel est persuadée que les vers jouent un rôle décisif dans la création de l'Épice. Faute de trouver la substance dans ce qu'ils absorbent, elle envisage qu'elle vienne de leur système digestif, et quel meilleur sujet que le Père Ver ?",
    storyEntries: [
      {
        chapter: 'Boyau du Père Ver',
        title: 'La vengeance de Goba Fett',
        description:
          "Le Père Ver a avalé un grand ami de Goba Fett. Celui-ci connaît un passage pour entrer dans le boyau « sans être digéré », et l'ouvre à quiconque a une clef et accepte de flanquer une rouste au ver.",
      },
      {
        chapter: 'Saharach',
        title: 'Le mystère de l’Épice',
        description:
          "Le suc digestif ne donne rien. L'enquête de Sedierta aboutit à de petits scarabées qui se nourrissent des déjections des vers : ce sont eux qui dispersent l'Épice dans le sable de Saharach.",
      },
    ],
    quote: '« Gros ver avoâr avalé grand ami à moâ. Moâ vouloâr vengeance. » (Goba Fett)',
    chroniclerNote: 'Note en marge : Sedierta a guetté ma réaction au mot « déjections ». Je suis resté digne.',
    traits: ['Ver des sables', 'Colossal', 'Vorace'],
    relations: [],
  },
  'boss-1184': {
    epithet: 'L’un des quatre Blops royaux',
    faction: 'Clos des Blops',
    summary:
      "Le Blop Coco Royal est l'un des quatre Blops royaux du Clos des Blops, aux côtés des Blops Griotte, Indigo et Reinette Royaux. Bibiblop demande à chaque visiteur s'il est bien sûr de vouloir l'affronter.\n\nÀ la taverne d'Amakna, Alain Deix s'inquiète de ces blops d'une taille inappropriée. Pour lui, ce gigantisme ne peut venir que du pouvoir d'un Dofus, et il envoie les aventuriers le vérifier, en commençant par le Blop Coco.",
    storyEntries: [
      {
        chapter: 'Clos des Blops',
        title: 'Entre quatre blops',
        description:
          "La quête d'Alain Deix conduit à vaincre les quatre Blops royaux et à rapporter une fleur de chacun d'eux. Réunis, les quatre souverains laissent place au Blop Multicolore Royal.",
      },
    ],
    quote: '« Es-tu sûr de vouloir affronter le Blop Coco Royal ? » (Bibiblop)',
    chroniclerNote: 'Note en marge : on m’a demandé si j’étais sûr. Je ne l’étais pas.',
    traits: ['Blop', 'Royal', 'Démesuré'],
    relations: [
      { targetName: 'Alain Deix', label: 'Enquête sur la taille des Blops', kind: 'enemy' },
      { targetName: 'Blop Multicolore Royal', label: 'Né de la réunion des quatre royaux', kind: 'family' },
    ],
  },
  'boss-252': {
    epithet: 'Chef des Bandits d’Amakna',
    faction: 'Bandits',
    origin: 'Amakna',
    summary:
      "Le Coffre des Forgerons garde le repaire des forgerons sombres d'Amakna, au fond du Donjon des Forgerons. Le Wiki le présente comme le chef des Bandits, affiliés au Clan des Roublards.\n\nLes forgerons sombres pillent sans vergogne. Le cordonnier Sosh avait écrit des manuels pour former des apprentis à distance : ils lui ont tout volé. Même Kosuke Ichazum, le plus célèbre forgeur de lames de Bonta, envoie les aventuriers chercher dans leur repaire un liquide qui lui manque.",
    storyEntries: [
      {
        chapter: 'Amakna',
        title: 'Les livres de Sosh',
        description:
          "« Tout perdu… J'ai tout perdu… » Sosh est sûr que les forgerons sombres ont caché ses livres dans leur repaire, sous la garde de leur coffre.",
      },
    ],
    quote: '« Ces maudits forgerons sombres… Ils ne m’ont laissé aucune chance. Ils m’ont volé tous mes livres ! » (Sosh)',
    chroniclerNote: 'Note en marge : un coffre à la tête d’une bande de voleurs. Au moins, le butin ne va pas loin.',
    traits: ['Coffre vivant', 'Chef de bande', 'Gardien de butin'],
    relations: [
      { targetName: 'Kosuke Ichazum', label: 'Forgeur qui convoite le liquide du repaire', kind: 'enemy' },
      { targetName: 'Clan des Roublards', label: 'Clan auquel les Bandits sont affiliés', kind: 'ally' },
    ],
  },
  'boss-6218': {
    epithet: 'Mécène des Kaskouïs',
    faction: 'Kaskouï',
    origin: 'Terrdala, Pandala',
    summary:
      "Le Tanukouï San, un Tanuki, a longtemps été le gardien du donjon des Kitsounes. Mécène de nombreux artistes tanukis, il a fini par s'installer dans son propre atelier, où il fabrique une armée de soldats en terre cuite : il n'en avait pas, et la boue, la terre et la roche sont la spécialité des Tanukis.\n\nPour lui, ce sont les Pandawas qui volent. Les Kaskouïs ne font que remettre les choses à leur place, selon la toile que l'esprit du Roc lui montre en rêve. Il méprise les Pandawas buveurs de lait de bambou, incapables de déchiffrer un géoglyphe. Ça l'arrange : il peut donner ses ordres en code en toute discrétion.",
    storyEntries: [
      {
        chapter: 'Atelier du Tanukouï San',
        title: 'Les secrets des Kaskouïs',
        description:
          "Vaincu, il salue la résistance de l'aventurier à ses coups de boules, refuse d'en dire plus (« les secrets des Kaskouïs ne concernent que les Kaskouïs ») et part se faire masser avant de reprendre sa peinture terrestre.",
      },
    ],
    quote: '« Nous ne faisons que remettre les choses à leur place, comme l’a imaginé l’esprit du Roc et comme notre statut d’artiste l’exige. »',
    chroniclerNote: 'Note en marge : le Wiki explique l’origine de son nom. Je n’ai pas besoin de la recopier.',
    traits: ['Tanuki', 'Mécène', 'Artiste'],
    relations: [],
  },
  'boss-3618': {
    epithet: 'Truche qui a chassé les gardiens de truches',
    faction: 'Truches',
    origin: 'Plaines de Cania',
    summary:
      "La Haute Truche est une truche très puissante, qui semble diriger les autres. Les Truches ont failli disparaître, et elles ne peuplent aujourd'hui le cirque de Cania que grâce à l'Association des Gardiens de Truches.\n\nLa Haute Truche a remercié ses bienfaiteurs à sa façon : elle a chassé les membres de l'association de leurs bureaux pour y faire son nid. La volière abrite d'ailleurs, dirait-on, de sombres expériences sur ces oiseaux.",
    storyEntries: [
      {
        chapter: 'Cirque de Cania',
        title: 'Les bureaux saccagés',
        description: "Le donjon de la Haute Truche occupe les anciens bureaux de l'association, transformés en volière.",
      },
    ],
    quote: '« Une volière y a d’ailleurs été bâtie, abritant une créature peu docile. » (Wiki)',
    chroniclerNote: 'Note en marge : l’association m’a demandé de ne pas parler d’ingratitude. Je n’en parle pas.',
    traits: ['Truche', 'Dominante', 'Peu docile'],
    relations: [],
  },
  'boss-5819': {
    epithet: 'Dragoss géant de l’ancienne taverne des Dragœufs',
    faction: 'Dragoss',
    origin: 'Village des Dragœufs, Amakna',
    summary:
      "Le Kharnozor est un dragoss énorme, installé dans l'ancienne taverne du village des Dragœufs avec ses protégés, les terribles Dragoss. Les habitants d'Amakna l'ont surnommé ainsi à cause de sa taille démesurée, en référence à un monstre primitif disparu depuis des éons.\n\nAnne Ullaire juge cette évolution peu naturelle : il y a de la magie là-dessous. Le Kharnozor semble lié à ses sujets, car sa taille et sa puissance augmentent chaque fois qu'un dragoss trépasse.",
    storyEntries: [
      {
        chapter: 'Village des Dragœufs',
        title: 'Tour d’honneur',
        description:
          "Anne Ullaire envoie l'aventurier vérifier les rumeurs. Au combat, le Kharnozor gagne en vitalité et en dommages à chaque monstre qui tombe.",
      },
    ],
    quote: '« Ce genre d’évolution ne semble pas naturelle, il y a donc de la magie là-dessous. » (Anne Ullaire)',
    chroniclerNote: 'Note en marge : conseil d’ami, ne commencez pas par les petits.',
    traits: ['Dragoss', 'Colossal', 'Lié à ses sujets'],
    relations: [{ targetName: 'Anne Ullaire', label: 'Enquête sur son gigantisme', kind: 'enemy' }],
  },
  'boss-6256': {
    epithet: 'Reflet de la tristesse de l’esprit de l’Eau',
    faction: 'Akwadala',
    origin: 'Vallée de la Dame des Eaux, Pandala',
    summary:
      "Nagate règne sur la vallée de la Dame des Eaux, en Akwadala. Elle est en réalité une part de l'esprit de l'Eau, Akwanokima : « une goutte d'eau dans l'océan de mes pensées », acide et amère. Il n'y a pas de cruauté en elle, seulement des tourments. Elle n'éprouve aucune joie, elle n'est que tristesse.\n\nCe qu'elle désire par-dessus tout, c'est un enfant, une âme libre mais liée à elle. Les Kwapas qui l'adorent sont des étrangers transformés par magie et réduits à la servitude.",
    storyEntries: [
      {
        chapter: 'Akwadala',
        title: 'Lenald',
        description:
          "Parmi les Kwapas se trouve un jeune Douzien, autrefois Lenald. Akwanokima finit par reconnaître que sa peine l'a privé de sa mère, et le libère du poids de ses regrets.",
      },
    ],
    quote: '« Il n’y a pas de cruauté en Nagate… seulement des tourments qui l’agitent comme le vent ride la surface d’un lac… » (Akwanokima)',
    chroniclerNote: 'Note en marge : un Kwapa la regardait avec adoration. Je n’ai pas su dire si c’était de l’amour ou de l’enchantement.',
    traits: ['Esprit', 'Mélancolique', 'Possessive'],
    relations: [],
  },
  'boss-1027': {
    epithet: 'Lauréat du concours d’insultes des Corailleurs',
    faction: 'Corailleurs',
    origin: "Île d'Otomaï",
    summary:
      "Chaque année, les Corailleurs de l'île d'Otomaï organisent un concours d'insultes visant les Craqueleurs polis. Le vainqueur devient le nouveau Corailleur Magistral et s'installe dans la Grotte Hesque, dont il est le gardien.\n\nLe titre ne protège pas grand-chose. Otomaï réclame volontiers une relique du Corailleur Magistral pour préparer ses potions de constitution, réduite en poudre avec celles de Gourlo le Terrible, du Rasboul Majeur ou du Tynril.",
    storyEntries: [
      {
        chapter: 'Grotte Hesque',
        title: 'Pas fait long feu',
        description:
          "Tina Montini, qui garde la sortie, n'est pas impressionnée par la victoire : « le pauvre Corailleur Magistral n'aura pas fait long feu ».",
      },
    ],
    quote: '« Le pauvre Corailleur Magistral n’aura pas fait long feu. Mais je ne suis pas impressionnée pour autant ! » (Tina Montini)',
    chroniclerNote: 'Note en marge : il m’a insulté pendant tout le combat. C’était, paraît-il, un honneur.',
    traits: ['Corailleur', 'Insolent', 'Champion'],
    relations: [
      { targetName: 'Otomaï', label: 'Réclame ses reliques pour ses potions', kind: 'enemy' },
      { targetName: 'Craqueleur Légendaire', label: 'Les Craqueleurs, cibles des insultes du concours', kind: 'rival' },
    ],
  },
  'boss-1159': {
    epithet: 'Divinité mineure des champignons',
    faction: 'Porcos',
    origin: 'Caverne des Fungus',
    summary:
      "Ougah est une divinité mineure à tête de champignon, peut-être le dieu des champignons comestibles, vénérée surtout par les Porcos. Il agit sur le climat autour de lui pour transférer de l'énergie aux champignons, et c'est lui qui les fait proliférer dans la caverne et le domaine des Fungus.\n\nSon temple, plein de pièges, a été rebâti par ses disciples sur les ruines d'un ancien sanctuaire. Les Porcos sont très pieux, mais leur grand culte reste celui du Dragon Cochon.",
    storyEntries: [
      {
        chapter: 'Caverne des Fungus',
        title: 'Ernesto Rouste',
        description:
          "Campé dans le territoire des Fungus pour parfaire sa maîtrise du Pandawushu, Ernesto Rouste encourage les aventuriers de passage à défier la créature.",
      },
    ],
    quote: '« Je crois en Ougah, mais la seule chose dont j’ai peur, c’est du Dragon Cochon ! Et pourtant Ougah est grand, mon frère ! » (Fwoued)',
    chroniclerNote: 'Note en marge : le grand-père de Fwoued ne croyait pas en Ougah, mais il lui faisait peur parfois. Je le comprends.',
    traits: ['Divinité mineure', 'Fongique', 'Vénéré'],
    relations: [{ targetName: 'Dragon Cochon', label: 'L’autre culte, plus répandu, des Porcos', kind: 'rival' }],
  },
  'boss-4882': {
    epithet: 'Shushess des Katrepat, dernière héritière Vampyre',
    faction: 'Manoir des Katrepat',
    origin: 'Landes de Sidimote',
    summary:
      "Anerice, Shushess des Katrepat, est une démone, ancienne des Shushus de Rushu, et la dernière héritière de la famille Vampyre. De retour après un long exil, elle constate que le Monde des Douze a bien changé, et se réjouit qu'Amakna existe encore.\n\nElle commande une armée de Goules, serviteurs décérébrés frappés par la malédiction de Katrepat, et peut changer quiconque en Goule d'un simple baiser. Elle adore les roses de sang et se montre plus coopérative envers ceux qui lui en offrent. Son nom évoque Anne Rice, l'autrice d'Entretien avec un vampire.",
    storyEntries: [
      {
        chapter: 'Manoir des Katrepat',
        title: 'Le prétendant idéal',
        description:
          "Quitte à être une Vampyre, autant devenir une vampire : Anerice cherche le candidat idéal, sans transiger sur ses exigences. Un vieux vampire au teint pâle et aux yeux rouge sang retient enfin son attention, et elle l'invite à visiter sa demeure.",
      },
    ],
    quote: '« Je pensais m’amuser avec vous, mais vous êtes d’un tel ennui que je préfère en rester là. »',
    chroniclerNote: 'Note en marge : j’ai apporté une rose. Pas de sang. Elle a souri quand même, poliment.',
    traits: ['Démone', 'Aristocrate', 'Exigeante'],
    relations: [{ targetName: 'Les Mille Shushus de Rushu', label: 'Ses anciens pairs', kind: 'mystery' }],
  },
  'boss-928': {
    epithet: 'Éponge géante bâtisseuse des calanques',
    faction: "Calanques d'Astrub",
    origin: "Calanques d'Astrub",
    summary:
      "Mob l'Éponge est une éponge de mer géante des calanques d'Astrub. Il bâtit des édifices de sable en un temps record, et c'est lui qui a construit le château de sable des calanques, autrefois appelé donjon ensablé. Son nom est une référence à Bob l'éponge.\n\nÀ l'ère du Wakfu, il aide Tristepin et ses enfants à remporter un concours de châteaux de sable contre Ruel Stroud et son phorreur.",
    storyEntries: [
      {
        chapter: 'Calanques d’Astrub',
        title: 'La mousse du Capitaine Igloute',
        description:
          "Le Capitaine Igloute prétend avoir récupéré ses objets en mousse en dépeçant Mob l'Éponge. Pour expliquer qu'il s'en soit servi avant de les obtenir, il invoque une machine à voyager dans le temps, construite bien avant qu'il « n'invente les zaaps ».",
      },
    ],
    quote: '« Une énorme mousse des mers… » (Capitaine Igloute)',
    chroniclerNote: 'Note en marge : je n’ai pas cru un mot du Capitaine Igloute. Le château, en revanche, est bien réel.',
    traits: ['Éponge', 'Bâtisseur', 'Bon camarade'],
    relations: [],
  },
  'boss-3460': {
    epithet: 'Le Wa Wabbit dans son armure',
    faction: 'Wabbits',
    origin: 'Île des Wabbits',
    summary:
      "Le Wa Wobot n'est autre que le Wa Wabbit lui-même, revêtu de sa propre armure de Wobot. Perfide, sournois, ambitieux, cruel et tyrannique, Boufwe de son vrai nom a commencé son ascension en inondant le terrier des Wabbits, alors installés en Amakna.\n\nSa garde compte des régiments entiers de Wobots, comme le « Wobot matwicule 53, 2ème classe au 11ème wégiment de wobots de la gawde du Wa », armés de massues wotatives.",
    storyEntries: [
      {
        chapter: 'Île des Wabbits',
        title: 'Xiap',
        description:
          "Wogew l'hewmite se souvient d'un jeune Wabbit, Xiap, qui refusait de conduire un Wobot et d'attaquer les aventuriers parce qu'il voulait faire la paix avec les Lenalds.",
      },
    ],
    quote: '« Wobot matwicule 53, 2ème classe au 11ème wégiment de wobots de la gawde du Wa. Halte-là ! » (Gawde Wabbit)',
    chroniclerNote: 'Note en marge : sous l’armure, toujours le même tyran.',
    traits: ['Wabbit', 'Blindé', 'Tyrannique'],
    relations: [{ targetName: 'Wa Wabbit', label: 'Lui-même, sans son armure', kind: 'family' }],
  },
  'boss-6204': {
    epithet: 'Grande maîtresse kozaru du Dojo du Vent',
    faction: 'Kozarus',
    origin: 'Aerdala, Pandala',
    summary:
      "Shihan est une Kozaru, grande maîtresse du Dojo du Vent en Aerdala, avec son frère Hanshi. Au réveil de Pandala, ils ont remplacé le Maître Pandore comme protecteurs de la région et gardent le sanctuaire des Kozarus, dont ils transmettent le savoir selon un code d'honneur très strict.\n\nElle enseigne le Kin-Fu, fondé sur le souffle du Wukin, et Hanshi le Kang-Fu, fondé sur celui du Wukang. Leur élève le plus emblématique fut Shun Gokong, le singe hurlant. Son sort leur rappelle sans cesse le danger d'être avide de pouvoir.",
    storyEntries: [
      {
        chapter: 'Dojo du Vent',
        title: 'Le parchemin de Shun Gokong',
        description:
          "Une marchande pandawa est accusée de détenir un parchemin portant les symboles du temple de Shun Gokong. Apprenant qu'elle a perdu un fils et qu'elle veut garder ces secrets cachés, Shihan s'excuse et convainc Hanshi de la relâcher.",
      },
    ],
    quote: '« La puissance n’est pas une question de nombre de techniques acquises mais de limites qu’on s’impose à soi-même. »',
    chroniclerNote: 'Note en marge : elle a présenté ses excuses à une Pandawa. Au dojo, on en parle encore.',
    traits: ['Kozaru', 'Maîtresse d’armes', 'Humble'],
    relations: [],
  },
  'boss-799': {
    epithet: 'Mauvaise herbe géante de la grange d’Astrub',
    faction: 'Plantes des champs',
    origin: "Champs d'Astrub",
    summary:
      "Le Tournesol Affamé garde la grange des champs d'Astrub. Avec les plantes des champs, il s'y cache pour dévorer les récoltes de la cité des mercenaires.\n\nIl dépend de Danizzal, la Méryde des mauvaises herbes, qui ne porte pas les paysans d'Astrub dans son cœur. Mawy Inglasse, la propriétaire de la grange, demande aux aventuriers de calmer l'ardeur de ces mauvaises herbes. Sa famille, les Inglasse, doit son nom aux Ingalls de La Petite Maison dans la prairie.",
    storyEntries: [
      {
        chapter: 'Champs d’Astrub',
        title: 'La grange de Mawy',
        description: "Mawy Inglasse ouvre sa grange aux aventuriers pour qu'ils en chassent le Tournesol Affamé et ses plantes.",
      },
    ],
    quote: '« Le Tournesol Affamé et les plantes des champs se cachent dans la grange pour dévorer les récoltes. » (Wiki)',
    chroniclerNote: 'Note en marge : un tournesol qui mange le blé. Les paysans n’ont pas trouvé ça poétique.',
    traits: ['Plante', 'Vorace', 'Nuisible'],
    relations: [],
  },
  'boss-2975': {
    epithet: 'Fantôme de la Maison Fantôme',
    faction: 'Foire du Trool',
    origin: 'Foire du Trool',
    summary:
      "Boostache est le fantôme qui hante la Maison Fantôme de la Foire du Trool, entre la tente de Yova Etna, le tunnel de l'amour et l'arène des Tofus. Les Boostaches sont la principale attraction de la Maison.\n\nLes vivants y viennent pour jouer à se faire peur. Quand Aleb réclame du cuir de boostache prépubère pour la Fête du Trool, Théodoran Ax résume le choix : serrer les fesses en hurlant dans l'oreille de son voisin, ou trouver un autre moyen.",
    storyEntries: [
      {
        chapter: 'Foire du Trool',
        title: 'Le voleur d’âmes',
        description:
          "L'âme de Boostache fait partie de celles que Toungousa réclame pour son rituel au profit de l'esprit Tonam, avec celles de Draegnerys, Kanniboul Ebil, Nelween et du Wa Wobot.",
      },
    ],
    quote: '« Les Boostaches sont l’attraction principale de la Maison Fantôme. » (Théodoran Ax)',
    chroniclerNote: 'Note en marge : j’ai hurlé dans l’oreille de mon voisin. Il ne m’accompagnait pas.',
    traits: ['Fantôme', 'Attraction', 'Farceur'],
    relations: [
      { targetName: 'Yova Etna', label: 'Voisine de la Foire', kind: 'ally' },
      { targetName: 'Toungousa', label: 'Réclame son âme pour un rituel', kind: 'enemy' },
    ],
  },
  'boss-3238': {
    epithet: 'Chafer errant du cimetière d’Amakna',
    faction: "Chafers du cimetière d'Amakna",
    origin: "Cimetière d'Amakna",
    summary:
      "Le Chafer Rōnin est un puissant Chafer, gardien du Donjon des Squelettes. On le reconnaît à ses os noircis par des années d'errance. Comme un rōnin, il a vagabondé des siècles sans maître, guidé seulement par de sombres desseins.\n\nIl a fini par s'installer dans une crypte du cimetière d'Amakna, d'où il dirige les autres Chafers.",
    storyEntries: [
      {
        chapter: 'Cimetière d’Amakna',
        title: 'La crypte',
        description: "Depuis sa crypte, le Rōnin commande les Chafers du cimetière, des archers aux capitaines.",
      },
    ],
    quote: '« Ronin a passé des siècles à vagabonder sans maître, guidé uniquement par de sombres desseins. » (Wiki)',
    chroniclerNote: 'Note en marge : on dit qu’il n’a pas de maître. Les autres Chafers, eux, en ont un.',
    traits: ['Chafer', 'Errant', 'Chef de crypte'],
    relations: [],
  },
  'boss-669': {
    epithet: 'Craqueleur trop gros pour redescendre',
    faction: 'Craqueleurs',
    origin: 'Montagne des Craqueleurs',
    summary:
      "Le Craqueleur Légendaire garde les pitons rocheux de la montagne des Craqueleurs. Il est si gros qu'il ne peut plus redescendre du sommet.\n\nSi dangereux aussi que Krakotte a condamné l'accès aux escaliers des pitons rocheux, pour éviter que des randonneurs ne tombent dessus par mégarde. Les craqueleurs ne sont pas tendres : celui de Laura Soho, assoiffé, a détruit la brasserie du village.",
    storyEntries: [
      {
        chapter: 'Montagne des Craqueleurs',
        title: 'Les escaliers condamnés',
        description: "Pour atteindre le sommet, il faut convaincre Krakotte de rouvrir le chemin qu'elle a fermé.",
      },
    ],
    quote: '« Il faut aimer l’obscurité, et ne pas avoir peur d’affronter un Craqueleur avec une pioche. » (Casper Van Brushing)',
    chroniclerNote: 'Note en marge : le mur de Bonta compte 128 369 pierres de craqueleur. Celui-ci n’y est pas encore.',
    traits: ['Craqueleur', 'Colossal', 'Immobile'],
    relations: [{ targetName: 'Corailleur Magistral', label: 'Les Corailleurs insultent les Craqueleurs chaque année', kind: 'rival' }],
  },
  'boss-939': {
    epithet: 'Chef des rats de Brâkmar',
    faction: 'Rats de Brâkmar',
    origin: 'Égouts de Brâkmar',
    summary:
      "Noir, le chef des rats de Brâkmar, garde les égouts de la cité sombre. Ancien élève de Sphincter Cell, il a combattu aux côtés de son senseï pour chasser Ali Grothor de Bonta. Contrairement à son cousin Blanc, il préfère la discrétion et se sert de ses dagues pour contaminer et assassiner.\n\nLes rats de Brâkmar sont traités en nuisibles, condamnés à suffoquer sous la chaleur de la lave. Noir n'a qu'une idée : conquérir la cité pour vivre enfin à la surface. Il retourne contre les Brâkmariens leurs propres pièges, sacrifie des Sousouris et cherche LA maladie qui les décimera tous.",
    storyEntries: [
      {
        chapter: 'Sousouricière',
        title: 'Les prisonniers',
        description:
          "Tout Brâkmarien pris à faire ses bricoles finit dans la sousouricière, pour divertir Noir et faire pénitence. Il accepte parfois un échange, à condition qu'on lui amène un prisonnier robuste, qui « ne me claquera pas dans les pattes au bout de deux jours ».",
      },
    ],
    quote: '« Entre nos pièges et nos maladies, nous serons un jour capables de nous libérer du joug d’Oto Mustam. »',
    chroniclerNote: 'Note en marge : il m’a traité de vermine. Venant d’un rat, j’ai pris ça pour de la considération.',
    traits: ['Rat', 'Discret', 'Rancunier'],
    relations: [
      { targetName: 'Rat Blanc', label: 'Son cousin', kind: 'family' },
      { targetName: 'Sphincter Cell', label: 'Son ancien senseï', kind: 'ally' },
      { targetName: 'Oto Mustam', label: 'Joug dont il veut libérer les rats', kind: 'enemy' },
      { targetName: 'Brâkmar, la Cité Sombre', label: 'Cité qu’il veut conquérir', kind: 'enemy' },
    ],
  },
  'boss-1188': {
    epithet: 'Maître des quatre éléments du Clos des Blops',
    faction: 'Clos des Blops',
    origin: 'Ouest du lac de Cania',
    summary:
      "Le Blop Multicolore Royal garde l'antre qui s'ouvre à l'ouest du lac de Cania. Il contrôle le pouvoir des quatre éléments et protège son territoire avec les quatre Blops Royaux.\n\nOn n'y entre qu'avec une clef, et Bibiblop se charge du transport, à condition de chanter son refrain avec lui. Ses feuilles sont recherchées jusque dans les cuisines du château d'Amakna.",
    storyEntries: [
      {
        chapter: 'Clos des Blops',
        title: 'L’oubli d’Alain Deix',
        description:
          "Anne Ullaire découvre qu'Alain Deix a oublié d'envoyer l'aventurier dans l'antre du Blop Multicolore Royal. Elle y remédie aussitôt, pendant qu'elle continue à se renseigner sur le Dofus d'Otomaï.",
      },
    ],
    quote: '« Si tu as la clef de l’antre du Blop Multicolore Royal, je peux t’y amener. » (Bibiblop)',
    chroniclerNote: 'Note en marge : je n’ai pas chanté. Bibiblop m’a emmené quand même, déçu.',
    traits: ['Blop', 'Royal', 'Élémentaire'],
    relations: [
      { targetName: 'Blop Coco Royal', label: 'L’un des quatre Blops Royaux', kind: 'family' },
      { targetName: 'Anne Ullaire', label: 'Envoie les aventuriers dans son antre', kind: 'enemy' },
    ],
  },
  'boss-797': {
    epithet: 'Protecteur de la colonie des Scarafeuilles',
    faction: 'Scarafeuilles',
    summary:
      "Le Scarabosse Doré garde le temple des Scarafeuilles et protège leur colonie, dont il peut invoquer les membres immatures.\n\nLes autres scarafeuilles ont chacun leur affinité élémentaire. Lui bénéficie d'une protection équilibrée contre tous les éléments. On le reconnaît à sa cuirasse dorée et à sa corne cristalline.",
    storyEntries: [
      {
        chapter: 'Temple des Scarafeuilles',
        title: 'Les ailes de Scarabosse',
        description:
          "Le Wiki rapporte un conseil : pour voler comme un Piou, accrochez des ailes de Scarabosse à votre ceinture et sautez de la Tour des Ordres de Brâkmar. Avec de la chance, vous ressemblerez à un Corbac écrasé, pour le plus grand plaisir des Brâkmariens et des Corbacs.",
      },
    ],
    quote: '« Sa cuirasse dorée et sa corne cristalline constituent ses principales caractéristiques. » (Wiki)',
    chroniclerNote: 'Note en marge : je n’ai pas essayé les ailes.',
    traits: ['Scarafeuille', 'Cuirassé', 'Protecteur'],
    relations: [],
  },
  'boss-1045': {
    epithet: 'Protecteur de l’arbre Hakam',
    faction: 'Canopée du Kimbo',
    origin: "Île d'Otomaï",
    summary:
      "Le Kimbo protège l'arbre Hakam, au sommet duquel il s'est installé après le départ du dragon Terrakourial et avant l'arrivée d'Otomaï sur l'île. Il semble pouvoir communiquer avec l'arbre, qui l'alerte en cas de danger.\n\nRespecté de toutes les créatures de l'île, il adore jouer avec les aventuriers. Ses techniques de combat, peu conventionnelles, peuvent décimer ses adversaires en quelques secondes : Otomaï et Chachka aiment parier sur la durée des affrontements.",
    storyEntries: [
      {
        chapter: 'Canopée du Kimbo',
        title: 'La voix dans sa tête',
        description:
          "Alors qu'il discutait avec l'arbre Hakam, une voix a pénétré l'esprit du Kimbo et lui a fait perdre le contrôle de son corps. Une fois libéré, il consulte l'arbre, qui sent que le Chêne Mou a lui aussi perdu la clarté de ses pensées.",
      },
    ],
    quote: '« Ki ki kiii… Kimbo te remercie, oui il te remercie ! »',
    chroniclerNote: 'Note en marge : Otomaï avait parié sur moins d’une minute. Il a gagné.',
    traits: ['Joueur', 'Protecteur', 'Imprévisible'],
    relations: [
      { targetName: 'Terrakourial', label: 'Dragon qui occupait l’arbre avant lui', kind: 'mystery' },
      { targetName: 'Otomaï', label: 'Parie sur la durée de ses combats', kind: 'ally' },
      { targetName: 'Chêne Mou', label: 'Lui aussi a perdu la clarté de ses pensées', kind: 'ally' },
    ],
  },
  'boss-2995': {
    epithet: 'Grand roi reproducteur des Kwaks',
    faction: 'Kwaks',
    origin: 'Montagne des Craqueleurs',
    summary:
      "Le Kwakwa, « grand roi reproducteur », garde le Nid du Kwakwa. Cet oiseau géant, imprévisible et hargneux, attaque sans relâche les intrus qui s'aventurent sur son domaine.\n\nIl semble diriger les autres Kwaks, des rapaces agiles au bec tranchant qui défendent son nid à grands coups de bec. Ses œufs frais sont très demandés, jusque chez les gradés de la milice.",
    storyEntries: [
      {
        chapter: 'Nid du Kwakwa',
        title: 'Viande tendre',
        description:
          "Pour nourrir la rumeur selon laquelle un dieu a « un appétit d'oiseau », Théodoran Ax envoie chasser les kwaks qui nichent dans la montagne des Craqueleurs et dans le nid du Kwakwa.",
      },
    ],
    quote: '« Profite de ton passage à Amakna pour me ramener un œuf de Kwakwa frais. » (un maître de milice)',
    chroniclerNote: 'Note en marge : j’ai tenté de prendre un œuf. Le père était à la maison.',
    traits: ['Oiseau géant', 'Hargneux', 'Imprévisible'],
    relations: [],
  },
  'boss-2864': {
    epithet: 'Ancien souverain de Boulgloursville',
    faction: 'Gloursons',
    origin: 'Mont Torrideau, Frigost',
    summary:
      "Le Glourséleste régnait autrefois sur Boulgloursville, cité merveilleuse éclairée par le soleil, aux rues pavées de cire translucide et aux fontaines coulant de nectar. La glaciation de Frigost et la disparition des plantes l'ont contraint à partir.\n\nIl s'est installé dans l'antichambre de la Ruche des Gloursons, au sommet du Mont Torrideau. Il y guide toujours son peuple et surveille de plus près le château du Comte Harebourg. Les Gloursons, grands amateurs de miel, seraient les ancêtres des Pandawas.",
    storyEntries: [
      {
        chapter: 'Ruche des Gloursons',
        title: 'L’euphorie perdue',
        description:
          "Selon le Méryde Guiboun, l'allégresse a quitté le cœur des Gloursons depuis la glaciation. Elle reviendra, et le Glourséleste y travaille.",
      },
    ],
    quote: '« L’allégresse et l’euphorie ont quitté le cœur des Gloursons… mais il sait qu’elles reviendront. » (Wiki, d’après Guiboun)',
    chroniclerNote: 'Note en marge : les Gloursons ont défendu leur miel avec férocité. Je n’en ai pas goûté.',
    traits: ['Glourson', 'Souverain déchu', 'Vigilant'],
    relations: [{ targetName: 'Comte Harebourg', label: 'Dont il surveille le château', kind: 'enemy' }],
  },
  'boss-4621': {
    epithet: 'Scordion muté par l’Épice',
    faction: 'Cimetière des Mastodontes',
    origin: 'Saharach',
    summary:
      "Le Mantiscore garde le cimetière des Mastodontes, un cimetière d'ossements dont l'envergure donne le vertige. Ce guerrier au tempérament aiguisé serait un ancien Scordion bleu, dégénéré par une surexposition à l'Épice. Une flûte est faite pour l'endormir.\n\nDes échantillons prélevés sur lui révèlent une forte concentration d'Épice dans son métabolisme. Le rapport de Cormac Gargan a attiré l'attention de Bénédicte Gesser : d'où vient cette concentration, comment la créature y a-t-elle survécu, et quel lien avec son aspect ?",
    storyEntries: [
      {
        chapter: 'Saharach',
        title: 'Le rapport Gargan',
        description:
          "Cormac Gargan est ravi de l'intérêt suscité par son rapport. La taille de l'appendice caudal du Mantiscore, dit-il, « ferait crever de jalousie un Ecaflip ».",
      },
    ],
    quote: '« Vous verriez la taille de son appendice caudal… » (Cormac Gargan)',
    chroniclerNote: 'Note en marge : j’ai vu la queue. Je confirme le rapport.',
    traits: ['Scordion muté', 'Aiguisé', 'Saturé d’Épice'],
    relations: [{ targetName: 'Père Ver', label: 'Lui aussi au cœur du mystère de l’Épice', kind: 'mystery' }],
  },
  'boss-5319': {
    epithet: 'Roi des Nimbos Martegel',
    faction: 'Clan Martegel',
    origin: 'Mont Torrideau, Frigost',
    summary:
      "Dazak Martegel règne sur les Nimbos Martegel, dans les profondeurs du Mont Torrideau, et tient sa cour dans sa brasserie. Ronchon et méfiant, il traite les visiteurs de « nintrus », mais apprécie les adversaires qui ne retiennent pas leurs coups : « ça me change des courbettes habituelles ! »\n\nIl tient un livre de comptes. Il ne s'agit pas de la trésorerie, mais de « vieux comptes à régler » : son cahier de doléances, sa bible des rancunes, où sont consignés tous les affronts faits à son clan. Pour les Martegel, la parole donnée est sacrée.",
    storyEntries: [
      {
        chapter: 'Brasserie du roi Dazak',
        title: 'Le marteau des Martegel',
        description:
          "Il y a mille ans, les Nimbos Vert-de-gris de la reine Tressa juraient de garder le portail par lequel les Crocodailles avaient envahi Amakna. Le grand-père de Dazak combattit à ses côtés contre les troupes du Saigneur de jade. Quand un aventurier lui rapporte le marteau runique de son clan, Dazak n'en croit pas ses yeux.",
      },
      {
        chapter: 'Royaume de Martegel',
        title: 'Les Ninsoumis',
        description:
          "Opposés au roi, les Ninsoumis de Junlak Mechanlon prennent en otage le général Dourak pour faire plier Dazak.",
      },
    ],
    quote: '« Je suis de mauvais poil, et me faire taper dessus par le premier nimbécile venu ne va pas me mettre de bonne humeur ! »',
    chroniclerNote: 'Note en marge : j’ai vérifié son livre de comptes. Mon nom n’y est pas. Pas encore.',
    traits: ['Nimbo', 'Rancunier', 'Homme de parole'],
    relations: [
      { targetName: 'Tressa Vert-de-gris', label: 'Reine aux côtés de qui son grand-père combattit', kind: 'ally' },
      { targetName: 'Les Nimbos', label: 'Son peuple', kind: 'ally' },
    ],
  },
  'boss-4860': {
    epithet: 'Chef du clan Magik Riktus',
    faction: 'Clan Magik Riktus',
    origin: 'Route des Roulottes',
    summary:
      "Choudini dirige le clan Magik Riktus et voue une obsession à la prestidigitation, même s'il bute sur le mot. En 647, il installe son clan sur la Route des Roulottes : avec des membres dispersés sur toutes les routes du Monde des Douze, une base fixe facilitait les représentations, les rassemblements et la surveillance du butin. Son nom renvoie à Harry Houdini, le maître de l'évasion.\n\nLes querelles entre les partisans de MC Dimote et ceux de Vegessus menacent le clan de l'intérieur. Depuis l'affaire avec la tribu ouginak des Bermanes, elles le menacent aussi de l'extérieur.",
    storyEntries: [
      {
        chapter: 'Route des Roulottes',
        title: 'L’affaire des Bermanes',
        description:
          "Pour apaiser les Ouginaks, Choudini a dû consigner Vegessus à son campement, l'obliger à présenter des excuses et céder une part non négligeable des recettes du clan. Le prochain fauteur de troubles risque de servir à son tour de « découpage d'être vivant dans une boîte ».",
      },
    ],
    quote: '« Tu as fait échouer mon tour de prestiditidigi… presdigiditi… presgitidi… de magie ! »',
    chroniclerNote: 'Note en marge : il m’a reproché mon manque de politesse. J’ai eu le tort d’applaudir trop tôt.',
    traits: ['Prestidigitateur', 'Chef de clan', 'Susceptible'],
    relations: [],
  },
  'boss-6326': {
    epithet: 'Gardienne de la bambusaie de Plantala',
    faction: 'Esprit du Bois',
    origin: 'Plantala, Pandala',
    summary:
      "Damadrya était une forestière pandawa, envoyée par la Daimya Hikomi enquêter sur les attaques que subissaient les bûcherons de Plantala. Sur place, elle découvre une bambusaie presque vide, surexploitée : il faut trois ans à un bambou pour mûrir, et les bûcherons fauchaient les jeunes tiges comme du blé mûr.\n\nElle rencontre l'esprit du Bois, qui la métamorphose. Elle ne se considère plus comme une Pandawa, et son engagement envers la Daimya a pris fin. Elle fait désormais corps avec la forêt et la défend contre la cupidité des bûcherons, même si elle entend parfois encore la voix de la Déesse, qui approuve son choix.",
    storyEntries: [
      {
        chapter: 'Sous le bois de la colère',
        title: 'Kykori',
        description:
          "Damadrya découvre que quelqu'un a organisé ce pillage pour son profit. Réveillés par l'esprit du Bois, les Plantalas ont fait de nombreuses victimes. Mais le scribe retrouvé mort n'a pas été tué par une créature végétale : il voulait révéler la vérité. Pour elle, Kykori doit payer.",
      },
    ],
    quote: '« Le bois devient armure et brise les haches. La forêt reprend ses droits. »',
    chroniclerNote: 'Note en marge : elle a accepté mon présent. « Les arbres n’oublient pas », a-t-elle ajouté.',
    traits: ['Métamorphosée', 'Protectrice', 'Inflexible'],
    relations: [{ targetName: 'Daimya Hikomi', label: 'Souveraine qu’elle a cessé de servir', kind: 'mystery' }],
  },
  'boss-1071': {
    epithet: 'Gardien du Goulet du Rasboul',
    faction: 'Rasbouls',
    origin: "Île d'Otomaï",
    summary:
      "Silf, le Rasboul Majeur, est un adversaire redouté à l'apparence végétale. Il protège le Goulet du Rasboul, un laboratoire abandonné qui date de l'ancienne civilisation de l'île d'Otomaï, et où la nature a depuis repris ses droits.\n\nRazbitume garde l'entrée et n'y laisse passer que ceux qui ont triomphé de Gourlo le Terrible. Silf invoque des Rasbouls Mineurs capables de lui rendre toute son énergie, et peut échanger sa place avec un adversaire.",
    storyEntries: [
      {
        chapter: 'Île d’Otomaï',
        title: 'La clef du laboratoire',
        description:
          "Mulèze ne laisse entrer dans le laboratoire du Tynril que les aventuriers qui ont vaincu Silf : s'ils y parviennent, c'est lui qui leur donne la clef.",
      },
    ],
    quote: '« Je suis persuadé que tu veux franchir cette porte… Sais-tu qu’elle mène au Goulet du Rasboul ? » (Razbitume)',
    chroniclerNote: 'Note en marge : à peine blessé, il s’est fait soigner par ses petits. J’ai recommencé trois fois.',
    traits: ['Végétal', 'Redouté', 'Gardien'],
    relations: [
      { targetName: 'Gourlo le Terrible', label: 'Il faut l’avoir vaincu pour entrer au Goulet', kind: 'mystery' },
      { targetName: 'Tynril Ahuri', label: 'Le vaincre ouvre le laboratoire du Tynril', kind: 'mystery' },
    ],
  },
  'boss-226': {
    epithet: 'Singe vénéré des Kannibouls',
    faction: 'Kannibouls',
    origin: 'Île de Moon',
    summary:
      "Moon est un petit singe que les Kannibouls vénèrent comme une divinité. Capturé avec sa tribu par le pirate Tenoklok, il vole la clef de son gardien et le marteau magique du capitaine, capable de créer des tempêtes. Maladroit, il déclenche par erreur une tornade qui pulvérise le navire.\n\nÉchoué sur l'île d'Oom, il croise les Kannibouls, qui préfèrent le désigner comme l'Astrosouffleur plutôt que de le manger : l'élu qui réveillerait le volcan et enverrait leur navire céleste sur la lune. Il s'installe au sommet du plus grand arbre de l'île, qui finira par porter son nom.",
    storyEntries: [
      {
        chapter: 'Île de Moon',
        title: 'Le Chouque et le Darkli Moon',
        description:
          "Capturé par le Chouque, Moon active en jouant aux fléchettes une malédiction vaudou qui change l'équipage en morts-vivants et le capitaine en fantôme. Enfermé par vengeance, il libère sa part obscure, le Darkli Moon, qu'il doit ensuite vaincre lui-même. Pendant la bataille, le navire céleste s'élève puis retombe, et l'île prend la forme d'un croissant de lune.",
      },
    ],
    quote: '« Moon tire sa puissance de son marteau magique, ancienne propriété des pirates, capable de créer des tempêtes. » (Wiki)',
    chroniclerNote: 'Note en marge : il m’a regardé avec un air espiègle, un marteau à la main. J’ai reculé.',
    traits: ['Singe', 'Malin', 'Maladroit'],
    relations: [
      { targetName: 'Le Chouque', label: 'Pirate qu’il a changé en fantôme sans le vouloir', kind: 'enemy' },
      { targetName: 'Kanniboul Ebil', label: 'Les Kannibouls le vénèrent', kind: 'ally' },
    ],
  },
  'boss-940': {
    epithet: 'Chef des rats de Bonta, fine lame',
    faction: 'Rats de Bonta',
    origin: 'Égouts de Bonta',
    summary:
      "Blanc garde les égouts de Bonta. Avec son cousin Noir, il a recueilli et soigné Sphincter Cell après sa défaite contre Ali Grothor. Pour les remercier, le maître leur a enseigné l'art du combat et sa technique secrète, la Calligriffe.\n\nIl aurait aussi appartenu à l'Ordre des fines lames, où il a appris à manier la rapière. Panache et tirades à l'appui, il se pose en « gentilrat » et réserve ses secrets « au plus blanc des rats de Bonta ».",
    storyEntries: [
      {
        chapter: 'Égouts de Bonta',
        title: 'Le sauvetage de Noir',
        description:
          "Quand Noir est enlevé par Don Groleone, Sphincter Cell et Blanc volent à son secours. Apprenant qu'Ali Grothor compte lui aussi rendre visite au marchand, Blanc part libérer les rats que ce dernier retient prisonniers.",
      },
    ],
    quote: '« Certes oui, c’est mon vice, déplaire est mon plaisir et j’aime qu’on me haïsse ! »',
    chroniclerNote: 'Note en marge : il m’a reproché d’avoir saccagé son garde-manger. « Ce genre d’affaire se règle en privé. »',
    traits: ['Rat', 'Bretteur', 'Panache'],
    relations: [
      { targetName: 'Rat Noir', label: 'Son cousin', kind: 'family' },
      { targetName: 'Sphincter Cell', label: 'Lui a enseigné la Calligriffe', kind: 'ally' },
    ],
  },
  'boss-4453': {
    epithet: 'Rejeton du culte de Koutoulou',
    faction: 'Culte de Koutoulou',
    origin: 'Abysses de Sufokia',
    summary:
      "La Larve de Koutoulou garde le temple de Koutoulou, dressé sur le plateau de R'lyugluglu, dans les abysses de Sufokia. On sait bien peu de chose de cette entité : née d'une union interdite entre la Méryde Ansôh et Hulhu, elle serait prisonnière d'un autre monde, ce qui vaut sans doute mieux.\n\nSes fidèles psalmodient « Ia ! Ia ! Fhtagn ! ». Ceux qui nagent jusqu'au temple n'en reviennent pas indemnes. Justine Smousse en ressort changée en « Celle qui fut Justine Smousse », et Johan Gusstafen ne trouve plus le sommeil.",
    storyEntries: [
      {
        chapter: 'Temple de Koutoulou',
        title: 'Bethel Akarna',
        description:
          "En 492, le mage renégat Bethel Akarna voulut profiter d'un alignement des étoiles pour réveiller le dragon Bolgrot et forger, avec son âme, un Dofus capable de libérer Koutoulou.",
      },
    ],
    quote: '« Nous aurions dû écouter notre instinct et ne jamais nager jusque dans le temple de Koutoulou. » (Johan Gusstafen)',
    chroniclerNote: 'Note en marge : je n’ai rien noté de plus. Je préfère ne pas me souvenir.',
    traits: ['Indicible', 'Abyssal', 'Vénéré'],
    relations: [{ targetName: 'Bethel Akarna', label: 'A voulu libérer Koutoulou', kind: 'ally' }],
  },
  'boss-3828': {
    epithet: 'Chef des Krobes dans le ventre de Kidibom',
    faction: 'Krobes',
    origin: 'Ventre de la baleine Kidibom, Frigost',
    summary:
      "Le Protozorreur garde le ventre de la baleine de Frigost. Il commande les Krobes, des macro-organismes qui ont contaminé la baleine Kidibom et envahissent désormais le roc des Salbatroces.\n\nIl est particulièrement résistant à la mort : avec assez de temps, il régénère à volonté les différentes parties de son anatomie. Il est aussi très contagieux, et la zinuzide qu'il transmet aux Douziens résiste même aux soins d'un Eniripsa.",
    storyEntries: [
      {
        chapter: 'Roc des Salbatroces',
        title: 'Le rituel de Jangakuq',
        description:
          "Pour être efficace, le rituel de Jangakuq exige de brûler régulièrement une partie du corps boursouflé de la plus grosse des créatures infectieuses. Il faut donc s'aventurer dans les entrailles de Kidibom.",
      },
    ],
    quote: '« Il est temps pour toi de t’aventurer dans les entrailles de Kidibom afin d’y combattre le Protozorreur qui s’y cache. » (Jangakuq)',
    chroniclerNote: 'Note en marge : je me suis lavé les mains trois fois en sortant. Par précaution.',
    traits: ['Parasite', 'Régénérant', 'Contagieux'],
    relations: [],
  },
  'boss-2942': {
    epithet: 'Gobelin qui garde la « précieuse » de Sakaï',
    faction: 'Gobelins de Sakaï',
    origin: 'Mines de Sakaï, Frigost',
    summary:
      "Grolloum, un gobelin brutal et cupide selon ses pairs, a repris le contrôle des mines de Sakaï avec son gang après le départ de N, le Maudit de l'île de Sakaï. Lors de la rébellion des gobelins des glaces, il s'est emparé de la pépite géante, qu'il appelle désormais sa « précieuse ». Certains gobelins le jugent indigne de la posséder.\n\nIl parle un charabia codé : chaque lettre décalée d'un cran dans l'alphabet. Une fois déchiffré, il accuse le visiteur de vouloir voler sa précieuse et rappelle que le Comte les a abandonnés sans dire où elle était cachée.",
    storyEntries: [
      {
        chapter: 'Mines de Sakaï',
        title: 'Le cambriolage d’Ereziah',
        description:
          "Des voleurs ont malmené les gardiens d'Ereziah Melkewel, saccagé son laboratoire et emporté des outils de forgemagie. L'enquête désigne les Brâkmariens, peut-être aidés par Grolloum, qu'Ereziah propose d'interroger directement.",
      },
    ],
    quote: '« Upb fttbzfs fncspvjmmfs npb. Npb qbt tuvqjef. » (« Toâ essayer embrouiller moâ. Moâ pas stupide. »)',
    chroniclerNote: 'Note en marge : j’ai mis une heure à le déchiffrer. Il n’avait rien d’aimable à dire.',
    traits: ['Gobelin', 'Cupide', 'Méfiant'],
    relations: [
      { targetName: 'Comte Harebourg', label: '« Comte avoâr abandonné nous »', kind: 'enemy' },
      { targetName: 'Ereziah Melkewel', label: 'Le soupçonne d’avoir aidé ses cambrioleurs', kind: 'enemy' },
    ],
  },
  'boss-6903': {
    epithet: 'Directeur de l’Akadémie des Gobs',
    faction: 'Akadémie des Gobs',
    origin: 'Campement des Gobelins',
    summary:
      "Grunob a fondé l'Akadémie des Gobs. Derrière ses airs de vieux grincheux, il veut aider les jeunes Gobelins du campement, même si son propre manuel montre à quel point les enseignements de l'Akadémie sont stupides.\n\nSes cours sont sans cesse perturbés par les bagarres entre élèves et les assauts des Bworks du Bworknroll. L'école attire pourtant chaque année davantage d'élèves. Il voudrait recruter, mais il est l'un des seuls Gobelins capables d'enseigner. Il a un chacha, Dagobert.",
    storyEntries: [
      {
        chapter: 'Akadémie des Gobs',
        title: 'Gob Ross',
        description:
          "Grunob garde un bon souvenir du petit Gob Ross. Pendant que les autres faisaient des batailles de crottes de nez, lui s'en servait pour dessiner des soleils.",
      },
    ],
    quote: '« Mon pauvre Dagobert ! Oh, viens là mon chacha, ils t’ont tout ébouriffé… »',
    chroniclerNote: 'Note en marge : un Bwork a saccagé le labo en plein cours. « Quelques traumatismes crâniens, mais aucun décès. » Le directeur en était fier.',
    traits: ['Gobelin', 'Grincheux', 'Pédagogue'],
    relations: [],
  },
  'boss-3945': {
    epithet: 'Chef des Vilinsekts du grenier de Kerubim',
    faction: 'Vilinsekts',
    origin: 'Grenier de la brocante de Kerubim, Astrub',
    summary:
      "Kankreblath et ses Vilinsekts se sont installés dans le grenier de la boutique de Kerubim Crépin. Ils ont été engagés par Cendre Mystigrize, la sœur de Kerubim, pour voler la croquette magique du brocanteur. Cette croquette permet aux enfants d'Ecaflip d'ouvrir un portail vers Ecaflipus.\n\nL'Ecaflip les a payés en nourriture, de quoi « nous gaver comme des porkass ». Ils ont percé un trou dans la boîte dorée où Crépin rangeait la croquette, et Kankreblath la considère désormais comme sienne.",
    storyEntries: [
      {
        chapter: 'Cache de Kankreblath',
        title: 'Le raz-de-marée',
        description:
          "Menacé, Kankreblath fait le malin avec sa garde rapprochée (« c'est pas la taille qui compte »), puis panique : rien de pire pour un Vilinsekt qu'un endroit qui empeste la propreté.",
      },
    ],
    quote: '« Crépin en voulait plus, il l’avait mis dans une vieille boîte dorée au lieu de le porter… Il est à moi maintenant ! À MOI ! »',
    chroniclerNote: 'Note en marge : il a fait l’innocent en se grattant la carapace. Ça n’a trompé personne.',
    traits: ['Vilinsekt', 'Sournois', 'Goinfre'],
    relations: [{ targetName: 'Kerubim Crépin', label: 'Brocanteur dont il a volé la croquette', kind: 'enemy' }],
  },
  'boss-3564': {
    epithet: 'Multiman né de l’ombre d’Ereziah',
    faction: 'Multimen',
    origin: "Laboratoire d'Ereziah Melkewel",
    summary:
      "Ombre est un Multiman, créé par Ereziah Melkewel à partir de l'essence du Dofus Ébène et de l'ombre de l'alchimiste. Un dragœuf noir devait entrer dans le procédé, mais il était trop hargneux et s'est échappé du laboratoire.\n\nSolitaire et réservé, Ombre devient menaçant, et Ereziah l'exile dans la Dimension Obscure. Le Comte Harebourg l'en fait évader, s'aperçoit que les pouvoirs des Multimen ne lui servent à rien, et les enferme dans la glace. C'est Sylargh qui le libère.",
    storyEntries: [
      {
        chapter: 'Bonta',
        title: 'L’armée des ombres',
        description:
          "À Bonta, Ombre tue un prêtre et dérobe l'œil noir de Grougalorasalar pour lever une armée des ombres. Fasciné par la particule de Vide emprisonnée dans la Pyramide Ocre, il envoie régulièrement l'une de ses répliques tenter de la libérer.",
      },
    ],
    quote: '« Solitaire, réservé, Ombre finit par se montrer menaçant. » (Wiki)',
    chroniclerNote: 'Note en marge : j’ai cru le voir derrière moi en écrivant ces lignes. C’était ma propre ombre. Je crois.',
    traits: ['Multiman', 'Solitaire', 'Menaçant'],
    relations: [
      { targetName: 'Ereziah Melkewel', label: 'Son créateur, qui l’a exilé', kind: 'family' },
      { targetName: 'Dofus Ébène', label: 'Dont l’essence l’a façonné', kind: 'mystery' },
      { targetName: 'Comte Harebourg', label: 'L’a fait évader puis enfermé dans la glace', kind: 'enemy' },
      { targetName: 'Sylargh', label: 'L’a libéré de la glace', kind: 'mystery' },
      { targetName: 'Grougalorasalar', label: 'Dont il a dérobé l’œil noir', kind: 'enemy' },
    ],
  },
  'boss-382': {
    epithet: 'Prince des Tofus d’Amakna',
    faction: 'Tofus',
    origin: "Champs d'Amakna",
    summary:
      "Le Tofu Royal est un vrai prince. Plus grand que ses semblables, il garde pourtant l'air espiègle et leste des Tofus, et son plumage doré comme sa couronne lui donnent une majesté incontestable.\n\nGardien farouche de son territoire et de son peuple, il ne laisse jamais un sujet le bec dans l'eau et tient à ses petits Tofus comme à la prunelle de ses œufs. Depuis son Tofulailler, il veille sur les champs d'Amakna, qu'il considère comme son royaume.",
    storyEntries: [
      {
        chapter: 'Champs d’Amakna',
        title: 'L’œuf de monarque',
        description:
          "Quand une devinette parle d'un « œuf de monarque », Alain Bougredegrain n'hésite pas : c'est l'œuf du Tofu Royal.",
      },
    ],
    quote: '« L’œuf de monarque, c’est l’œuf du Tofu Royal. » (Alain Bougredegrain)',
    chroniclerNote: 'Note en marge : Kazy Inglasse m’a envoyé ramasser ses fientes. Même royales, ce sont des fientes.',
    traits: ['Tofu', 'Royal', 'Protecteur'],
    relations: [],
  },
  'boss-3996': {
    epithet: 'Première des Arak-Haï',
    faction: 'Arak-Haï',
    origin: 'Forêt des Abraknydes',
    summary:
      "Nyée n'était qu'une simple arakne quand elle s'est retrouvée par accident au milieu d'un rituel de malédiction de l'Abraknyde Ancestral. Sa taille a considérablement augmenté, mais elle a refusé d'entrer à son service et quitté la forêt sombre pour s'emparer du bois alentour.\n\nElle a installé son antre sous la maison de Saule, un disciple de Sadida, pour y donner naissance à une race d'arachnides géants, les Arak-Haï. La malédiction a son prix : si elle quitte la forêt des Abraknydes, l'enchantement se rompt et elle redevient la petite arakne d'autrefois. Son titre est un jeu de mots sur « araignée ».",
    storyEntries: [
      {
        chapter: 'Forêt des Abraknydes',
        title: 'Les ambitions de la Reine',
        description:
          "Nyée règne désormais sur ces bois. Bientôt, promet-elle, toute la forêt des Abraknydes appartiendra aux Arak-Haï.",
      },
    ],
    quote: '« Je ne ssssuis pas une ssssimple arakne… Je ssssuis une Arak-haï ! La première et la plus puisssssante de ma race. »',
    chroniclerNote: 'Note en marge : elle a menacé de lâcher ses exécutrices à mes trousses. Je suis parti avant.',
    traits: ['Arak-Haï', 'Maudite', 'Ambitieuse'],
    relations: [{ targetName: 'Abraknyde Ancestral', label: 'Son rituel l’a transformée ; elle a refusé de le servir', kind: 'enemy' }],
  },
  'boss-1051': {
    epithet: 'Capitaine pirate de l’Arche d’Otomaï',
    faction: "Pirates de l'Arche",
    origin: "Arche d'Otomaï",
    summary:
      "Gourlo le Terrible, capitaine pirate, s'est emparé de l'Arche d'Otomaï lors d'un détour du navire près de l'île de Moon. Ses pirates se sont cachés dans la cale et ont décimé l'équipage du capitaine Flams à la nuit tombée.\n\nGourlo a pris le commandement, mais il est incapable de distinguer sa droite de sa gauche, et il a mené le navire au naufrage sur l'île d'Otomaï. On raconte qu'il avait un faible pour Armada, une capitaine au caractère explosif qui disposait, au siècle dernier, de la plus grande flotte du monde.",
    storyEntries: [
      {
        chapter: 'Arche d’Otomaï',
        title: 'Le capitaine Flams',
        description:
          "Flams refuse de quitter son navire. Faute de pouvoir l'emporter contre des pirates plus nombreux, il cherche des aventuriers dignes d'affronter Gourlo. Une victoire ne suffira pas à chasser les pirates, mais « petit à petit », il reprendra ce qui lui appartient. Razbitume exige d'ailleurs cette victoire avant d'ouvrir le Goulet du Rasboul.",
      },
    ],
    quote: '« Un bon capitaine ne quitte jamais son navire. » (Capitaine Flams)',
    chroniclerNote: 'Note en marge : on m’a dit « à bâbord ». Gourlo a tourné à tribord. Voilà toute l’histoire de ce naufrage.',
    traits: ['Pirate', 'Mutin', 'Sans boussole'],
    relations: [
      { targetName: 'Silf le Rasboul Majeur', label: 'Le vaincre ouvre le Goulet du Rasboul', kind: 'mystery' },
      { targetName: 'Otomaï', label: 'Il a fait naufrage sur son île', kind: 'mystery' },
    ],
  },
  'boss-800': {
    epithet: 'Justicier masqué des Tofus',
    faction: 'Tofus',
    origin: 'Amakna',
    summary:
      "Le Batofu est un justicier masqué qui protège ses congénères. Il communique avec les Douziens en battant des ailes pour écrire dans le sable. Les becs de Batofu, eux, sont très prisés des archers d'Amakna pour leurs flèches.\n\nIl a longtemps vécu au coin des Tofus, au sud d'Astrub. Il a depuis rejoint le Tofu Royal dans le Tofulailler d'Amakna : dans l'ombre de son souverain, il veille sur les champs, et ceux qui s'en prennent à ses tofus se heurtent à sa vision implacable de la justice.",
    storyEntries: [
      {
        chapter: 'Astrub',
        title: 'Le restaurant de tofus',
        description:
          "Quand ouvre à Astrub un restaurant rapide qui sert du tofu, le Batofu décide de mettre fin à l'exploitation de ses congénères. Sabotages et ruptures de stock se succèdent, les clients se plaignent, les fournitures disparaissent, et le restaurant finit par fermer.",
      },
    ],
    quote: '« Le Batofu est un justicier masqué désireux de protéger ses congénères. » (Wiki)',
    chroniclerNote: 'Note en marge : il a écrit quelque chose dans le sable. Le vent l’a effacé avant que je le lise.',
    traits: ['Tofu', 'Justicier', 'Masqué'],
    relations: [{ targetName: 'Tofu Royal', label: 'Souverain qu’il sert dans l’ombre', kind: 'ally' }],
  },
  'boss-3556': {
    epithet: 'Grande Matriarche des Kanigs',
    faction: 'Kanigs des Dents de Pierre',
    origin: 'Dents de Pierre, Plaines de Cania',
    summary:
      "Kanigroula, une Sram, est la fille d'un chasseur émérite qui aurait préféré un fils. Pour gagner sa reconnaissance, elle se passionne pour la chasse aux kanigrous et vise le record de Sim le Soft.\n\nUn jour, un kanigrou lui révèle, pour sauver sa vie, l'existence d'une île de la mer d'Asse peuplée de tribus entières de sa race. Contre toute attente, les bêtes la vénèrent. Elle fait tomber les têtes de toutes les matriarches et devient la Grande Matriarche. Son nouveau peuple la rebaptise Kanigroula et l'accompagne jusqu'aux Dents de Pierre, au nord des plaines de Cania.",
    storyEntries: [
      {
        chapter: 'Grotte de Kanigroula',
        title: 'Si mon père était là',
        description: "Vaincue, Kanigroula invoque encore son père, qui jetterait les entrailles de l'intrus en pâture aux chachyènes.",
      },
    ],
    quote: '« Si mon père était là, il t’ouvrirait le ventre pour jeter tes entrailles en pâture aux chachyènes ! »',
    chroniclerNote: 'Note en marge : elle a promis de se tailler un manteau dans ma peau. J’ai gardé ma peau.',
    traits: ['Sram', 'Chasseuse', 'Impitoyable'],
    relations: [],
  },
  'boss-2986': {
    epithet: 'Le plus redoutable des Bléros',
    faction: 'Bléros',
    origin: 'Crocs de Verre, Frigost',
    summary:
      "Comme les autres Bléros, Kolosso doit ses pouvoirs à la magie combinée de Missiz Frizz et de Nileza. Missiz Frizz jugeait les Bléros ratés et a ordonné au professeur Xa de les éliminer. Xa a refusé et s'est enfui avec ses protégés dans les Crocs de Verre.\n\nXa a entraîné Kolosso spécialement pour vaincre Missiz Frizz et prendre leur revanche sur la forgemage. C'est le plus redoutable de son espèce : ses griffes acérées déchirent tout ce qui passe à sa portée. Son nom renvoie à Colossus, des X-Men.",
    storyEntries: [
      {
        chapter: 'Crocs de Verre',
        title: 'La capture',
        description: "Jamy Rocaille cherche des volontaires qui ont déjà vaincu le Kolosso pour l'aider à le capturer.",
      },
    ],
    quote: '« Kolosso est le plus redoutable de son espèce. » (Wiki)',
    chroniclerNote: 'Note en marge : le professeur Xa le couve comme un fils. Un fils aux griffes de métal.',
    traits: ['Bléro', 'Colossal', 'Entraîné'],
    relations: [
      { targetName: 'Missiz Frizz', label: 'Créatrice qui voulait l’éliminer', kind: 'enemy' },
      { targetName: 'Nileza', label: 'Co-autrice de sa mutation', kind: 'mystery' },
    ],
  },
  'boss-3384': {
    epithet: 'Cordonnier devenu bourreau du Comte',
    faction: 'Château Harebourg',
    origin: 'Amakna, puis Frigost',
    summary:
      "Klime était un cordonnier de renom, que Hogmeiser recruta dans l'Ordre du Cul Botté. Se croyant meilleur que les trois autres membres, il mit en vente une paire de bottes surpuissantes. Ses pairs remplacèrent les bottes par des inoffensives, simulèrent sa mort (un accident sur une gelée) et l'enfermèrent dans la cave de l'atelier.\n\nIl s'évada grâce à son coupe-cuir, se vengea de Hogmeiser, dont les Bouftous dévorèrent les restes, et fuit à Frigost sous le nom d'Emilk. Il y tint une boutique avec Candice Yonéhair, dans l'amour et la luxure.",
    storyEntries: [
      {
        chapter: 'Frigost',
        title: 'Candice',
        description:
          "Dix ans plus tard, Arthur Luthuthu, probablement envoyé par Bowisse, retrouve sa trace. Klime le tue dans sa boutique puis avoue tout à Candice, qui s'enfuit dans la nuit, horrifiée.",
      },
      {
        chapter: 'Château Harebourg',
        title: 'La Clepsydre',
        description:
          "Klime rejoint le Comte Harebourg et fournit tabliers, sacs et matériel aux artisans de la Clepsydre. Il a toujours eu un penchant pour la cruauté, et la glaciation a fait de lui un véritable sadique.",
      },
    ],
    quote: '« Ayant toujours eu un penchant pour la cruauté, la glaciation aura fait de lui un véritable sadique. » (Wiki)',
    chroniclerNote: 'Note en marge : ses bottes sont superbes. Je n’ai pas demandé l’adresse du cordonnier.',
    traits: ['Cordonnier', 'Sadique', 'Rancunier'],
    relations: [
      { targetName: 'Comte Harebourg', label: 'Seigneur qu’il sert pour la Clepsydre', kind: 'ally' },
      { targetName: 'Hogmeiser', label: 'L’a recruté, puis trahi ; il s’est vengé', kind: 'enemy' },
      { targetName: 'Bowisse', label: 'Ancien pair qui l’a fait traquer', kind: 'enemy' },
      { targetName: 'Ordre du Cul Botté', label: 'Son ancienne confrérie', kind: 'enemy' },
    ],
  },
  'boss-4051': {
    epithet: 'Ancien capitaine de la milice céleste',
    faction: "Chafers d'Incarnam",
    origin: "Cimetière d'Incarnam",
    summary:
      "De son vivant, Kardorim était capitaine de la milice céleste d'Incarnam, chargée de protéger les nouveaux incarnés. Après sa mort, la malédiction du cimetière d'Incarnam l'a tiré de son sommeil éternel et changé en Chafer.\n\nIl est devenu le chef de guerre des Chafers du cimetière, qu'il essaie de discipliner tant bien que mal depuis son tombeau. Au combat, il invoque Kardorib, son fidèle compagnon.",
    storyEntries: [
      {
        chapter: 'Crypte d’Incarnam',
        title: 'La vie de mort',
        description:
          "Kardorim n'aime pas voir des aventuriers dans sa crypte, mais il leur trouve un mérite : rien de tel qu'une bonne bagarre contre les vivants pour resserrer les rangs des morts. Il rêve qu'un jour morts et vivants coexistent sans se taper dessus.",
      },
    ],
    quote: '« Crois-moi, je préférerais être ailleurs… la vie de mort n’est pas de tout repos. »',
    chroniclerNote: 'Note en marge : un capitaine reste un capitaine, même mort. Il m’a fait mettre au garde-à-vous.',
    traits: ['Chafer', 'Ancien milicien', 'Désabusé'],
    relations: [],
  },
  'boss-2854': {
    epithet: 'Vieux Boufmouth de guerre des serres de Frigost',
    faction: 'Boufmouths',
    origin: 'Champs de Frigost',
    summary:
      "Certains paysans le surnomment « le roi des Boufmouths ». Le Royalmouth est un vieux Boufmouth de guerre, plus coriace, plus malin et plus vicieux que ses congénères. Il a pris la tête d'un troupeau et s'est installé dans une grande serre des champs de Frigost, où il a pris goût à la chaleur de la vapeur.\n\nCes serres sont l'endroit le plus chaud de l'île après le volcan. Truffo et les siens y cultivent des plantes qu'ils comptent replanter quand l'âge de glace sera fini. Faute de pouvoir déloger le Royalmouth, pantouflard aux réactions disproportionnées, les paysans encouragent les aventuriers à lui botter l'arrière-train, en espérant qu'il finira par partir.",
    storyEntries: [
      {
        chapter: 'Serres de Frigost',
        title: 'L’affront',
        description:
          "Le Royalmouth a fait un affront à l'épouse de Truffo. Celui qui le venge obtient l'accès au transporteur de la compagnie Asfog et Fils.",
      },
    ],
    quote: '« Tu te trouves devant l’endroit le plus chaud de l’île, en dehors de son volcan bien sûr. » (Truffo)',
    chroniclerNote: 'Note en marge : « L’espoir fait vivre », dit le Wiki à propos de son départ. Il est toujours là.',
    traits: ['Boufmouth', 'Coriace', 'Pantouflard'],
    relations: [],
  },
  'boss-4444': {
    epithet: 'Reine des Trithons',
    faction: 'Trithons',
    origin: 'Palais de Dantinéa, Sufokia',
    summary:
      "Dantinéa est la reine des Trithons, un peuple des profondeurs en conflit avec ses voisins, Sufokiens comme serviteurs de l'indicible. Hideuse, les dents tranchantes, elle combat au trident et fait tournoyer ses tentacules pour tout emporter comme une tornade. Elle ponctue ses phrases de « glb ».\n\nC'est elle qui a fait capturer Dame Askina, émissaire de Sufokia, et son escorte. Elle veut relancer la guerre contre les Sufokiens avec la plus puissante arme de son peuple : les Léviathons.",
    storyEntries: [
      {
        chapter: 'Palais de Dantinéa',
        title: 'La rançon',
        description:
          "Vaincue, elle doit par tradition accorder une audience. Elle exige mille perles des profondeurs, des bijoux en or sertis de pierres précieuses, puis, pour la reine de Sufokia, un sacrifice d'enfants dodus, des queues crues de créatures terrestres exotiques et l'arrêt du déversement de produits polluants dans la mer.",
      },
    ],
    quote: '« Puisque tu as vaincuglb mes gardes dans monglb palais et repoussé mes avanceglb, la tradition m’obligeglb à t’accorder une audience. Parleglb ! »',
    chroniclerNote: 'Note en marge : de toutes ses exigences, seule la dernière m’a paru raisonnable.',
    traits: ['Trithon', 'Belliqueuse', 'Exigeante'],
    relations: [{ targetName: 'Larve de Koutoulou', label: 'Les serviteurs de l’indicible, voisins hostiles', kind: 'rival' }],
  },
  'boss-2960': {
    epithet: 'Grand shaman des Kannibouls',
    faction: 'Kannibouls',
    origin: 'Île de Moon',
    summary:
      "Le Kanniboul Ebil est le grand shaman et le guide spirituel des Kannibouls. Bien que son peuple n'ait pas l'habitude de discuter avec la nourriture, il a demandé aux esprits de lui enseigner la langue universelle des Douziens.\n\nJeune, il était toujours accompagné de son fidèle Chienchien. La pauvre bête a disparu sans laisser de traces, et Ebil a beaucoup grossi à cette époque, sans doute sans rapport. Son nom renvoie à Boule et Bill.",
    storyEntries: [
      {
        chapter: 'Île de Moon',
        title: 'Le concours culinaire',
        description:
          "Ebil fut l'élève du cuisinier Roël Tirbuchon, jusqu'au jour où Roël découvrit son propre nom sur la liste des ingrédients. Pour sauver sa peau, il fit croire à Ebil qu'il était retenu pour la finale d'un concours sur l'île de Moon. Ebil y devint le chef des autochtones et ne revint jamais.",
      },
    ],
    quote: '« Tu es fort, tu as vaincu mes meilleurs guerriers… mais tu sens plus mauvais que le derrière d’un vieux dodoune. »',
    chroniclerNote: 'Note en marge : il m’a regardé comme on regarde un plat. Je n’ai pas demandé de recette.',
    traits: ['Shaman', 'Gastronome', 'Kanniboul'],
    relations: [{ targetName: 'Moon', label: 'Singe vénéré par son peuple', kind: 'ally' }],
  },
  'boss-2967': {
    epithet: 'Roi des Givrefoux',
    faction: 'Givrefoux',
    origin: 'Crevasse Perge, Frigost',
    summary:
      "Tengu est le roi des Givrefoux, cousins sauvages des Firefoux de Pandala. Sous ses airs de bestiole poilue à câliner se cachent des griffes et des crocs prêts à rendre la vie dure.\n\nSous son règne, les Givrefoux ont traversé la glaciation de Frigost et sont devenus frénétiques et agressifs pour résister aux températures de la Crevasse Perge. Missiz Frizz a voulu les enrôler dans son armée, mais ils se sont vite révélés incontrôlables. Tengu est en couple avec la sulfureuse Fuji Givrefoux, qui se cache dans les cavernes pour échapper aux habitants du village enseveli.",
    storyEntries: [
      {
        chapter: 'Crevasse Perge',
        title: 'Grrrr',
        description: "Tengu ne parle pas. Il grogne en montrant les dents, ce qui suffit à se faire comprendre.",
      },
    ],
    quote: '« Grrrr. »',
    chroniclerNote: 'Note en marge : j’ai voulu le caresser. Une fois.',
    traits: ['Givrefoux', 'Frénétique', 'Indomptable'],
    relations: [{ targetName: 'Missiz Frizz', label: 'A échoué à l’enrôler', kind: 'enemy' }],
  },
  'boss-5806': {
    epithet: 'Doyenne des tortues arkélones',
    faction: 'Tortues arkélones',
    origin: 'Île de Crocuzko',
    summary:
      "Torkélonia est la doyenne des tortues arkélones et une disciple d'Ixchelonia, la déesse de la lune de Crocuzko. Qui veut une audience avec la déesse doit d'abord passer par elle. Elle mène à la baguette les Crocodailles albinos de l'île, et ne s'exprime guère que par son Porte-voix.\n\nLes rayons de lune qui se reflètent sur sa carapace peuvent rendre aveugle. Sa lenteur est proverbiale, même aux yeux d'Ixchelonia.",
    storyEntries: [
      {
        chapter: 'Crocuzko',
        title: 'La légende du lézard-soleil',
        description:
          "D'après la légende, la tortue-lune demanda à la doyenne d'aveugler l'amante de son époux, Kinichinti, le lézard-soleil. Fou de rage, le dieu soleil rayonna si fort qu'il brûla les yeux de tous les crocodailles de l'île.",
      },
    ],
    quote: '« Tu sembles encore plus lent que Torkélonia. » (Ixchelonia)',
    chroniclerNote: 'Note en marge : elle a entrouvert les lèvres, puis s’est tournée vers son Porte-voix. J’attends toujours la réponse.',
    traits: ['Tortue', 'Solennelle', 'Lente'],
    relations: [],
  },
};
