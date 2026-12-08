export interface TimelineEvent {
  id: string;
  era: 'origins' | 'modern';
  date: string;
  title: string;
  description: string;
  isSpoiler?: boolean;
  linkedNames: string[];
}

export const CHRONOLOGY_EVENTS: TimelineEvent[] = [
  // LEFT PAGE : ORIGINES -> AN 552
  {
    id: 'chr-cosmogonie',
    era: 'origins',
    date: 'An -211',
    title: 'Les Poupées de Sadida & les Six Dofus',
    description:
      "Sur les conseils de Sram et d'Enutrof, le dieu Sadida façonne dix poupées pour séduire les dix dragons primordiaux. Six d'entre eux pondent un Dofus : Aerafal, Ignemikhal, Aguabrial, Terrakourial, Dardondakal et Grougalorasalar. Les six œufs battent à l'unisson et ouvrent l'Âge des Dofus.",
    linkedNames: ['Aerafal', 'Aguabrial', 'Dathura', 'Dofus Émeraude', 'Dofus Ébène'],
  },
  {
    id: 'chr-an10',
    era: 'origins',
    date: 'Ans 10–11',
    title: 'La Naissance de Bolgrot & le Long Descendre',
    description:
      "Djaul envoûte Aguabrial à l'aide d'une ondine et lui soutire un second œuf turquoise : Bolgrot en éclot, brisant l'harmonie des Dofus. Furieux d'avoir perdu seize jours de son mois, le démon assassine Solar et plonge le monde dans un hiver sans fin, jusqu'à ce que Silvosse le défasse. Jiva succède à Solar.",
    linkedNames: ['Bolgrot', 'Aguabrial', 'Djaul', 'Silvosse', 'Jiva', 'Dofus Sylvestre'],
  },
  {
    id: 'chr-an24',
    era: 'origins',
    date: 'Ans 24–26',
    title: 'Brâkmar, Bonta & l’Aurore Pourpre',
    description:
      "Après l'invasion des Shushus, au cours de laquelle naît le Dark Vlad, Djaul fonde Brâkmar le 12 Septange 24 et fait du gladiateur Lukryh Leuk son champion, Hyrkul. Jiva, Ménalt et Pouchecot fondent Bonta en réponse. Le 12 Septange 26, la bataille de l'Aurore Pourpre ouvre la Guerre des Cités.",
    linkedNames: ['Djaul', 'Hyrkul', 'Jiva', 'Dark Vlad', 'Dofus Émeraude'],
  },
  {
    id: 'chr-an130',
    era: 'origins',
    date: 'Ans 130–132',
    title: 'Rykke Errel, Bolgrot & la Mort du Dragon Blanc',
    description:
      "Ami du Iop Rykke Errel, Bolgrot tue par jalousie sa compagne Helséphine ; leur combat de l'an 130 n'a pas de survivant. Les sages trouvent les six Dofus dans le ventre du dragon et les séparent en secret. Deux ans plus tard, Hyrkul abat Dardondakal et expose son crâne à Brâkmar.",
    linkedNames: ['Bolgrot', 'Rykke Errel', 'Helséphine', 'Dardondakal', 'Hyrkul'],
  },
  {
    id: 'chr-an390',
    era: 'origins',
    date: 'Ans 390–400',
    title: 'L’Explosion de Bonta & le Retour de Julith',
    description:
      "Le Dofus Ébène explose au-dessus de Bonta ; Jahash Jurgen meurt en le neutralisant, et l'âme de Grougalorasalar se réfugie dans son fils nouveau-né, Joris, élevé par Kérubim Crépin. Dix ans plus tard, Julith revient pour ressusciter son époux, et y laisse la vie.",
    isSpoiler: true,
    linkedNames: ['Julith Jurgen', 'Jahash Jurgen', 'Joris Jurgen', 'Kerubim Crépin', 'Dofus Ébène'],
  },
  {
    id: 'chr-an492',
    era: 'origins',
    date: 'An 492',
    title: 'Bethel Akarna & le Sacrifice de Furye',
    description:
      "Le mage Bethel Akarna tente de ressusciter Bolgrot pour libérer Koutoulou. Les Gardiennes d'Amakna l'arrêtent ; sa fille Furye reprend son œuvre et doit être tuée par sa propre mère, Mériana.",
    linkedNames: ['Bethel Akarna', 'Mériana', 'Bolgrot', 'Dofus Turquoise'],
  },
  {
    id: 'chr-an550',
    era: 'origins',
    date: 'Ans 550–552',
    title: 'La Clepsydre & la Malédiction de Frigost',
    description:
      "Le comte Harebourg remporte le concours agricole de Frigost avec une machine à raccourcir l'hiver ; Jiva lui confie le Dofus des Glaces et bat Djaul le 31 Descendre 551. L'année suivante, le démon menace Ulgrude, fait plier Jiva et retourne la Clepsydre contre l'île, figée dans un hiver éternel.",
    linkedNames: ['Comte Harebourg', 'Dofus des Glaces', 'Jiva', 'Djaul'],
  },

  // RIGHT PAGE : AN 634 -> ÉLIOCALYPSE & FUTUR
  {
    id: 'chr-an634',
    era: 'modern',
    date: 'An 634',
    title: 'Le Jour Maudit',
    description:
      "Les sages d'Amakna découvrent que les Dofus ont disparu : le Minotot a pris le Pourpre, le Dark Vlad l'Émeraude, le Dragon Cochon et le Chêne Mou le Turquoise. Les aventuriers affluent en Amakna. L'année suivante, Oto Mustam et Amayiro prennent la tête des milices des deux cités.",
    linkedNames: ['Mériana', 'Minotot', 'Dark Vlad', 'Oto Mustam', 'Amayiro'],
  },
  {
    id: 'chr-six-dofus',
    era: 'modern',
    date: 'An 640+',
    title: 'La Grande Quête des Six Dofus Primordiaux',
    description:
      "Guidés par Mériana, les héros libèrent Goultard du Dark Vlad, dupent le Minotot, délivrent l'âme de Furye, accomplissent l'Éternelle Moisson d'Otomaï, réécrivent le destin de Dardondakal et gagnent la confiance du dragon noir. En 643, l'Édit de Vhel confie les conquêtes aux alliances.",
    linkedNames: ['Mériana', 'Otomaï', 'Dark Vlad', 'Dardondakal', 'Grougalorasalar'],
  },
  {
    id: 'chr-dimensions',
    era: 'modern',
    date: 'Ans 644–647',
    title: 'Dimensions Divines & Fratrie des Oubliés',
    description:
      "Les portails vers Enutrosor, Srambad et le Xélorium s'ouvrent. Derrière les Voyageurs Dimensionnels se cache Echo, meneuse de la Fratrie des Oubliés. En 647, le protecteur Raval ressuscite Solar et Bethel pour armer la Fratrie, tandis que Dardondakal se réincarne.",
    linkedNames: ['Roi Nidas', 'Reine des Voleurs', "L'Explorancienne", 'Bethel Akarna', 'Solar'],
  },
  {
    id: 'chr-eliocalypse',
    era: 'modern',
    date: 'Ans 649–650',
    title: 'L’Éliocalypse & le Réveil de Pandala',
    description:
      "Draconiros entrevoit la venue de Servitude, Misère, Guerre et Corruption : l'Éliocalypse commence. Le Dofus du Cauchemar, né du rituel de Kabahal, permet de la suspendre ; Silvosse, corrompu, est sauvé par le Dofus Sylvestre. En 650, Pandala s'éveille et Hikomi en devient la souveraine.",
    isSpoiler: true,
    linkedNames: ['Draconiros', 'Dofus du Cauchemar', 'Servitude', 'Dofus Sylvestre', 'Daimya Hikomi'],
  },
  {
    id: 'chr-la-source',
    era: 'modern',
    date: 'MàJ 3.8',
    title: 'La Source & l’Éveil des Bellaphones',
    description:
      "La Source, berceau des six Dofus Primordiaux, s'ouvre à nouveau tandis que renaissent les Bellaphones. Révélée par les cinq barrages élémentaires de Guira, Elil, Ninma, Eresh et Utu, la rancœur de leur aînée Tiama — qui manipule Zuhul le Gardien pour venger la mort d'Aguabrial — est brisée avec l'aide des esprits des Sœurs et de Ninartu, avant qu'un nouveau gardien ne soit choisi.",
    isSpoiler: true,
    linkedNames: ['Les Bellaphones', 'Tiama', 'Dame du Lac', 'Ninartu', 'Zuhul le Gardien', 'Aguabrial'],
  },
  {
    id: 'chr-ogrest',
    era: 'modern',
    date: 'Ans 666–789',
    title: 'Le Chaos d’Ogrest & l’Ère du Wakfu',
    description:
      "Dathura disparaît en 666 ; Ogrest, champion de la Fratrie, reste 123 ans prisonnier de la glace. Libéré, il avale les six Dofus pour la sauver. Au sommet du mont Zinit, en 789, elle lui échappe : ses larmes noient le monde et ouvrent l'Ère du Wakfu.",
    isSpoiler: true,
    linkedNames: ['Ogrest', 'Dathura', 'Otomaï', 'Dofus Ocre'],
  },
];
