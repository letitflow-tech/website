"""Texts of the guide pages (built by build_guides.py), English and French.

Rules for these texts, as for the whole site:
- every figure comes from a published study, quoted as the study gives it, with its DOI (or PubMed page) as a link
- every study says what kind of study it is (laboratory, clinical, cadaver, survey, review) and on what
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

D = {
    "alsheghri": "https://doi.org/10.1016/j.compbiomed.2025.110960",
    "zhang": "https://doi.org/10.1002/cnm.3241",
    "mai": "https://doi.org/10.2186/jpr.JPR_D_21_00344",
    "park-lee": "https://doi.org/10.3290/j.ijcd.b3840393",
    "andrade": "https://doi.org/10.1922/EJPRD_2812Matias09",
    "son2022": "https://doi.org/10.1038/s41598-022-23498-x",
    "son2025": "https://doi.org/10.3390/jfb16090309",
    "volvaikar": "https://doi.org/10.4047/jap.2026.18.2.92",
    "rau": "https://doi.org/10.1016/j.adaj.2017.04.038",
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
            "title": "Subgingival margins on intraoral scans | Let It Flow",
            "h1": "The subgingival margin on an intraoral scan",
            "description": "Why intraoral scanners lose accuracy at subgingival margins, what gingival retraction changes in published studies, and what Let It Flow does.",
            "about": ["Subgingival margin", "Intraoral scan", "Gingival retraction", "Finish line"],
            "intro": [
                f"Intraoral scanners record a margin below the gingiva less accurately, above all when the gingiva is not retracted. A systematic review of seven laboratory studies found that scanner trueness is significantly compromised at subgingival margins, and that clinically acceptable results came with proper gingival retraction and a dry field ([Andrade Villalobos et al., European Journal of Prosthodontics and Restorative Dentistry, 2025]({D['andrade']})). For the lab, this can arrive as a scan on which the finish line cannot be read.",
            ],
            "sections": [
                ("What do the studies show?", [
                    f"Beyond that review, the depth of the margin counts. In a laboratory study without a retraction cord, two intraoral scanners lost accuracy at margins deeper than 0.5 mm below the gingiva ([Son, Son and Lee, Scientific Reports, 2022]({D['son2022']})). A later laboratory study by the same group, on one milled abutment scanned with a Medit i500, measured a marginal fit of 189.1 ± 42.2 µm at 1 mm depth without retraction, and stable results at every depth with retraction ([Son et al., Journal of Functional Biomaterials, 2025]({D['son2025']})).",
                    f"A clinical trial points the same way. In a randomized crossover study on the mandibular first molars of 15 participants, conventional impressions reproduced the subgingival finish line more clearly than digital scans when no retraction was used ([Volvaikar et al., Journal of Advanced Prosthodontics, 2026]({D['volvaikar']})).",
                ]),
                ("Why does it matter to the lab?", [
                    f"Of the errors found on 1,157 impressions, 55% were critical errors at the finish line, and the most common was gingiva covering the line ([Rau et al., JADA, 2017]({D['rau']})). The technician is the first to meet the problem, because the margin has to be placed on the scan that came in.",
                ]),
                ("What does Let It Flow do?", [
                    "Let It Flow highlights and traces the subgingival margin on the scan the lab receives. Every case comes with the untouched original scan, so the technician sees what the scanner really recorded before designing the crown.",
                ]),
            ],
            "faq": [
                ("Why is the subgingival margin hard to see on an intraoral scan?", "Gingiva, blood and saliva can cover it. A systematic review of laboratory studies found that scanner trueness is significantly compromised at subgingival margins, and that acceptable results came with proper retraction and a dry field (Andrade Villalobos et al., 2025)."),
                ("From what depth does the scan lose accuracy at the margin?", "In a laboratory study without a retraction cord, two intraoral scanners lost accuracy at the margin deeper than 0.5 mm below the gingiva (Son, Son and Lee, 2022)."),
                ("Does Let It Flow replace gingival retraction?", "No. Retraction stays the dentist’s decision at the chair. Let It Flow works on the scan the lab receives. It highlights and traces the subgingival margin and supplies the original scan, so the technician can judge what was recorded."),
            ],
        },
        "fr": {
            "slug": "limite-sous-gingivale-scan-intra-oral",
            "title": "La limite sous-gingivale sur scan intra-oral | Let It Flow",
            "h1": "La limite sous-gingivale sur un scan intra-oral",
            "description": "Pourquoi les scanners intra-oraux perdent en précision sous la gencive, ce que change la rétraction selon les études, et ce que fait Let It Flow.",
            "about": ["Limite sous-gingivale", "Scan intra-oral", "Empreinte optique", "Rétraction gingivale"],
            "intro": [
                f"Les scanners intra-oraux enregistrent moins bien une limite située sous la gencive, surtout quand la gencive n’est pas écartée. Une revue systématique de sept études de laboratoire conclut que la justesse des scanners est significativement dégradée sur les limites sous-gingivales, et que les résultats cliniquement acceptables viennent avec une bonne rétraction gingivale et un champ sec ([Andrade Villalobos et al., European Journal of Prosthodontics and Restorative Dentistry, 2025]({D['andrade']})). Au laboratoire, cela peut arriver sous la forme d’un scan où la limite est illisible.",
            ],
            "sections": [
                ("Que montrent les études ?", [
                    f"Au-delà de cette revue, la profondeur de la limite compte. Dans une étude de laboratoire sans fil de rétraction, deux scanners intra-oraux perdaient en précision au niveau de la limite au-delà de 0,5 mm sous la gencive ([Son, Son et Lee, Scientific Reports, 2022]({D['son2022']})). Une étude de laboratoire plus récente du même groupe, sur un pilier usiné scanné avec un Medit i500, a mesuré une adaptation marginale de 189,1 ± 42,2 µm à 1 mm de profondeur sans rétraction, et des résultats stables à toutes les profondeurs avec rétraction ([Son et al., Journal of Functional Biomaterials, 2025]({D['son2025']})).",
                    f"Un essai clinique va dans le même sens. Dans une étude croisée randomisée sur les premières molaires mandibulaires de 15 participants, les empreintes conventionnelles reproduisaient la limite sous-gingivale plus nettement que les scans quand aucune rétraction n’était faite ([Volvaikar et al., Journal of Advanced Prosthodontics, 2026]({D['volvaikar']})).",
                ]),
                ("Pourquoi est-ce important pour le laboratoire ?", [
                    f"Parmi les erreurs relevées sur 1 157 empreintes, 55 % étaient des erreurs critiques sur la limite, et la plus fréquente était la gencive qui recouvrait la ligne ([Rau et al., JADA, 2017]({D['rau']})). Le prothésiste est le premier à tomber dessus, puisque c’est lui qui doit placer la limite sur le scan reçu.",
                ]),
                ("Que fait Let It Flow ?", [
                    "Let It Flow met en évidence et trace la limite sous-gingivale sur le scan que reçoit le laboratoire. Chaque cas arrive avec le scan d’origine intact, pour que le prothésiste voie ce que le scanner a vraiment enregistré avant de concevoir la couronne.",
                ]),
            ],
            "faq": [
                ("Pourquoi la limite sous-gingivale est-elle difficile à voir sur un scan intra-oral ?", "La gencive, le sang et la salive peuvent la recouvrir. Une revue systématique d’études de laboratoire conclut que la justesse des scanners est significativement dégradée sur les limites sous-gingivales, et que les résultats acceptables viennent avec une bonne rétraction et un champ sec (Andrade Villalobos et al., 2025)."),
                ("À partir de quelle profondeur le scan perd-il en précision sur la limite ?", "Dans une étude de laboratoire sans fil de rétraction, deux scanners intra-oraux perdaient en précision au niveau de la limite au-delà de 0,5 mm sous la gencive (Son, Son et Lee, 2022)."),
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
            "title": "Couronnes refaites : le rôle de la limite | Let It Flow",
            "h1": "Pourquoi des couronnes sont refaites, et le rôle de la limite",
            "description": "À quelle fréquence et pourquoi des couronnes sont refaites selon les études, ce que le laboratoire sait de la limite, et la place de Let It Flow.",
            "about": ["Couronne refaite", "Adaptation marginale", "Laboratoire de prothèse dentaire", "Fiche de prescription"],
            "intro": [
                f"Le défaut d’adaptation à la limite est l’une des causes les plus fréquentes de couronne refaite. Dans une étude de 2026, 37,5 % des 1 518 couronnes refaites avaient été renvoyées pour un défaut d’adaptation à la limite, plus que pour toute autre raison ([Alkadi et al., 2026]({D['alkadi']})). Dans un réseau américain de 205 dentistes, 3,8 % de 3 750 couronnes unitaires ont été refaites, les erreurs de limite figurant parmi les motifs les plus fréquents ([McCracken et al., 2019]({D['mccracken2019']})).",
            ],
            "sections": [
                ("À quelle fréquence, et pourquoi ?", [
                    f"Dans un réseau de recherche de cabinets américains, 205 dentistes ont suivi 3 750 couronnes unitaires. Le taux de couronnes refaites était de 3,8 %, et les motifs de refus les plus fréquents étaient un défaut d’adaptation proximale, des erreurs de limite et des échecs esthétiques ([McCracken et al., Journal of Prosthodontics, 2019]({D['mccracken2019']})). Dans une enquête auprès de 1 777 dentistes du même réseau, le défaut d’adaptation à la limite arrivait en moyenne en tête des raisons de refaire une couronne ([McCracken et al., JADA, 2017]({D['mccracken2017']})).",
                    f"Dans une étude de 2026 portant sur 1 518 couronnes refaites, 37,5 % avaient été renvoyées pour un défaut d’adaptation à la limite, plus que pour toute autre raison ([Alkadi et al., Saudi Dental Journal, 2026]({D['alkadi']})).",
                ]),
                ("L’empreinte joue-t-elle un rôle ?", [
                    f"Dans un second article du même réseau américain, 96,2 % des 3 730 couronnes étaient cliniquement acceptables, et 99,5 % de celles faites à partir de scans. La technique du double fil allait avec moins d’empreintes à refaire quand la limite était sous-gingivale ([Lawson et al., Journal of Prosthetic Dentistry, 2020]({D['lawson']})). Ce sont des associations observées dans un réseau, pas le résultat d’un essai.",
                ]),
                ("Que dit-on de la limite au laboratoire ?", [
                    f"La fiche de prescription en dit souvent peu. Dans une enquête en Inde, 85 prothésistes indiquaient que la limite souhaitée, comme le dessin de l’intermédiaire et le schéma de teinte, faisait partie des éléments les moins renseignés sur les prescriptions, à 25 % à 50 % sur l’échelle de l’enquête ([Shetty et al., Journal of Indian Prosthodontic Society, 2020]({D['shetty']})). À Riyad, une enquête auprès de 66 laboratoires relevait un manque de communication sur le dessin de la limite ([Tulbah et al., Saudi Dental Journal, 2017]({D['tulbah']})).",
                ]),
                ("Que fait Let It Flow ?", [
                    "Let It Flow commence par la limite. Quand le prothésiste ouvre le cas dans exocad, la limite sous-gingivale est déjà mise en évidence et tracée selon les réglages du laboratoire, et le scan d’origine est là pour comparer. L’effet sur le nombre de couronnes refaites sera mesuré avec nos laboratoires partenaires avant qu’un chiffre soit publié.",
                ]),
            ],
            "faq": [
                ("Quelle part des couronnes est refaite ?", "Dans un réseau de cabinets américains, 3,8 % de 3 750 couronnes unitaires ont été refaites (McCracken et al., 2019)."),
                ("Quelle est la cause la plus fréquente d’une couronne refaite ?", "Le défaut d’adaptation à la limite arrive en tête dans une enquête et une étude de couronnes refaites, et parmi les premiers motifs dans une étude de 2019. En 2026, 37,5 % de 1 518 couronnes refaites avaient été renvoyées pour un défaut d’adaptation à la limite (Alkadi et al., 2026), et 1 777 dentistes américains le classaient en moyenne en premier (McCracken et al., 2017)."),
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
