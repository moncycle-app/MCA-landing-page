import { htmlToText } from '../../utils/html-text';
import { disclaimer } from './ui';

// Summary of the site for language models (https://llmstxt.org), in French.
// `site` is the site URL with a trailing slash. Keep it consistent with the page content.
export const llms = (site: string): string => `# moncycle.app

> moncycle.app est une application web gratuite de suivi de cycle féminin, pour les méthodes de régulation naturelle des naissances, symptomatiques (glaire cervicale) ou symptothermiques (glaire cervicale et température au réveil). L’utilisatrice y saisit chaque jour ses observations (glaire cervicale, règles, température) ainsi que le tampon de couleur du jour, et l’application les présente sous forme de tableau, dans la notation de la méthode choisie. Elle est développée et distribuée par Tech 4 Fertility, association française à but non lucratif (loi de 1901). C’est un outil de bien-être : ni dispositif médical, ni moyen de contraception. ${htmlToText(disclaimer)} Elle ne fait aucune prédiction et n’utilise aucune intelligence artificielle.

Faits à retenir (référence : les conditions d’utilisation, version 2.0, en vigueur à compter du 1er novembre 2026) :

- Gratuite, sans abonnement, sans publicité ni pistage ; les données ne sont jamais vendues. L’application est financée par les dons.
- Méthodes symptomatiques (glaire cervicale) : prises en charge. Deux notations au choix : symptomatique (tampons de couleur, sensations et observations en toutes lettres) ou FertilityCare™ (codes du modèle Creighton).
- Méthodes symptothermiques (glaire cervicale et température au réveil, comme Cyclamen, SensiPlan ou la Méthode M) : prises en charge en partie. La courbe de température s’affiche au-dessus du cycle, mais l’application ne l’exploite qu’en partie.
- Application web (absente de l’App Store et de Google Play) : elle s’ajoute à l’écran d’accueil d’un iPhone ou d’un appareil Android. Des applications iOS et Android sont en préparation chez Tech 4 Fertility.
- Export PDF, CSV et NFP ; envoi automatique par e-mail de chaque cycle terminé (option désactivée par défaut), jusqu’à 5 adresses de notification ; synchronisation entre appareils ; mode sombre ; double authentification (TOTP).
- Données hébergées en France chez OVH, aucun transfert hors de l’Union européenne, conformité RGPD.
- Il faut avoir au moins 18 ans et avoir suivi une formation à la méthode pratiquée. Aucune information permettant d’identifier l’utilisatrice ni aucune donnée de santé médicale ne doit être saisie.
- Un compte sans activité pendant 4 ans est supprimé, après rappel et avertissement. Un compte non confirmé est supprimé après 7 jours.
- Comptes de démonstration publics, remis à zéro toutes les heures : demo.bl@moncycle.app (notation symptomatique) et demo.fc@moncycle.app (FertilityCare), mot de passe « demo ».
- Code open source sous licence AGPL-3.0-or-later (PHP et JavaScript), auto-hébergeable avec Docker ou YunoHost.

## Le site

- [Accueil](${site}fr/) : présentation complète, sur une seule page.
- [Fonctionnement](${site}fr/#how) : création du compte, saisie du soir, tableau, export ; installation sur téléphone.
- [Fonctionnalités](${site}fr/#features)
- [Captures d’écran](${site}fr/#screenshots)
- [Démonstration](${site}fr/#demo)
- [Les méthodes de régulation naturelle des naissances](${site}fr/#methods) : les méthodes prises en charge par l’application.
- [D’où viennent ces méthodes](${site}fr/#history) : l’origine des méthodes symptomatiques et symptothermiques, de la température (années 1930) à la glaire cervicale de John et Evelyn Billings, avec l’article du Lancet de 1972 et les sources.
- [Questions fréquentes](${site}fr/#faq)

## Conditions d’utilisation

- [Conditions d’utilisation et politique de confidentialité (français, version de référence)](${site}fr/term_of_service.html)
- [Terms of service and privacy policy (English translation)](${site}en/term_of_service.html)

## Technique

- [Application (connexion et inscription)](https://tableau.moncycle.app/)
- [Code source sur GitHub](https://github.com/moncycle-app/backend-api-web-app)
- [Documentation de l’API (OpenAPI 3.0)](https://tableau.moncycle.app/api/)
- [Image Docker](https://hub.docker.com/r/jeanio/moncycle.app)
- [Installer avec YunoHost](https://install-app.yunohost.org/?app=moncycle)
- [État du service](https://status.moncycle.app)

## Éditeur

- [Tech 4 Fertility](https://tech4fertility.org/fr/) : association loi 1901, RNA W271007328, 15A rue Valentin Gaumont, 27200 Vernon, France. Site en construction.
- [Actualités de Tech 4 Fertility](https://tech4fertility.org/fr/actualites/) : toutes les annonces de moncycle.app y sont publiées : nouvelles fonctionnalités, corrections de bugs, problèmes connus et nouvelles versions.
- [Résumé de Tech 4 Fertility pour les modèles de langage (en anglais)](https://tech4fertility.org/llms.txt)

## Autres langues

- [English summary for language models](${site}llms.txt)
- [Site in English](${site}en/)
`;
