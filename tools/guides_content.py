"""Texts of the guide pages (built by build_guides.py), English and French.

Rules for these texts, as for the whole site:
- every figure comes from a published study, quoted as the study gives it, with its DOI (or PubMed page) as a link
- every study says what kind of study it is (laboratory, clinical, cadaver, survey, review) and on what
- a page that crosses many studies says its conclusions first, then proves each with the studies, the calculation and its uncertainty
- plain words a dentist or technician understands on first reading, the studies named by their authors
- no claim about an outcome of Let It Flow (better fit, fewer remakes, time saved) until we have measured it
- what Let It Flow does is said in the site's own words, never how the hidden margin is found
- no semicolons, no bullet lists in the text

How the pages are written (Google Search Central, "Creating helpful, reliable, people-first content",
"Influencing your title links" and "Control your snippets"):
- the first paragraph answers the question of the page, with its main figure, so it can be quoted alone
- headings are the questions labs ask, each section reads on its own without the one before
- titles stay short enough not to be cut in results, each description is a unique summary of about 150 characters
A link is written [label](url). The studies a guide quotes are listed under it from these links.
"""

PUBLISHED = "2026-12-18"

UI = {
    "en": {
        "home": "homepage", "home-name": "Let It Flow", "guides": "Guides", "crumbs": "Breadcrumb",
        "meet": "Meet us at IDS 2027", "updated": "Updated", "faq": "Questions", "sources": "Studies quoted",
        "more": "Other guides", "footer": "Let It Flow Dental Tech SAS, Pamiers, France.",
        "privacy": "Privacy policy", "legal": "Legal notice",
        "cta": "Let It Flow will be at IDS 2027 in Cologne, March 16 to 20, hall 2.2, stand C078. [Book a half-hour meeting](/#rdv) or write to support@letitflow.tech to test it on your own scans.",
        "date": lambda d: f"{int(d[8:])} {['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][int(d[5:7]) - 1]} {d[:4]}",
    },
    "fr": {
        "home": "accueil", "home-name": "Let It Flow", "guides": "Guides", "crumbs": "Fil d’Ariane",
        "meet": "Nous voir à l’IDS 2027", "updated": "Mis à jour le", "faq": "Questions", "sources": "Études citées",
        "more": "Les autres guides", "footer": "Let It Flow Dental Tech SAS, Pamiers, France.",
        "privacy": "Politique de confidentialité", "legal": "Mentions légales",
        "cta": "Let It Flow sera à l’IDS 2027 à Cologne, du 16 au 20 mars, hall 2.2, stand C078. [Réservez une demi-heure avec nous](/fr/#rdv) ou écrivez à support@letitflow.tech pour l’essayer sur vos propres scans.",
        "date": lambda d: f"{int(d[8:])} {['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'][int(d[5:7]) - 1]} {d[:4]}",
    },
}

INDEX = {
    "en": {
        "title": "Guides for dental labs, with the studies | Let It Flow",
        "h1": "Guides for dental labs",
        "description": "Six guides for dental labs on the margin line, subgingival margins, remakes, dies, the cement gap and scanners for exocad, each built on published studies.",
        "intro": ["Each guide answers a question labs ask us, with the published study behind every figure and a link to it. Let It Flow’s own measurements will be added here once they are made."],
    },
    "fr": {
        "title": "Guides pour laboratoires de prothèse | Let It Flow",
        "h1": "Guides pour les laboratoires de prothèse",
        "description": "Six guides sur la limite, la limite sous-gingivale, les couronnes refaites, les moignons, l’espace ciment et les scanners pour exocad, avec leurs études.",
        "intro": ["Chaque guide répond à une question que les laboratoires nous posent, avec pour chaque chiffre l’étude publiée qui le donne et son lien. Les mesures de Let It Flow y seront ajoutées dès qu’elles seront faites."],
    },
}

from guide_art import margin_fit, remakes_loop

D = {
    "alsheghri": "https://doi.org/10.1016/j.compbiomed.2025.110960",
    "zhang": "https://doi.org/10.1002/cnm.3241",
    "mai": "https://doi.org/10.2186/jpr.JPR_D_21_00344",
    "park-lee": "https://doi.org/10.3290/j.ijcd.b3840393",
    "andrade": "https://pubmed.ncbi.nlm.nih.gov/39887301/",
    "son2022": "https://doi.org/10.1038/s41598-022-23498-x",
    "son2025": "https://doi.org/10.3390/jfb16090309",
    "volvaikar": "https://doi.org/10.4047/jap.2026.18.2.92",
    "rau": "https://doi.org/10.1016/j.adaj.2017.04.038",
    "samet": "https://doi.org/10.1016/j.prosdent.2005.05.002",
    "alodinee": "https://doi.org/10.1186/s12903-020-01294-1",
    "sui": "https://doi.org/10.1111/jopr.12163",
    "mccracken2020": "https://doi.org/10.1111/jopr.13137",
    "bessadet": "https://doi.org/10.1016/j.prosdent.2024.01.003",
    "hekland": "https://pubmed.ncbi.nlm.nih.gov/14714841/",
    "storey": "https://pubmed.ncbi.nlm.nih.gov/23888527/",
    "mitchell": "https://doi.org/10.1111/j.1532-849x.2009.00493.x",
    "lu2022": "https://doi.org/10.7518/hxkq.2022.01.008",
    "corcodel": "https://doi.org/10.3109/00016357.2011.568964",
    "mccracken2019": "https://doi.org/10.1111/jopr.12995",
    "mccracken2017": "https://doi.org/10.1016/j.adaj.2017.06.015",
    "alkadi": "https://doi.org/10.1007/s44445-025-00110-2",
    "lawson": "https://doi.org/10.1016/j.prosdent.2019.05.016",
    "shetty": "https://doi.org/10.4103/jips.jips_475_19",
    "tulbah": "https://doi.org/10.1016/j.sdentj.2017.05.002",
    "etemad": "https://doi.org/10.3390/jcm9103357",
    "khaw": "https://doi.org/10.1016/j.jmbbm.2023.106057",
    "schwindling": "https://doi.org/10.1016/j.jdent.2025.105986",
    "agrawal": "https://doi.org/10.1016/j.prosdent.2016.10.027",
    "carbajal": "https://doi.org/10.1111/jopr.12715",
    "dudley2026": "https://doi.org/10.1016/j.prosdent.2025.10.010",
    "dudley2025": "https://doi.org/10.1016/j.prosdent.2025.01.007",
    "hassan": "https://doi.org/10.4012/dmj.2020-408",
    "zheng": "https://doi.org/10.1186/s12903-022-02598-0",
    "vag2024": "https://doi.org/10.1016/j.jdent.2023.104780",
    "falih": "https://doi.org/10.1055/s-0042-1757568",
    "ciocan": "https://doi.org/10.3390/diagnostics14131453",
    "schlenz": "https://doi.org/10.1016/j.jdent.2025.106132",
    "vag2023": "https://doi.org/10.1016/j.jdent.2023.104764",
    "park2025": "https://pubmed.ncbi.nlm.nih.gov/40876021/",
    "chen": "https://doi.org/10.1186/s12903-026-09114-8",
    "shely": "https://doi.org/10.3390/jfb15050130",
    "son2021": "https://pubmed.ncbi.nlm.nih.gov/34006061/",
    "an": "https://doi.org/10.1111/jopr.13658",
    "revilla2025": "https://doi.org/10.1016/j.prosdent.2024.05.034",
    "revilla2026": "https://doi.org/10.1111/jerd.70054",
    "gozen": "https://doi.org/10.4047/jap.2026.18.4.362",
    "cakmak": "https://doi.org/10.1016/j.prosdent.2023.10.026",
    "bernauer": "https://doi.org/10.3390/jcm9123984",
    "ferrari2021": "https://doi.org/10.3390/jcm10050941",
    "ferrari2018": "https://pubmed.ncbi.nlm.nih.gov/30346675/",
    "sorrentino": "https://doi.org/10.1016/j.jdent.2024.104943",
    "zarone": "https://doi.org/10.1016/j.jdent.2024.105492",
    "nedelcu": "https://doi.org/10.1186/s12903-018-0489-3",
    "chen-jpd": "https://doi.org/10.1016/j.prosdent.2026.07.037",
    "gogushev": "https://doi.org/10.3390/prosthesis8080086",
    "elashry": "https://doi.org/10.1016/j.jdent.2025.105841",
    "benli": "https://doi.org/10.1007/s00784-025-06723-5",
    "gupta": "https://doi.org/10.4103/jpbs.jpbs_218_24",
    "xu": "https://doi.org/10.1016/j.jdent.2025.106192",
    "bechir": "https://doi.org/10.3390/jcm15062459",
    "rusu": "https://doi.org/10.3390/jfb17080408",
    "casucci": "https://doi.org/10.3390/ma16196553",
    "mourouzis": "https://doi.org/10.1016/j.dental.2024.06.004",
    "nishiyama": "https://doi.org/10.4012/dmj.2024-269",
}

