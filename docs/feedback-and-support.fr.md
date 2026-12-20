---
title: Retours et assistance
description: Où signaler un bug, proposer une fonctionnalité, améliorer la documentation et nous écrire par e-mail.
---

La documentation officielle d’A7s (dans les 8 langues) ainsi que le suivi public des tickets sont hébergés dans un dépôt GitHub public : [github.com/A7s-AI/a7s](https://github.com/A7s-AI/a7s).

Pour signaler un bug, suggérer une fonctionnalité ou corriger la documentation, GitHub est le chemin le plus rapide : chacun peut consulter les discussions existantes et suivre l’avancement. Pour toute demande privée concernant un compte, la facturation ou la sécurité, écrivez-nous par e-mail.

| Votre besoin | Où aller |
| --- | --- |
| Signaler un bug dans le tableau de bord, le script, l’API ou MCP | [Ouvrir un rapport de bug](https://github.com/A7s-AI/a7s/issues/new?template=01-bug-report.yml) |
| Proposer une fonctionnalité, une intégration ou un outil MCP | [Proposer une fonctionnalité](https://github.com/A7s-AI/a7s/issues/new?template=02-feature-request.yml) |
| Corriger une coquille, ajouter des captures/vidéos ou améliorer une traduction | [Ouvrir un ticket de documentation](https://github.com/A7s-AI/a7s/issues/new?template=03-documentation.yml) ou proposer une pull request |
| Compte, facturation, remboursement, confidentialité ou sécurité | Écrire à [support@a7s.ai](mailto:support@a7s.ai) |

## Signaler un bug ou proposer une fonctionnalité sur GitHub

Commencez par le [sélecteur de modèles](https://github.com/A7s-AI/a7s/issues/new/choose) ou parcourez d’abord les [tickets existants](https://github.com/A7s-AI/a7s/issues). Vous pouvez écrire en **anglais** ou en **chinois**.

- **Rapports de bugs** : cliquer sur **Signaler un bug** depuis n’importe quelle page de `a7s.ai` pré-remplit automatiquement la version actuellement en production. Si vous ouvrez un ticket directement sur GitHub en laissant ce champ vide, notre automatisation le renseigne depuis [`https://a7s.ai/api/version`](https://a7s.ai/api/version). Préciser les étapes de reproduction, le module concerné ainsi que le navigateur ou le client d’agent IA accélère la correction.
- **Suggestions de fonctionnalités** : décrivez ce que vous cherchez à mesurer ou automatiser — par exemple un nouveau prestataire de paiement, un guide de migration, une nouvelle vue ou un outil MCP.

## Améliorer cette documentation sur GitHub

Chaque page de `a7s.ai/fr/docs` — y compris son endpoint `.md` destiné aux agents, ses captures d’écran et ses vidéos de démonstration — est synchronisée directement depuis le dossier [`docs/`](https://github.com/A7s-AI/a7s/tree/main/docs) de `A7s-AI/a7s`.

- Cliquez sur **Modifier sur GitHub** en haut ou en bas d’une page pour ouvrir directement le fichier dans la langue affichée (`docs/<slug>.md` pour l’anglais, `docs/<slug>.fr.md` pour le français).
- Les images (`.png`, `.jpg`, `.webp`, `.gif`, `.svg`, `.avif`) et courtes vidéos (`.mp4`, `.webm`, jusqu’à 50 Mo) se placent dans `docs/media/` avec des chemins relatifs.
- Avant d’ouvrir une pull request, vous pouvez exécuter `node scripts/validate-docs.mjs` en local. Toutes les consignes figurent dans [CONTRIBUTING.md](https://github.com/A7s-AI/a7s/blob/main/CONTRIBUTING.md).

## Journal des versions et version en ligne

- **Notes de version** : [CHANGELOG.md](https://github.com/A7s-AI/a7s/blob/main/CHANGELOG.md) retrace chaque publication publique.
- **Endpoint de version** : [`https://a7s.ai/api/version`](https://a7s.ai/api/version) renvoie la version actuellement déployée, sans authentification.

## Assistance par e-mail et sécurité

Écrivez à [support@a7s.ai](mailto:support@a7s.ai) pour toute demande privée :

- Facturation, factures et remboursement intégral du premier paiement sous 14 jours (voir [Offres et limites](/fr/docs/plans-and-limits))
- Transfert d’espace de travail, récupération de compte ou demande de suppression de données
- Faille de sécurité ou tout sujet impliquant des données confidentielles

> **Ne partagez aucun secret dans un ticket public :** ne collez jamais de clé secrète serveur (`a7s_sk_...`), de clé API d’espace de travail (`a7s_...`), de jeton OAuth, de secret de signature de webhook ni de jeton de lien de partage privé (`#auth=a7s_share_...`) dans un ticket ou une pull request GitHub.
