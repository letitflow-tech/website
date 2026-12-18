---
title: "Détection de la limite de préparation | Let It Flow"
description: "La détection automatique de la limite est-elle fiable ? Ce que mesurent les études, là où elle échoue encore, et comment Let It Flow trace la limite."
url: https://letitflow.tech/fr/guides/detection-limite-de-preparation/
language: fr
---

[Let It Flow](https://letitflow.tech/fr/) / [Guides](https://letitflow.tech/fr/guides/) / Détection automatique de la limite de préparation sur scan intra-oral

# Détection automatique de la limite de préparation sur scan intra-oral

Mis à jour le 18 décembre 2026

En recherche, la détection automatique de la limite de préparation s’approche du tracé du prothésiste, mais pas dans tous les cas. Dans une étude de 2025, un modèle d’apprentissage profond 3D a placé la limite à moins de 200 µm de celle du prothésiste dans 70 cas de test sur 78 ([Alsheghri et al., 2025](https://doi.org/10.1016/j.compbiomed.2025.110960)). Dans des études de laboratoire sur les logiciels de CAO, les bords arrondis, obtus ou interrompus étaient moins bien traités, et c’est pour cela que le prothésiste vérifie toujours chaque ligne.

La limite de préparation, qu’on appelle aussi limite cervicale ou ligne de finition, est l’endroit où la couronne s’arrête sur la dent. Sur un scan intra-oral, le prothésiste la trace en général à la main dans le logiciel de CAO, une dent préparée après l’autre.

## Quelle est la précision de la détection automatique ?

Dans l’étude de 2025, le modèle a appris sur 1 035 scans de dents préparées et a été testé sur 78 autres, avec pour référence les limites tracées par des prothésistes. La ligne prédite restait à moins de 200 µm de celle du prothésiste dans 70 des 78 cas de test, et à moins de 100 µm dans 62 ([Alsheghri et al., Computers in Biology and Medicine, 2025](https://doi.org/10.1016/j.compbiomed.2025.110960)).

Un réseau plus ancien, publié en 2019, étiquetait les points autour de la limite avec une précision moyenne de 97,43 %. Ses auteurs décrivent le tracé manuel comme compliqué et peu efficace ([Zhang et al., International Journal for Numerical Methods in Biomedical Engineering, 2019](https://doi.org/10.1002/cnm.3241)).

## Où la détection automatique échoue-t-elle encore ?

Les outils automatiques intégrés aux logiciels de CAO font moins bien sur les bords difficiles. Dans une étude de laboratoire portant sur 150 enregistrements de modèles dentaires numériques dans exocad et R2CAD, la méthode automatique faisait plus d’erreurs que le tracé manuel quand le bord de la préparation était arrondi ou obtus ([Mai et al., Journal of Prosthodontic Research, 2023](https://doi.org/10.2186/jpr.JPR_D_21_00344)). Dans une autre étude de laboratoire, sur une molaire extraite, la précision changeait quand la limite était interrompue par un défaut de 0,5 à 1,5 mm ([Park et Lee, International Journal of Computerized Dentistry, 2023](https://doi.org/10.3290/j.ijcd.b3840393)).

Sur un scan envoyé par un cabinet, la même difficulté vient d’une limite arrondie, coupée par un défaut, ou cachée sous la gencive, le sang ou la salive.

## Que fait Let It Flow ?

Let It Flow met en évidence et trace la limite sous-gingivale sur chaque dent préparée du scan intra-oral, avec l’axe d’insertion, selon les réglages de votre laboratoire. Le cas s’ouvre dans exocad DentalCAD à côté du scan d’origine intact, où le prothésiste vérifie la ligne et peut la corriger.

Cette page ne cite que des études publiées. Les chiffres de Let It Flow y seront ajoutés une fois mesurés face aux limites tracées par des prothésistes.

## Questions

### L’IA peut-elle détecter la limite de préparation sur un scan intra-oral ?

En recherche, oui, dans la plupart des cas de test. Un modèle d’apprentissage profond 3D a placé la limite à moins de 200 µm de celle du prothésiste dans 70 cas de test sur 78 (Alsheghri et al., 2025). Les bords arrondis ou interrompus restent plus difficiles, et c’est pour cela que le prothésiste vérifie chaque ligne.

### L’outil automatique du logiciel de CAO est-il aussi précis que le tracé à la main ?

Pas sur toutes les préparations. Dans une étude de laboratoire, l’enregistrement automatique dans exocad et R2CAD faisait plus d’erreurs que le tracé manuel sur des bords arrondis ou obtus (Mai et al., 2023).

### Let It Flow fonctionne-t-il sur les limites sous-gingivales ?

C’est le cas pour lequel il est conçu. Let It Flow met en évidence et trace la limite sous-gingivale selon les réglages du laboratoire, et le scan d’origine est fourni pour vérifier. Sa précision sera publiée une fois mesurée face aux limites tracées par des prothésistes.

## Études citées

- [Alsheghri et al., Computers in Biology and Medicine, 2025](https://doi.org/10.1016/j.compbiomed.2025.110960)
- [Zhang et al., International Journal for Numerical Methods in Biomedical Engineering, 2019](https://doi.org/10.1002/cnm.3241)
- [Mai et al., Journal of Prosthodontic Research, 2023](https://doi.org/10.2186/jpr.JPR_D_21_00344)
- [Park et Lee, International Journal of Computerized Dentistry, 2023](https://doi.org/10.3290/j.ijcd.b3840393)

Let It Flow sera à l’IDS 2027 à Cologne, du 16 au 20 mars, hall 2.2, stand C078. [Réservez une demi-heure avec nous](https://letitflow.tech/fr/#rdv) ou écrivez à support@letitflow.tech pour l’essayer sur vos propres scans.

## Les autres guides

- [La limite sous-gingivale sur scan intra-oral : ce que montrent 28 études](https://letitflow.tech/fr/guides/limite-sous-gingivale-scan-intra-oral/)
- [Pourquoi des couronnes sont refaites, et le rôle de la limite](https://letitflow.tech/fr/guides/couronnes-refaites-limite/)
- [Moignons amovibles et contre-dépouilles sur modèles issus de scans intra-oraux](https://letitflow.tech/fr/guides/moignon-amovible-contre-depouilles/)
- [L’espace ciment des couronnes en CFAO](https://letitflow.tech/fr/guides/espace-ciment-die-spacer/)
- [Scans Medit et Alliedstar pour exocad : ce que disent les études de précision](https://letitflow.tech/fr/guides/scans-medit-alliedstar-exocad/)

Let It Flow Dental Tech SAS, Pamiers, France. [support@letitflow.tech](mailto:support@letitflow.tech)

[Politique de confidentialité](https://letitflow.tech/confidentialite.html) [Mentions légales](https://letitflow.tech/mentions-legales.html)
