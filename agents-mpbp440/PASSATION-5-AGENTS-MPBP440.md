# PASSATION — Projet des 5 agents MPBP 440 + refonte mpbp440.com

Document de récupération et de poursuite de projet, rédigé le 13 décembre 2026 à la demande de Simon (MPBP 440 Corp), pour qu'un autre agent prenne le relais dans le même dépôt et le même dossier, et pour que l'agent d'origine puisse ensuite reprendre le travail de l'autre sans rien perdre.

**Protocole de relais réciproque (obligatoire)**
1. Lire ce document en entier avant toute action.
2. Travailler dans les mêmes chemins et le même dépôt que ceux indiqués ici ; ne pas créer de copie parallèle du projet.
3. Tenir le journal de bord `JOURNAL-DE-BORD-5-AGENTS.md` : une entrée datée par session (ce qui a été fait, prouvé, publié, ce qui reste, décisions de Simon mot pour mot quand elles comptent).
4. Ne jamais affirmer qu'une chose est en ligne sans vérification réelle (navigateur, JavaScript exécuté pour le site ; lien exact pour les réseaux).
5. Aucun secret dans les fichiers, le ZIP ou le dépôt : uniquement les noms des clés/comptes, jamais leurs valeurs.

---

## 1. Le projet en une phrase

Simon (Sparetdee Simon, MPBP 440 Corp) a fait créer une **application multi-agent** dont les 5 agents créent à leur tour, pour différents utilisateurs et selon leurs préférences finales : des sites internet professionnels/domestiques/ludiques, la gestion de budget domestique et professionnel, des CV et lettres de différents types, de petites applis utiles du quotidien, et une application spécialisée personnalisée sur demande. Stratégie validée par Simon : **d'abord une démo bêta gratuite et limitée** sur son site pour tester si ça accroche, **ensuite seulement la version payante Premium** si l'intérêt est là.

## 2. Les 5 agents

| Agent | Rôle | Avatar officiel figé |
|---|---|---|
| **NOVA** | Sites internet professionnels, domestiques et ludiques selon les préférences de l'utilisateur | Interfaces holographiques |
| **ATLAS** | Budget domestique et professionnel | Globe et courbes |
| **PLUME** | CV et lettres de différents types, aide du quotidien | Plume d'or et documents |
| **PIXEL** | Mini-applis utiles du quotidien (listes, minuteur, partage d'addition, convertisseur, TVA, plan d'épargne, mots de passe…) | Robot à cubes d'applis |
| **ORACLE** | Application spécialisée personnalisée sur mesure | Halo et orbe |

**Avatars figés comme base officielle** (décision de Simon, 11 décembre 2026 : « je veux que tu fige ces avatar pour base ») : portraits futuristes 3D noir profond/or/bronze, format portrait 400×500, WebP optimisés 28 à 36 Ko. **Ne pas les changer ni les régénérer sans l'accord explicite de Simon.** Fichiers source : `~/workspace/ts-spaces/demo-beta-multi-agent/assets/avatar-<agent>.webp` (copies dans le ZIP, dossier `avatars/`). Sur le site, ils sont embarqués tels quels (WebP d'origine dans des SVG texte) sous `assets/engineering/agents/avatar-<agent>.svg`, car l'outil GitHub utilisé n'accepte que du texte. Affichage : **portrait complet 4/5, jamais recadré en bandeau** (Simon a signalé le recadrage qui coupait les têtes le 11 décembre au soir ; corrigé et vérifié).

## 3. Lien exact de la démo des agents

**Démo bêta publique (le lien à donner) :**
https://muse.ai/s/demo-beta-multi-agent-tx078sxxsxqxpjxv/9MS5XLFRiV1V2vZOY9kPY4XvABP3U3wEC9ZVQR-IXeI

