# Grimoire du Monde des Douze

*Par Rubicon Bwork Mage*

Un grimoire à feuilleter sur l'histoire du Monde des Douze : les Dofus et les dragons qui les ont pondus, les héros, les tyrans, les gardiens des donjons, le Panthéon et les factions, une chronologie et une bibliothèque de manuscrits.

## Lire en ligne

Le grimoire se lit aussi dans le navigateur, sans rien installer : [version web](https://rubiconte.github.io/GrimoireBoss/GrimoireMondeDesDouze-Source/web/).

## Télécharger

| Système | Fichier | Lancement |
|---|---|---|
| Windows 10/11 (64 bits) | `Grimoire-du-Monde-des-Douze-Setup.exe` | Double-cliquer. Installe pour votre compte, sans droits administrateur. |
| Windows 10/11 (64 bits) | `Grimoire-du-Monde-des-Douze.exe` | Double-cliquer. Version portable, rien à installer. |
| macOS, puces Apple (M1 à M4) | `Grimoire-du-Monde-des-Douze-mac-arm64.zip` | Décompresser, puis glisser l'app dans Applications. |
| macOS, Mac Intel | `Grimoire-du-Monde-des-Douze-mac-x64.zip` | Décompresser, puis glisser l'app dans Applications. |

**Premier lancement sur Mac :** l'application n'est pas signée par Apple. Après l'avoir glissée dans Applications, ouvrir le Terminal et lancer une seule fois :

```sh
xattr -cr "/Applications/Grimoire du Monde des Douze.app"
codesign --force --deep --sign - "/Applications/Grimoire du Monde des Douze.app"
```

La première commande retire la quarantaine posée par le téléchargement, la seconde signe l'app localement pour votre Mac. L'app s'ouvre ensuite normalement.

**Windows :** SmartScreen peut afficher « Windows a protégé votre ordinateur ». Cliquer sur **Informations complémentaires**, puis **Exécuter quand même**.

## Contenu

- **Les Dofus** : les Primordiaux, ceux de l'Éliocalypse et ceux des autres cycles.
- **Figures, Dragons & Récits** : les personnages qui ont fait l'histoire du monde.
- **Gardiens des Donjons**, classés par niveau.
- **Panthéon & Factions** : les dieux, les Protecteurs des mois dans l'ordre du calendrier, les ordres et les cités.
- **Chronologie du Monde des Douze.**
- **Bibliothèque d'Amakna.**

Une barre de recherche sur la page d'accueil fouille tout le grimoire, sans tenir compte des accents. Les chapitres sensibles restent scellés tant que vous ne choisissez pas de les lire.

## Compiler soi-même

Il faut Node.js 20 ou plus récent.

```sh
npm install
npm run dev          # version de développement dans le navigateur
npm run build        # version web : dossier dist/, à servir tel quel
npm run build:exe    # Windows : release/Grimoire-du-Monde-des-Douze-Setup.exe et la version portable
npm run build:mac    # macOS, depuis Windows : release/Grimoire-du-Monde-des-Douze-mac-*.zip
```

## Remerciements

Un immense merci aux contributeurs du **Wiki** ([Wiki Krosmoz](https://krosmoz.fandom.com/fr) et [Wiki Role Play Dofus](https://dofus-rp.fandom.com/fr)). Des années de travail bénévole pour rassembler l'histoire du Monde des Douze, sans lesquelles ce grimoire n'existerait pas.

## Licence

Le code est sous licence MIT (voir [LICENSE](LICENSE)). Les textes repris du Wiki restent sous la licence CC BY-SA du Wiki.

---

Projet de fan, non officiel et sans but commercial. DOFUS, le Monde des Douze, ses personnages et ses illustrations appartiennent à Ankama.
