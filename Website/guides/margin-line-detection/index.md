---
title: "Margin line detection on intraoral scans | Let It Flow"
description: "How accurate is automatic margin line detection? What published studies measured, where it still fails, and how Let It Flow traces the margin."
url: https://letitflow.tech/guides/margin-line-detection/
language: en
---

[Let It Flow](https://letitflow.tech/) / [Guides](https://letitflow.tech/guides/) / Automatic margin line detection on intraoral scans

# Automatic margin line detection on intraoral scans

Updated 18 December 2026

Automatic detection of the preparation margin has come close to the technician’s line in research, though not on every case. In a 2025 study, a 3D deep learning model placed the margin within 200 µm of the technician’s line in 70 of 78 test cases ([Alsheghri et al., 2025](https://doi.org/10.1016/j.compbiomed.2025.110960)). In laboratory studies of CAD software, rounded, obtuse and interrupted edges were handled less well, which is why a technician still checks every line.

The preparation margin, also called the finish line or margin line, is where the crown ends on the tooth. On an intraoral scan the technician usually traces it by hand in the CAD software, one prepared tooth after another.

## How accurate is automatic margin detection?

In the 2025 study, the model learned from 1,035 scans of prepared teeth and was tested on 78 others, with margins drawn by dental technicians as the reference. The predicted line stayed within 200 µm of the technician’s line in 70 of the 78 test cases, and within 100 µm in 62 ([Alsheghri et al., Computers in Biology and Medicine, 2025](https://doi.org/10.1016/j.compbiomed.2025.110960)).

An earlier network, published in 2019, labelled the points around the margin with an average accuracy of 97.43%. Its authors describe manual tracing as complicated and inefficient ([Zhang et al., International Journal for Numerical Methods in Biomedical Engineering, 2019](https://doi.org/10.1002/cnm.3241)).

## Where does automatic detection still fail?

The automatic tools built into CAD software do less well on difficult edges. In a laboratory study of 150 registrations on digital tooth models in exocad and R2CAD, the automatic method made larger errors than manual tracing when the edge of the preparation was rounded or obtuse ([Mai et al., Journal of Prosthodontic Research, 2023](https://doi.org/10.2186/jpr.JPR_D_21_00344)). In another laboratory study, on an extracted molar, accuracy changed when the finish line was interrupted by a defect of 0.5 to 1.5 mm ([Park and Lee, International Journal of Computerized Dentistry, 2023](https://doi.org/10.3290/j.ijcd.b3840393)).

On a scan sent by a practice, the same difficulty comes from a margin that is rounded, broken by a defect, or hidden under gingiva, blood or saliva.

## What does Let It Flow do?

Let It Flow highlights and traces the subgingival margin on each prepared tooth of the intraoral scan, with the insertion axis, to the settings of your lab. The case opens in exocad DentalCAD next to the untouched original scan, where the technician checks the line and can correct it.

This page quotes published studies only. Let It Flow’s own figures will be added once they are measured against margins traced by technicians.

## Questions

### Can AI detect the margin line on an intraoral scan?

In research, yes, in most test cases. A 3D deep learning model placed the margin within 200 µm of the technician’s line in 70 of 78 test cases (Alsheghri et al., 2025). Rounded or interrupted edges remain harder, which is why the technician still checks each line.

### Is the automatic margin tool of CAD software as accurate as tracing by hand?

Not on every preparation. In a laboratory study, automatic registration in exocad and R2CAD made larger errors than manual tracing on rounded or obtuse edges (Mai et al., 2023).

### Does Let It Flow work on subgingival margins?

Subgingival margins are the case it is built for. Let It Flow highlights and traces them to the lab’s settings, and the original scan is supplied for checking. Its accuracy will be published once measured against margins traced by technicians.

## Studies quoted

- [Alsheghri et al., Computers in Biology and Medicine, 2025](https://doi.org/10.1016/j.compbiomed.2025.110960)
- [Zhang et al., International Journal for Numerical Methods in Biomedical Engineering, 2019](https://doi.org/10.1002/cnm.3241)
- [Mai et al., Journal of Prosthodontic Research, 2023](https://doi.org/10.2186/jpr.JPR_D_21_00344)
- [Park and Lee, International Journal of Computerized Dentistry, 2023](https://doi.org/10.3290/j.ijcd.b3840393)

Let It Flow will be at IDS 2027 in Cologne, March 16 to 20, hall 2.2, stand C078. [Book a half-hour meeting](https://letitflow.tech/#rdv) or write to support@letitflow.tech to test it on your own scans.

## Other guides

- [The subgingival margin on intraoral scans: what 28 studies show](https://letitflow.tech/guides/subgingival-margin-intraoral-scan/)
- [Why crowns are remade, and the part the margin plays](https://letitflow.tech/guides/crown-remakes-margin/)
- [Removable dies and undercuts on models from intraoral scans](https://letitflow.tech/guides/removable-die-undercuts/)
- [Die spacer and cement gap in CAD/CAM crowns](https://letitflow.tech/guides/die-spacer-cement-gap/)
- [Medit and Alliedstar scans for exocad: what the accuracy studies say](https://letitflow.tech/guides/medit-alliedstar-scans-exocad/)

Let It Flow Dental Tech SAS, Pamiers, France. [support@letitflow.tech](mailto:support@letitflow.tech)

[Privacy policy](https://letitflow.tech/confidentialite.html) [Legal notice](https://letitflow.tech/mentions-legales.html)
