---
title: Démarrage rapide
description: Ajoutez A7s à un site en quelques minutes et voyez les humains et l’IA comptés séparément.
---

A7s compte les visiteurs de votre site en deux groupes : les humains, dans un navigateur, et les systèmes d’IA qui lisent vos pages. Il montre quels assistants IA vous envoient des visiteurs et, si vous signalez vos paiements, ce que rapporte chaque source.

[Voir les visites avec une interaction de confiance →](/fr/docs/traffic-quality)

## 1. Créer un compte

[Inscrivez-vous](/fr/auth/register) avec Google ou avec un code envoyé à votre adresse e-mail. L’offre gratuite ne demande aucune carte bancaire. Votre compte comprend un espace de travail, qui contient vos sites.

## 2. Ajouter votre site

Dans le tableau de bord, ajoutez un site avec son domaine, par exemple `example.com`. Les visites de ses sous-domaines comptent pour le même site. Choisissez le fuseau horaire de vos rapports : les journées commencent à minuit dans ce fuseau.

A7s affiche ensuite la balise script du site. Sa valeur `data-site` est la clé du site. Cette clé est publique : elle figure dans vos pages et indique seulement à A7s à quel site appartient un événement.

## 3. Ajouter la balise script

Placez la balise dans le `<head>` de chaque page du site :

```html
<script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
```

**N’ajoutez pas d’attribut `integrity` à cette balise.** Le navigateur compare alors le fichier à une empreinte fixe : après notre prochaine mise à jour, il refuserait le script et vos données s’arrêteraient.

[Confidentialité des URL](/fr/docs/privacy-options) · Utilisez le script de confidentialité pour filtrer les URL dans le navigateur avant l’envoi. Remplacez la balise existante et conservez les contrôles de consentement et la configuration du proxy.

Remplacez `SITE_KEY` par votre clé. Si votre code appelle `a7s()` pendant le chargement des pages, placez avant la balise la ligne d’amorce présentée dans [La balise script](/fr/docs/script). En général, une mise en page ou un modèle commun produit le `<head>` de toutes les pages : la balise s’y ajoute une seule fois. [La balise script](/fr/docs/script) explique ce qu’elle fait, et [Applications monopages](/fr/docs/single-page-apps) indique où la placer dans les frameworks courants.

Vous pouvez aussi confier cette étape à un agent de code : [Installer avec un agent](/fr/docs/install-with-an-agent) propose un prompt pour Claude Code, Codex ou Antigravity.

## 4. Vérifier que tout fonctionne

Déployez, ouvrez votre site dans un navigateur, puis ouvrez le tableau de bord du site dans A7s. Votre visite y figure.

![Tableau de bord en direct A7s réunissant visiteurs humains, robots d’IA, sources et revenus](./media/dashboard-overview-en.png)

Si des données arrivaient et ne viennent plus, consultez [Pourquoi mes données se sont-elles soudain arrêtées ?](/fr/docs/script#pourquoi-mes-données-se-sont-elles-soudain-arrêtées-).

Le script n’envoie rien depuis `localhost` ni depuis les autres adresses locales : les pages servies par un serveur de développement ne sont donc pas comptées. Pour l’essayer en local, ajoutez un second site avec le domaine `localhost` et mettez `data-debug` sur la balise pendant le développement. Le script envoie alors depuis `localhost` et affiche chaque événement dans la console du navigateur :

```html
<script defer data-debug data-site="LOCALHOST_SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
```

## 5. Voir l’IA qui n’exécute jamais JavaScript

Le script compte les humains, ainsi que les agents IA qui pilotent un navigateur. Les robots d’exploration IA, et les assistants qui lisent une page en direct pour répondre à la question de quelqu’un, téléchargent généralement le HTML sans jamais exécuter ses scripts : aucun script ne peut donc les voir. Votre serveur, lui, voit chaque requête. [Collecte côté serveur](/fr/docs/server-side) montre comment signaler ces requêtes avec quelques lignes de code.

## Pour aller plus loin

- [WordPress](/fr/docs/wordpress) : copiez l’extrait PHP testé pour exclure les utilisateurs connectés, aperçus et flux tout en restant compatible avec le cache de pages.
- [Parcours visiteur](/fr/docs/visitor-journey) et [Comparer avec d’autres outils](/fr/docs/comparing-numbers) : consultez les pages d’entrée et de sortie de chaque session et expliquez les écarts avec d’autres outils.
- [SEO & Intelligence de croissance IA](/fr/docs/seo-and-ai) : lancez des audits Live Lighthouse asynchrones avec Core Web Vitals et Copy Fix Prompt, ou parcourez la [démo SEO & AI](/fr/share/demo/seo-ai).
- [Événements personnalisés](/fr/docs/custom-events) : inscriptions, téléchargements, tout ce que vous voulez compter d’autre.
- [Revenus](/fr/docs/revenue) : les paiements, rattachés à la source qui a amené chaque acheteur.
- [Intégrations](/fr/docs/integrations) : connectez Google Search Console, Cloudflare, GA4 et Stripe/Creem/Waffo/Dodo Payments — manuellement ou via un agent IA.
- [Offres et limites](/fr/docs/plans-and-limits) : ce qui est décompté de votre offre.
- [Retours et assistance](/fr/docs/feedback-and-support) : signaler un bug, proposer une fonctionnalité ou améliorer cette documentation sur GitHub.