GUIDES = [
    {
        "id": "margin-line", "published": PUBLISHED,
        "en": {
            "slug": "margin-line-detection",
            "title": "Margin line detection on intraoral scans | Let It Flow",
            "h1": "Automatic margin line detection on intraoral scans",
            "description": "How accurate is automatic margin line detection? What published studies measured, where it still fails, and how Let It Flow traces the margin.",
            "about": ["Preparation margin", "Finish line", "Margin line detection", "Intraoral scan", "exocad"],
            "intro": [
                f"Automatic detection of the preparation margin has come close to the technician’s line in research, though not on every case. In a 2025 study, a 3D deep learning model placed the margin within 200 µm of the technician’s line in 70 of 78 test cases ([Alsheghri et al., 2025]({D['alsheghri']})). In laboratory studies of CAD software, rounded, obtuse and interrupted edges were handled less well, which is why a technician still checks every line.",
                "The preparation margin, also called the finish line or margin line, is where the crown ends on the tooth. On an intraoral scan the technician usually traces it by hand in the CAD software, one prepared tooth after another.",
            ],
            "sections": [
                ("How accurate is automatic margin detection?", [
                    f"In the 2025 study, the model learned from 1,035 scans of prepared teeth and was tested on 78 others, with margins drawn by dental technicians as the reference. The predicted line stayed within 200 µm of the technician’s line in 70 of the 78 test cases, and within 100 µm in 62 ([Alsheghri et al., Computers in Biology and Medicine, 2025]({D['alsheghri']})).",
                    f"An earlier network, published in 2019, labelled the points around the margin with an average accuracy of 97.43%. Its authors describe manual tracing as complicated and inefficient ([Zhang et al., International Journal for Numerical Methods in Biomedical Engineering, 2019]({D['zhang']})).",
                ]),
                ("Where does automatic detection still fail?", [
                    f"The automatic tools built into CAD software do less well on difficult edges. In a laboratory study of 150 registrations on digital tooth models in exocad and R2CAD, the automatic method made larger errors than manual tracing when the edge of the preparation was rounded or obtuse ([Mai et al., Journal of Prosthodontic Research, 2023]({D['mai']})). In another laboratory study, on an extracted molar, accuracy changed when the finish line was interrupted by a defect of 0.5 to 1.5 mm ([Park and Lee, International Journal of Computerized Dentistry, 2023]({D['park-lee']})).",
                    "On a scan sent by a practice, the same difficulty comes from a margin that is rounded, broken by a defect, or hidden under gingiva, blood or saliva.",
                ]),
                ("What does Let It Flow do?", [
                    "Let It Flow highlights and traces the subgingival margin on each prepared tooth of the intraoral scan, with the insertion axis, to the settings of your lab. The case opens in exocad DentalCAD next to the untouched original scan, where the technician checks the line and can correct it.",
                    "This page quotes published studies only. Let It Flow’s own figures will be added once they are measured against margins traced by technicians.",
                ]),
            ],
            "faq": [
                ("Can AI detect the margin line on an intraoral scan?", "In research, yes, in most test cases. A 3D deep learning model placed the margin within 200 µm of the technician’s line in 70 of 78 test cases (Alsheghri et al., 2025). Rounded or interrupted edges remain harder, which is why the technician still checks each line."),
                ("Is the automatic margin tool of CAD software as accurate as tracing by hand?", "Not on every preparation. In a laboratory study, automatic registration in exocad and R2CAD made larger errors than manual tracing on rounded or obtuse edges (Mai et al., 2023)."),
                ("Does Let It Flow work on subgingival margins?", "Subgingival margins are the case it is built for. Let It Flow highlights and traces them to the lab’s settings, and the original scan is supplied for checking. Its accuracy will be published once measured against margins traced by technicians."),
            ],
        },
        "fr": {
            "slug": "detection-limite-de-preparation",
            "title": "Détection de la limite de préparation | Let It Flow",
            "h1": "Détection automatique de la limite de préparation sur scan intra-oral",
            "description": "La détection automatique de la limite est-elle fiable ? Ce que mesurent les études, là où elle échoue encore, et comment Let It Flow trace la limite.",
            "about": ["Limite de préparation", "Limite cervicale", "Ligne de finition", "Scan intra-oral", "exocad"],
            "intro": [
                f"En recherche, la détection automatique de la limite de préparation s’approche du tracé du prothésiste, mais pas dans tous les cas. Dans une étude de 2025, un modèle d’apprentissage profond 3D a placé la limite à moins de 200 µm de celle du prothésiste dans 70 cas de test sur 78 ([Alsheghri et al., 2025]({D['alsheghri']})). Dans des études de laboratoire sur les logiciels de CAO, les bords arrondis, obtus ou interrompus étaient moins bien traités, et c’est pour cela que le prothésiste vérifie toujours chaque ligne.",
                "La limite de préparation, qu’on appelle aussi limite cervicale ou ligne de finition, est l’endroit où la couronne s’arrête sur la dent. Sur un scan intra-oral, le prothésiste la trace en général à la main dans le logiciel de CAO, une dent préparée après l’autre.",
            ],
            "sections": [
                ("Quelle est la précision de la détection automatique ?", [
                    f"Dans l’étude de 2025, le modèle a appris sur 1 035 scans de dents préparées et a été testé sur 78 autres, avec pour référence les limites tracées par des prothésistes. La ligne prédite restait à moins de 200 µm de celle du prothésiste dans 70 des 78 cas de test, et à moins de 100 µm dans 62 ([Alsheghri et al., Computers in Biology and Medicine, 2025]({D['alsheghri']})).",
                    f"Un réseau plus ancien, publié en 2019, étiquetait les points autour de la limite avec une précision moyenne de 97,43 %. Ses auteurs décrivent le tracé manuel comme compliqué et peu efficace ([Zhang et al., International Journal for Numerical Methods in Biomedical Engineering, 2019]({D['zhang']})).",
                ]),
                ("Où la détection automatique échoue-t-elle encore ?", [
                    f"Les outils automatiques intégrés aux logiciels de CAO font moins bien sur les bords difficiles. Dans une étude de laboratoire portant sur 150 enregistrements de modèles dentaires numériques dans exocad et R2CAD, la méthode automatique faisait plus d’erreurs que le tracé manuel quand le bord de la préparation était arrondi ou obtus ([Mai et al., Journal of Prosthodontic Research, 2023]({D['mai']})). Dans une autre étude de laboratoire, sur une molaire extraite, la précision changeait quand la limite était interrompue par un défaut de 0,5 à 1,5 mm ([Park et Lee, International Journal of Computerized Dentistry, 2023]({D['park-lee']})).",
                    "Sur un scan envoyé par un cabinet, la même difficulté vient d’une limite arrondie, coupée par un défaut, ou cachée sous la gencive, le sang ou la salive.",
                ]),
                ("Que fait Let It Flow ?", [
                    "Let It Flow met en évidence et trace la limite sous-gingivale sur chaque dent préparée du scan intra-oral, avec l’axe d’insertion, selon les réglages de votre laboratoire. Le cas s’ouvre dans exocad DentalCAD à côté du scan d’origine intact, où le prothésiste vérifie la ligne et peut la corriger.",
                    "Cette page ne cite que des études publiées. Les chiffres de Let It Flow y seront ajoutés une fois mesurés face aux limites tracées par des prothésistes.",
                ]),
            ],
            "faq": [
                ("L’IA peut-elle détecter la limite de préparation sur un scan intra-oral ?", "En recherche, oui, dans la plupart des cas de test. Un modèle d’apprentissage profond 3D a placé la limite à moins de 200 µm de celle du prothésiste dans 70 cas de test sur 78 (Alsheghri et al., 2025). Les bords arrondis ou interrompus restent plus difficiles, et c’est pour cela que le prothésiste vérifie chaque ligne."),
                ("L’outil automatique du logiciel de CAO est-il aussi précis que le tracé à la main ?", "Pas sur toutes les préparations. Dans une étude de laboratoire, l’enregistrement automatique dans exocad et R2CAD faisait plus d’erreurs que le tracé manuel sur des bords arrondis ou obtus (Mai et al., 2023)."),
                ("Let It Flow fonctionne-t-il sur les limites sous-gingivales ?", "C’est le cas pour lequel il est conçu. Let It Flow met en évidence et trace la limite sous-gingivale selon les réglages du laboratoire, et le scan d’origine est fourni pour vérifier. Sa précision sera publiée une fois mesurée face aux limites tracées par des prothésistes."),
            ],
        },
    },
    {
        "id": "subgingival", "published": PUBLISHED,
        "en": {
            "slug": "subgingival-margin-intraoral-scan",
            "title": "Subgingival margins on scans: 28 studies | Let It Flow",
            "h1": "The subgingival margin on intraoral scans: what 28 studies show",
            "description": "We cross-checked 28 studies on intraoral scanners and subgingival margins. What is established, how large the error gets, and what is still unmeasured.",
            "about": ["Subgingival margin", "Intraoral scan", "Gingival retraction", "Finish line", "Evidence synthesis"],
            "intro": [
                "We read and cross-checked 28 published studies on how intraoral scanners record the preparation margin when it lies under the gingiva. Three conclusions come out of them. First, a margin hidden by the gingiva is recorded less accurately than a visible one: the six studies that compare the two all find it, and three more find that the deeper the margin, the larger the error. Second, the size of that error varies widely. Without retraction, in the two studies that measured it directly at the margin, it is 1.3 to 11 times larger under the gingiva. A retraction cord reduces it sharply but does not always remove it: in patients and in one laboratory study, depth still mattered with a cord. Third, none of the three clinical studies we found on subgingival margins finds the scan better than a conventional impression.",
                f"For the lab, the margin is what has to be read on the scan that comes in. With conventional impressions it is already known that the margin is where the problems gather. In those received by four commercial laboratories, 55% of the errors found concerned the finish line ([Rau et al., JADA, 2017]({D['rau']})). The figures of each study and the way we calculated follow.",
            ],
            "sections": [
                ("Is a hidden margin recorded less accurately?", [
                    "Yes, in every study that compared them. Six studies set, with the same scanner, a margin above the gingiva against a margin level with it or under it. All six find the hidden margin less accurate, with one reservation from Bernauer and colleagues, who saw no difference on tangential preparations. Three more studies, by Son’s team and by An’s, start from a margin level with the gingiva and find that the error grows as the margin goes deeper. These nine studies come from at least six teams and used ten different scanners. In the table, “less accurate” means the scan departs further from the true shape of the tooth.",
                    "If the position of the margin made no difference, each of the six studies would have had an even chance of landing on either side, like a coin toss. All six landing on the same side happens by chance about 3 times in 100. The result is solid on the direction of the effect. On its size the studies differ a great deal, as the next section shows.",
                    {"table": {
                        "caption": "The nine studies that compare the position or the depth of the margin",
                        "head": ["Study", "Type", "Compared", "Result"],
                        "rows": [
                            [f"[Son and Lee, International Journal of Computerized Dentistry, 2021]({D['son2021']})", "Laboratory, Medit i500 and EZIS PO, 20 scans per position", "0.5 mm above, level with, 0.5 mm under the gingiva", "Less accurate level with and under the gingiva"],
                            [f"[Son, Son and Lee, Scientific Reports, 2022]({D['son2022']})", "Laboratory, CS3600 and Medit i500, 20 scans per condition", "From 0 to 1 mm under the gingiva, without and with a cord", "Without a cord, error at the margin from 20 to 228 µm (CS3600) and from 31 to 256 µm (i500)"],
                            [f"[Son et al., Journal of Functional Biomaterials, 2025]({D['son2025']})", "Laboratory, Medit i500, 20 crowns per group", "From 0 to 1 mm under the gingiva, without and with a cord", "Without a cord, marginal discrepancy from 101 to 189 µm"],
                            [f"[An et al., Journal of Prosthodontics, 2024]({D['an']})", "Laboratory, Emerald and Trios 3, 180 scans", "Level with, 0.5 and 1 mm under the gingiva", "Larger discrepancies under the gingiva, larger still with saliva"],
                            [f"[Revilla-León et al., Journal of Prosthetic Dentistry, 2025]({D['revilla2025']})", "Laboratory, four scanners, 15 scans per group", "2 and 1 mm above, level with, 0.5 mm under the gingiva", "Least accurate margin at 0.5 mm under the gingiva"],
                            [f"[Gözen and Akin, Journal of Advanced Prosthodontics, 2026]({D['gozen']})", "Laboratory, four scanners, 288 scans", "1 mm above and 1 mm under the gingiva", "Error at the margin from 16.5 to 21.2 µm"],
                            [f"[Cakmak et al., Journal of Prosthetic Dentistry, 2024]({D['cakmak']})", "Laboratory, Primescan and TRIOS 3, 90 veneers", "Above, level with, under the gingiva", "Least accurate veneers, printed from the scans, with the margin under the gingiva"],
                            [f"[Bernauer et al., Journal of Clinical Medicine, 2020]({D['bernauer']})", "Laboratory, Trios 3 and Primescan, 160 scans", "Above and level with the gingiva", "Less accurate level with the gingiva, except on tangential preparations"],
                            [f"[Ferrari Cagidiaco et al., Journal of Clinical Medicine, 2021]({D['ferrari2021']})", "Clinical trial, 60 patients, Aadva scanner", "Above, 0.5 to 1 mm and 1.5 to 2 mm under the gingiva", "Gap to the conventional impression from 0 to 0.48–0.68 mm, then 0.75–0.96 mm"],
                        ],
                    }},
                    f"Two studies by Sorrentino, Zarone and colleagues, with a Medit i700, found no significant difference in trueness between a margin 1 mm and 2 mm under the gingiva, though precision differed in the second ([Sorrentino et al., Journal of Dentistry, 2024]({D['sorrentino']}), [Zarone et al., Journal of Dentistry, 2025]({D['zarone']})). They did not compare with a visible margin, so they do not contradict this result. The study by Nedelcu and colleagues also shows that scanners are not all equal: on the same preparation, the best two stayed within 25 µm of the true shape, also in the subgingival areas, while three others showed deviations above 100 µm ([Nedelcu et al., BMC Oral Health, 2018]({D['nedelcu']})).",
                ]),
                ("How large is the error, and what does retraction change?", [
                    "Without retraction, the size of the error depends heavily on the model. On printed models, Gözen and Akin found an error at the margin of 16.5 µm above the gingiva and 21.2 µm under it, 29% more. Bernauer and colleagues found differences of 1 to 16 µm between a margin level with the gingiva and one above it, and judge the effect unlikely to matter much clinically. By contrast, with an artificial gingiva made of animal tissue lying over the margin, Son, Son and Lee saw the error climb from 20 to 228 µm with the CS3600 and from 31 to 256 µm with the Medit i500 as the margin went from 0 to 1 mm deep, 8 to 11 times more. They scanned the same tooth 400 times. For scale, 100 µm is about the thickness of a sheet of paper.",
                    "In the same experiment, with a retraction cord, the error stayed between 15 and 27 µm at every depth, and the authors report it reduced by 90%. The same team repeated the experiment in 2025, this time making interim crowns from the scans. Without a cord, the discrepancy between crown and margin went from 101 µm with the margin level with the gingiva to 189 µm at 1 mm under it. From their published figures, we calculate that this extra discrepancy is 88 µm, between 66 and 110 µm with 95% certainty. With a cord, it was 95 µm at 1 mm.",
                    "The cord does not settle everything. In the study by An and colleagues a cord was placed in every group, and the margin under the gingiva was still recorded less accurately than the margin level with it. In the patients of Ferrari Cagidiaco and colleagues, despite a double cord, the gap still grew with depth. Retraction sharply reduces the error in the best controlled laboratory experiments, but depth still counts in the others. Because the studies do not measure the error in the same way, we give ranges rather than one average.",
                ]),
                ("What happens in patients?", [
                    f"The three clinical studies we found point the same way. In the trial by Ferrari Cagidiaco and colleagues on 60 patients with vertical preparations, the margin read on the scan drifted further from the margin of the conventional impression the deeper it was, from no difference for a visible margin to 0.75 to 0.96 mm at 1.5 to 2 mm under the gingiva, despite a double cord. Chen, Bishti and Reich compared 50 teeth in 16 patients. In 91% of cases the margin on the scan sat higher than on the conventional impression, by 245 µm on average, a quarter of a millimetre ([Chen, Bishti and Reich, Journal of Prosthetic Dentistry, 2026]({D['chen-jpd']})). In the crossover trial by Volvaikar and colleagues on 15 patients, without retraction the conventional impression reproduced the margin better than the scan at some measuring sites, and with retraction the results became comparable ([Volvaikar et al., Journal of Advanced Prosthodontics, 2026]({D['volvaikar']})).",
                    f"One caution. In two of these studies the conventional impression is the reference, so they could not have found the scan better. The two published reviews point the same way all the same. The review by Andrade Villalobos and colleagues, of seven studies, concludes that trueness is significantly compromised under the gingiva, often beyond clinically acceptable limits, and that good results need proper retraction and a dry field ([Andrade Villalobos et al., European Journal of Prosthodontics and Restorative Dentistry, 2025]({D['andrade']})). The review by Gogushev and colleagues, of 51 studies, concludes that scan accuracy drops beyond about 1 mm under the gingiva ([Gogushev et al., Prosthesis, 2026]({D['gogushev']})).",
                ]),
                ("Why is it a problem for the lab?", [
                    f"Rau and colleagues examined, over a year, 1,157 conventional impressions received by four commercial laboratories. 86% had at least one visible error, and 55% of the errors found concerned the finish line. The most frequent was gingiva lying over the margin, and blood on the impression made an error at the margin markedly more likely (odds ratio 2.31, a measure of risk) ([Rau et al., JADA, 2017]({D['rau']})). For scans, we found no study that counts how many reach the lab with a margin that cannot be read.",
                ]),
                ("What do the studies not tell us yet?", [
                    f"No study on intraoral scanners has tested the effect of blood on the margin. Only one study we found, by An and colleagues, tested saliva at different margin depths, and it made the error worse, more so under the gingiva. The ranking of scanners changes from one study to the next, so none comes out best everywhere. And no study measures how many scans received by labs have a margin that cannot be read. These are the next measurements to make.",
                ]),
                ("What does Let It Flow do?", [
                    "Let It Flow highlights and traces the subgingival margin on the scan the lab receives. Every case comes with the untouched original scan, so the technician sees what the scanner really recorded before designing the crown. Our own measurements will be published here once they are made against margins traced by technicians.",
                ]),
                ("How did we work?", [
                    "On 18 December 2026 we searched PubMed, Europe PMC and publishers’ sites for studies published from 2015 to 2026 on how intraoral scanners record the margin depending on its position, its depth, retraction or moisture. We kept 28, and for 20 of them we could read only the abstract. For the first conclusion, we counted the studies that compare a margin above the gingiva with a margin level with or under it and applied a sign test: if there were no effect, the chance that six studies out of six point the same way is 2 in 64, about 3%. The exact Clopper–Pearson interval for the share of such studies that would find the effect goes from 54% to 100%. The three studies that start from a margin level with the gingiva are counted apart. For the 88 µm difference, we took the means and standard deviations published by Son and colleagues (20 crowns per group) and calculated the confidence interval of a difference of means (Welch’s method).",
                    f"We did not compute one average across studies, because they measure the error in different ways (at the margin, over the whole tooth, on the finished crown) and three of them come from the same team. The studies we read but did not use in the calculations deal with retraction techniques themselves ([El Ashry et al., 2025]({D['elashry']}), [Benli, 2026]({D['benli']}), [Gupta et al., 2024]({D['gupta']}), [Xu et al., 2025]({D['xu']}), [Bechir et al., 2026]({D['bechir']}), [Rusu et al., 2026]({D['rusu']}), [Revilla-León et al., 2026]({D['revilla2026']})), with detecting a supragingival margin ([Ferrari et al., 2018]({D['ferrari2018']})), with a single margin position ([Casucci et al., 2023]({D['casucci']}), Sorrentino et al., 2024, Zarone et al., 2025), with a single model and no statistics (Nedelcu et al., 2018), with wells of set depth rather than preparations ([Mourouzis et al., 2024]({D['mourouzis']})), or have an abstract we could not read in full ([Nishiyama et al., 2025]({D['nishiyama']})).",
                ]),
            ],
            "faq": [
                ("Do intraoral scanners record a subgingival margin less accurately?", "Yes. The six studies we found that compare a margin above the gingiva with one level with or under it all find the hidden margin less accurate. The size of the effect varies, from a few micrometres on printed models to 8 to 11 times more with gingiva lying over the margin."),
                ("Is a retraction cord enough?", "It helps a lot without settling everything. In the laboratory experiments of Son and colleagues, with a cord the error no longer grew with depth down to 1 mm. But in another laboratory study and in patients, depth still mattered with a cord (An et al., 2024, Ferrari Cagidiaco et al., 2021)."),
                ("Does Let It Flow replace gingival retraction?", "No. Retraction stays the dentist’s decision at the chair. Let It Flow works on the scan the lab receives. It highlights and traces the subgingival margin and supplies the original scan, so the technician can judge what was recorded."),
            ],
        },
        "fr": {
            "slug": "limite-sous-gingivale-scan-intra-oral",
            "title": "Limite sous-gingivale et scan : 28 études | Let It Flow",
            "h1": "La limite sous-gingivale sur scan intra-oral : ce que montrent 28 études",
            "description": "Nous avons croisé 28 études sur les scanners intra-oraux et la limite sous-gingivale : ce qui est établi, l’ampleur de l’erreur, ce qui reste à mesurer.",
            "about": ["Limite sous-gingivale", "Scan intra-oral", "Empreinte optique", "Rétraction gingivale", "Synthèse d’études"],
            "intro": [
                "Nous avons lu et croisé 28 études publiées sur la façon dont les scanners intra-oraux enregistrent la limite de préparation quand elle est sous la gencive. Trois conclusions en sortent. D’abord, une limite cachée par la gencive est moins bien enregistrée qu’une limite visible : les six études qui comparent les deux le trouvent toutes, et trois autres trouvent que plus la limite est profonde, plus l’erreur grandit. Ensuite, la taille de cette erreur varie beaucoup. Sans rétraction, dans les deux études qui la mesurent directement à la limite, elle est 1,3 à 11 fois plus grande sous la gencive. Un fil de rétraction la réduit fortement, mais ne la supprime pas toujours : chez les patients et dans une étude de laboratoire, la profondeur comptait encore avec un fil. Enfin, aucune des trois études cliniques que nous avons trouvées sur des limites sous-gingivales ne trouve le scan meilleur que l’empreinte classique.",
                f"Pour le laboratoire, c’est cette limite qu’il faut lire sur le scan reçu. Avec les empreintes classiques, on sait déjà que c’est là que se concentrent les problèmes. Dans celles reçues par quatre laboratoires commerciaux, 55 % des erreurs relevées touchaient la limite ([Rau et al., JADA, 2017]({D['rau']})). Les chiffres de chaque étude et notre façon de calculer suivent.",
            ],
            "sections": [
                ("Une limite cachée est-elle moins bien enregistrée ?", [
                    "Oui, dans toutes les études qui l’ont comparé. Six études ont mis face à face, avec le même scanner, une limite au-dessus de la gencive et une limite au ras ou dessous. Les six trouvent la limite cachée moins juste, avec une seule réserve chez Bernauer et ses collègues, qui ne voient pas de différence sur les préparations tangentielles. Trois autres études, de l’équipe de Son et de celle d’An, partent d’une limite au ras de la gencive et trouvent que l’erreur grandit quand la limite descend. Ces neuf études viennent d’au moins six équipes et ont utilisé dix scanners différents. Dans le tableau, « moins juste » veut dire que le scan s’écarte davantage de la vraie forme de la dent.",
                    "Si la position de la limite ne changeait rien, chacune des six études aurait eu une chance sur deux de tomber d’un côté ou de l’autre, comme à pile ou face. Que les six tombent du même côté n’arrive par hasard qu’environ 3 fois sur 100. Le résultat est donc solide sur le sens de l’effet. Sur sa taille, les études divergent beaucoup, comme le montre la suite.",
                    {"table": {
                        "caption": "Les neuf études qui comparent la position ou la profondeur de la limite",
                        "head": ["Étude", "Type", "Comparaison", "Résultat"],
                        "rows": [
                            [f"[Son et Lee, International Journal of Computerized Dentistry, 2021]({D['son2021']})", "Laboratoire, Medit i500 et EZIS PO, 20 scans par position", "0,5 mm au-dessus, au ras, 0,5 mm sous la gencive", "Moins juste au ras et sous la gencive"],
                            [f"[Son, Son et Lee, Scientific Reports, 2022]({D['son2022']})", "Laboratoire, CS3600 et Medit i500, 20 scans par condition", "De 0 à 1 mm sous la gencive, sans et avec fil", "Sans fil, erreur à la limite de 20 à 228 µm (CS3600) et de 31 à 256 µm (i500)"],
                            [f"[Son et al., Journal of Functional Biomaterials, 2025]({D['son2025']})", "Laboratoire, Medit i500, 20 couronnes par groupe", "De 0 à 1 mm sous la gencive, sans et avec fil", "Sans fil, écart marginal de 101 à 189 µm"],
                            [f"[An et al., Journal of Prosthodontics, 2024]({D['an']})", "Laboratoire, Emerald et Trios 3, 180 scans", "Au ras, 0,5 et 1 mm sous la gencive", "Écarts plus grands sous la gencive, plus grands encore avec de la salive"],
                            [f"[Revilla-León et al., Journal of Prosthetic Dentistry, 2025]({D['revilla2025']})", "Laboratoire, quatre scanners, 15 scans par groupe", "2 et 1 mm au-dessus, au ras, 0,5 mm sous la gencive", "Limite la moins juste à 0,5 mm sous la gencive"],
                            [f"[Gözen et Akin, Journal of Advanced Prosthodontics, 2026]({D['gozen']})", "Laboratoire, quatre scanners, 288 scans", "1 mm au-dessus et 1 mm sous la gencive", "Erreur à la limite de 16,5 à 21,2 µm"],
                            [f"[Cakmak et al., Journal of Prosthetic Dentistry, 2024]({D['cakmak']})", "Laboratoire, Primescan et TRIOS 3, 90 facettes", "Au-dessus, au ras, sous la gencive", "Facettes imprimées à partir des scans les moins justes avec la limite sous la gencive"],
                            [f"[Bernauer et al., Journal of Clinical Medicine, 2020]({D['bernauer']})", "Laboratoire, Trios 3 et Primescan, 160 scans", "Au-dessus et au ras de la gencive", "Moins juste au ras, sauf sur les préparations tangentielles"],
                            [f"[Ferrari Cagidiaco et al., Journal of Clinical Medicine, 2021]({D['ferrari2021']})", "Essai clinique, 60 patients, scanner Aadva", "Au-dessus, de 0,5 à 1 mm et de 1,5 à 2 mm sous la gencive", "Écart avec l’empreinte classique de 0, puis 0,48 à 0,68 mm, puis 0,75 à 0,96 mm"],
                        ],
                    }},
                    f"Deux études de Sorrentino, Zarone et leurs collègues, avec un Medit i700, n’ont pas trouvé de différence significative de justesse entre une limite à 1 mm et à 2 mm sous la gencive, même si la fidélité différait dans la seconde ([Sorrentino et al., Journal of Dentistry, 2024]({D['sorrentino']}), [Zarone et al., Journal of Dentistry, 2025]({D['zarone']})). Elles ne comparaient pas avec une limite visible, et ne contredisent donc pas ce résultat. L’étude de Nedelcu et ses collègues montre aussi que les scanners ne se valent pas tous : sur une même préparation, les deux meilleurs restaient à moins de 25 µm de la vraie forme, y compris dans les zones sous-gingivales, quand trois autres montraient des écarts de plus de 100 µm ([Nedelcu et al., BMC Oral Health, 2018]({D['nedelcu']})).",
                ]),
                ("Quelle est la taille de l’erreur, et que change la rétraction ?", [
                    "Sans rétraction, la taille de l’erreur dépend beaucoup du modèle. Sur des modèles imprimés, Gözen et Akin trouvent une erreur à la limite de 16,5 µm au-dessus de la gencive et de 21,2 µm dessous, soit 29 % de plus. Bernauer et ses collègues trouvent des écarts de 1 à 16 µm entre une limite au ras et au-dessus de la gencive, et jugent eux-mêmes l’effet peu important en clinique. À l’inverse, avec une gencive artificielle en tissu animal posée sur la limite, Son, Son et Lee ont vu l’erreur grimper de 20 à 228 µm avec le CS3600 et de 31 à 256 µm avec le Medit i500 quand la limite descendait de 0 à 1 mm, soit 8 à 11 fois plus. Ils avaient scanné la même dent 400 fois. Pour se représenter ces chiffres, 100 µm, c’est à peu près l’épaisseur d’une feuille de papier.",
                    "Dans cette même expérience, avec un fil de rétraction, l’erreur restait entre 15 et 27 µm à toutes les profondeurs, et les auteurs la disent réduite de 90 %. La même équipe a refait l’expérience en 2025, cette fois en fabriquant des couronnes provisoires à partir des scans. Sans fil, l’écart entre la couronne et la limite passait de 101 µm quand la limite était au ras de la gencive à 189 µm à 1 mm dessous. À partir de leurs chiffres, nous calculons que cet écart en plus est de 88 µm, entre 66 et 110 µm avec une certitude de 95 %. Avec un fil, il n’était que de 95 µm à 1 mm.",
                    "Le fil ne règle pourtant pas tout. Dans l’étude d’An et ses collègues, un fil était posé dans tous les groupes, et la limite sous la gencive restait moins bien enregistrée qu’au ras. Chez les patients de Ferrari Cagidiaco et ses collègues, malgré un double fil, l’écart grandissait encore avec la profondeur. La rétraction réduit donc fortement l’erreur dans les expériences de laboratoire les mieux contrôlées, mais la profondeur compte encore dans les autres. Comme les études ne mesurent pas l’erreur de la même façon, nous donnons des fourchettes plutôt qu’une moyenne unique.",
                ]),
                ("Et chez les patients ?", [
                    f"Les trois études cliniques que nous avons trouvées vont dans le même sens. Dans l’essai de Ferrari Cagidiaco et ses collègues sur 60 patients aux préparations verticales, la limite lue sur le scan s’éloignait d’autant plus de celle de l’empreinte classique qu’elle était profonde, d’aucune différence pour une limite visible jusqu’à 0,75 à 0,96 mm à 1,5 à 2 mm sous la gencive, malgré un double fil. Chen, Bishti et Reich ont comparé 50 dents de 16 patients. Dans 91 % des cas, la limite du scan était plus haute que celle de l’empreinte classique, de 245 µm en moyenne, soit un quart de millimètre ([Chen, Bishti et Reich, Journal of Prosthetic Dentistry, 2026]({D['chen-jpd']})). Dans l’essai croisé de Volvaikar et ses collègues sur 15 patients, sans rétraction, l’empreinte classique reproduisait mieux la limite que le scan sur certains points de mesure, et avec rétraction les résultats devenaient comparables ([Volvaikar et al., Journal of Advanced Prosthodontics, 2026]({D['volvaikar']})).",
                    f"Une précaution. Dans deux de ces études, l’empreinte classique sert de référence, si bien qu’elles ne pouvaient pas trouver le scan meilleur. Les deux revues publiées vont pourtant dans le même sens. Celle d’Andrade Villalobos et ses collègues, sur sept études, conclut que la justesse est nettement dégradée sous la gencive, souvent au-delà de ce qui est cliniquement acceptable, et que de bons résultats demandent une bonne rétraction et un champ sec ([Andrade Villalobos et al., European Journal of Prosthodontics and Restorative Dentistry, 2025]({D['andrade']})). Celle de Gogushev et ses collègues, sur 51 études, conclut que la précision du scan baisse au-delà d’environ 1 mm sous la gencive ([Gogushev et al., Prosthesis, 2026]({D['gogushev']})).",
                ]),
                ("Pourquoi est-ce un problème pour le laboratoire ?", [
                    f"Rau et ses collègues ont examiné pendant un an 1 157 empreintes classiques reçues par quatre laboratoires commerciaux. 86 % avaient au moins une erreur visible, et 55 % des erreurs relevées touchaient la limite. La plus fréquente était la gencive posée sur la limite, et du sang sur l’empreinte rendait une erreur à la limite nettement plus probable (rapport de cotes de 2,31, une mesure du risque) ([Rau et al., JADA, 2017]({D['rau']})). Pour les scans, nous n’avons trouvé aucune étude qui compte combien arrivent au laboratoire avec une limite illisible.",
                ]),
                ("Que ne disent pas encore les études ?", [
                    "Aucune étude sur scanner intra-oral n’a testé l’effet du sang sur la limite. Une seule étude que nous avons trouvée, celle d’An et ses collègues, a testé la salive selon la profondeur de la limite, et elle aggravait l’erreur, d’autant plus sous la gencive. Le classement des scanners change d’une étude à l’autre, si bien qu’aucun ne ressort comme le meilleur partout. Et aucune étude ne mesure combien de scans reçus par les laboratoires ont une limite illisible. Ce sont les prochaines mesures à faire.",
                ]),
                ("Que fait Let It Flow ?", [
                    "Let It Flow met en évidence et trace la limite sous-gingivale sur le scan que reçoit le laboratoire. Chaque cas arrive avec le scan d’origine intact, pour que le prothésiste voie ce que le scanner a vraiment enregistré avant de concevoir la couronne. Nos propres mesures seront publiées ici une fois faites face aux limites tracées par des prothésistes.",
                ]),
                ("Comment avons-nous travaillé ?", [
                    "Le 18 décembre 2026, nous avons cherché dans PubMed, Europe PMC et sur les sites des éditeurs les études publiées de 2015 à 2026 sur l’enregistrement de la limite par les scanners intra-oraux selon sa position, sa profondeur, la rétraction ou l’humidité. Nous en avons retenu 28, et pour 20 d’entre elles nous n’avons pu lire que le résumé. Pour la première conclusion, nous avons compté les études qui comparent une limite au-dessus de la gencive à une limite au ras ou dessous et appliqué un test du signe : s’il n’y avait aucun effet, la probabilité que six études sur six aillent dans le même sens serait de 2 sur 64, soit environ 3 %. L’intervalle exact de Clopper et Pearson sur la part d’études de ce type qui trouveraient l’effet va de 54 % à 100 %. Les trois études qui partent d’une limite au ras de la gencive sont comptées à part. Pour l’écart de 88 µm, nous avons repris les moyennes et écarts-types publiés par Son et ses collègues (20 couronnes par groupe) et calculé l’intervalle de confiance d’une différence de moyennes (méthode de Welch).",
                    f"Nous n’avons pas calculé de moyenne commune à toutes les études, parce qu’elles mesurent l’erreur de façons différentes (à la limite, sur toute la dent, sur la couronne fabriquée) et que trois d’entre elles viennent de la même équipe. Les études lues mais non utilisées dans les calculs portent sur les techniques de rétraction elles-mêmes ([El Ashry et al., 2025]({D['elashry']}), [Benli, 2026]({D['benli']}), [Gupta et al., 2024]({D['gupta']}), [Xu et al., 2025]({D['xu']}), [Bechir et al., 2026]({D['bechir']}), [Rusu et al., 2026]({D['rusu']}), [Revilla-León et al., 2026]({D['revilla2026']})), sur la détection d’une limite supra-gingivale ([Ferrari et al., 2018]({D['ferrari2018']})), sur une seule position de limite ([Casucci et al., 2023]({D['casucci']}), Sorrentino et al., 2024, Zarone et al., 2025), sur un seul modèle sans statistiques (Nedelcu et al., 2018), sur des puits de profondeur donnée plutôt que des préparations ([Mourouzis et al., 2024]({D['mourouzis']})), ou ont un résumé que nous n’avons pas pu lire en entier ([Nishiyama et al., 2025]({D['nishiyama']})).",
                ]),
            ],
            "faq": [
                ("Le scanner intra-oral enregistre-t-il moins bien une limite sous-gingivale ?", "Oui. Les six études que nous avons trouvées qui comparent une limite au-dessus de la gencive à une limite au ras ou dessous trouvent toutes la limite cachée moins juste. La taille de l’effet varie, de quelques micromètres sur des modèles imprimés à 8 à 11 fois plus avec une gencive posée sur la limite."),
                ("Le fil de rétraction suffit-il ?", "Il aide beaucoup, sans tout régler. Dans les expériences de laboratoire de Son et ses collègues, avec un fil, l’erreur ne grandissait plus avec la profondeur jusqu’à 1 mm. Mais dans une autre étude de laboratoire et chez des patients, la profondeur comptait encore avec un fil (An et al., 2024, Ferrari Cagidiaco et al., 2021)."),
                ("Let It Flow remplace-t-il la rétraction gingivale ?", "Non. La rétraction reste une décision du dentiste au fauteuil. Let It Flow travaille sur le scan que reçoit le laboratoire. Il met en évidence et trace la limite sous-gingivale et fournit le scan d’origine, pour que le prothésiste juge ce qui a été enregistré."),
            ],
        },
    },
    {
        "id": "remakes", "published": PUBLISHED,
        "en": {
            "slug": "crown-remakes-margin",
            "title": "Why crowns are remade: the role of the margin | Let It Flow",
            "h1": "Why crowns are remade, and the part the margin plays",
            "description": "How often crowns are remade and why, according to published studies, what labs are told about the margin, and where Let It Flow fits in.",
            "about": ["Crown remake", "Marginal fit", "Dental laboratory", "Lab prescription"],
            "intro": [
                f"Poor fit at the margin is one of the most common reasons a crown is remade. In a 2026 study, 37.5% of 1,518 remade crowns had been sent back for a poor fit at the margin, more than for any other reason ([Alkadi et al., 2026]({D['alkadi']})). In a US network of 205 dentists, 3.8% of 3,750 single crowns were remade, with marginal errors among the most common reasons ([McCracken et al., 2019]({D['mccracken2019']})).",
            ],
            "sections": [
                ("How often are crowns remade, and why?", [
                    f"In a US practice-based research network, 205 dentists followed 3,750 single crowns. The remake rate was 3.8%, and the most common reasons for rejection were proximal misfit, marginal errors and esthetic failures ([McCracken et al., Journal of Prosthodontics, 2019]({D['mccracken2019']})). In a survey of 1,777 dentists in the same network, poor fit at the margin ranked first on average among the reasons crowns are remade ([McCracken et al., JADA, 2017]({D['mccracken2017']})).",
                    f"In a 2026 study of 1,518 remade crowns, 37.5% had been sent back for a poor fit at the margin, more than for any other reason ([Alkadi et al., Saudi Dental Journal, 2026]({D['alkadi']})).",
                ]),
                ("Does the impression play a part?", [
                    f"In a second paper from the same US network, 96.2% of 3,730 crowns were clinically acceptable, and 99.5% of those made from digital scans. A dual-cord technique went with fewer repeat impressions when the margin was subgingival ([Lawson et al., Journal of Prosthetic Dentistry, 2020]({D['lawson']})). These are associations observed in one network, not the result of a trial.",
                ]),
                ("What is the lab told about the margin?", [
                    f"The work authorization often says little about it. In a survey in India, 85 technicians reported that the preferred margin, like the pontic design and the staining diagram, was among the lowest-rated items on work authorizations, at 25% to 50% on the survey’s scale ([Shetty et al., Journal of Indian Prosthodontic Society, 2020]({D['shetty']})). In Riyadh, a survey of 66 labs found a lack of communication about marginal design ([Tulbah et al., Saudi Dental Journal, 2017]({D['tulbah']})).",
                ]),
                ("What does Let It Flow do?", [
                    "Let It Flow starts with the margin. When the technician opens the case in exocad, the subgingival margin is already highlighted and traced to the lab’s settings, and the original scan is there to compare. Any effect on remake rates will be measured with our partner labs before a figure is published.",
                ]),
            ],
            "faq": [
                ("What share of crowns are remade?", "In a US practice-based network, 3.8% of 3,750 single crowns were remade (McCracken et al., 2019)."),
                ("What is the most common reason for remaking a crown?", "Poor fit at the margin ranks first in one survey and one study of remade crowns, and among the top reasons in a 2019 study. In 2026, 37.5% of 1,518 remade crowns had been sent back for a poor fit at the margin (Alkadi et al., 2026), and 1,777 US dentists ranked it first on average (McCracken et al., 2017)."),
                ("Does Let It Flow reduce remakes?", "That has not been measured yet. Let It Flow highlights and traces the subgingival margin on every case and supplies the original scan for checking. Its effect on remakes will be measured with partner labs before any figure is published."),
            ],
        },
        "fr": {
            "slug": "couronnes-refaites-limite",
            "title": "Pourquoi les couronnes sont-elles refaites ? | Let It Flow",
            "h1": "Pourquoi les couronnes sont-elles refaites ?",
            "description": "Entre 4 et 7 couronnes sur 100 sont refaites. Les grandes études, en graphiques, montrent pourquoi, d’abord au bord de la couronne, et où cela commence.",
            "about": ["Couronne refaite", "Adaptation marginale", "Laboratoire de prothèse dentaire", "Empreinte dentaire"],
            "hero": {
                "svg": remakes_loop({"imp": "Empreinte", "imp2": "au cabinet", "lab": "Fabrication", "lab2": "au laboratoire",
                                     "try": "Essayage", "try2": "au cabinet", "back": "Refusée, on recommence"}),
                "caption": "Quand une couronne est refusée à l’essayage, tout recommence, de l’empreinte à la fabrication.",
            },
            "intro": [
                "Une couronne refaite, c’est un patient qui revient au cabinet, une nouvelle empreinte et une nouvelle fabrication au laboratoire. Le cabinet et le laboratoire font le même travail deux fois, et le patient attend.",
                "Combien de couronnes sont concernées, pourquoi, et les empreintes sont-elles en cause ? Nous avons repris les chiffres des grandes études publiées et nous les montrons en images. Chaque chiffre renvoie à sa source.",
            ],
            "sections": [
                ("Combien de couronnes sont refaites ?", [
                    f"Entre 4 et 7 sur 100. Aux États-Unis, 205 dentistes d’un réseau de recherche ont suivi 3 731 couronnes jusqu’à l’essayage, et ils en ont refusé 141, soit 3,8 % ([McCracken et al., Journal of Prosthodontics, 2019]({D['mccracken2019']})). À Riyad, sept laboratoires ont relevé leurs couronnes refaites sur un an. Il y en avait 1 518 sur 22 136, soit 6,9 % ([Alkadi et al., Saudi Dental Journal, 2026]({D['alkadi']})).",
                    {"figure": {"kind": "waffle", "title": "Sur 100 couronnes, combien sont refaites ?",
                                "items": [["205 dentistes américains, à l’essayage", 3.78, "3,8 sur 100"],
                                          ["Sept laboratoires de Riyad, sur un an", 6.86, "6,9 sur 100"]],
                                "source": "Sources : McCracken et al., 2019, et Alkadi et al., 2026."}},
                    "L’écart tient peut-être à la façon de compter. Dans la première étude, c’est le dentiste qui juge la couronne à l’essayage. Dans la seconde, c’est le registre du laboratoire, qui compte aussi les couronnes faites par des étudiants en dentaire. Pour un laboratoire qui fabrique 1 000 couronnes par an, ces taux représentent entre 38 et 69 couronnes à refaire.",
                ]),
                ("Pourquoi sont-elles refaites ?", [
                    "Surtout parce qu’elles ne s’ajustent pas bien, et très souvent au bord, là où la couronne rejoint la dent. Ce bord s’appelle la limite. Si la couronne ne descend pas jusqu’à la limite, il reste un espace, et la couronne est refusée.",
                    {"figure": {"kind": "svg", "svg": margin_fit({"good": "Ajustée", "bad": "Bord ouvert, refusée", "margin": "Limite", "gap": "Espace"}),
                                "caption": "À gauche, la couronne descend jusqu’à la limite et ferme sur la dent. À droite, elle s’arrête trop haut et laisse un espace."}},
                    "Dans les sept laboratoires de Riyad, le bord mal ajusté était la première raison. Il concernait 569 des 1 518 couronnes refaites, soit 37,5 %. Venaient ensuite les couronnes qui ne descendaient pas jusqu’au bout entre les dents voisines, puis celles qui ne s’emboîtaient pas sur la dent.",
                    {"figure": {"kind": "bars", "title": "Pourquoi 1 518 couronnes ont été refaites à Riyad", "max": 40, "hi": [0],
                                "rows": [["Le bord ne ferme pas sur la dent", 37.5, "37,5 %"],
                                         ["Ne descend pas jusqu’au bout entre les dents voisines", 25.2, "25,2 %"],
                                         ["Ne s’emboîte pas sur la dent", 20.4, "20,4 %"],
                                         ["Aspect", 11.8, "11,8 %"],
                                         ["Contact trop serré ou trop lâche avec la dent voisine", 10.7, "10,7 %"],
                                         ["Teinte", 10.3, "10,3 %"],
                                         ["Forme", 9.2, "9,2 %"],
                                         ["Contact avec les dents opposées", 6.1, "6,1 %"]],
                                "note": "Le total dépasse 100 %, et l’étude n’explique pas pourquoi.",
                                "source": "Source : Alkadi et al., 2026, tableau 3."}},
                    f"Aux États-Unis, le bord arrive presque en tête aussi. Sur les 141 couronnes refusées à l’essayage (19 autres avaient été refusées avant), 37 l’ont été pour un mauvais ajustement ou contact avec la dent voisine et 34 pour un bord mal ajusté, avant l’aspect et la céramique cassée. Interrogés à part, 1 777 dentistes du même réseau ont placé le bord mal ajusté en tête des raisons de refaire une couronne ([McCracken et al., JADA, 2017]({D['mccracken2017']})).",
                    {"figure": {"kind": "bars", "title": "Pourquoi 141 couronnes ont été refusées aux États-Unis", "max": 40, "hi": [1],
                                "rows": [["Mauvais ajustement ou contact avec la dent voisine", 37, "37"],
                                         ["Le bord ne ferme pas sur la dent", 34, "34"],
                                         ["Aspect", 28, "28"],
                                         ["Céramique cassée ou écaillée", 23, "23"],
                                         ["Ne s’emboîte pas, bascule", 14, "14"],
                                         ["Contact avec les dents opposées", 13, "13"],
                                         ["Forme", 5, "5"]],
                                "note": "Nombre de couronnes. Une couronne peut avoir plusieurs raisons.",
                                "source": "Source : McCracken et al., 2019."}},
                ]),
                ("Les empreintes sont-elles en cause ?", [
                    "Personne ne l’a montré. L’empreinte reçue par le laboratoire comporte souvent une erreur visible, mais aucune de ces études ne montre que ces erreurs causent les couronnes refaites. Trois équipes ont examiné les empreintes arrivées dans des laboratoires. Entre 86 et 97 sur 100 avaient au moins une erreur visible, et les critères varient d’une étude à l’autre.",
                    {"figure": {"kind": "bars", "title": "Empreintes reçues par les laboratoires avec au moins une erreur visible", "max": 100, "hi": [0, 1, 2],
                                "rows": [["États-Unis, quatre laboratoires, 1 157 empreintes", 86, "86 %"],
                                         ["Onze laboratoires, 193 empreintes de bridges", 89.1, "89,1 %"],
                                         ["Yémen, quatre laboratoires, 165 empreintes", 97, "97 %"]],
                                "source": f"Sources : [Rau et al., JADA, 2017]({D['rau']}), [Samet et al., Journal of Prosthetic Dentistry, 2005]({D['samet']}), [Al-Odinee et al., BMC Oral Health, 2020]({D['alodinee']})."}},
                    f"Là encore, la limite est au premier rang. Dans l’étude de Rau et ses collègues, 55 % des erreurs relevées la concernaient, l’erreur la plus fréquente étant la gencive qui recouvrait la limite. La fiche qui accompagne l’empreinte peut aussi manquer de détails. Selon les prothésistes de cinq laboratoires chinois, pour les restaurations céramo-métalliques, la forme de la limite n’était précisée que sur 9 fiches de prescription sur 100 (Chine, 2014) ([Sui et al., Journal of Prosthodontics, 2014]({D['sui']})).",
                    {"figure": {"kind": "waffle", "title": "Sur 100 fiches de prescription, combien précisent la forme de la limite ?",
                                "items": [["Céramo-métallique, selon les prothésistes de cinq laboratoires chinois", 9, "9 sur 100"]],
                                "source": "Source : Sui et al., 2014."}},
                    f"Une erreur dans l’empreinte ne fait pas toujours une couronne refaite. Dans le réseau américain, les prothésistes ont noté la limite sur les empreintes. Sur environ 3 450 empreintes évaluées, la couronne était acceptée dans 96 cas sur 100, quelle que soit la qualité de la limite ([McCracken et al., Journal of Prosthodontics, 2020]({D['mccracken2020']})). Beaucoup d’erreurs restent donc sans suite. Quand une couronne revient, le bord est l’une des premières raisons, avec l’ajustement entre les dents voisines.",
                ]),
                ("Tous les cabinets sont-ils concernés ?", [
                    "Non. Dans le réseau américain, 118 dentistes sur 205 n’ont refusé aucune couronne. Les 141 refus venaient des 87 autres, et selon le dentiste, le taux allait de 0 à 42 %.",
                    {"figure": {"kind": "dots", "title": "205 dentistes, un point chacun", "total": 205, "on": 87,
                                "on_label": "87 dentistes ont refusé au moins une couronne, et ont fait les 141 refus",
                                "off_label": "118 dentistes n’en ont refusé aucune",
                                "source": "Source : McCracken et al., 2019."}},
                    "Les dentistes diplômés depuis moins de 10 ans refusaient plus de couronnes. Les auteurs notent qu’ils sont peut-être aussi plus exigeants. Pour un cabinet ou un laboratoire, la première chose à faire est donc de compter ses propres couronnes refaites et leurs raisons. La moyenne d’une étude ne dit pas où vous vous situez.",
                ]),
                ("Le scan intra-oral fait-il moins de couronnes refaites ?", [
                    f"Dans la seule grande étude qui compte les deux, le scan fait mieux, mais la comparaison est à lire avec prudence. Dans le réseau américain, 3 couronnes sur 606 faites à partir d’un scan ont été refusées, contre 138 sur 3 124 avec une empreinte classique ([Lawson et al., Journal of Prosthetic Dentistry, 2020]({D['lawson']})).",
                    {"figure": {"kind": "bars", "title": "Couronnes refusées à l’essayage, selon l’empreinte", "max": 5, "hi": [0],
                                "rows": [["Scan intra-oral, 606 couronnes", 0.5, "0,5 %"],
                                         ["Empreinte classique, 3 124 couronnes", 4.4, "4,4 %"]],
                                "source": "Source : Lawson et al., 2020. Calculs : voir la méthode en bas de page."}},
                    "Les auteurs signalent deux limites. Plusieurs couronnes scannées étaient fraisées au cabinet, et les dentistes qui fraisent eux-mêmes acceptent peut-être plus volontiers leur travail. De plus, dans toute l’étude, c’est le dentiste traitant qui jugeait la couronne. Le scan peut aider, mais cette étude ne suffit pas à dire de combien.",
                ]),
                ("Combien coûte une couronne refaite ?", [
                    f"Nous n’avons trouvé aucune étude qui chiffre le temps ou l’argent perdus pour une couronne refaite, ni au cabinet ni au laboratoire. Une revue de 2025 n’a trouvé aucun article comparant le coût des prothèses fixes entre flux numérique et classique ([Bessadet, Drancourt et El Osta, Journal of Prosthetic Dentistry, 2025]({D['bessadet']})). La seule donnée trouvée porte sur les corrections de teinte. Les chiffres en heures perdues qui circulent sur des sites commerciaux ne donnent pas leur source.",
                    "Chaque cabinet et chaque laboratoire peut pourtant faire le compte. Une couronne refaite, c’est au moins un rendez-vous de plus, une nouvelle empreinte et une nouvelle fabrication.",
                ]),
                ("Que fait Let It Flow ?", [
                    "Let It Flow agit là où beaucoup de couronnes reviennent, au bord. Quand le prothésiste ouvre le cas dans exocad, la limite sous-gingivale est déjà mise en évidence et tracée selon les réglages du laboratoire, et le scan d’origine est là pour comparer. Nous mesurerons l’effet sur les couronnes refaites avec nos laboratoires partenaires avant de publier un chiffre.",
                ]),
                ("Comment avons-nous travaillé ?", [
                    "Le 18 décembre 2026, nous avons cherché dans PubMed et Europe PMC les études qui comptent des couronnes refaites, leurs raisons et la qualité des empreintes reçues par les laboratoires. Nous avons gardé celles qui donnent des nombres. Trois articles américains (McCracken et al. 2019 et 2020, Lawson et al. 2020) portent sur les mêmes couronnes, nous ne les comptons qu’une fois.",
                    "Les fourchettes sont nos calculs à partir des nombres publiés, avec une certitude de 95 % (méthode exacte de Clopper et Pearson). 141 refus sur 3 731 couronnes donnent 3,8 %, entre 3,2 et 4,4 %. 1 518 couronnes refaites sur 22 136 donnent 6,9 %, entre 6,5 et 7,2 %. Pour le scan, 3 sur 606 donnent 0,5 %, entre 0,1 et 1,4 %. Pour l’empreinte classique, 138 sur 3 124 donnent 4,4 %, entre 3,7 et 5,2 %. Ce total compte 629 couronnes faites avec un porte-empreinte de quadrant, le nombre du tableau 1 de Lawson et ses collègues, alors que leur tableau 3 imprime 623. Le passage à 1 000 couronnes par an applique simplement ces deux taux.",
                    "Les pourcentages d’empreintes avec erreur viennent des résumés des articles, qui ne donnent pas les nombres exacts. Nous n’avons pas fait de moyenne entre les études, parce qu’elles ne comptent pas de la même façon.",
                    f"Études lues et non retenues : [Hekland et al., 2003]({D['hekland']}), ancienne et limitée à la garantie d’un seul laboratoire, [Storey et Coward, 2013]({D['storey']}) et [Mitchell et al., 2009]({D['mitchell']}), qui jugent la qualité autrement, [Lu et al., 2022]({D['lu2022']}), qui juge des scans selon une norme logicielle et non selon le résultat clinique, et [Corcodel et al., 2011]({D['corcodel']}), qui ne chiffre que les corrections de teinte.",
                ], "fold"),
            ],
            "faq": [
                ("Combien de couronnes sont refaites en moyenne ?", "Les grandes études donnent entre 4 et 7 couronnes sur 100, 3,8 % chez 205 dentistes américains et 6,9 % dans sept laboratoires de Riyad. D’un dentiste à l’autre, le taux allait de 0 à 42 %."),
                ("Quelle est la première raison ?", "Le bord de la couronne qui ne ferme pas sur la dent, à la limite. C’était la première raison dans les laboratoires de Riyad (37,5 % des couronnes refaites) et la deuxième aux États-Unis, juste après l’ajustement ou le contact avec la dent voisine."),
                ("Let It Flow réduit-il le nombre de couronnes refaites ?", "Cela n’a pas encore été mesuré. Let It Flow met en évidence et trace la limite sous-gingivale sur chaque cas et fournit le scan d’origine pour vérifier. Son effet sur les couronnes refaites sera mesuré avec des laboratoires partenaires avant qu’un chiffre soit publié."),
            ],
        },
    },
    {
        "id": "dies", "published": PUBLISHED,
        "en": {
            "slug": "removable-die-undercuts",
            "title": "Removable dies and undercuts from scans | Let It Flow",
            "h1": "Removable dies and undercuts on models from intraoral scans",
            "description": "How accurate printed models with removable dies are, why die trimming and undercut filling matter, and how Let It Flow cuts the die for exocad.",
            "about": ["Removable die", "Undercut", "3D printed dental model", "Die trimming"],
            "intro": [
                f"Printed models with removable dies can serve as working models, but their accuracy depends heavily on the printer and the process, and a die does not always go back to the same place. A systematic review of 28 studies found full-arch accuracies from under 100 µm to over 500 µm ([Etemad-Shahidi et al., 2020]({D['etemad']})). Once the margin is traced, the lab cuts the die, trims it under the margin and fills the undercuts, and single laboratory studies exist for each of these steps.",
            ],
            "sections": [
                ("How accurate are printed models with removable dies?", [
                    f"The review of 28 studies found that the accuracy of 3D printed full-arch models ranged from under 100 µm to over 500 µm, with layer thickness, base design, post-processing and storage all playing a part ([Etemad-Shahidi et al., Journal of Clinical Medicine, 2020]({D['etemad']})). A second review, of six laboratory studies, concluded that printed models can serve as working models if specific printing parameters are followed, and that the field still lacks a standard ([Khaw et al., Journal of the Mechanical Behavior of Biomedical Materials, 2023]({D['khaw']})).",
                    f"The die itself can move. In a laboratory study on 80 printed dies of prepared typodont teeth, made by two milling centers, the mean displacement after 10 repositioning cycles was 78 µm at one center and 526 µm at the other ([Schwindling et al., Journal of Dentistry, 2025]({D['schwindling']})).",
                ]),
                ("Why does trimming under the margin matter?", [
                    f"In a laboratory study on 20 extracted teeth, stereolithography dies trimmed under the margin were more concave than the teeth they copied and did not reproduce the subgingival contour of natural incisors and molars ([Agrawal et al., Journal of Prosthetic Dentistry, 2017]({D['agrawal']})). The trimmed die is the shape on which the technician reads the margin, so its form counts.",
                ]),
                ("What happens when undercuts are filled digitally?", [
                    f"In a laboratory study on printed abutments with an inverse taper (undercut) of down to minus 8 degrees of total occlusal convergence, scanned with a TRIOS scanner, the undercuts were filled digitally before zirconia crowns were designed with a 50 µm cement space. The marginal fit ranged from 42.1 to 58.2 µm, the widest value being on the most tapered preparation, and the authors found both marginal and internal fit within clinically accepted values ([Carbajal Mejia et al., Journal of Prosthodontics, 2019]({D['carbajal']})).",
                ]),
                ("What does Let It Flow do?", [
                    "Let It Flow reads the settings of your exocad projects and learns how your lab prepares its dies. For every case it traces the subgingival margin and the insertion axis, cuts the removable die to your lab’s settings, ready to print, fills the undercuts and then adds the cement gap. The case opens in exocad for checking.",
                ]),
            ],
            "faq": [
                ("How accurate are 3D printed dental models?", "It depends on the printer and the process. A systematic review of 28 studies found full-arch accuracies from under 100 µm to over 500 µm (Etemad-Shahidi et al., 2020)."),
                ("Do removable dies go back to the same place on printed models?", "Not always. In a laboratory study, mean die displacement after 10 repositioning cycles was 78 µm on models from one milling center and 526 µm on models from another (Schwindling et al., 2025)."),
                ("Does Let It Flow fill the undercuts?", "Yes. After tracing the margin and the insertion axis, Let It Flow fills the undercuts and then adds the cement gap, to the lab’s settings."),
            ],
        },
        "fr": {
            "slug": "moignon-amovible-contre-depouilles",
            "title": "Moignons amovibles et contre-dépouilles | Let It Flow",
            "h1": "Moignons amovibles et contre-dépouilles sur modèles issus de scans intra-oraux",
            "description": "La précision des modèles imprimés à moignons amovibles, l’enjeu du détourage et du comblement des contre-dépouilles, et ce que fait Let It Flow.",
            "about": ["Moignon amovible", "Contre-dépouille", "Modèle dentaire imprimé en 3D", "Détourage du moignon"],
            "intro": [
                f"Les modèles imprimés à moignons amovibles peuvent servir de modèles de travail, mais leur précision dépend beaucoup de l’imprimante et du procédé, et un moignon ne revient pas toujours à la même place. Une revue systématique de 28 études a trouvé des précisions d’arcade allant de moins de 100 µm à plus de 500 µm ([Etemad-Shahidi et al., 2020]({D['etemad']})). Une fois la limite tracée, le laboratoire découpe le moignon, le détoure sous la limite et comble les contre-dépouilles, et chacune de ces étapes a fait l’objet d’études de laboratoire isolées.",
            ],
            "sections": [
                ("Quelle est la précision des modèles imprimés à moignons amovibles ?", [
                    f"La revue de 28 études montre que la précision des modèles d’arcade imprimés en 3D allait de moins de 100 µm à plus de 500 µm, l’épaisseur de couche, le dessin du socle, le post-traitement et le stockage jouant tous un rôle ([Etemad-Shahidi et al., Journal of Clinical Medicine, 2020]({D['etemad']})). Une deuxième revue, de six études de laboratoire, conclut que les modèles imprimés peuvent servir de modèles de travail si des paramètres d’impression précis sont respectés, et que le domaine manque encore d’un standard ([Khaw et al., Journal of the Mechanical Behavior of Biomedical Materials, 2023]({D['khaw']})).",
                    f"Le moignon lui-même peut bouger. Dans une étude de laboratoire sur 80 moignons imprimés de dents de typodont préparées, réalisés par deux centres d’usinage, le déplacement moyen après 10 cycles de repositionnement était de 78 µm dans un centre et de 526 µm dans l’autre ([Schwindling et al., Journal of Dentistry, 2025]({D['schwindling']})).",
                ]),
                ("Pourquoi le détourage sous la limite compte-t-il ?", [
                    f"Dans une étude de laboratoire sur 20 dents extraites, des moignons en stéréolithographie détourés sous la limite étaient plus concaves que les dents copiées et ne reproduisaient pas le contour sous-gingival des incisives et molaires naturelles ([Agrawal et al., Journal of Prosthetic Dentistry, 2017]({D['agrawal']})). C’est sur le moignon détouré que le prothésiste lit la limite, et sa forme compte.",
                ]),
                ("Que se passe-t-il quand les contre-dépouilles sont comblées numériquement ?", [
                    f"Dans une étude de laboratoire sur des piliers imprimés à dépouille inversée jusqu’à moins 8 degrés, scannés avec un scanner TRIOS, les contre-dépouilles étaient comblées numériquement avant de concevoir des couronnes en zircone avec un espace ciment de 50 µm. L’adaptation marginale allait de 42,1 à 58,2 µm, la valeur la plus large étant sur la préparation la plus inversée, et les auteurs jugent l’adaptation marginale et interne dans les valeurs cliniquement acceptées ([Carbajal Mejia et al., Journal of Prosthodontics, 2019]({D['carbajal']})).",
                ]),
                ("Que fait Let It Flow ?", [
                    "Let It Flow lit les réglages de vos projets exocad et apprend comment votre laboratoire prépare ses moignons. Pour chaque cas, il trace la limite sous-gingivale et l’axe d’insertion, découpe le moignon amovible selon les réglages de votre laboratoire, prêt à imprimer, comble les contre-dépouilles puis ajoute l’espace ciment. Le cas s’ouvre dans exocad pour vérification.",
                ]),
            ],
            "faq": [
                ("Quelle est la précision des modèles dentaires imprimés en 3D ?", "Elle dépend de l’imprimante et du procédé. Une revue systématique de 28 études a trouvé des précisions d’arcade allant de moins de 100 µm à plus de 500 µm (Etemad-Shahidi et al., 2020)."),
                ("Les moignons amovibles reviennent-ils à la même place sur un modèle imprimé ?", "Pas toujours. Dans une étude de laboratoire, le déplacement moyen après 10 cycles de repositionnement était de 78 µm sur les modèles d’un centre d’usinage et de 526 µm sur ceux d’un autre (Schwindling et al., 2025)."),
                ("Let It Flow comble-t-il les contre-dépouilles ?", "Oui. Après avoir tracé la limite et l’axe d’insertion, Let It Flow comble les contre-dépouilles puis ajoute l’espace ciment, selon les réglages du laboratoire."),
            ],
        },
    },
    {
        "id": "cement-gap", "published": PUBLISHED,
        "en": {
            "slug": "die-spacer-cement-gap",
            "title": "Die spacer and cement gap for CAD/CAM crowns | Let It Flow",
            "h1": "Die spacer and cement gap in CAD/CAM crowns",
            "description": "Which cement gap to set for a CAD/CAM crown? What laboratory studies show, reference values for the marginal gap, and how Let It Flow applies yours.",
            "about": ["Die spacer", "Cement gap", "Marginal gap", "CAD/CAM crown"],
            "intro": [
                f"No single cement gap suits every crown. In two laboratory studies on single-unit restorations, the smallest settings tested gave the largest gaps at the margin. On premolar crowns, a 70 µm cement space gave a significantly larger marginal discrepancy than 90 or 110 µm ([Hassan and Goo, 2021]({D['hassan']})). The cement gap, set in CAD software as the die spacer or cement space, leaves room for the cement between the die and the crown.",
            ],
            "sections": [
                ("What does the setting change?", [
                    f"In a laboratory study on 30 typodont premolars, a 70 µm cement space gave a significantly larger marginal discrepancy than 90 or 110 µm, with no effect on retention ([Hassan and Goo, Dental Materials Journal, 2021]({D['hassan']})). In a laboratory study on 120 endocrowns made on printed copies of one die, a 30 µm setting gave the largest marginal discrepancy, from 144.68 to 174.36 µm, and the result depended on the material ([Zheng et al., BMC Oral Health, 2022]({D['zheng']})).",
                    f"In a laboratory study of complete-arch frameworks designed on Medit i700 and Emerald S scans, a 20 µm marginal and 90 µm internal spacing could compensate for scan errors up to several hundred micrometres, while 140 µm internal spacing was counterproductive ([Vag et al., Journal of Dentistry, 2024]({D['vag2024']})).",
                    "None of these studies recommends one value for every case. In the two single-unit studies, the smallest settings tested (70 µm for crowns, 30 µm for endocrowns) gave the largest gaps at the margin. Full-arch frameworks behaved differently, with a small marginal spacing working well, and the right setting depended on the material and the restoration.",
                ]),
                ("What marginal gap is acceptable?", [
                    f"An umbrella review of 17 systematic reviews of laboratory studies found a mean marginal gap of 79.4 µm before cementation, with no significant difference between CAD/CAM and conventional crowns, and gives 120 µm as the contemporary acceptable limit in vitro ([Dudley and Farook, Journal of Prosthetic Dentistry, 2026]({D['dudley2026']})). In their earlier systematic review of 92 articles, zirconia crowns averaged 69.4 µm and lithium disilicate crowns 92.2 µm ([Dudley and Farook, Journal of Prosthetic Dentistry, 2025]({D['dudley2025']})). These reviews do not analyse the cement space setting itself, but they give the reference against which a setting is judged.",
                ]),
                ("What does Let It Flow do?", [
                    "Each lab already has its own spacer values. Let It Flow reads them from the lab’s exocad projects, practice by practice. After the subgingival margin is traced and the undercuts are filled, it adds the cement gap with those values, and the case opens in exocad where every setting can be checked.",
                ]),
            ],
            "faq": [
                ("What cement space should I use for a CAD/CAM crown?", "Studies do not agree on one value. In laboratory studies, 90 and 110 µm gave a smaller marginal discrepancy than 70 µm on premolar crowns (Hassan and Goo, 2021), and a 30 µm setting gave the largest gaps on endocrowns (Zheng et al., 2022)."),
                ("What marginal gap is acceptable for a crown?", "An umbrella review gives 120 µm as the contemporary acceptable limit in vitro, with a mean of 79.4 µm across 17 systematic reviews (Dudley and Farook, 2026)."),
                ("Which spacer values does Let It Flow use?", "The lab’s own. Let It Flow reads them from the lab’s exocad projects, practice by practice, and applies them to every case."),
            ],
        },
        "fr": {
            "slug": "espace-ciment-die-spacer",
            "title": "Espace ciment des couronnes CFAO | Let It Flow",
            "h1": "L’espace ciment des couronnes en CFAO",
            "description": "Quel espace ciment régler pour une couronne CFAO ? Ce que montrent les études de laboratoire, le hiatus acceptable, et comment Let It Flow l’applique.",
            "about": ["Espace ciment", "Die spacer", "Hiatus marginal", "Couronne CFAO"],
            "intro": [
                f"Aucun espace ciment ne convient à toutes les couronnes. Dans deux études de laboratoire sur des restaurations unitaires, les plus petits réglages testés donnaient les plus grands écarts à la limite. Sur des couronnes de prémolaires, un espace ciment de 70 µm donnait un écart marginal significativement plus grand que 90 ou 110 µm ([Hassan et Goo, 2021]({D['hassan']})). L’espace ciment, réglé dans le logiciel de CAO comme die spacer ou espace pour le ciment, laisse la place du ciment entre le moignon et la couronne.",
            ],
            "sections": [
                ("Que change le réglage ?", [
                    f"Dans une étude de laboratoire sur 30 prémolaires de typodont, un espace ciment de 70 µm donnait un écart marginal significativement plus grand que 90 ou 110 µm, sans effet sur la rétention ([Hassan et Goo, Dental Materials Journal, 2021]({D['hassan']})). Dans une étude de laboratoire sur 120 endocouronnes réalisées sur des copies imprimées d’un même moignon, un réglage de 30 µm donnait le plus grand écart marginal, de 144,68 à 174,36 µm, et le résultat dépendait du matériau ([Zheng et al., BMC Oral Health, 2022]({D['zheng']})).",
                    f"Dans une étude de laboratoire sur des armatures d’arcade complète conçues à partir de scans Medit i700 et Emerald S, un espacement de 20 µm à la limite et de 90 µm à l’intérieur compensait des erreurs de scan jusqu’à plusieurs centaines de micromètres, alors que 140 µm à l’intérieur devenait contre-productif ([Vag et al., Journal of Dentistry, 2024]({D['vag2024']})).",
                    "Aucune de ces études ne recommande une valeur unique pour tous les cas. Dans les deux études sur des restaurations unitaires, les plus petits réglages testés (70 µm pour les couronnes, 30 µm pour les endocouronnes) donnaient les plus grands écarts à la limite. Les armatures d’arcade complète se comportaient autrement, avec un petit espacement à la limite qui fonctionnait bien, et le bon réglage dépendait du matériau et de la restauration.",
                ]),
                ("Quel hiatus marginal est acceptable ?", [
                    f"Une revue de 17 revues systématiques d’études de laboratoire trouve un hiatus marginal moyen de 79,4 µm avant scellement, sans différence significative entre couronnes CFAO et conventionnelles, et retient 120 µm comme limite acceptable actuelle in vitro ([Dudley et Farook, Journal of Prosthetic Dentistry, 2026]({D['dudley2026']})). Dans leur revue systématique précédente de 92 articles, les couronnes en zircone avaient en moyenne 69,4 µm et celles en disilicate de lithium 92,2 µm ([Dudley et Farook, Journal of Prosthetic Dentistry, 2025]({D['dudley2025']})). Ces revues n’analysent pas le réglage de l’espace ciment lui-même, mais elles donnent la référence à laquelle un réglage se mesure.",
                ]),
                ("Que fait Let It Flow ?", [
                    "Chaque laboratoire a déjà ses propres valeurs d’espace ciment. Let It Flow les lit dans les projets exocad du laboratoire, cabinet par cabinet. Une fois la limite sous-gingivale tracée et les contre-dépouilles comblées, il ajoute l’espace ciment avec ces valeurs, et le cas s’ouvre dans exocad où chaque réglage peut être vérifié.",
                ]),
            ],
            "faq": [
                ("Quel espace ciment choisir pour une couronne CFAO ?", "Les études ne s’accordent pas sur une valeur. Dans des études de laboratoire, 90 et 110 µm donnaient un écart marginal plus faible que 70 µm sur des couronnes de prémolaires (Hassan et Goo, 2021), et un réglage de 30 µm donnait les plus grands écarts sur des endocouronnes (Zheng et al., 2022)."),
                ("Quel hiatus marginal est acceptable pour une couronne ?", "Une revue de revues retient 120 µm comme limite acceptable actuelle in vitro, avec une moyenne de 79,4 µm sur 17 revues systématiques (Dudley et Farook, 2026)."),
                ("Quelles valeurs d’espace ciment Let It Flow utilise-t-il ?", "Celles du laboratoire. Let It Flow les lit dans ses projets exocad, cabinet par cabinet, et les applique à chaque cas."),
            ],
        },
    },
    {
        "id": "scanners", "published": PUBLISHED,
        "en": {
            "slug": "medit-alliedstar-scans-exocad",
            "title": "Medit and Alliedstar scans for exocad | Let It Flow",
            "h1": "Medit and Alliedstar scans for exocad: what the accuracy studies say",
            "description": "Published accuracy results for Medit and Alliedstar intraoral scanners, what open workflows into exocad show, and how Let It Flow prepares these scans.",
            "about": ["Medit intraoral scanner", "Alliedstar intraoral scanner", "exocad DentalCAD", "Scan accuracy"],
            "intro": [
                f"Published accuracy results for the Medit i700 are mixed, data on Alliedstar scanners is still scarce, and we found no study of Medit or Alliedstar scans designed in exocad. In one laboratory study the Medit i700 averaged a full-arch deviation of 114 µm ([Ciocan et al., 2024]({D['ciocan']})), and in another the Alliedstar AS100 deviated by 0.13 to 0.16 mm ([Chen et al., 2026]({D['chen']})). In a third, crowns from Trios 4 scans designed in exocad fitted as well as crowns from Primescan with CEREC ([Shely et al., 2024]({D['shely']})).",
            ],
            "sections": [
                ("How accurate is the Medit i700?", [
                    f"Results differ from one study to the next. In a laboratory study of eight scanners on printed models, it recorded the highest trueness ([Falih and Majeed, European Journal of Dentistry, 2023]({D['falih']})). In another laboratory study, on a printed full-arch model, it averaged a deviation of 114 µm, close to Emerald S at 117 µm and below Primescan at 127 µm ([Ciocan et al., Diagnostics, 2024]({D['ciocan']})). In a clinical study on 30 patients comparing four wireless scanners, the Medit i700 and the Dexis IS 3800 W showed the greatest full-arch deviations ([Schlenz et al., Journal of Dentistry, 2025]({D['schlenz']})). On cadaver jaws, for mandibular teeth, it was more precise than Primescan and Emerald S, and less true than Emerald S and iTero Element 5D ([Vag et al., Journal of Dentistry, 2023]({D['vag2023']})).",
                    f"For the older Medit i500, trueness did not differ significantly from the other scanners tested in a laboratory study on inlay, onlay and three-unit bridge preparations ([Park et al., American Journal of Dentistry, 2025]({D['park2025']})).",
                ]),
                ("How accurate are Alliedstar scanners?", [
                    f"Published data on Alliedstar is still scarce. In a laboratory study with the Alliedstar AS100 on three maxillary models, full-arch deviations ranged from 0.13 mm on crowded teeth to 0.16 mm on spaced teeth, and operator experience had a limited influence ([Chen et al., BMC Oral Health, 2026]({D['chen']})).",
                ]),
                ("Do open workflows into exocad fit as well?", [
                    f"In a laboratory study on 40 zirconia-reinforced lithium silicate crowns, those from Trios 4 scans designed in exocad had a marginal gap of 28.94 µm in the group cemented with a temporary cement, against 28.09 µm for Primescan with CEREC, a difference that was not significant ([Shely et al., Journal of Functional Biomaterials, 2024]({D['shely']})). We found no published study of Medit or Alliedstar scans designed in exocad.",
                ]),
                ("What does Let It Flow do?", [
                    "Let It Flow cleans the Medit or Alliedstar scan, highlights and traces the subgingival margin, cuts the removable die and opens the case in exocad, next to the untouched original scan.",
                ]),
            ],
            "faq": [
                ("Is the Medit i700 accurate enough for crowns?", "Studies differ. It recorded the highest trueness of eight scanners in one laboratory study (Falih and Majeed, 2023), and was one of the two wireless scanners with the greatest full-arch deviations in a clinical study on 30 patients (Schlenz et al., 2025)."),
                ("Can Medit and Alliedstar scans be used with exocad?", "Let It Flow takes scans from Medit and Alliedstar scanners and opens each case in exocad DentalCAD for checking. In one laboratory study of another open workflow, crowns from Trios 4 scans designed in exocad fitted as well as a closed Primescan and CEREC workflow in a laboratory study (Shely et al., 2024)."),
                ("How accurate are Alliedstar scanners?", "One published laboratory study, on the Alliedstar AS100, found full-arch deviations of 0.13 to 0.16 mm depending on tooth alignment (Chen et al., 2026)."),
            ],
        },
        "fr": {
            "slug": "scans-medit-alliedstar-exocad",
            "title": "Scans Medit et Alliedstar pour exocad | Let It Flow",
            "h1": "Scans Medit et Alliedstar pour exocad : ce que disent les études de précision",
            "description": "Les résultats de précision publiés pour les scanners Medit et Alliedstar, ce que montrent les flux ouverts vers exocad, et ce que fait Let It Flow.",
            "about": ["Scanner intra-oral Medit", "Scanner intra-oral Alliedstar", "exocad DentalCAD", "Précision des empreintes optiques"],
            "intro": [
                f"Les résultats de précision publiés pour le Medit i700 sont partagés, les données sur les scanners Alliedstar restent rares, et nous n’avons trouvé aucune étude sur des scans Medit ou Alliedstar conçus dans exocad. Dans une étude de laboratoire, le Medit i700 avait un écart moyen de 114 µm sur l’arcade complète ([Ciocan et al., 2024]({D['ciocan']})), et dans une autre l’Alliedstar AS100 s’écartait de 0,13 à 0,16 mm ([Chen et al., 2026]({D['chen']})). Dans une troisième, des couronnes issues de scans Trios 4 et conçues dans exocad s’adaptaient aussi bien que celles issues de Primescan avec CEREC ([Shely et al., 2024]({D['shely']})).",
            ],
            "sections": [
                ("Quelle est la précision du Medit i700 ?", [
                    f"Les résultats varient d’une étude à l’autre. Dans une étude de laboratoire sur huit scanners et des modèles imprimés, il obtenait la meilleure justesse ([Falih et Majeed, European Journal of Dentistry, 2023]({D['falih']})). Dans une autre étude de laboratoire, sur un modèle d’arcade imprimé, il avait un écart moyen de 114 µm, proche de l’Emerald S à 117 µm et sous le Primescan à 127 µm ([Ciocan et al., Diagnostics, 2024]({D['ciocan']})). Dans une étude clinique sur 30 patients comparant quatre scanners sans fil, le Medit i700 et le Dexis IS 3800 W montraient les plus grands écarts sur l’arcade complète ([Schlenz et al., Journal of Dentistry, 2025]({D['schlenz']})). Sur des mâchoires de cadavre, pour les dents mandibulaires, il était plus fidèle que le Primescan et l’Emerald S, et moins juste que l’Emerald S et l’iTero Element 5D ([Vag et al., Journal of Dentistry, 2023]({D['vag2023']})).",
                    f"Pour l’ancien Medit i500, la justesse ne différait pas significativement des autres scanners testés dans une étude de laboratoire sur des préparations d’inlay, d’onlay et de bridge de trois éléments ([Park et al., American Journal of Dentistry, 2025]({D['park2025']})).",
                ]),
                ("Quelle est la précision des scanners Alliedstar ?", [
                    f"Les données publiées sur Alliedstar restent rares. Dans une étude de laboratoire avec l’Alliedstar AS100 sur trois modèles maxillaires, les écarts sur l’arcade complète allaient de 0,13 mm sur des dents encombrées à 0,16 mm sur des dents espacées, et l’expérience de l’opérateur avait une influence limitée ([Chen et al., BMC Oral Health, 2026]({D['chen']})).",
                ]),
                ("Les flux ouverts vers exocad s’adaptent-ils aussi bien ?", [
                    f"Dans une étude de laboratoire sur 40 couronnes en silicate de lithium renforcé à la zircone, celles issues de scans Trios 4 et conçues dans exocad avaient un hiatus marginal de 28,94 µm dans le groupe scellé avec un ciment provisoire, contre 28,09 µm avec Primescan et CEREC, une différence non significative ([Shely et al., Journal of Functional Biomaterials, 2024]({D['shely']})). Nous n’avons trouvé aucune étude publiée sur des scans Medit ou Alliedstar conçus dans exocad.",
                ]),
                ("Que fait Let It Flow ?", [
                    "Let It Flow nettoie le scan Medit ou Alliedstar, met en évidence et trace la limite sous-gingivale, découpe le moignon amovible et ouvre le cas dans exocad, à côté du scan d’origine intact.",
                ]),
            ],
            "faq": [
                ("Le Medit i700 est-il assez précis pour des couronnes ?", "Les études divergent. Il obtenait la meilleure justesse sur huit scanners dans une étude de laboratoire (Falih et Majeed, 2023), et faisait partie des deux scanners sans fil aux plus grands écarts sur l’arcade complète dans une étude clinique sur 30 patients (Schlenz et al., 2025)."),
                ("Peut-on utiliser des scans Medit et Alliedstar avec exocad ?", "Let It Flow prend les scans des scanners Medit et Alliedstar et ouvre chaque cas dans exocad DentalCAD pour vérification. Dans une étude de laboratoire sur un autre flux ouvert, des couronnes issues de scans Trios 4 et conçues dans exocad s’adaptaient aussi bien qu’avec le flux fermé Primescan et CEREC dans une étude de laboratoire (Shely et al., 2024)."),
                ("Quelle est la précision des scanners Alliedstar ?", "Une étude de laboratoire publiée, sur l’Alliedstar AS100, trouve des écarts de 0,13 à 0,16 mm sur l’arcade complète selon l’alignement des dents (Chen et al., 2026)."),
            ],
        },
    },
]
