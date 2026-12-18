"""Texts of the guide pages (built by build_guides.py), English and French.

Rules for these texts, as for the whole site:
- every figure comes from a published study, quoted as the study gives it, with its DOI (or PubMed page) as a link
- no claim about an outcome of Let It Flow (better fit, fewer remakes, time saved) until we have measured it
- what Let It Flow does is said in the site's own words, never how the hidden margin is found
- no semicolons, no bullet lists in the text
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
        "title": "Guides for dental labs, with the studies behind them | Let It Flow",
        "h1": "Guides for dental labs",
        "description": "Six guides on the margin line, the subgingival margin, crown remakes, removable dies, the cement gap and scanners for exocad, each built on published studies.",
        "intro": ["Each guide answers a question labs ask us, with the published study behind every figure and a link to it. Let It Flow’s own measurements will be added here once they are made."],
    },
    "fr": {
        "title": "Guides pour les laboratoires de prothèse, avec leurs études | Let It Flow",
        "h1": "Guides pour les laboratoires de prothèse",
        "description": "Six guides sur la limite de préparation, la limite sous-gingivale, les couronnes refaites, les moignons amovibles, l’espace ciment et les scanners pour exocad, chacun appuyé sur des études publiées.",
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
            "title": "Automatic margin line detection on intraoral scans | Let It Flow",
            "h1": "Automatic margin line detection on intraoral scans",
            "description": "What published studies say about automatic detection of the preparation margin, where it still fails, and how Let It Flow traces the subgingival margin for exocad.",
            "about": ["Preparation margin", "Finish line", "Margin line detection", "Intraoral scan", "exocad"],
            "intro": [
                "The preparation margin, also called the finish line or margin line, is where the crown will end on the tooth. On an intraoral scan the technician usually traces it by hand in the CAD software, one prepared tooth after another. Automatic detection has been studied for several years. The results are good enough to take seriously, and uneven enough that a technician still checks every line.",
            ],
            "sections": [
                ("What the studies measured", [
                    f"The largest recent study trained a 3D deep learning model on 1,113 scans of prepared teeth, with margins drawn by dental technicians as the reference. On 78 test cases, the predicted line stayed within 200 µm of the technician’s line in 70 cases, and within 100 µm in 62 ([Alsheghri et al., Computers in Biology and Medicine, 2025]({D['alsheghri']})).",
                    f"An earlier network labelled the points around the margin with an average accuracy of 97.43%. Its authors describe manual tracing as complicated and inefficient ([Zhang et al., International Journal for Numerical Methods in Biomedical Engineering, 2019]({D['zhang']})).",
                ]),
                ("Where automatic detection still fails", [
                    f"The automatic tools built into CAD software do less well on difficult edges. Over 150 registrations in exocad and R2CAD, the automatic method made larger errors than manual tracing when the edge of the preparation was rounded or obtuse ([Mai et al., Journal of Prosthodontic Research, 2023]({D['mai']})). Another study found that accuracy changes when the finish line is interrupted by a defect of 0.5 to 1.5 mm ([Park and Lee, International Journal of Computerized Dentistry, 2023]({D['park-lee']})).",
                    "These are the cases every lab knows. The margin is rounded, interrupted, or hidden under gingiva, blood or saliva.",
                ]),
                ("What Let It Flow does", [
                    "Let It Flow finds the margin on every prepared tooth of the intraoral scan, also when it lies under the gingiva. It moves aside the gingiva that covers the line, highlights the subgingival margin and traces it, with the insertion axis, to the settings of your lab. The case opens in exocad DentalCAD with the untouched original scan next to it, so the technician checks the line instead of drawing it.",
                    "This page quotes published studies only. Let It Flow’s own figures will be added once they are measured against margins traced by technicians.",
                ]),
            ],
            "faq": [
                ("Can AI detect the margin line on an intraoral scan?", "In published studies, yes. A 3D deep learning model placed the margin within 200 µm of the technician’s line in 70 of 78 test cases (Alsheghri et al., 2025). Rounded or interrupted edges remain harder, which is why the technician still checks each line."),
                ("Is the automatic margin tool of CAD software as accurate as tracing by hand?", "Not on every preparation. On rounded or obtuse edges, automatic registration in exocad and R2CAD made larger errors than manual tracing (Mai et al., 2023)."),
                ("Does Let It Flow work on subgingival margins?", "Yes. Let It Flow moves aside the gingiva that covers the line, highlights the subgingival margin and traces it to the lab’s settings, with the original scan supplied for checking."),
            ],
        },
        "fr": {
            "slug": "detection-limite-de-preparation",
            "title": "Détection automatique de la limite de préparation sur scan intra-oral | Let It Flow",
            "h1": "Détection automatique de la limite de préparation sur scan intra-oral",
            "description": "Ce que disent les études publiées sur la détection automatique de la limite de préparation, là où elle échoue encore, et comment Let It Flow trace la limite sous-gingivale pour exocad.",
            "about": ["Limite de préparation", "Limite cervicale", "Ligne de finition", "Scan intra-oral", "exocad"],
            "intro": [
                "La limite de préparation, qu’on appelle aussi limite cervicale ou ligne de finition, est l’endroit où la couronne s’arrêtera sur la dent. Sur un scan intra-oral, le prothésiste la trace en général à la main dans le logiciel de CAO, une dent préparée après l’autre. La détection automatique est étudiée depuis plusieurs années. Ses résultats sont assez bons pour être pris au sérieux, et assez inégaux pour que le prothésiste vérifie toujours chaque ligne.",
            ],
            "sections": [
                ("Ce que les études ont mesuré", [
                    f"L’étude récente la plus large a entraîné un modèle d’apprentissage profond 3D sur 1 113 scans de dents préparées, avec pour référence les limites tracées par des prothésistes. Sur 78 cas de test, la ligne prédite restait à moins de 200 µm de celle du prothésiste dans 70 cas, et à moins de 100 µm dans 62 ([Alsheghri et al., Computers in Biology and Medicine, 2025]({D['alsheghri']})).",
                    f"Un réseau plus ancien étiquetait les points autour de la limite avec une précision moyenne de 97,43 %. Ses auteurs décrivent le tracé manuel comme compliqué et peu efficace ([Zhang et al., International Journal for Numerical Methods in Biomedical Engineering, 2019]({D['zhang']})).",
                ]),
                ("Là où la détection automatique échoue encore", [
                    f"Les outils automatiques intégrés aux logiciels de CAO font moins bien sur les bords difficiles. Sur 150 enregistrements dans exocad et R2CAD, la méthode automatique faisait plus d’erreurs que le tracé manuel quand le bord de la préparation était arrondi ou obtus ([Mai et al., Journal of Prosthodontic Research, 2023]({D['mai']})). Une autre étude montre que la précision change quand la limite est interrompue par un défaut de 0,5 à 1,5 mm ([Park et Lee, International Journal of Computerized Dentistry, 2023]({D['park-lee']})).",
                    "Ce sont les cas que tout laboratoire connaît. La limite est arrondie, interrompue, ou cachée sous la gencive, le sang ou la salive.",
                ]),
                ("Ce que fait Let It Flow", [
                    "Let It Flow trouve la limite sur chaque dent préparée du scan intra-oral, y compris quand elle est sous la gencive. Il écarte la gencive qui recouvre la ligne, met en évidence la limite sous-gingivale et la trace, avec l’axe d’insertion, selon les réglages de votre laboratoire. Le cas s’ouvre dans exocad DentalCAD avec le scan d’origine intact à côté, et le prothésiste vérifie la ligne au lieu de la dessiner.",
                    "Cette page ne cite que des études publiées. Les chiffres de Let It Flow y seront ajoutés une fois mesurés face aux limites tracées par des prothésistes.",
                ]),
            ],
            "faq": [
                ("L’IA peut-elle détecter la limite de préparation sur un scan intra-oral ?", "Dans les études publiées, oui. Un modèle d’apprentissage profond 3D a placé la limite à moins de 200 µm de celle du prothésiste dans 70 cas de test sur 78 (Alsheghri et al., 2025). Les bords arrondis ou interrompus restent plus difficiles, et c’est pour cela que le prothésiste vérifie chaque ligne."),
                ("L’outil automatique du logiciel de CAO est-il aussi précis que le tracé à la main ?", "Pas sur toutes les préparations. Sur des bords arrondis ou obtus, l’enregistrement automatique dans exocad et R2CAD faisait plus d’erreurs que le tracé manuel (Mai et al., 2023)."),
                ("Let It Flow fonctionne-t-il sur les limites sous-gingivales ?", "Oui. Let It Flow écarte la gencive qui recouvre la ligne, met en évidence la limite sous-gingivale et la trace selon les réglages du laboratoire, avec le scan d’origine fourni pour vérifier."),
            ],
        },
    },
    {
        "id": "subgingival", "published": PUBLISHED,
        "en": {
            "slug": "subgingival-margin-intraoral-scan",
            "title": "The subgingival margin on an intraoral scan: what studies show | Let It Flow",
            "h1": "The subgingival margin on an intraoral scan",
            "description": "Why intraoral scanners lose accuracy at subgingival margins and what retraction changes, according to published studies, and how Let It Flow highlights and traces the subgingival margin.",
            "about": ["Subgingival margin", "Intraoral scan", "Gingival retraction", "Finish line"],
            "intro": [
                "When the margin lies below the gingiva, the scanner has to record a line that tissue, blood and saliva can hide. The lab feels it as a scan where the finish line cannot be read, and as one more call to the practice.",
            ],
            "sections": [
                ("What the studies show", [
                    f"A systematic review of seven laboratory studies found that the trueness of intraoral scanners is significantly compromised at subgingival margins, and that clinically acceptable results came with proper gingival retraction and a dry field ([Andrade Villalobos et al., European Journal of Prosthodontics and Restorative Dentistry, 2025]({D['andrade']})).",
                    f"Depth matters. Without a retraction cord, two intraoral scanners lost accuracy at the margin deeper than 0.5 mm below the gingiva ([Son, Son and Lee, Scientific Reports, 2022]({D['son2022']})). A later study by the same group, with a Medit i500, measured a marginal fit of 189.1 ± 42.2 µm at 1 mm depth without retraction, and stable results at every depth with retraction ([Son et al., Journal of Functional Biomaterials, 2025]({D['son2025']})).",
                    f"Patients confirm it. In a randomized crossover trial with 15 participants, conventional impressions reproduced the subgingival finish line better than digital scans when no retraction was used ([Volvaikar et al., Journal of Advanced Prosthodontics, 2026]({D['volvaikar']})).",
                ]),
                ("What it means for the lab", [
                    f"Of the errors found on 1,157 impressions, 55% were critical errors at the finish line, and the most common was gingiva covering the line ([Rau et al., JADA, 2017]({D['rau']})). The technician is the first to meet the problem, because the margin has to be placed on the scan that came in.",
                ]),
                ("What Let It Flow does", [
                    "Let It Flow removes the residue left on the die, such as blood, saliva or a fragment of gingiva. It moves aside the gingiva that covers the finish line, highlights the subgingival margin and traces it. Every case comes with the untouched original scan, so the technician sees what the scanner really recorded before designing the crown.",
                ]),
            ],
            "faq": [
                ("Why is the subgingival margin hard to see on an intraoral scan?", "Gingiva, blood and saliva can cover it. A systematic review found that scanner trueness is significantly compromised at subgingival margins, and that acceptable results came with proper retraction and a dry field (Andrade Villalobos et al., 2025)."),
                ("From what depth does the scan lose accuracy at the margin?", "In a laboratory study without a retraction cord, two intraoral scanners lost accuracy at the margin deeper than 0.5 mm below the gingiva (Son, Son and Lee, 2022)."),
                ("Does Let It Flow replace gingival retraction?", "Retraction stays the dentist’s decision at the chair. Let It Flow works on the scan the lab receives. It highlights and traces the subgingival margin and supplies the original scan, so the technician can judge what was recorded."),
            ],
        },
        "fr": {
            "slug": "limite-sous-gingivale-scan-intra-oral",
            "title": "La limite sous-gingivale sur un scan intra-oral : ce que montrent les études | Let It Flow",
            "h1": "La limite sous-gingivale sur un scan intra-oral",
            "description": "Pourquoi les scanners intra-oraux perdent en précision sur les limites sous-gingivales et ce que change la rétraction, d’après les études publiées, et comment Let It Flow met en évidence et trace la limite sous-gingivale.",
            "about": ["Limite sous-gingivale", "Scan intra-oral", "Empreinte optique", "Rétraction gingivale"],
            "intro": [
                "Quand la limite est sous la gencive, le scanner doit enregistrer une ligne que les tissus, le sang et la salive peuvent cacher. Le laboratoire le vit comme un scan où la limite est illisible, et comme un appel de plus au cabinet.",
            ],
            "sections": [
                ("Ce que montrent les études", [
                    f"Une revue systématique de sept études de laboratoire conclut que la justesse des scanners intra-oraux est significativement dégradée sur les limites sous-gingivales, et que les résultats cliniquement acceptables viennent avec une bonne rétraction gingivale et un champ sec ([Andrade Villalobos et al., European Journal of Prosthodontics and Restorative Dentistry, 2025]({D['andrade']})).",
                    f"La profondeur compte. Sans fil de rétraction, deux scanners intra-oraux perdaient en précision au niveau de la limite au-delà de 0,5 mm sous la gencive ([Son, Son et Lee, Scientific Reports, 2022]({D['son2022']})). Une étude plus récente du même groupe, avec un Medit i500, a mesuré une adaptation marginale de 189,1 ± 42,2 µm à 1 mm de profondeur sans rétraction, et des résultats stables à toutes les profondeurs avec rétraction ([Son et al., Journal of Functional Biomaterials, 2025]({D['son2025']})).",
                    f"Les patients le confirment. Dans un essai croisé randomisé sur 15 participants, les empreintes conventionnelles reproduisaient mieux la limite sous-gingivale que les scans quand aucune rétraction n’était faite ([Volvaikar et al., Journal of Advanced Prosthodontics, 2026]({D['volvaikar']})).",
                ]),
                ("Ce que cela veut dire pour le laboratoire", [
                    f"Parmi les erreurs relevées sur 1 157 empreintes, 55 % étaient des erreurs critiques sur la limite, et la plus fréquente était la gencive qui recouvrait la ligne ([Rau et al., JADA, 2017]({D['rau']})). Le prothésiste est le premier à tomber dessus, puisque c’est lui qui doit placer la limite sur le scan reçu.",
                ]),
                ("Ce que fait Let It Flow", [
                    "Let It Flow retire les résidus laissés sur le moignon, comme le sang, la salive ou un fragment de gencive. Il écarte la gencive qui recouvre la limite, met en évidence la limite sous-gingivale et la trace. Chaque cas arrive avec le scan d’origine intact, pour que le prothésiste voie ce que le scanner a vraiment enregistré avant de concevoir la couronne.",
                ]),
            ],
            "faq": [
                ("Pourquoi la limite sous-gingivale est-elle difficile à voir sur un scan intra-oral ?", "La gencive, le sang et la salive peuvent la recouvrir. Une revue systématique conclut que la justesse des scanners est significativement dégradée sur les limites sous-gingivales, et que les résultats acceptables viennent avec une bonne rétraction et un champ sec (Andrade Villalobos et al., 2025)."),
                ("À partir de quelle profondeur le scan perd-il en précision sur la limite ?", "Dans une étude de laboratoire sans fil de rétraction, deux scanners intra-oraux perdaient en précision au niveau de la limite au-delà de 0,5 mm sous la gencive (Son, Son et Lee, 2022)."),
                ("Let It Flow remplace-t-il la rétraction gingivale ?", "La rétraction reste une décision du dentiste au fauteuil. Let It Flow travaille sur le scan que reçoit le laboratoire. Il met en évidence et trace la limite sous-gingivale et fournit le scan d’origine, pour que le prothésiste juge ce qui a été enregistré."),
            ],
        },
    },
    {
        "id": "remakes", "published": PUBLISHED,
        "en": {
            "slug": "crown-remakes-margin",
            "title": "Why crowns are remade, and the part the margin plays | Let It Flow",
            "h1": "Why crowns are remade, and the part the margin plays",
            "description": "Remake rates and their causes in published studies, what labs are told about the margin, and where Let It Flow fits.",
            "about": ["Crown remake", "Marginal fit", "Dental laboratory", "Lab prescription"],
            "intro": [
                "Every remade crown sends the lab back to design, milling or printing and finishing. Published studies keep finding the margin among the first reasons.",
            ],
            "sections": [
                ("How often, and why", [
                    f"In a US practice-based research network, 205 dentists followed 3,750 single crowns. The remake rate was 3.8%, and the most common reasons for rejection were proximal misfit, marginal errors and esthetic failures ([McCracken et al., Journal of Prosthodontics, 2019]({D['mccracken2019']})). In a survey of 1,777 dentists in the same network, poor fit at the margin ranked first on average among the reasons crowns are remade ([McCracken et al., JADA, 2017]({D['mccracken2017']})).",
                    f"In a 2026 study, 37.5% of 1,518 remade crowns had been sent back for a poor fit at the margin, more than for any other reason ([Alkadi et al., Saudi Dental Journal, 2026]({D['alkadi']})).",
                    f"The impression plays its part. In the US network, 96.2% of 3,730 crowns were clinically acceptable, 99.5% of those made from digital scans, and a dual-cord technique went with fewer repeat impressions when the margin was subgingival ([Lawson et al., Journal of Prosthetic Dentistry, 2020]({D['lawson']})). These are associations observed in one network, not the result of a trial.",
                ]),
                ("What the lab is told about the margin", [
                    f"The prescription often says little about it. In India, 85 technicians reported that the preferred margin was filled in on only 25% to 50% of work authorizations ([Shetty et al., Journal of Indian Prosthodontic Society, 2020]({D['shetty']})). In Riyadh, a survey of 66 labs found a lack of communication about marginal design ([Tulbah et al., Saudi Dental Journal, 2017]({D['tulbah']})).",
                ]),
                ("What Let It Flow does", [
                    "Let It Flow starts with the margin. When the technician opens the case in exocad, the subgingival margin is already highlighted and traced to the lab’s settings, and the original scan is there to compare. Any effect on remake rates will be measured with our partner labs before a figure is published.",
                ]),
            ],
            "faq": [
                ("What share of crowns are remade?", "In a US practice-based network, 3.8% of 3,750 single crowns were remade (McCracken et al., 2019)."),
                ("What is the most common reason for remaking a crown?", "Poor fit at the margin comes first in several studies. In 2026, 37.5% of 1,518 remade crowns had been sent back for a poor fit at the margin (Alkadi et al., 2026), and 1,777 US dentists ranked it first on average (McCracken et al., 2017)."),
                ("Does Let It Flow reduce remakes?", "Let It Flow highlights and traces the subgingival margin on every case and supplies the original scan for checking. Its effect on remakes has not been measured yet. It will be measured with partner labs before any figure is published."),
            ],
        },
        "fr": {
            "slug": "couronnes-refaites-limite",
            "title": "Pourquoi des couronnes sont refaites, et le rôle de la limite | Let It Flow",
            "h1": "Pourquoi des couronnes sont refaites, et le rôle de la limite",
            "description": "Les taux de couronnes refaites et leurs causes dans les études publiées, ce que le laboratoire apprend de la limite, et la place de Let It Flow.",
            "about": ["Couronne refaite", "Adaptation marginale", "Laboratoire de prothèse dentaire", "Fiche de liaison"],
            "intro": [
                "Chaque couronne refaite renvoie le laboratoire à la conception, à l’usinage ou à l’impression, puis à la finition. Les études publiées retrouvent la limite parmi les toutes premières causes.",
            ],
            "sections": [
                ("À quelle fréquence, et pourquoi", [
                    f"Dans un réseau de recherche de cabinets américains, 205 dentistes ont suivi 3 750 couronnes unitaires. Le taux de couronnes refaites était de 3,8 %, et les motifs de refus les plus fréquents étaient un défaut d’adaptation proximale, des erreurs de limite et des échecs esthétiques ([McCracken et al., Journal of Prosthodontics, 2019]({D['mccracken2019']})). Dans une enquête auprès de 1 777 dentistes du même réseau, le défaut d’adaptation à la limite arrivait en moyenne en tête des raisons de refaire une couronne ([McCracken et al., JADA, 2017]({D['mccracken2017']})).",
                    f"Dans une étude de 2026, 37,5 % des 1 518 couronnes refaites avaient été renvoyées pour un défaut d’adaptation à la limite, plus que pour toute autre raison ([Alkadi et al., Saudi Dental Journal, 2026]({D['alkadi']})).",
                    f"L’empreinte joue son rôle. Dans le réseau américain, 96,2 % des 3 730 couronnes étaient cliniquement acceptables, 99,5 % de celles faites à partir de scans, et la technique du double fil allait avec moins d’empreintes à refaire quand la limite était sous-gingivale ([Lawson et al., Journal of Prosthetic Dentistry, 2020]({D['lawson']})). Ce sont des associations observées dans un réseau, pas le résultat d’un essai.",
                ]),
                ("Ce que le laboratoire apprend de la limite", [
                    f"La fiche de liaison en dit souvent peu. En Inde, 85 prothésistes indiquaient que la limite souhaitée n’était renseignée que sur 25 % à 50 % des prescriptions ([Shetty et al., Journal of Indian Prosthodontic Society, 2020]({D['shetty']})). À Riyad, une enquête auprès de 66 laboratoires relevait un manque de communication sur le dessin de la limite ([Tulbah et al., Saudi Dental Journal, 2017]({D['tulbah']})).",
                ]),
                ("Ce que fait Let It Flow", [
                    "Let It Flow commence par la limite. Quand le prothésiste ouvre le cas dans exocad, la limite sous-gingivale est déjà mise en évidence et tracée selon les réglages du laboratoire, et le scan d’origine est là pour comparer. L’effet sur le nombre de couronnes refaites sera mesuré avec nos laboratoires partenaires avant qu’un chiffre soit publié.",
                ]),
            ],
            "faq": [
                ("Quelle part des couronnes est refaite ?", "Dans un réseau de cabinets américains, 3,8 % de 3 750 couronnes unitaires ont été refaites (McCracken et al., 2019)."),
                ("Quelle est la cause la plus fréquente d’une couronne refaite ?", "Le défaut d’adaptation à la limite arrive en tête dans plusieurs études. En 2026, 37,5 % de 1 518 couronnes refaites avaient été renvoyées pour un défaut d’adaptation à la limite (Alkadi et al., 2026), et 1 777 dentistes américains le classaient en moyenne en premier (McCracken et al., 2017)."),
                ("Let It Flow réduit-il le nombre de couronnes refaites ?", "Let It Flow met en évidence et trace la limite sous-gingivale sur chaque cas et fournit le scan d’origine pour vérifier. Son effet sur les couronnes refaites n’a pas encore été mesuré. Il le sera avec des laboratoires partenaires avant qu’un chiffre soit publié."),
            ],
        },
    },
    {
        "id": "dies", "published": PUBLISHED,
        "en": {
            "slug": "removable-die-undercuts",
            "title": "Removable dies and undercuts on models from intraoral scans | Let It Flow",
            "h1": "Removable dies and undercuts on models from intraoral scans",
            "description": "What studies show about printed models with removable dies, die trimming and the digital filling of undercuts, and how Let It Flow cuts the die for exocad.",
            "about": ["Removable die", "Undercut", "3D printed dental model", "Die trimming"],
            "intro": [
                "Once the margin is traced, the scan becomes a model. The lab cuts a removable die, trims it under the margin and fills the undercuts before the crown is designed. Each of these steps has been measured.",
            ],
            "sections": [
                ("Printed models and removable dies", [
                    f"A systematic review of 28 studies found that the accuracy of 3D printed full-arch models ranged from under 100 µm to over 500 µm, with layer thickness, base design, post-processing and storage all playing a part ([Etemad-Shahidi et al., Journal of Clinical Medicine, 2020]({D['etemad']})). A second review of six studies concluded that printed models can serve as working models if specific printing parameters are followed, and that the field still lacks a standard ([Khaw et al., Journal of the Mechanical Behavior of Biomedical Materials, 2023]({D['khaw']})).",
                    f"The die itself moves. On 80 printed dies from two milling centers, the mean displacement after 10 repositioning cycles was 78 µm at one center and 526 µm at the other ([Schwindling et al., Journal of Dentistry, 2025]({D['schwindling']})).",
                ]),
                ("Trimming under the margin", [
                    f"Stereolithography dies trimmed under the margin were more concave than the teeth they copied and did not reproduce the subgingival contour of natural incisors and molars ([Agrawal et al., Journal of Prosthetic Dentistry, 2017]({D['agrawal']})). The trimmed die is the shape on which the technician reads the margin, so its form counts.",
                ]),
                ("Filling the undercuts", [
                    f"When undercuts on reverse-tapered preparations were filled digitally before design, the marginal fit of zirconia crowns stayed between 42.1 and 58.2 µm, within clinically accepted values ([Carbajal Mejia et al., Journal of Prosthodontics, 2019]({D['carbajal']})).",
                ]),
                ("What Let It Flow does", [
                    "Let It Flow reads the settings of your exocad projects and learns how your lab prepares its dies. For every case it traces the subgingival margin and the insertion axis, cuts the removable die the way your lab cuts its own, ready to print, fills the undercuts and then adds the cement gap. The case opens in exocad for checking.",
                ]),
            ],
            "faq": [
                ("How accurate are 3D printed dental models?", "It depends on the printer and the process. A systematic review of 28 studies found accuracies from under 100 µm to over 500 µm (Etemad-Shahidi et al., 2020)."),
                ("Do removable dies go back to the same place on printed models?", "Not always. After 10 repositioning cycles, mean die displacement was 78 µm on models from one milling center and 526 µm on models from another (Schwindling et al., 2025)."),
                ("Does Let It Flow fill the undercuts?", "Yes. After tracing the margin and the insertion axis, Let It Flow fills the undercuts and then adds the cement gap, to the lab’s settings."),
            ],
        },
        "fr": {
            "slug": "moignon-amovible-contre-depouilles",
            "title": "Moignons amovibles et contre-dépouilles sur modèles issus de scans intra-oraux | Let It Flow",
            "h1": "Moignons amovibles et contre-dépouilles sur modèles issus de scans intra-oraux",
            "description": "Ce que montrent les études sur les modèles imprimés à moignons amovibles, la découpe sous la limite et le comblement numérique des contre-dépouilles, et comment Let It Flow découpe le moignon pour exocad.",
            "about": ["Moignon amovible", "Contre-dépouille", "Modèle dentaire imprimé en 3D", "Détourage du moignon"],
            "intro": [
                "Une fois la limite tracée, le scan devient un modèle. Le laboratoire découpe un moignon amovible, le détoure sous la limite et comble les contre-dépouilles avant de concevoir la couronne. Chacune de ces étapes a été mesurée.",
            ],
            "sections": [
                ("Modèles imprimés et moignons amovibles", [
                    f"Une revue systématique de 28 études montre que la précision des modèles d’arcade imprimés en 3D allait de moins de 100 µm à plus de 500 µm, l’épaisseur de couche, le dessin du socle, le post-traitement et le stockage jouant tous un rôle ([Etemad-Shahidi et al., Journal of Clinical Medicine, 2020]({D['etemad']})). Une deuxième revue de six études conclut que les modèles imprimés peuvent servir de modèles de travail si des paramètres d’impression précis sont respectés, et que le domaine manque encore d’un standard ([Khaw et al., Journal of the Mechanical Behavior of Biomedical Materials, 2023]({D['khaw']})).",
                    f"Le moignon lui-même bouge. Sur 80 moignons imprimés par deux centres d’usinage, le déplacement moyen après 10 cycles de repositionnement était de 78 µm dans un centre et de 526 µm dans l’autre ([Schwindling et al., Journal of Dentistry, 2025]({D['schwindling']})).",
                ]),
                ("Le détourage sous la limite", [
                    f"Des moignons en stéréolithographie détourés sous la limite étaient plus concaves que les dents copiées et ne reproduisaient pas le contour sous-gingival des incisives et molaires naturelles ([Agrawal et al., Journal of Prosthetic Dentistry, 2017]({D['agrawal']})). C’est sur le moignon détouré que le prothésiste lit la limite, et sa forme compte.",
                ]),
                ("Le comblement des contre-dépouilles", [
                    f"Quand les contre-dépouilles de préparations à dépouille inversée étaient comblées numériquement avant la conception, l’adaptation marginale de couronnes en zircone restait entre 42,1 et 58,2 µm, dans les valeurs cliniquement acceptées ([Carbajal Mejia et al., Journal of Prosthodontics, 2019]({D['carbajal']})).",
                ]),
                ("Ce que fait Let It Flow", [
                    "Let It Flow lit les réglages de vos projets exocad et apprend comment votre laboratoire prépare ses moignons. Pour chaque cas, il trace la limite sous-gingivale et l’axe d’insertion, découpe le moignon amovible comme votre laboratoire le fait, prêt à imprimer, comble les contre-dépouilles puis ajoute l’espace ciment. Le cas s’ouvre dans exocad pour vérification.",
                ]),
            ],
            "faq": [
                ("Quelle est la précision des modèles dentaires imprimés en 3D ?", "Elle dépend de l’imprimante et du procédé. Une revue systématique de 28 études a trouvé des précisions allant de moins de 100 µm à plus de 500 µm (Etemad-Shahidi et al., 2020)."),
                ("Les moignons amovibles reviennent-ils à la même place sur un modèle imprimé ?", "Pas toujours. Après 10 cycles de repositionnement, le déplacement moyen était de 78 µm sur les modèles d’un centre d’usinage et de 526 µm sur ceux d’un autre (Schwindling et al., 2025)."),
                ("Let It Flow comble-t-il les contre-dépouilles ?", "Oui. Après avoir tracé la limite et l’axe d’insertion, Let It Flow comble les contre-dépouilles puis ajoute l’espace ciment, selon les réglages du laboratoire."),
            ],
        },
    },
    {
        "id": "cement-gap", "published": PUBLISHED,
        "en": {
            "slug": "die-spacer-cement-gap",
            "title": "Die spacer and cement gap in CAD/CAM crowns: what studies show | Let It Flow",
            "h1": "Die spacer and cement gap in CAD/CAM crowns",
            "description": "What published studies say about the cement space setting and crown fit, reference values for the marginal gap, and how Let It Flow applies your lab’s settings.",
            "about": ["Die spacer", "Cement gap", "Marginal gap", "CAD/CAM crown"],
            "intro": [
                "The cement gap, set in CAD software as the die spacer or cement space, leaves room for the cement between the die and the crown. Too small, and the crown may not seat down to the margin. Too large, and it may sit loose. The studies below show where the numbers fall.",
            ],
            "sections": [
                ("Reference values for the marginal gap", [
                    f"An umbrella review of 17 systematic reviews found a mean marginal gap of 79.4 µm before cementation, with no significant difference between CAD/CAM and conventional crowns, and gives 120 µm as the contemporary acceptable limit in vitro ([Dudley and Farook, Journal of Prosthetic Dentistry, 2026]({D['dudley2026']})). In their earlier systematic review of 92 articles, zirconia crowns averaged 69.4 µm and lithium disilicate crowns 92.2 µm ([Dudley and Farook, Journal of Prosthetic Dentistry, 2025]({D['dudley2025']})).",
                ]),
                ("What the setting changes", [
                    f"On 30 premolar crowns, a 70 µm cement space gave a significantly larger marginal discrepancy than 90 or 110 µm, with no effect on retention ([Hassan and Goo, Dental Materials Journal, 2021]({D['hassan']})). On endocrowns, a 30 µm setting gave the largest marginal discrepancy, from 144.68 to 174.36 µm, and the best value depended on the material ([Zheng et al., BMC Oral Health, 2022]({D['zheng']})).",
                    f"On complete-arch frameworks designed on Medit i700 and Emerald S scans, a 20 µm marginal and 90 µm internal spacing could compensate for scan errors up to several hundred micrometres, while 140 µm internal spacing was counterproductive ([Vag et al., Journal of Dentistry, 2024]({D['vag2024']})).",
                    "None of these studies recommends one value for every case. Very small settings gave the worst margins, and the right setting depended on the material and the restoration.",
                ]),
                ("What Let It Flow does", [
                    "Each lab already has its own spacer values. Let It Flow reads them from the lab’s exocad projects, practice by practice. After the subgingival margin is traced and the undercuts are filled, it adds the cement gap with those values, and the case opens in exocad where every setting can be checked.",
                ]),
            ],
            "faq": [
                ("What cement space should I use for a CAD/CAM crown?", "Studies do not agree on one value. On premolar crowns, 90 and 110 µm gave a smaller marginal discrepancy than 70 µm (Hassan and Goo, 2021), and a 30 µm setting gave the largest gaps on endocrowns (Zheng et al., 2022)."),
                ("What marginal gap is acceptable for a crown?", "An umbrella review gives 120 µm as the contemporary acceptable limit in vitro, with a mean of 79.4 µm across 17 systematic reviews (Dudley and Farook, 2026)."),
                ("Which spacer values does Let It Flow use?", "The lab’s own. Let It Flow reads them from the lab’s exocad projects, practice by practice, and applies them to every case."),
            ],
        },
        "fr": {
            "slug": "espace-ciment-die-spacer",
            "title": "Espace ciment (die spacer) des couronnes CFAO : ce que montrent les études | Let It Flow",
            "h1": "L’espace ciment des couronnes en CFAO",
            "description": "Ce que disent les études publiées sur le réglage de l’espace ciment et l’adaptation de la couronne, les valeurs de référence du hiatus marginal, et comment Let It Flow applique les réglages de votre laboratoire.",
            "about": ["Espace ciment", "Die spacer", "Hiatus marginal", "Couronne CFAO"],
            "intro": [
                "L’espace ciment, réglé dans le logiciel de CAO comme die spacer ou espace pour le ciment, laisse la place du ciment entre le moignon et la couronne. Trop faible, la couronne risque de ne pas descendre jusqu’à la limite. Trop large, elle risque de flotter. Les études ci-dessous montrent où tombent les chiffres.",
            ],
            "sections": [
                ("Les valeurs de référence du hiatus marginal", [
                    f"Une revue de 17 revues systématiques trouve un hiatus marginal moyen de 79,4 µm avant scellement, sans différence significative entre couronnes CFAO et conventionnelles, et retient 120 µm comme limite acceptable actuelle in vitro ([Dudley et Farook, Journal of Prosthetic Dentistry, 2026]({D['dudley2026']})). Dans leur revue systématique précédente de 92 articles, les couronnes en zircone avaient en moyenne 69,4 µm et celles en disilicate de lithium 92,2 µm ([Dudley et Farook, Journal of Prosthetic Dentistry, 2025]({D['dudley2025']})).",
                ]),
                ("Ce que change le réglage", [
                    f"Sur 30 couronnes de prémolaires, un espace ciment de 70 µm donnait un écart marginal significativement plus grand que 90 ou 110 µm, sans effet sur la rétention ([Hassan et Goo, Dental Materials Journal, 2021]({D['hassan']})). Sur des endocouronnes, un réglage de 30 µm donnait le plus grand écart marginal, de 144,68 à 174,36 µm, et la meilleure valeur dépendait du matériau ([Zheng et al., BMC Oral Health, 2022]({D['zheng']})).",
                    f"Sur des armatures d’arcade complète conçues à partir de scans Medit i700 et Emerald S, un espacement de 20 µm à la limite et de 90 µm à l’intérieur compensait des erreurs de scan jusqu’à plusieurs centaines de micromètres, alors que 140 µm à l’intérieur devenait contre-productif ([Vag et al., Journal of Dentistry, 2024]({D['vag2024']})).",
                    "Aucune de ces études ne recommande une valeur unique pour tous les cas. Les réglages très faibles donnaient les moins bonnes limites, et le bon réglage dépendait du matériau et de la restauration.",
                ]),
                ("Ce que fait Let It Flow", [
                    "Chaque laboratoire a déjà ses propres valeurs d’espace ciment. Let It Flow les lit dans les projets exocad du laboratoire, cabinet par cabinet. Une fois la limite sous-gingivale tracée et les contre-dépouilles comblées, il ajoute l’espace ciment avec ces valeurs, et le cas s’ouvre dans exocad où chaque réglage peut être vérifié.",
                ]),
            ],
            "faq": [
                ("Quel espace ciment choisir pour une couronne CFAO ?", "Les études ne s’accordent pas sur une valeur. Sur des couronnes de prémolaires, 90 et 110 µm donnaient un écart marginal plus faible que 70 µm (Hassan et Goo, 2021), et un réglage de 30 µm donnait les plus grands écarts sur des endocouronnes (Zheng et al., 2022)."),
                ("Quel hiatus marginal est acceptable pour une couronne ?", "Une revue de revues retient 120 µm comme limite acceptable actuelle in vitro, avec une moyenne de 79,4 µm sur 17 revues systématiques (Dudley et Farook, 2026)."),
                ("Quelles valeurs d’espace ciment Let It Flow utilise-t-il ?", "Celles du laboratoire. Let It Flow les lit dans ses projets exocad, cabinet par cabinet, et les applique à chaque cas."),
            ],
        },
    },
    {
        "id": "scanners", "published": PUBLISHED,
        "en": {
            "slug": "medit-alliedstar-scans-exocad",
            "title": "Medit and Alliedstar scans for exocad: what accuracy studies say | Let It Flow",
            "h1": "Medit and Alliedstar scans for exocad: what the accuracy studies say",
            "description": "Published accuracy figures for Medit and Alliedstar intraoral scanners, what open workflows into exocad show, and how Let It Flow prepares these scans.",
            "about": ["Medit intraoral scanner", "Alliedstar intraoral scanner", "exocad DentalCAD", "Scan accuracy"],
            "intro": [
                "Let It Flow works with scans from Medit and Alliedstar intraoral scanners, and each case opens in exocad DentalCAD. Here is what published studies say about these scanners and about open workflows into exocad.",
            ],
            "sections": [
                ("Medit", [
                    f"Results on the Medit i700 differ from one study to the next. In a laboratory study of eight scanners it recorded the highest trueness ([Falih and Majeed, European Journal of Dentistry, 2023]({D['falih']})). On a printed full-arch model it averaged a deviation of 114 µm, close to Emerald S at 117 µm and below Primescan at 127 µm ([Ciocan et al., Diagnostics, 2024]({D['ciocan']})). In a clinical study on 30 patients, it was one of the two wireless scanners with the greatest full-arch deviations ([Schlenz et al., Journal of Dentistry, 2025]({D['schlenz']})). On cadaver jaws it was more precise than Primescan and Emerald S on mandibular teeth, and less true than Emerald S and iTero Element 5D ([Vag et al., Journal of Dentistry, 2023]({D['vag2023']})).",
                    f"For the older Medit i500, trueness did not differ significantly from the other scanners tested on inlay, onlay and three-unit bridge preparations ([Park et al., American Journal of Dentistry, 2025]({D['park2025']})).",
                ]),
                ("Alliedstar", [
                    f"Published data on Alliedstar is still scarce. With the Alliedstar AS100, full-arch deviations ranged from 0.13 mm on crowded teeth to 0.16 mm on spaced teeth, and operator experience had a limited influence ([Chen et al., BMC Oral Health, 2026]({D['chen']})).",
                ]),
                ("Open workflows into exocad", [
                    f"A scan from one brand designed in exocad can fit as well as a closed system. Lithium silicate crowns from Trios 4 scans designed in exocad had a marginal gap of 28.94 µm, against 28.09 µm for Primescan with CEREC, a difference that was not significant ([Shely et al., Journal of Functional Biomaterials, 2024]({D['shely']})). We found no published study of Medit or Alliedstar scans designed in exocad.",
                ]),
                ("What Let It Flow does", [
                    "Let It Flow cleans the Medit or Alliedstar scan, highlights and traces the subgingival margin, cuts the removable die and opens the case in exocad, next to the untouched original scan.",
                ]),
            ],
            "faq": [
                ("Is the Medit i700 accurate enough for crowns?", "Studies differ. It recorded the highest trueness of eight scanners in one laboratory study (Falih and Majeed, 2023), and among the greatest full-arch deviations in a clinical study on 30 patients (Schlenz et al., 2025)."),
                ("Can Medit and Alliedstar scans be used with exocad?", "Let It Flow takes scans from Medit and Alliedstar scanners and opens each case in exocad DentalCAD for checking. For open workflows in general, crowns from Trios 4 scans designed in exocad fitted as well as a closed Primescan and CEREC workflow (Shely et al., 2024)."),
                ("How accurate are Alliedstar scanners?", "One published study, on the Alliedstar AS100, found full-arch deviations of 0.13 to 0.16 mm depending on tooth alignment (Chen et al., 2026)."),
            ],
        },
        "fr": {
            "slug": "scans-medit-alliedstar-exocad",
            "title": "Scans Medit et Alliedstar pour exocad : ce que disent les études de précision | Let It Flow",
            "h1": "Scans Medit et Alliedstar pour exocad : ce que disent les études de précision",
            "description": "Les chiffres de précision publiés pour les scanners intra-oraux Medit et Alliedstar, ce que montrent les flux ouverts vers exocad, et comment Let It Flow prépare ces scans.",
            "about": ["Scanner intra-oral Medit", "Scanner intra-oral Alliedstar", "exocad DentalCAD", "Précision des empreintes optiques"],
            "intro": [
                "Let It Flow travaille avec les scans des scanners intra-oraux Medit et Alliedstar, et chaque cas s’ouvre dans exocad DentalCAD. Voici ce que disent les études publiées sur ces scanners et sur les flux ouverts vers exocad.",
            ],
            "sections": [
                ("Medit", [
                    f"Les résultats du Medit i700 varient d’une étude à l’autre. Dans une étude de laboratoire sur huit scanners, il obtenait la meilleure justesse ([Falih et Majeed, European Journal of Dentistry, 2023]({D['falih']})). Sur un modèle d’arcade imprimé, il avait un écart moyen de 114 µm, proche de l’Emerald S à 117 µm et sous le Primescan à 127 µm ([Ciocan et al., Diagnostics, 2024]({D['ciocan']})). Dans une étude clinique sur 30 patients, il faisait partie des deux scanners sans fil aux plus grands écarts sur l’arcade complète ([Schlenz et al., Journal of Dentistry, 2025]({D['schlenz']})). Sur des mâchoires de cadavre, il était plus fidèle que le Primescan et l’Emerald S sur les dents mandibulaires, et moins juste que l’Emerald S et l’iTero Element 5D ([Vag et al., Journal of Dentistry, 2023]({D['vag2023']})).",
                    f"Pour l’ancien Medit i500, la justesse ne différait pas significativement des autres scanners testés sur des préparations d’inlay, d’onlay et de bridge de trois éléments ([Park et al., American Journal of Dentistry, 2025]({D['park2025']})).",
                ]),
                ("Alliedstar", [
                    f"Les données publiées sur Alliedstar restent rares. Avec l’Alliedstar AS100, les écarts sur l’arcade complète allaient de 0,13 mm sur des dents encombrées à 0,16 mm sur des dents espacées, et l’expérience de l’opérateur avait une influence limitée ([Chen et al., BMC Oral Health, 2026]({D['chen']})).",
                ]),
                ("Les flux ouverts vers exocad", [
                    f"Un scan d’une marque conçu dans exocad peut s’adapter aussi bien qu’un système fermé. Des couronnes en silicate de lithium issues de scans Trios 4 et conçues dans exocad avaient un hiatus marginal de 28,94 µm, contre 28,09 µm avec Primescan et CEREC, une différence non significative ([Shely et al., Journal of Functional Biomaterials, 2024]({D['shely']})). Nous n’avons trouvé aucune étude publiée sur des scans Medit ou Alliedstar conçus dans exocad.",
                ]),
                ("Ce que fait Let It Flow", [
                    "Let It Flow nettoie le scan Medit ou Alliedstar, met en évidence et trace la limite sous-gingivale, découpe le moignon amovible et ouvre le cas dans exocad, à côté du scan d’origine intact.",
                ]),
            ],
            "faq": [
                ("Le Medit i700 est-il assez précis pour des couronnes ?", "Les études divergent. Il obtenait la meilleure justesse sur huit scanners dans une étude de laboratoire (Falih et Majeed, 2023), et faisait partie des plus grands écarts sur l’arcade complète dans une étude clinique sur 30 patients (Schlenz et al., 2025)."),
                ("Peut-on utiliser des scans Medit et Alliedstar avec exocad ?", "Let It Flow prend les scans des scanners Medit et Alliedstar et ouvre chaque cas dans exocad DentalCAD pour vérification. Pour les flux ouverts en général, des couronnes issues de scans Trios 4 et conçues dans exocad s’adaptaient aussi bien qu’avec le flux fermé Primescan et CEREC (Shely et al., 2024)."),
                ("Quelle est la précision des scanners Alliedstar ?", "Une étude publiée, sur l’Alliedstar AS100, trouve des écarts de 0,13 à 0,16 mm sur l’arcade complète selon l’alignement des dents (Chen et al., 2026)."),
            ],
        },
    },
]
