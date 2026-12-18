---
title: "Détection automatique de la limite de préparation sur scan intra-oral | Let It Flow"
description: "Ce que disent les études publiées sur la détection automatique de la limite de préparation, là où elle échoue encore, et comment Let It Flow trace la limite sous-gingivale pour exocad."
url: https://letitflow.tech/fr/guides/detection-limite-de-preparation/
language: fr
---

[Let It Flow](https://letitflow.tech/fr/) / [Guides](https://letitflow.tech/fr/guides/) / Détection automatique de la limite de préparation sur scan intra-oral

# Détection automatique de la limite de préparation sur scan intra-oral

Mis à jour le 18 décembre 2026

La limite de préparation, qu’on appelle aussi limite cervicale ou ligne de finition, est l’endroit où la couronne s’arrêtera sur la dent. Sur un scan intra-oral, le prothésiste la trace en général à la main dans le logiciel de CAO, une dent préparée après l’autre. La détection automatique est étudiée depuis plusieurs années. Ses résultats sont assez bons pour être pris au sérieux, et assez inégaux pour que le prothésiste vérifie toujours chaque ligne.

## Ce que les études ont mesuré

L’étude récente la plus large a entraîné un modèle d’apprentissage profond 3D sur 1 113 scans de dents préparées, avec pour référence les limites tracées par des prothésistes. Sur 78 cas de test, la ligne prédite restait à moins de 200 µm de celle du prothésiste dans 70 cas, et à moins de 100 µm dans 62 ([Alsheghri et al., Computers in Biology and Medicine, 2025](https://doi.org/10.1016/j.compbiomed.2025.110960)).

Un réseau plus ancien étiquetait les points autour de la limite avec une précision moyenne de 97,43 %. Ses auteurs décrivent le tracé manuel comme compliqué et peu efficace ([Zhang et al., International Journal for Numerical Methods in Biomedical Engineering, 2019](https://doi.org/10.1002/cnm.3241)).

## Là où la détection automatique échoue encore

Les outils automatiques intégrés aux logiciels de CAO font moins bien sur les bords difficiles. Sur 150 enregistrements dans exocad et R2CAD, la méthode automatique faisait plus d’erreurs que le tracé manuel quand le bord de la préparation était arrondi ou obtus ([Mai et al., Journal of Prosthodontic Research, 2023](https://doi.org/10.2186/jpr.JPR_D_21_00344)). Une autre étude montre que la précision change quand la limite est interrompue par un défaut de 0,5 à 1,5 mm ([Park et Lee, International Journal of Computerized Dentistry, 2023](https://doi.org/10.3290/j.ijcd.b3840393)).

Ce sont les cas que tout laboratoire connaît. La limite est arrondie, interrompue, ou cachée sous la gencive, le sang ou la salive.

## Ce que fait Let It Flow

Let It Flow trouve la limite sur chaque dent préparée du scan intra-oral, y compris quand elle est sous la gencive. Il écarte la gencive qui recouvre la ligne, met en évidence la limite sous-gingivale et la trace, avec l’axe d’insertion, selon les réglages de votre laboratoire. Le cas s’ouvre dans exocad DentalCAD avec le scan d’origine intact à côté, et le prothésiste vérifie la ligne au lieu de la dessiner.

Cette page ne cite que des études publiées. Les chiffres de Let It Flow y seront ajoutés une fois mesurés face aux limites tracées par des prothésistes.

## Questions

### L’IA peut-elle détecter la limite de préparation sur un scan intra-oral ?

Dans les études publiées, oui. Un modèle d’apprentissage profond 3D a placé la limite à moins de 200 µm de celle du prothésiste dans 70 cas de test sur 78 (Alsheghri et al., 2025). Les bords arrondis ou interrompus restent plus difficiles, et c’est pour cela que le prothésiste vérifie chaque ligne.

### L’outil automatique du logiciel de CAO est-il aussi précis que le tracé à la main ?

Pas sur toutes les préparations. Sur des bords arrondis ou obtus, l’enregistrement automatique dans exocad et R2CAD faisait plus d’erreurs que le tracé manuel (Mai et al., 2023).

### Let It Flow fonctionne-t-il sur les limites sous-gingivales ?

Oui. Let It Flow écarte la gencive qui recouvre la ligne, met en évidence la limite sous-gingivale et la trace selon les réglages du laboratoire, avec le scan d’origine fourni pour vérifier.

## Études citées

- [Alsheghri et al., Computers in Biology and Medicine, 2025](https://doi.org/10.1016/j.compbiomed.2025.110960)
- [Zhang et al., International Journal for Numerical Methods in Biomedical Engineering, 2019](https://doi.org/10.1002/cnm.3241)
- [Mai et al., Journal of Prosthodontic Research, 2023](https://doi.org/10.2186/jpr.JPR_D_21_00344)
- [Park et Lee, International Journal of Computerized Dentistry, 2023](https://doi.org/10.3290/j.ijcd.b3840393)

Let It Flow sera à l’IDS 2027 à Cologne, du 16 au 20 mars, hall 2.2, stand C078. [Réservez une demi-heure avec nous](https://letitflow.tech/fr/#rdv) ou écrivez à support@letitflow.tech pour l’essayer sur vos propres scans.

## Les autres guides

- [La limite sous-gingivale sur un scan intra-oral](https://letitflow.tech/fr/guides/limite-sous-gingivale-scan-intra-oral/)
- [Pourquoi des couronnes sont refaites, et le rôle de la limite](https://letitflow.tech/fr/guides/couronnes-refaites-limite/)
- [Moignons amovibles et contre-dépouilles sur modèles issus de scans intra-oraux](https://letitflow.tech/fr/guides/moignon-amovible-contre-depouilles/)
- [L’espace ciment des couronnes en CFAO](https://letitflow.tech/fr/guides/espace-ciment-die-spacer/)
- [Scans Medit et Alliedstar pour exocad : ce que disent les études de précision](https://letitflow.tech/fr/guides/scans-medit-alliedstar-exocad/)

Let It Flow Dental Tech SAS, Pamiers, France. [support@letitflow.tech](mailto:support@letitflow.tech)

[Politique de confidentialité](https://letitflow.tech/confidentialite.html) [Mentions légales](https://letitflow.tech/mentions-legales.html)
