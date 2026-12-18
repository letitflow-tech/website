---
title: "Automatic margin line detection on intraoral scans | Let It Flow"
description: "What published studies say about automatic detection of the preparation margin, where it still fails, and how Let It Flow traces the subgingival margin for exocad."
url: https://letitflow.tech/guides/margin-line-detection/
language: en
---

[Let It Flow](https://letitflow.tech/) / [Guides](https://letitflow.tech/guides/) / Automatic margin line detection on intraoral scans

# Automatic margin line detection on intraoral scans

Updated 18 December 2026

The preparation margin, also called the finish line or margin line, is where the crown will end on the tooth. On an intraoral scan the technician usually traces it by hand in the CAD software, one prepared tooth after another. Automatic detection has been studied for several years. The results are good enough to take seriously, and uneven enough that a technician still checks every line.

## What the studies measured

The largest recent study trained a 3D deep learning model on 1,113 scans of prepared teeth, with margins drawn by dental technicians as the reference. On 78 test cases, the predicted line stayed within 200 µm of the technician’s line in 70 cases, and within 100 µm in 62 ([Alsheghri et al., Computers in Biology and Medicine, 2025](https://doi.org/10.1016/j.compbiomed.2025.110960)).

An earlier network labelled the points around the margin with an average accuracy of 97.43%. Its authors describe manual tracing as complicated and inefficient ([Zhang et al., International Journal for Numerical Methods in Biomedical Engineering, 2019](https://doi.org/10.1002/cnm.3241)).

## Where automatic detection still fails

The automatic tools built into CAD software do less well on difficult edges. Over 150 registrations in exocad and R2CAD, the automatic method made larger errors than manual tracing when the edge of the preparation was rounded or obtuse ([Mai et al., Journal of Prosthodontic Research, 2023](https://doi.org/10.2186/jpr.JPR_D_21_00344)). Another study found that accuracy changes when the finish line is interrupted by a defect of 0.5 to 1.5 mm ([Park and Lee, International Journal of Computerized Dentistry, 2023](https://doi.org/10.3290/j.ijcd.b3840393)).

These are the cases every lab knows. The margin is rounded, interrupted, or hidden under gingiva, blood or saliva.

## What Let It Flow does

Let It Flow finds the margin on every prepared tooth of the intraoral scan, also when it lies under the gingiva. It moves aside the gingiva that covers the line, highlights the subgingival margin and traces it, with the insertion axis, to the settings of your lab. The case opens in exocad DentalCAD with the untouched original scan next to it, so the technician checks the line instead of drawing it.

This page quotes published studies only. Let It Flow’s own figures will be added once they are measured against margins traced by technicians.

## Questions

### Can AI detect the margin line on an intraoral scan?

In published studies, yes. A 3D deep learning model placed the margin within 200 µm of the technician’s line in 70 of 78 test cases (Alsheghri et al., 2025). Rounded or interrupted edges remain harder, which is why the technician still checks each line.

### Is the automatic margin tool of CAD software as accurate as tracing by hand?

Not on every preparation. On rounded or obtuse edges, automatic registration in exocad and R2CAD made larger errors than manual tracing (Mai et al., 2023).

### Does Let It Flow work on subgingival margins?

Yes. Let It Flow moves aside the gingiva that covers the line, highlights the subgingival margin and traces it to the lab’s settings, with the original scan supplied for checking.

## Studies quoted

- [Alsheghri et al., Computers in Biology and Medicine, 2025](https://doi.org/10.1016/j.compbiomed.2025.110960)
- [Zhang et al., International Journal for Numerical Methods in Biomedical Engineering, 2019](https://doi.org/10.1002/cnm.3241)
- [Mai et al., Journal of Prosthodontic Research, 2023](https://doi.org/10.2186/jpr.JPR_D_21_00344)
- [Park and Lee, International Journal of Computerized Dentistry, 2023](https://doi.org/10.3290/j.ijcd.b3840393)

Let It Flow will be at IDS 2027 in Cologne, March 16 to 20, hall 2.2, stand C078. [Book a half-hour meeting](https://letitflow.tech/#rdv) or write to support@letitflow.tech to test it on your own scans.

## Other guides

- [The subgingival margin on an intraoral scan](https://letitflow.tech/guides/subgingival-margin-intraoral-scan/)
- [Why crowns are remade, and the part the margin plays](https://letitflow.tech/guides/crown-remakes-margin/)
- [Removable dies and undercuts on models from intraoral scans](https://letitflow.tech/guides/removable-die-undercuts/)
- [Die spacer and cement gap in CAD/CAM crowns](https://letitflow.tech/guides/die-spacer-cement-gap/)
- [Medit and Alliedstar scans for exocad: what the accuracy studies say](https://letitflow.tech/guides/medit-alliedstar-scans-exocad/)

Let It Flow Dental Tech SAS, Pamiers, France. [support@letitflow.tech](mailto:support@letitflow.tech)

[Privacy policy](https://letitflow.tech/confidentialite.html) [Legal notice](https://letitflow.tech/mentions-legales.html)