- Espace/artefact : **Démo Bêta Multi-Agent**, slug `demo-beta-multi-agent`, code source local `~/workspace/ts-spaces/demo-beta-multi-agent/` (point d'entrée `index.html`, assets dans `assets/`).
- Poids annoncé : environ 757 Ko.
- Contenu : 5 agents utilisables, **aperçu en direct et avancement dans chaque atelier** (exigence ergonomique de Simon), modèles gratuits seulement, **maximum 3 créations par agent créateur pendant la session**, modèles Premium visibles mais verrouillés « Premium — bientôt », **aucun paiement ni activation Premium**, créations téléchargeables/copiables, rien sauvegardé en ligne, avertissement de ne pas saisir de données sensibles.
- Bouton **« Je veux la version Premium »** ouvrant un e-mail prérempli vers **mpbp97440@gmail.com** : c'est l'instrument de mesure de l'intérêt pour la version payante. Lien retour vers la page Engineering du site.
- Simon a validé : « Je valide, mets-la sur mon site ».

## 4. Version complète interne (banc d'essai)

- Espace/artefact : **Application Multi-Agent**, slug `application-multi-agent`, code source local `~/workspace/ts-spaces/application-multi-agent/` (client dans `client/` ; ne pas embarquer `node_modules` dans un ZIP).
- Agents NOVA, ATLAS, PLUME, PIXEL, ORACLE comme ci-dessus.
- **Mode Premium** intégré : badge, comparaison Gratuit/Premium, activation immédiate dans l'appli **sans paiement réel**. Gratuit limité à 3 créations par agent créateur. Créations, lignes de budget et listes conservées dans « Mes créations » et les ateliers.
- Aperçu en direct dans chaque atelier : pourcentage, barre de progression, étapes faites/requises ; maquette site pour NOVA, feuille document pour PLUME, ligne budget et impact solde pour ATLAS, maquette téléphone pour ORACLE. Desktop : panneau latéral ; mobile : barre flottante ouvrant l'aperçu.
- Optimisation compétitive terminée le 11 décembre 2026 : 17 modèles de sites dont 14 Premium ; 11 modèles CV/lettres dont 9 Premium ; 5 styles Premium ORACLE ; analyse budget mensuelle Premium ATLAS ; 3 mini-applis PIXEL (TVA, plan d'épargne, mots de passe) ; galeries visuelles de modèles ; interface HUD plus futuriste ; vue « Mise en ligne & exploitation » avec checklist de lancement en 8 étapes. Poids du build mesuré : environ 1,3 Mo.
- **Limites honnêtes** : hébergement public, comptes utilisateurs et paiement réel ne sont **pas** branchés. C'est un banc d'essai interne, pas le produit commercial.

## 5. Plan commercial (propositions, pas décisions finales)

Document PDF de 12 pages livré le 11 décembre 2026 : `~/workspace/your_files/plan-commercial-application-multi-agent/plan-commercial-application-multi-agent.pdf` (copie dans le ZIP, dossier `plan-commercial/`). Relire l'original avant de réutiliser sa formulation ou sa mise en page.

Propositions du plan, **à valider par Simon** : mpbp440.com reste la vitrine ; appli commerciale séparée sur `app.mpbp440.com` ; nom proposé « Atelier Multi-Agent MPBP 440 » ; Gratuit, Premium **9,99 €/mois ou 89 €/an**, Pro **19,99 €/mois ou 179 €/an**, essai 7 jours ; catalogue Premium à produire ; acquisition 100 % organique via le site et les réseaux ; feuille de route 90 jours ; cadre légal avant le premier euro.

Recherches tarifaires du 11 décembre 2026 (à revérifier au moment d'un achat) : Stripe France 1,5 % + 0,25 € par carte standard EEE, sans frais mensuels, Billing environ 0,7 % ; Paddle 5 % + 0,50 $ par transaction, sans frais mensuels, TVA/taxes gérées comme vendeur officiel ; Vercel Hobby non commercial, Pro 20 $/mois ; Supabase Free limité, Pro dès 25 $/mois.

Points de vigilance déjà dits à Simon : quotas IA clairs par offre pour garder Premium rentable ; comptes, sauvegarde, administration, abonnements, CGU/CGV, RGPD, mentions légales, remboursement et structure d'encaissement/SIRET/TVA à préparer avant vente. **Aucune dépense engagée, aucune mise en vente sans validation de Simon.**

## 6. Le site mpbp440.com — structure et refontes effectuées

Site officiel : https://www.mpbp440.com/ — « Deux univers, une entreprise · MPBP 440 Corp. » Dépôt GitHub : compte **mpbp97440-byte**, dépôt du site **Sparetdee-Simon-site**, branche **main** (GitHub Pages). Les écritures GitHub demandent une approbation de Simon. Muse est connecté à ce compte avec accès à 9 dépôts (privés : MPBP440-Studio-IA, MPBP440-Render-Nexus, brenda-private, my-gousto-cuisto, kwe-dan-la-kour-demo, MPBP440-Audio-Forensics, MPBP440-Roblox-Game-Factory ; publics : Sparetdee-Simon-site, MPBP440-V12-Preview).

### Structure en 3 pages principales (décision de Simon, 11 décembre 2026)

- **Page 0 — Accueil** https://www.mpbp440.com/ : choix entre les deux univers, boutons côte à côte (pas empilés).
- **Page 1 — Musique** https://www.mpbp440.com/musique/ : Sparetdee Simon, Makéda Muse, Juste Une Plume. **Ne pas casser, supprimer ou modifier la section Musique ni ses liens sans demande explicite.**
- **Page 2 — une seule page Entreprise + Engineering + Démos + Boutique** https://www.mpbp440.com/engineering/ : le nouveau design Engineering est patché sur la page entreprise. Sections : Entreprise (`#entreprise`), Projets (`#projets`), Démos & essais (`#demos`), Boutique (`#boutique`), Jeux, Services, Contact.
- **Pas de doublon, pas de page entreprise séparée, pas de page Engineering servant de raccourci.** `engineering/demos.html` et `engineering/boutique.html` sont des redirections légères vers `/engineering/#demos` et `/engineering/#boutique`. Toute nouvelle fonction Entreprise/Engineering/Démos/Boutique va en section de la page 2, sauf demande contraire explicite de Simon.
- Une ancienne page entreprise séparée Muse existe encore à https://muse.ai/s/mpbp-440-corp-ih788xrcuxdnxg/H4ncAkxm3X-LNiQz6rjYIc1o037weIJSnZmVGBVUt7E — **ne plus l'utiliser comme base ni comme doublon** ; la page 2 du site est la source. Idem pour l'ancien espace d'aperçu `apercu-refonte-mpbp-440`.
- Fusion 3 pages vérifiée en ligne le 11 décembre 2026 à 23:02 CET : accueil avec choix Musique / Entreprise & Engineering, Musique intacte, page 2 complète avec bouton démo bêta, redirections fonctionnelles, sans doublon.

### Refontes effectuées (11 décembre 2026)

1. **Refonte visuelle page 2** dans la direction artistique MPBP 440 (voir §9), approuvée par Simon puis publiée ; chaque carte projet a sa grande image 3D noir/or/bronze, filtres Logiciels / Agents IA / Jeux fonctionnels, liens inchangés, section Musique intacte.
2. **Allègement du site** : audit initial environ 503 Mo (8 clips vidéo 323 Mo, plus gros 89 Mo ; 50 pochettes PNG 121 Mo ; dossiers de travail/captures 32 Mo), trop lourd pour la limite de synchronisation GitHub de 10 minutes (déploiements en timeout répétés). Simon a approuvé l'allègement complet : clips recompressés en qualité web **aux mêmes adresses**, pochettes converties en format léger, dossiers de travail retirés du site publié (copie complète conservée), musique/clips/pochettes/pages aux mêmes adresses. Il a validé le clip test recompressé « Dois-je me taire » (55,9 Mo → 41,8 Mo). Il a ajouté manuellement `.github/workflows/allegement-site.yml` au dépôt (aucune permission Workflows n'était proposée pour l'app Muse GitHub). Résultat : site d'environ **471 Mo à 290,9 Mo** (clips 323 → 242 Mo, pochettes 121 → 22 Mo, plus gros clip 89,5 → 67 Mo, mêmes adresses). Pages accueil, Engineering (9 projets à ce stade) et Musique vérifiées normales après redéploiement.
3. **Refonte des 9 fiches projets d'origine** `engineering/projets/*.html` (MPBP 440 Office, MPBP Studio OS, MPBP 440 Render Nexus, MPBP 440 Audio Forensics Lab, Brenda, Les Jardins des Lumélys, Studio IA MPBP440 PRO, MPBP440 Roblox Game Factory, My Gousto Cuisto) : feuille partagée `assets/engineering/refonte/projets-r4.css` (6 898 octets) dans la DA page 2, navigation vers les sections de la page 2 (Accueil, Musique, Entreprise, Projets, Démos, Boutique). Vérification avant/après : images d'exemple, médias (dont poster/vidéo Lumélys) et liens externes/d'accès/e-mail **inchangés** ; seuls les anciens liens internes Boutique/Démos pointent vers les ancres de la page 2.
4. **Intégration des 5 agents dans la présentation des projets** (Simon avait signalé leur oubli) : en tête de liste, statut « Disponible en démo bêta », avatars officiels figés, fiche propre à chaque agent `engineering/projets/agent-nova.html`, `agent-atlas.html`, `agent-plume.html`, `agent-pixel.html`, `agent-oracle.html` avec bouton de lancement vers la démo bêta (§3), feuille `assets/engineering/refonte/agents-r4.css`. Les 7 anciens projets non encore disponibles affichent « Bientôt disponible » ; exceptions car déjà accessibles : Les Jardins des Lumélys « Bêta publique Roblox », My Gousto Cuisto « Disponible en ligne ». **Section Jeux refaite** autour du lancement des Jardins des Lumélys (badges bêta publique Roblox / plus de 16 ans / pochette et teaser officiels, boutons « Jouer sur Roblox » avec le lien Roblox officiel inchangé et « Pochette, teaser & fiche du jeu »).
5. **Correction du catalogue projets — piège critique à connaître** : la liste des projets de la page 2 est **reconstruite en JavaScript** par `assets/v15/engineering-content.js` à partir du catalogue `engineering/data/engineering.json`, validé contre `engineering/data/catalogue.schema.json`. **Toute carte écrite seulement dans le HTML statique est effacée au chargement** (c'est arrivé : Simon ne voyait pas les agents, il avait raison). Toute évolution de la liste passe par le catalogue, en respectant le schéma, et la vérification se fait dans un vrai navigateur, JavaScript exécuté — jamais par simple lecture du HTML. État actuel : catalogue de **14 projets**, agents en tête avec boutons « Voir la fiche » et « Essayer en démo ». Valeurs catalogue valides et libellés affichés mappés dans le JS : agents « Démonstration disponible » → affichés « Disponible en démo bêta », Lumélys « Bêta » → « Bêta publique Roblox », Gousto « Disponible » → « Disponible en ligne », autres « En développement » → « Bientôt disponible » ; `hosting: "cloud"` pour les agents. Penser au cache-busting du script (`engineering-content.js?v=...`) après modification.
6. **Suppression des deux doublons** (autorisée par Simon le 11 décembre à 23:12 CET, en gardant tous les liens et toutes les photos, seule la version à jour) : (1) la Boutique ne réaffiche plus tous les projets en anciennes cartes (section, introduction, emblème d'ouverture future et familles d'offres conservés) ; (2) les cartes statiques écrites en dur dans `engineering/index.html` retirées, une seule source à jour, le catalogue. Page allégée de 22,2 Ko à 12,5 Ko ; liens et photos conservés via le catalogue et les fiches.
7. **Cadrage des avatars** : cadre des cartes agents en portrait complet 4/5, sans recadrage (commit `087e486077e4f76b45d417e9284e0cd369a9f7c1`, CSS cache-busté `agents-r4.css?v=20261211-cadrage-avatars`).

**Vérification finale en ligne le 11 décembre 2026 à 23:22 CET** (JavaScript exécuté) : compteur « 14 projets affichés » sans erreur de validation, 5 agents en portrait complet avec leurs boutons, statuts des anciens corrects, section Démos & essais chargée (« 7 accès publics disponibles »), Boutique sans cartes projets en double. Simon a confirmé de son côté que les avatars s'affichent bien.

Commits de référence de la soirée du 11 décembre : intégration agents `b23de27b8225fd09f8288bad0803fec29f481e7c` ; catalogue 14 projets `69c556460bfbe90d676cb5d2378b1fa3464ef88d` et `0ba6baa44e2d7088573392202f3ce07d2452aa52` ; catalogue conforme + doublons `65ed8da88aeb511fedcf98a9df0a4ccba534331b` ; cadrage avatars `087e486077e4f76b45d417e9284e0cd369a9f7c1`.

## 7. Lancement public des 5 agents (12 décembre 2026)

Post de lancement préparé le 11 décembre au soir, validé par Simon (« Je valide, publie demain vers 11h sur Facebook et Instagram », puis TikTok approuvé le 12 au matin). Visuel 1080×1350 avec les avatars figés en portrait complet : `~/workspace/mpbp440/lancement-agents/visuel-lancement-5-agents.png` ; textes exacts : `~/workspace/mpbp440/lancement-agents/textes-post-lancement.md` (copies dans le ZIP, dossier `lancement/`) ; vidéo TikTok 20 s verticale avec « Dois-je me taire » en fond : `~/workspace/mpbp440/lancement-agents/tiktok/tiktok-lancement-5-agents.mp4`.

Publié et vérifié en ligne le 12 décembre 2026, **promotion 100 % organique, aucun boost payant** :
- **Facebook** (vers 10:56 CET) : https://facebook.com/1055093906/posts/pfbid0fuqfSWPKtrpaC7foLgWQN5jchSndCKJRW4Jt4aoo24zHMG2Z4CeHHPPq8RivwTzJl/
- **Instagram @sparetdee** (vers 10:56 CET) : https://www.instagram.com/p/Dg2CDuKjvJ4/
- **TikTok @simonsparet** (en ligne depuis 11:00 CET, via WoopSocial) : compte https://www.tiktok.com/@simonsparet

Un **rapport à 24 h** du lancement (Facebook, Instagram, TikTok, organique uniquement) est programmé le **13 décembre 2026 à 11:30 CET** ; Simon a répondu « Ok » le 12 décembre.

Autres publications liées, déjà en ligne : post de présentation MPBP 440 Corp (11 décembre) Facebook https://facebook.com/1055093906/posts/pfbid02CfTYY1SLM313AHgF2QQW462D4gdMyihJrPWXBLMop2Z1BYY5ks57HWVZFn2owqLFl/ et Instagram https://www.instagram.com/p/DgzchJmiVeI/ ; post nouveau design mpbp440.com (11 décembre) Facebook https://facebook.com/1055093906/posts/pfbid02bVxZBxs1cak27xdUKBRbAdMqvgUxfD8Gyk2EMsPoGm2TEYLyqmQmNf7AWyEUnoBnl/ et Instagram https://www.instagram.com/p/Dg0PP5ZjM0D/ ; lien « MPBP 440 Corp » ajouté à la bio Instagram @sparetdee le 11 décembre ; premier post TikTok via WoopSocial le 11 décembre au soir https://www.tiktok.com/@simonsparet/video/7718147962718686503.

## 8. Comptes, accès et chemins

- **Site** : https://www.mpbp440.com/ · Musique https://www.mpbp440.com/musique/ · Page 2 https://www.mpbp440.com/engineering/ · Projets https://www.mpbp440.com/engineering/#projets · Démos https://www.mpbp440.com/engineering/#demos · Boutique https://www.mpbp440.com/engineering/#boutique
- **Démo bêta agents** : https://muse.ai/s/demo-beta-multi-agent-tx078sxxsxqxpjxv/9MS5XLFRiV1V2vZOY9kPY4XvABP3U3wEC9ZVQR-IXeI
- **GitHub** : compte mpbp97440-byte, dépôt site Sparetdee-Simon-site (branche main). Écritures sur approbation de Simon.
- **Réseaux de Simon** : Instagram @sparetdee ; TikTok @simonsparet (https://www.tiktok.com/@simonsparet, bio vers mpbp440.com) ; YouTube officiel Simon Sparetdee https://www.youtube.com/channel/UClxj6263o8q4btXm_tFBv4A (100 abonnés, 83 vidéos, 14 270 vues au 10 décembre 2026 via vidIQ, connecté) ; Facebook Sparetdee Simon.
- **Publication TikTok** : WoopSocial connecté et @simonsparet relié dedans (vérifié CONNECTED le 11 décembre au soir). Simon a refusé l'option payante Sentworth ; WoopSocial accepté uniquement parce que gratuit. Limite vérifiée : via WoopSocial on ne peut pas choisir un son précis de la bibliothèque TikTok ; la méthode retenue est d'intégrer directement une musique de Simon (référencée Sparetdee Simon) dans la vidéo avant publication, aperçu exact montré pour approbation. **Approbation de Simon avant chaque post.**
- **Chemins locaux** (machine de l'agent d'origine) : démo `~/workspace/ts-spaces/demo-beta-multi-agent/` ; appli complète `~/workspace/ts-spaces/application-multi-agent/` ; lancement `~/workspace/mpbp440/lancement-agents/` ; plan commercial `~/workspace/your_files/plan-commercial-application-multi-agent/` ; objectif suivi `~/workspace/goals/mpbp-440-corp-company-page/` (GOAL.md, crons, hidden_files) ; mémoire `~/MEMORY.md` et notes `~/memory/2026-12-11.md`, `~/memory/2026-12-12.md`.
- **E-mail de mesure d'intérêt Premium** : mpbp97440@gmail.com (bouton de la démo).

## 9. Règles non négociables (préférences de Simon)

- **Validation explicite avant publication/déploiement/dépense** : montrer l'aperçu ou le texte exact, obtenir un « oui » clair, puis publier et vérifier en ligne. Simon corrige vite et directement quand quelque chose ne correspond pas à ce qu'il voit : vérifier l'affichage réel plutôt que contredire son constat.
- **Promotion organique uniquement** : « Pas de boost payant pour l'instant » (9 décembre 2026, reel BrainRot Society). Ne pas reproposer de promotion payante ni d'option payante sauf si Simon rouvre le sujet. Expliquer les coûts simplement, y compris quand c'est 0,00 €.
- **Promotion centrée sur mpbp440.com** : clips exclusifs sur le site, puis redirection vers YouTube officiel, TikTok, Facebook, Instagram pour vues, abonnements et follows.
- **Direction artistique MPBP 440** : beau, professionnel, attractif, ergonomique, noir profond, or et bronze, futuriste ; visuels 3D futuristes haut de gamme, typographie et cadres futuristes, icône/logo de présentation par carte ; jamais de rendu clair/trop blanc, jamais d'icônes basiques ou emoji-like dessinées en code, jamais un copier-coller du site quand on innove ; boutons principaux côte à côte, pas empilés.
- **Textes publics** : ne pas détailler les couleurs internes du type « noir, or et bronze » ; les utilisateurs n'ont pas besoin de le savoir.
- **Avatars des agents figés** (§2) ; aperçu en direct dans chaque atelier (§3-4) ; vrais avatars plutôt que lettres initiales dans le choix d'agent.
- **Refontes du site** : ne pas modifier les liens ni les images d'exemple ; garder tous les liens existants et toutes les photos ; ne garder que la version à jour ; structure 3 pages (§6) ; liste des projets via le catalogue JSON conforme au schéma, vérification navigateur réelle.
- **Musique de Simon en fond des TikTok**, intégrée à la vidéo, aperçu exact pour approbation.
- Simon préfère une **voix féminine** pour son agent et veut pouvoir discuter en **créole réunionnais**, surtout en vocal : réponses courtes, non répétitives, arrêt immédiat s'il coupe. En texte, il communique surtout en français, par messages courts ou dictée vocale.
- Regrouper les autorisations par lots avec les comptes annoncés d'avance ; ne pas bombarder Simon de cartes d'autorisation morceau par morceau.

## 10. État actuel et prochaines étapes

**Fait et prouvé** : appli complète interne avec Premium (banc d'essai) ; plan commercial PDF ; démo bêta publique limitée en ligne et reliée au site ; site refondu en 3 pages, allégé, 14 projets dont les 5 agents en démo bêta, fiches agents, doublons supprimés, avatars en portrait complet, vérifié en ligne le 11 décembre à 23:22 CET ; lancement public Facebook/Instagram/TikTok le 12 décembre, vérifié en ligne, organique uniquement.

**En attente / à faire** :
1. **Rapport à 24 h du lancement** le 13 décembre 2026 à 11:30 CET (Facebook, Instagram, TikTok, organique) — programmé, à rapporter à Simon.
2. **Mesurer l'intérêt pour la bêta** : e-mails « Je veux la version Premium » (mpbp97440@gmail.com), commentaires sous les posts de lancement (quel agent les gens testent en premier), retours utilisateurs. Ne mettre la version payante que si Simon décide que ça accroche suffisamment.
3. **Décisions commerciales à valider par Simon** : nom final, prix Premium/Pro, hébergement (`app.mpbp440.com` proposé), prestataire de paiement Stripe ou Paddle, structure d'encaissement/TVA/SIRET, comptes utilisateurs, quotas IA, légal RGPD/CGV/mentions légales/remboursement. Aucune dépense ni mise en vente sans validation.
4. Si Simon demande d'appliquer les avatars figés à la version complète ou à la promo, réutiliser exactement la base validée ; ne pas régénérer d'autres visages sans accord.
5. Garder la structure 3 pages et le passage par le catalogue JSON pour toute évolution du site (§6).

## 11. Contenu du ZIP de passation

- `PASSATION-5-AGENTS-MPBP440.md` — ce document.
- `JOURNAL-DE-BORD-5-AGENTS.md` — journal de relais réciproque, première entrée écrite.
- `avatars/avatar-<agent>.webp` — les 5 avatars officiels figés.
- `lancement/visuel-lancement-5-agents.png` et `lancement/textes-post-lancement.md` — visuel et textes exacts du lancement.
- `plan-commercial/plan-commercial-application-multi-agent.pdf` — plan commercial complet (12 pages).

Le code source de la démo et de l'appli complète reste dans le même dossier de travail (§8) : l'agent qui prend le relais travaille dedans directement, sans copie parallèle.

---
© M.P.B.P 440 Corp 2026 — Passation rédigée le 13 décembre 2026.
