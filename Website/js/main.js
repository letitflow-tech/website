/* ════════════════════════════════════════════════════
   Let It Flow Dental Tech — main.js
   i18n · hero chart (one wipe, one ripple, one parallax) · compare slider ·
   countdown · booking widget · cookie consent
   Texts live in tools/i18n_strings.py and tools/i18n_more.py (run tools/build_site.py)
   ════════════════════════════════════════════════════ */
'use strict';

const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ── TRANSLATIONS ──────────────────────────────────── */
const i18n = {
  "en": {
    "skip": "Skip to content",
    "nav-demo": "The proof",
    "nav-how": "How it works",
    "nav-faq": "FAQ",
    "nav-cta-text": "Book a demo",
    "nav-cta-short": "Demo",
    "hero-title": "Clean margins. Zero clicks.",
    "hero-sub": "Your scans arrive ready for crown design: the excess cut away and the gum cleared from every finish line, automatically. Nothing to click, nothing to learn.",
    "hero-cta": "Book a demo",
    "hero-cta2": "See the proof",
    "hero-beta": "Private beta opens on June 15, 2027.",
    "hero-chart-note": "Reading the small print? You’d spot a bad margin too.",
    "proof-title": "Every case, someone clears the margins by hand.",
    "proof-text": "Real lab cases. Left of the line, the raw intraoral scan; right of it, the model the lab cleaned from it, in exactly the same position. Red is what the technician cut away: the redder, the farther it lay from the final surface. The pale ring around each preparation is gum cleared off the finish line.",
    "badge-before": "Raw, as scanned",
    "badge-after": "Cleaned by the lab",
    "cases-label": "Choose a case",
    "case-1": "Upper, 14 to 24",
    "case-2": "Upper, 13 to 23",
    "case-3": "Lower, 34 to 46",
    "compare-label": "Compare the raw scan with the model cleaned by the lab",
    "legend-kept": "Kept",
    "legend-cut": "Cut away, from 0.05 mm to 1 mm and more off the final surface",
    "proof-quip": "Drag the line. The scan doesn’t bite.",
    "gain1-title": "Soft tissue removed",
    "gain1-text": "Cheek, tongue and gingival excess captured around the arch is cut away.",
    "gain2-title": "Cervical margin revealed",
    "gain2-text": "The finish line of each preparation stands out, ready to trace in your CAD.",
    "gain3-title": "Undercuts filled",
    "gain3-text": "Undercuts around each preparation are blocked out, so the model is ready for design.",
    "proof-stat": "Let It Flow is built to do this before the case reaches you.",
    "study-title": "Crowns come back at the margin.",
    "study1-num": "29.5%",
    "study1-text": "of 2,612 remakes were sent back for margin fit, the most common reason, across seven labs and 40,344 restorations. For crowns alone: 37.5%.",
    "study2-num": "55%",
    "study2-text": "of the errors found on 1,157 impressions received by four labs sat at the finish line. The most frequent single error: tissue over the finish line.",
    "study3-num": "0.5 mm",
    "study3-text": "Deeper than this under the gum and without a retraction cord, two intraoral scanners missed the margin region by more than 100 µm. With a cord, both stayed under 100 µm.",
    "study3-kind": "laboratory study",
    "study-note": "In a survey of 1,777 US dentists, marginal misfit and open margins had the best mean rank among reasons for crown remakes (McCracken et al., <a href=\"https://doi.org/10.1016/j.adaj.2017.06.015\" target=\"_blank\" rel=\"noopener\">JADA, 2017</a>).",
    "hiw-title": "Zero clicks between the scan and the design.",
    "hiw-zero": "clicks on your side. We counted twice.",
    "hiw-s1": "The dentist scans as usual, with Medit or Alliedstar.",
    "hiw-s1-t": "Scan",
    "hiw-s2": "Let It Flow cleans the case: excess cut away, gum cleared from every finish line.",
    "hiw-s2-t": "Clean",
    "hiw-s3": "The case arrives in your lab, ready for crown design.",
    "hiw-s3-t": "Design",
    "team-title": "Built by a dentist and an AI engineer",
    "team-sub": "Clinical experience in dentistry guides what we automate; in-house research in 3D computer vision and geometric deep learning makes it work.",
    "team-radu": "Dentist since 1994 · President",
    "team-tudor": "3D computer vision engineer · R&D lead",
    "partners-label": "Supported by",
    "faq-title": "Questions from labs and dentists",
    "faq-q1": "What does Let It Flow do?",
    "faq-a1": "Let It Flow cleans digital dental impressions automatically. It removes noise and soft-tissue artefacts and reveals the cervical margin, so the technician gets a model ready for crown design.",
    "faq-q2": "Which scanners and software does it work with?",
    "faq-a2": "We connect to the cloud platforms of several major intraoral scanner brands. The cleaned model opens in your usual dental CAD software.",
    "faq-q3": "Who is it for?",
    "faq-a3": "Dental laboratories first, and dentists who design restorations in their practice. Orthodontic analysis is on our roadmap.",
    "faq-q4": "When is it available, and how much does it cost?",
    "faq-a4": "The beta opens on June 15, 2027. Each product will be sold as a monthly or yearly subscription, with a 14-day free trial on your own scans. Book a demo to join the first testers.",
    "beta-title": "Private beta, June 2027.",
    "beta-text": "Take your lab to the next level with automation. Sign in with your scanner account: no export, no upload, no clicks.",
    "cd-label": "Available in",
    "cd-unit-days": "Days",
    "cd-unit-hours": "Hours",
    "cd-unit-mins": "Min",
    "cd-tagline": "Beta launch — <strong>June 15, 2027</strong>",
    "booking-title": "Book a demo",
    "booking-confirm": "✓ Email confirmation",
    "bform-lbl-name": "Your name",
    "bform-lbl-email": "Email",
    "bform-submit": "Book on Calendly →",
    "slots-pick": "Select a date first",
    "footer-tagline": "AI preprocessing of intraoral scans for dental labs and clinics.",
    "footer-col1-title": "Product",
    "footer-col2-title": "Contact",
    "footer-col3-title": "Find us",
    "footer-how": "How it works",
    "footer-before-after": "The proof",
    "footer-demo": "Book a demo",
    "footer-faq": "FAQ",
    "footer-api": "API access",
    "footer-map-cta": "Open in Google Maps →",
    "footer-copy": "© 2026 Let It Flow Dental Tech SAS. All rights reserved.",
    "footer-privacy": "Privacy Policy",
    "footer-legal": "Legal Notice",
    "footer-cookies": "Cookie settings",
    "footer-quip": "No dies were harmed in the making of this page.",
    "dock-collab": "Collaborate",
    "dock-login": "Log in",
    "dock-close": "Close",
    "collab-title": "Become a development partner lab",
    "collab-text": "Try Let It Flow on your own cases before the launch and help us shape it. We are looking for a few labs that work with Medit or Alliedstar.",
    "collab-cta": "Contact us",
    "login-title": "Log in with your scanner account",
    "login-note": "Medit Link opens on Medit’s site. For Alliedstar, write to us.",
    "consent-title": "Analytics cookies",
    "consent-text": "We would like to measure how visitors use this site with ContentSquare. Nothing is loaded unless you accept.",
    "consent-more": "Learn more",
    "consent-no": "Refuse",
    "consent-yes": "Accept"
  },
  "fr": {
    "skip": "Aller au contenu",
    "nav-demo": "La preuve",
    "nav-how": "Comment ça marche",
    "nav-faq": "FAQ",
    "nav-cta-text": "Réserver une démo",
    "nav-cta-short": "Démo",
    "hero-title": "Des limites nettes. Zéro clic.",
    "hero-sub": "Vos scans arrivent prêts pour la conception de la couronne : les excès retirés et la gencive dégagée de chaque limite, automatiquement. Rien à cliquer, rien à apprendre.",
    "hero-cta": "Réserver une démo",
    "hero-cta2": "Voir la preuve",
    "hero-beta": "La bêta privée ouvre le 15 juin 2027.",
    "hero-chart-note": "Vous lisez les petits caractères ? Une mauvaise limite ne vous échapperait pas non plus.",
    "proof-title": "À chaque cas, quelqu’un dégage les limites à la main.",
    "proof-text": "De vrais cas de laboratoire. À gauche du trait, le scan intra-oral brut ; à droite, le modèle que le labo en a tiré en le nettoyant, exactement dans la même position. En rouge, ce que le prothésiste a retiré : plus c’est rouge, plus c’était loin de la surface finale. L’anneau clair autour de chaque préparation, c’est la gencive dégagée de la limite.",
    "badge-before": "Brut, tel que scanné",
    "badge-after": "Nettoyé par le labo",
    "cases-label": "Choisir un cas",
    "case-1": "Maxillaire, 14 à 24",
    "case-2": "Maxillaire, 13 à 23",
    "case-3": "Mandibule, 34 à 46",
    "compare-label": "Comparer le scan brut et le modèle nettoyé par le labo",
    "legend-kept": "Conservé",
    "legend-cut": "Retiré, de 0,05 mm à plus de 1 mm de la surface finale",
    "proof-quip": "Faites glisser le trait. Le scan ne mord pas.",
    "gain1-title": "Tissus mous supprimés",
    "gain1-text": "Les excès de joue, de langue et de gencive capturés autour de l'arcade sont retirés.",
    "gain2-title": "Limite cervicale révélée",
    "gain2-text": "La limite de chaque préparation ressort, prête à être tracée dans votre CAO.",
    "gain3-title": "Contre-dépouilles comblées",
    "gain3-text": "Les contre-dépouilles autour de chaque préparation sont comblées : le modèle est prêt pour la conception.",
    "proof-stat": "Let It Flow est conçu pour faire ce travail avant que le cas n’arrive chez vous.",
    "study-title": "Les couronnes reviennent à cause de la limite.",
    "study1-num": "29,5 %",
    "study1-text": "des 2 612 refabrications ont été renvoyées pour un défaut d’adaptation marginale, le motif le plus fréquent, sur sept laboratoires et 40 344 restaurations. Pour les seules couronnes : 37,5 %.",
    "study2-num": "55 %",
    "study2-text": "des erreurs relevées sur 1 157 empreintes reçues par quatre laboratoires se situaient à la limite. L’erreur isolée la plus fréquente : du tissu recouvrant la limite.",
    "study3-num": "0,5 mm",
    "study3-text": "Au-delà de cette profondeur sous la gencive et sans fil de rétraction, deux scanners intra-oraux ont manqué la zone de la limite de plus de 100 µm. Avec un fil, les deux sont restés sous 100 µm.",
    "study3-kind": "étude en laboratoire",
    "study-note": "Dans une enquête auprès de 1 777 dentistes américains, le défaut d’adaptation marginale et les limites ouvertes obtiennent le meilleur rang moyen parmi les motifs de refabrication des couronnes (McCracken et al., <a href=\"https://doi.org/10.1016/j.adaj.2017.06.015\" target=\"_blank\" rel=\"noopener\">JADA, 2017</a>).",
    "hiw-title": "Zéro clic entre le scan et la conception.",
    "hiw-zero": "clic de votre côté. On a compté deux fois.",
    "hiw-s1": "Le dentiste scanne comme d’habitude, avec Medit ou Alliedstar.",
    "hiw-s1-t": "Scan",
    "hiw-s2": "Let It Flow nettoie le cas : excès retirés, gencive dégagée de chaque limite.",
    "hiw-s2-t": "Nettoyage",
    "hiw-s3": "Le cas arrive dans votre laboratoire, prêt pour la conception de la couronne.",
    "hiw-s3-t": "Conception",
    "team-title": "Conçu par un chirurgien-dentiste et un ingénieur en IA",
    "team-sub": "L'expérience clinique en dentisterie guide ce que nous automatisons ; notre recherche en vision par ordinateur 3D et en apprentissage profond géométrique le rend possible.",
    "team-radu": "Chirurgien-dentiste depuis 1994 · Président",
    "team-tudor": "Ingénieur en vision par ordinateur 3D · Responsable R&D",
    "partners-label": "Avec le soutien de",
    "faq-title": "Les questions des laboratoires et des dentistes",
    "faq-q1": "Que fait Let It Flow ?",
    "faq-a1": "Let It Flow nettoie automatiquement les empreintes dentaires numériques. Il supprime le bruit et les artefacts de tissus mous et fait ressortir la limite cervicale, pour fournir au prothésiste un modèle prêt pour la conception de la couronne.",
    "faq-q2": "Avec quels scanners et logiciels fonctionne-t-il ?",
    "faq-a2": "Nous nous connectons aux plateformes cloud de plusieurs grandes marques de scanners intra-oraux. Le modèle nettoyé s'ouvre dans votre logiciel de CAO dentaire habituel.",
    "faq-q3": "À qui s'adresse-t-il ?",
    "faq-a3": "D'abord aux laboratoires de prothèse, et aux chirurgiens-dentistes qui conçoivent leurs prothèses au cabinet. L'analyse orthodontique est dans notre feuille de route.",
    "faq-q4": "Quand sera-t-il disponible, et combien coûte-t-il ?",
    "faq-a4": "La bêta ouvre le 15 juin 2027. Chaque produit sera proposé en abonnement mensuel ou annuel, avec un essai gratuit de 14 jours sur vos propres scans. Réservez une démo pour faire partie des premiers testeurs.",
    "beta-title": "Bêta privée, juin 2027.",
    "beta-text": "Passez votre labo au niveau supérieur avec l’automatisation. Connectez-vous avec le compte de votre scanner : pas d’export, pas d’envoi, pas de clic.",
    "cd-label": "Disponible dans",
    "cd-unit-days": "Jours",
    "cd-unit-hours": "Heures",
    "cd-unit-mins": "Min",
    "cd-tagline": "Lancement bêta — <strong>15 juin 2027</strong>",
    "booking-title": "Réserver une démo",
    "booking-confirm": "✓ Confirmation par e-mail",
    "bform-lbl-name": "Votre nom",
    "bform-lbl-email": "E-mail",
    "bform-submit": "Réserver sur Calendly →",
    "slots-pick": "Sélectionnez une date",
    "footer-tagline": "Prétraitement par IA des empreintes intra-orales pour laboratoires et cabinets dentaires.",
    "footer-col1-title": "Produit",
    "footer-col2-title": "Contact",
    "footer-col3-title": "Nous trouver",
    "footer-how": "Comment ça marche",
    "footer-before-after": "La preuve",
    "footer-demo": "Réserver une démo",
    "footer-faq": "FAQ",
    "footer-api": "Accès API",
    "footer-map-cta": "Ouvrir dans Google Maps →",
    "footer-copy": "© 2026 Let It Flow Dental Tech SAS. Tous droits réservés.",
    "footer-privacy": "Politique de confidentialité",
    "footer-legal": "Mentions légales",
    "footer-cookies": "Gérer les cookies",
    "footer-quip": "Aucun MPU n’a été maltraité pour réaliser cette page.",
    "dock-collab": "Collaborer",
    "dock-login": "Connexion",
    "dock-close": "Fermer",
    "collab-title": "Devenez laboratoire partenaire de développement",
    "collab-text": "Testez Let It Flow sur vos propres cas avant le lancement et aidez-nous à le façonner. Nous cherchons quelques laboratoires qui travaillent avec Medit ou Alliedstar.",
    "collab-cta": "Nous contacter",
    "login-title": "Connectez-vous avec le compte de votre scanner",
    "login-note": "Medit Link s’ouvre sur le site de Medit. Pour Alliedstar, écrivez-nous.",
    "consent-title": "Cookies de mesure d'audience",
    "consent-text": "Nous aimerions mesurer l'utilisation de ce site avec ContentSquare. Rien n'est chargé sans votre accord.",
    "consent-more": "En savoir plus",
    "consent-no": "Refuser",
    "consent-yes": "Accepter"
  },
  "de": {
    "skip": "Zum Inhalt springen",
    "nav-demo": "Der Beweis",
    "nav-how": "So funktioniert's",
    "nav-faq": "FAQ",
    "nav-cta-text": "Demo buchen",
    "nav-cta-short": "Demo",
    "hero-title": "Saubere Ränder. Null Klicks.",
    "hero-sub": "Ihre Scans kommen bereit für die Kronenkonstruktion an: Überschuss entfernt, Zahnfleisch von jeder Präparationsgrenze freigelegt, automatisch. Nichts zu klicken, nichts zu lernen.",
    "hero-cta": "Demo buchen",
    "hero-cta2": "Den Beweis ansehen",
    "hero-beta": "Die private Beta startet am 15. Juni 2027.",
    "hero-chart-note": "Sie lesen das Kleingedruckte? Einen schlechten Rand sähen Sie auch.",
    "proof-title": "Bei jedem Fall legt jemand die Ränder von Hand frei.",
    "proof-text": "Echte Laborfälle. Links vom Strich der rohe Intraoralscan, rechts davon das Modell, das das Labor daraus bereinigt hat, in genau derselben Lage. Rot ist, was der Techniker entfernt hat: Je röter, desto weiter lag es von der Endfläche entfernt. Der helle Ring um jede Präparation ist Zahnfleisch, das von der Präparationsgrenze entfernt wurde.",
    "badge-before": "Roh, wie gescannt",
    "badge-after": "Vom Labor bereinigt",
    "cases-label": "Fall auswählen",
    "case-1": "Oberkiefer, 14 bis 24",
    "case-2": "Oberkiefer, 13 bis 23",
    "case-3": "Unterkiefer, 34 bis 46",
    "compare-label": "Rohscan und vom Labor bereinigtes Modell vergleichen",
    "legend-kept": "Behalten",
    "legend-cut": "Entfernt, mit 0,05 mm bis über 1 mm Abstand zur Endfläche",
    "proof-quip": "Ziehen Sie die Linie. Der Scan beißt nicht.",
    "gain1-title": "Weichgewebe entfernt",
    "gain1-text": "Wangen-, Zungen- und Gingivaüberschüsse rund um den Zahnbogen werden entfernt.",
    "gain2-title": "Präparationsgrenze freigelegt",
    "gain2-text": "Die Grenze jeder Präparation tritt hervor, bereit zum Nachzeichnen in Ihrer CAD-Software.",
    "gain3-title": "Unterschnitte ausgeblockt",
    "gain3-text": "Unterschnitte rund um jede Präparation werden ausgeblockt, das Modell ist konstruktionsbereit.",
    "proof-stat": "Let It Flow soll diese Arbeit erledigen, bevor der Fall bei Ihnen ankommt.",
    "study-title": "Kronen kommen wegen des Randes zurück.",
    "study1-num": "29,5 %",
    "study1-text": "von 2.612 Neuanfertigungen gingen wegen der Randpassung zurück, der häufigste Grund, in sieben Laboren und bei 40.344 Restaurationen. Nur bei Kronen: 37,5 %.",
    "study2-num": "55 %",
    "study2-text": "der Fehler an 1.157 Abformungen, die vier Labore erhielten, lagen an der Präparationsgrenze. Der häufigste Einzelfehler: Gewebe über der Präparationsgrenze.",
    "study3-num": "0,5 mm",
    "study3-text": "Tiefer subgingival und ohne Retraktionsfaden verfehlten zwei Intraoralscanner den Randbereich um mehr als 100 µm. Mit Faden blieben beide unter 100 µm.",
    "study3-kind": "Laborstudie",
    "study-note": "In einer Umfrage unter 1.777 US-Zahnärzten erreichten mangelhafte Randpassung und offene Ränder den besten mittleren Rang unter den Gründen für die Neuanfertigung von Kronen (McCracken et al., <a href=\"https://doi.org/10.1016/j.adaj.2017.06.015\" target=\"_blank\" rel=\"noopener\">JADA, 2017</a>).",
    "hiw-title": "Null Klicks zwischen Scan und Konstruktion.",
    "hiw-zero": "Klicks auf Ihrer Seite. Wir haben zweimal gezählt.",
    "hiw-s1": "Der Zahnarzt scannt wie gewohnt, mit Medit oder Alliedstar.",
    "hiw-s1-t": "Scan",
    "hiw-s2": "Let It Flow bereitet den Fall auf: Überschuss entfernt, Zahnfleisch von jeder Präparationsgrenze freigelegt.",
    "hiw-s2-t": "Bereinigung",
    "hiw-s3": "Der Fall kommt in Ihrem Labor an, bereit für die Kronenkonstruktion.",
    "hiw-s3-t": "Konstruktion",
    "team-title": "Entwickelt von einem Zahnarzt und einem KI-Ingenieur",
    "team-sub": "Klinische Erfahrung bestimmt, was wir automatisieren; eigene Forschung in 3D-Computer-Vision und geometrischem Deep Learning setzt es um.",
    "team-radu": "Zahnarzt seit 1994 · Präsident",
    "team-tudor": "Ingenieur für 3D-Computer-Vision · Leiter F&E",
    "partners-label": "Unterstützt von",
    "faq-title": "Fragen von Laboren und Zahnärzten",
    "faq-q1": "Was macht Let It Flow?",
    "faq-a1": "Let It Flow bereitet digitale Abformungen automatisch auf. Es entfernt Rauschen und Weichgewebsartefakte und legt die Präparationsgrenze frei, damit der Zahntechniker ein Modell erhält, das für die Kronenkonstruktion bereit ist.",
    "faq-q2": "Mit welchen Scannern und welcher Software funktioniert es?",
    "faq-a2": "Wir verbinden uns mit den Cloud-Plattformen mehrerer großer Intraoralscanner-Marken. Das aufbereitete Modell öffnet sich in Ihrer gewohnten dentalen CAD-Software.",
    "faq-q3": "Für wen ist es gedacht?",
    "faq-a3": "Zuerst für Dentallabore und für Zahnärzte, die Restaurationen in der Praxis konstruieren. Die kieferorthopädische Analyse steht auf unserer Roadmap.",
    "faq-q4": "Wann ist es verfügbar, und was kostet es?",
    "faq-a4": "Die Beta startet am 15. Juni 2027. Jedes Produkt wird als Monats- oder Jahresabonnement angeboten, mit 14 Tagen kostenlosem Test an Ihren eigenen Scans. Buchen Sie eine Demo, um zu den ersten Testern zu gehören.",
    "beta-title": "Private Beta, Juni 2027.",
    "beta-text": "Bringen Sie Ihr Labor mit Automatisierung auf das nächste Level. Melden Sie sich mit Ihrem Scanner-Konto an: kein Export, kein Upload, keine Klicks.",
    "cd-label": "Verfügbar in",
    "cd-unit-days": "Tage",
    "cd-unit-hours": "Stunden",
    "cd-unit-mins": "Min",
    "cd-tagline": "Beta-Start — <strong>15. Juni 2027</strong>",
    "booking-title": "Demo buchen",
    "booking-confirm": "✓ Bestätigung per E-Mail",
    "bform-lbl-name": "Ihr Name",
    "bform-lbl-email": "E-Mail",
    "bform-submit": "Bei Calendly buchen →",
    "slots-pick": "Bitte zuerst ein Datum wählen",
    "footer-tagline": "KI-Aufbereitung von Intraoralscans für Dentallabore und Praxen.",
    "footer-col1-title": "Produkt",
    "footer-col2-title": "Kontakt",
    "footer-col3-title": "Standort",
    "footer-how": "So funktioniert's",
    "footer-before-after": "Der Beweis",
    "footer-demo": "Demo buchen",
    "footer-faq": "FAQ",
    "footer-api": "API-Zugang",
    "footer-map-cta": "In Google Maps öffnen →",
    "footer-copy": "© 2026 Let It Flow Dental Tech SAS. Alle Rechte vorbehalten.",
    "footer-privacy": "Datenschutz",
    "footer-legal": "Impressum",
    "footer-cookies": "Cookie-Einstellungen",
    "footer-quip": "Bei der Erstellung dieser Seite kam kein Stumpf zu Schaden.",
    "dock-collab": "Zusammenarbeiten",
    "dock-login": "Anmelden",
    "dock-close": "Schließen",
    "collab-title": "Werden Sie Entwicklungspartner-Labor",
    "collab-text": "Testen Sie Let It Flow vor dem Start an Ihren eigenen Fällen und gestalten Sie es mit. Wir suchen einige Labore, die mit Medit oder Alliedstar arbeiten.",
    "collab-cta": "Kontakt aufnehmen",
    "login-title": "Mit Ihrem Scanner-Konto anmelden",
    "login-note": "Medit Link öffnet sich auf der Website von Medit. Für Alliedstar schreiben Sie uns.",
    "consent-title": "Analyse-Cookies",
    "consent-text": "Wir möchten mit ContentSquare messen, wie Besucher diese Website nutzen. Ohne Ihre Zustimmung wird nichts geladen.",
    "consent-more": "Mehr erfahren",
    "consent-no": "Ablehnen",
    "consent-yes": "Akzeptieren"
  },
  "es": {
    "skip": "Ir al contenido",
    "nav-demo": "La prueba",
    "nav-how": "Cómo funciona",
    "nav-faq": "Preguntas",
    "nav-cta-text": "Reservar una demo",
    "nav-cta-short": "Demo",
    "hero-title": "Márgenes limpios. Cero clics.",
    "hero-sub": "Sus escaneos llegan listos para diseñar la corona: el exceso recortado y la encía despejada de cada línea de terminación, automáticamente. Nada que pulsar, nada que aprender.",
    "hero-cta": "Reservar una demo",
    "hero-cta2": "Ver la prueba",
    "hero-beta": "La beta privada abre el 15 de junio de 2027.",
    "hero-chart-note": "¿Lee la letra pequeña? Tampoco se le escaparía un mal margen.",
    "proof-title": "En cada caso, alguien despeja los márgenes a mano.",
    "proof-text": "Casos reales de laboratorio. A la izquierda de la línea, el escaneo intraoral en bruto; a la derecha, el modelo que el laboratorio limpió a partir de él, exactamente en la misma posición. El rojo es lo que el técnico recortó: cuanto más rojo, más lejos estaba de la superficie final. El anillo claro alrededor de cada preparación es encía retirada de la línea de terminación.",
    "badge-before": "Escaneo en bruto",
    "badge-after": "Limpiado por el laboratorio",
    "cases-label": "Elegir un caso",
    "case-1": "Maxilar, 14 a 24",
    "case-2": "Maxilar, 13 a 23",
    "case-3": "Mandíbula, 34 a 46",
    "compare-label": "Comparar el escaneo en bruto con el modelo limpiado por el laboratorio",
    "legend-kept": "Conservado",
    "legend-cut": "Recortado, de 0,05 mm a más de 1 mm de la superficie final",
    "proof-quip": "Arrastre la línea. El escaneo no muerde.",
    "gain1-title": "Tejido blando eliminado",
    "gain1-text": "Se recortan los excesos de mejilla, lengua y encía capturados alrededor de la arcada.",
    "gain2-title": "Margen cervical visible",
    "gain2-text": "La línea de terminación de cada preparación destaca, lista para trazar en su CAD.",
    "gain3-title": "Retenciones bloqueadas",
    "gain3-text": "Las retenciones alrededor de cada preparación se bloquean y el modelo queda listo para diseñar.",
    "proof-stat": "Let It Flow está pensado para hacer este trabajo antes de que el caso llegue a usted.",
    "study-title": "Las coronas vuelven por el margen.",
    "study1-num": "29,5 %",
    "study1-text": "de 2.612 repeticiones se devolvieron por el ajuste marginal, el motivo más frecuente, en siete laboratorios y 40.344 restauraciones. Solo en coronas: 37,5 %.",
    "study2-num": "55 %",
    "study2-text": "de los errores hallados en 1.157 impresiones recibidas por cuatro laboratorios estaban en la línea de terminación. El error aislado más frecuente: tejido sobre la línea de terminación.",
    "study3-num": "0,5 mm",
    "study3-text": "A mayor profundidad bajo la encía y sin hilo retractor, dos escáneres intraorales fallaron en la zona del margen en más de 100 µm. Con hilo, ambos se mantuvieron por debajo de 100 µm.",
    "study3-kind": "estudio de laboratorio",
    "study-note": "En una encuesta a 1.777 dentistas de EE. UU., el desajuste marginal y los márgenes abiertos obtuvieron el mejor rango medio entre los motivos para repetir coronas (McCracken et al., <a href=\"https://doi.org/10.1016/j.adaj.2017.06.015\" target=\"_blank\" rel=\"noopener\">JADA, 2017</a>).",
    "hiw-title": "Cero clics entre el escaneo y el diseño.",
    "hiw-zero": "clics por su parte. Los contamos dos veces.",
    "hiw-s1": "El dentista escanea como siempre, con Medit o Alliedstar.",
    "hiw-s1-t": "Escaneo",
    "hiw-s2": "Let It Flow limpia el caso: exceso recortado, encía despejada de cada línea de terminación.",
    "hiw-s2-t": "Limpieza",
    "hiw-s3": "El caso llega a su laboratorio, listo para diseñar la corona.",
    "hiw-s3-t": "Diseño",
    "team-title": "Creado por un dentista y un ingeniero de IA",
    "team-sub": "La experiencia clínica guía lo que automatizamos; nuestra investigación en visión artificial 3D y aprendizaje profundo geométrico lo hace posible.",
    "team-radu": "Dentista desde 1994 · Presidente",
    "team-tudor": "Ingeniero de visión artificial 3D · Responsable de I+D",
    "partners-label": "Con el apoyo de",
    "faq-title": "Preguntas de laboratorios y dentistas",
    "faq-q1": "¿Qué hace Let It Flow?",
    "faq-a1": "Let It Flow limpia automáticamente las impresiones dentales digitales. Elimina el ruido y los artefactos de tejido blando y revela el margen cervical, para que el protésico disponga de un modelo listo para diseñar la corona.",
    "faq-q2": "¿Con qué escáneres y programas funciona?",
    "faq-a2": "Nos conectamos a las plataformas en la nube de varias grandes marcas de escáneres intraorales. El modelo limpio se abre en su software CAD dental habitual.",
    "faq-q3": "¿Para quién es?",
    "faq-a3": "Primero para laboratorios dentales y para dentistas que diseñan restauraciones en la clínica. El análisis ortodóncico está en nuestra hoja de ruta.",
    "faq-q4": "¿Cuándo estará disponible y cuánto cuesta?",
    "faq-a4": "La beta abre el 15 de junio de 2027. Cada producto se ofrecerá con suscripción mensual o anual, con 14 días de prueba gratuita en sus propios escaneos. Reserve una demo para estar entre los primeros usuarios.",
    "beta-title": "Beta privada, junio de 2027.",
    "beta-text": "Lleve su laboratorio al siguiente nivel con la automatización. Inicie sesión con la cuenta de su escáner: sin exportar, sin subir archivos, sin clics.",
    "cd-label": "Disponible en",
    "cd-unit-days": "Días",
    "cd-unit-hours": "Horas",
    "cd-unit-mins": "Min",
    "cd-tagline": "Lanzamiento beta — <strong>15 de junio de 2027</strong>",
    "booking-title": "Reservar una demo",
    "booking-confirm": "✓ Confirmación por correo",
    "bform-lbl-name": "Su nombre",
    "bform-lbl-email": "Correo electrónico",
    "bform-submit": "Reservar en Calendly →",
    "slots-pick": "Seleccione primero una fecha",
    "footer-tagline": "Preprocesamiento con IA de escaneos intraorales para laboratorios y clínicas dentales.",
    "footer-col1-title": "Producto",
    "footer-col2-title": "Contacto",
    "footer-col3-title": "Dónde estamos",
    "footer-how": "Cómo funciona",
    "footer-before-after": "La prueba",
    "footer-demo": "Reservar una demo",
    "footer-faq": "Preguntas",
    "footer-api": "Acceso a la API",
    "footer-map-cta": "Abrir en Google Maps →",
    "footer-copy": "© 2026 Let It Flow Dental Tech SAS. Todos los derechos reservados.",
    "footer-privacy": "Privacidad",
    "footer-legal": "Aviso legal",
    "footer-cookies": "Configurar cookies",
    "footer-quip": "Ningún muñón resultó herido durante la creación de esta página.",
    "dock-collab": "Colaborar",
    "dock-login": "Iniciar sesión",
    "dock-close": "Cerrar",
    "collab-title": "Hágase laboratorio socio de desarrollo",
    "collab-text": "Pruebe Let It Flow con sus propios casos antes del lanzamiento y ayúdenos a darle forma. Buscamos algunos laboratorios que trabajen con Medit o Alliedstar.",
    "collab-cta": "Contáctenos",
    "login-title": "Inicie sesión con la cuenta de su escáner",
    "login-note": "Medit Link se abre en el sitio de Medit. Para Alliedstar, escríbanos.",
    "consent-title": "Cookies de analítica",
    "consent-text": "Nos gustaría medir cómo se usa este sitio con ContentSquare. No se carga nada sin su consentimiento.",
    "consent-more": "Más información",
    "consent-no": "Rechazar",
    "consent-yes": "Aceptar"
  },
  "it": {
    "skip": "Vai al contenuto",
    "nav-demo": "La prova",
    "nav-how": "Come funziona",
    "nav-faq": "FAQ",
    "nav-cta-text": "Prenota una demo",
    "nav-cta-short": "Demo",
    "hero-title": "Margini puliti. Zero clic.",
    "hero-sub": "Le vostre scansioni arrivano pronte per il disegno della corona: eccessi rimossi e gengiva liberata da ogni linea di finitura, automaticamente. Niente da cliccare, niente da imparare.",
    "hero-cta": "Prenota una demo",
    "hero-cta2": "Vedi la prova",
    "hero-beta": "La beta privata apre il 15 giugno 2027.",
    "hero-chart-note": "Leggete le clausole in piccolo? Un margine sbagliato non vi sfuggirebbe.",
    "proof-title": "In ogni caso, qualcuno libera i margini a mano.",
    "proof-text": "Casi reali di laboratorio. A sinistra della linea, la scansione intraorale grezza; a destra, il modello che il laboratorio ne ha ricavato pulendola, esattamente nella stessa posizione. Il rosso è ciò che l’odontotecnico ha rimosso: più è rosso, più era lontano dalla superficie finale. L’anello chiaro attorno a ogni preparazione è gengiva liberata dalla linea di finitura.",
    "badge-before": "Grezzo, come scansionato",
    "badge-after": "Pulito dal laboratorio",
    "cases-label": "Scegli un caso",
    "case-1": "Mascellare, da 14 a 24",
    "case-2": "Mascellare, da 13 a 23",
    "case-3": "Mandibola, da 34 a 46",
    "compare-label": "Confrontare la scansione grezza con il modello pulito dal laboratorio",
    "legend-kept": "Conservato",
    "legend-cut": "Rimosso, da 0,05 mm a oltre 1 mm dalla superficie finale",
    "proof-quip": "Trascinate la linea. La scansione non morde.",
    "gain1-title": "Tessuti molli rimossi",
    "gain1-text": "Gli eccessi di guancia, lingua e gengiva acquisiti attorno all'arcata vengono eliminati.",
    "gain2-title": "Margine cervicale evidenziato",
    "gain2-text": "La linea di finitura di ogni preparazione risalta, pronta da tracciare nel vostro CAD.",
    "gain3-title": "Sottosquadri colmati",
    "gain3-text": "I sottosquadri attorno a ogni preparazione vengono colmati e il modello è pronto per la progettazione.",
    "proof-stat": "Let It Flow è pensato per fare questo lavoro prima che il caso arrivi da voi.",
    "study-title": "Le corone tornano indietro per il margine.",
    "study1-num": "29,5%",
    "study1-text": "dei 2.612 rifacimenti è stato rimandato per l’adattamento marginale, il motivo più frequente, in sette laboratori e su 40.344 restauri. Per le sole corone: 37,5%.",
    "study2-num": "55%",
    "study2-text": "degli errori trovati su 1.157 impronte ricevute da quattro laboratori si trovava sulla linea di finitura. L’errore singolo più frequente: tessuto sopra la linea di finitura.",
    "study3-num": "0,5 mm",
    "study3-text": "Più in profondità sotto la gengiva e senza filo retrattore, due scanner intraorali hanno mancato la zona del margine di oltre 100 µm. Con il filo, entrambi sono rimasti sotto i 100 µm.",
    "study3-kind": "studio di laboratorio",
    "study-note": "In un sondaggio su 1.777 dentisti statunitensi, il disadattamento marginale e i margini aperti hanno ottenuto il miglior rango medio tra i motivi di rifacimento delle corone (McCracken et al., <a href=\"https://doi.org/10.1016/j.adaj.2017.06.015\" target=\"_blank\" rel=\"noopener\">JADA, 2017</a>).",
    "hiw-title": "Zero clic tra la scansione e il disegno.",
    "hiw-zero": "clic da parte vostra. Li abbiamo contati due volte.",
    "hiw-s1": "Il dentista scansiona come sempre, con Medit o Alliedstar.",
    "hiw-s1-t": "Scansione",
    "hiw-s2": "Let It Flow pulisce il caso: eccessi rimossi, gengiva liberata da ogni linea di finitura.",
    "hiw-s2-t": "Pulizia",
    "hiw-s3": "Il caso arriva nel vostro laboratorio, pronto per il disegno della corona.",
    "hiw-s3-t": "Disegno",
    "team-title": "Creato da un dentista e da un ingegnere IA",
    "team-sub": "L'esperienza clinica guida ciò che automatizziamo; la nostra ricerca in visione artificiale 3D e deep learning geometrico lo rende possibile.",
    "team-radu": "Dentista dal 1994 · Presidente",
    "team-tudor": "Ingegnere di visione artificiale 3D · Responsabile R&S",
    "partners-label": "Con il supporto di",
    "faq-title": "Le domande di laboratori e dentisti",
    "faq-q1": "Cosa fa Let It Flow?",
    "faq-a1": "Let It Flow pulisce automaticamente le impronte dentali digitali. Rimuove rumore e artefatti dei tessuti molli e mette in evidenza il margine cervicale, così l'odontotecnico riceve un modello pronto per la progettazione della corona.",
    "faq-q2": "Con quali scanner e software funziona?",
    "faq-a2": "Ci colleghiamo alle piattaforme cloud di diversi grandi marchi di scanner intraorali. Il modello pulito si apre nel vostro abituale software CAD dentale.",
    "faq-q3": "A chi è rivolto?",
    "faq-a3": "Prima di tutto ai laboratori odontotecnici e ai dentisti che progettano i restauri in studio. L'analisi ortodontica è nella nostra roadmap.",
    "faq-q4": "Quando sarà disponibile e quanto costa?",
    "faq-a4": "La beta apre il 15 giugno 2027. Ogni prodotto sarà offerto in abbonamento mensile o annuale, con 14 giorni di prova gratuita sulle vostre scansioni. Prenotate una demo per essere tra i primi tester.",
    "beta-title": "Beta privata, giugno 2027.",
    "beta-text": "Portate il vostro laboratorio al livello successivo con l’automazione. Accedete con l’account del vostro scanner: niente esportazioni, niente caricamenti, niente clic.",
    "cd-label": "Disponibile tra",
    "cd-unit-days": "Giorni",
    "cd-unit-hours": "Ore",
    "cd-unit-mins": "Min",
    "cd-tagline": "Lancio beta — <strong>15 giugno 2027</strong>",
    "booking-title": "Prenota una demo",
    "booking-confirm": "✓ Conferma via e-mail",
    "bform-lbl-name": "Il vostro nome",
    "bform-lbl-email": "E-mail",
    "bform-submit": "Prenota su Calendly →",
    "slots-pick": "Seleziona prima una data",
    "footer-tagline": "Pre-elaborazione con IA delle scansioni intraorali per laboratori e studi dentistici.",
    "footer-col1-title": "Prodotto",
    "footer-col2-title": "Contatti",
    "footer-col3-title": "Dove siamo",
    "footer-how": "Come funziona",
    "footer-before-after": "La prova",
    "footer-demo": "Prenota una demo",
    "footer-faq": "FAQ",
    "footer-api": "Accesso API",
    "footer-map-cta": "Apri in Google Maps →",
    "footer-copy": "© 2026 Let It Flow Dental Tech SAS. Tutti i diritti riservati.",
    "footer-privacy": "Privacy",
    "footer-legal": "Note legali",
    "footer-cookies": "Impostazioni cookie",
    "footer-quip": "Nessun moncone è stato maltrattato durante la realizzazione di questa pagina.",
    "dock-collab": "Collaborare",
    "dock-login": "Accedi",
    "dock-close": "Chiudi",
    "collab-title": "Diventate laboratorio partner di sviluppo",
    "collab-text": "Provate Let It Flow sui vostri casi prima del lancio e aiutateci a dargli forma. Cerchiamo alcuni laboratori che lavorano con Medit o Alliedstar.",
    "collab-cta": "Contattateci",
    "login-title": "Accedete con l’account del vostro scanner",
    "login-note": "Medit Link si apre sul sito di Medit. Per Alliedstar, scriveteci.",
    "consent-title": "Cookie di analisi",
    "consent-text": "Vorremmo misurare l'uso di questo sito con ContentSquare. Nulla viene caricato senza il vostro consenso.",
    "consent-more": "Scopri di più",
    "consent-no": "Rifiuta",
    "consent-yes": "Accetta"
  }
};

function currentLang() { return document.documentElement.lang || 'en'; }

function t(key) {
  return (i18n[currentLang()] && i18n[currentLang()][key]) || i18n.en[key] || '';
}

function setLang(lang) {
  const dict = i18n[lang];
  if (!dict) return;
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (key in dict) el.textContent = dict[key];
  });
  // Keys whose value contains markup (e.g. the countdown tagline)
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    if (key in dict) el.innerHTML = dict[key];
  });

  document.querySelectorAll('.lang-btn').forEach(b => {
    const active = b.dataset.lang === lang;
    b.classList.toggle('active', active);
    b.setAttribute('aria-selected', String(active));
  });

  document.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
}

/* Language dropdown — each flag is a link to the page in that language (/ and /fr/),
   so both versions are separate, indexable pages. The page language comes from <html lang>. */
(function initLangDropdown() {
  const dropdown = document.getElementById('lang-dropdown');
  const langList = document.getElementById('lang-list');
  const langSelected = document.getElementById('lang-selected');

  langSelected.addEventListener('click', () => {
    const open = langList.classList.toggle('open');
    langSelected.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('click', e => {
    if (!dropdown.contains(e.target)) {
      langList.classList.remove('open');
      langSelected.setAttribute('aria-expanded', 'false');
    }
  });

  setLang(i18n[currentLang()] ? currentLang() : 'en');
})();

/* ── NAV: glass on scroll ──────────────────────────── */
(function initNav() {
  const nav = document.getElementById('nav');
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 24);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

/* ── HERO CHART ────────────────────────────────────────
   CSS wipes the raw drawing away once (styles.css, @keyframes tide).
   Here: the water ripples while it settles, then the chart drifts slower than the page.
   Nothing moves with prefers-reduced-motion. */
(function initHero() {
  const chart = document.getElementById('hero-chart');
  if (!chart || REDUCED_MOTION) return;

  // Ripple: an SVG displacement that fades out over 3.4 s (wide screens only)
  const disp = document.querySelector('#lif-rip feDisplacementMap');
  const shift = document.querySelector('#lif-rip feOffset');
  if (disp && shift && window.matchMedia('(min-width: 768px)').matches) {
    const T = 3400, t0 = performance.now();
    chart.classList.add('rip');
    const step = now => {
      const u = Math.min(1, (now - t0) / T), a = (1 - u) * (1 - u);
      disp.setAttribute('scale', (26 * a).toFixed(1));
      shift.setAttribute('dx', (220 * u).toFixed(1));
      if (u < 1) requestAnimationFrame(step); else chart.classList.remove('rip');
    };
    requestAnimationFrame(step);
  }

  // Parallax: the chart moves at 30% of the scroll speed while the hero is on screen
  const hero = chart.closest('.hero');
  let ticking = false;
  const update = () => {
    ticking = false;
    const y = window.scrollY;
    if (y <= hero.offsetHeight) chart.style.transform = `translate3d(0, ${(y * 0.3).toFixed(1)}px, 0)`;
  };
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
})();

/* ── COMPARE SLIDER ──────────────────────────────────
   A transparent range input covers the picture: the line, the knob and the clip
   all read the same --cut value, so they cannot drift apart. */
(function initCompare() {
  const box = document.getElementById('compare');
  const range = document.getElementById('compare-range');
  if (!box || !range) return;
  const apply = () => box.style.setProperty('--cut', range.value);
  range.addEventListener('input', apply);
  apply();
  // three cases: swap both renders, keep the line where it is
  const before = box.querySelector('.cmp-before');
  const after = box.querySelector('.cmp-after');
  const btns = document.querySelectorAll('.case-btn');
  const url = (img, n, kind) => img.src.replace(/case-\d-(raw|clean)\.webp$/, `case-${n}-${kind}.webp`);
  btns.forEach(b => b.addEventListener('click', () => {
    const n = b.dataset.case;
    before.src = url(before, n, 'raw');
    after.src = url(after, n, 'clean');
    btns.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  }));
  window.addEventListener('load', () => btns.forEach(b => {
    ['raw', 'clean'].forEach(k => { const i = new Image(); i.src = url(before, b.dataset.case, k); });
  }));
})();

(function initRoute() {
  const route = document.querySelector('.route');
  if (!route || REDUCED_MOTION || !('IntersectionObserver' in window)) return;
  route.classList.add('armed');
  const io = new IntersectionObserver(entries => {
    if (entries.some(e => e.isIntersecting)) { route.classList.add('go'); io.disconnect(); }
  }, { threshold: 0.4 });
  io.observe(route);
})();

/* ── COUNTDOWN ─────────────────────────────────────── */
(function initCountdown() {
  const LAUNCH = new Date('2027-06-15T09:00:00');
  const elDays = document.getElementById('cd-days');
  const elHours = document.getElementById('cd-hours');
  const elMins = document.getElementById('cd-mins');
  const pad = n => String(n).padStart(2, '0');

  function tick() {
    const diff = LAUNCH - Date.now();
    if (diff <= 0) {
      document.getElementById('countdown-wrap').style.display = 'none';
      clearInterval(timer);
      return;
    }
    elDays.textContent  = pad(Math.floor(diff / 86400000));
    elHours.textContent = pad(Math.floor((diff % 86400000) / 3600000));
    elMins.textContent  = pad(Math.floor((diff % 3600000) / 60000));
  }
  tick();
  const timer = setInterval(tick, 1000);
})();

/* ── BOOKING WIDGET ────────────────────────────────── */
(function initBooking() {
  const CALENDLY_URL = 'https://calendly.com/letitflow-support/30min';
  const AVAILABLE_DOW = [1, 2, 3, 4, 5]; // Mon–Fri
  const SLOTS = ['08:00','08:30','09:00','09:30','10:00','10:30','11:00','11:30',
                 '14:00','14:30','15:00','15:30','16:00','16:30','17:00','17:30','18:00'];
  let curYear, curMonth, selDate = null, selSlot = null;

  const now = new Date();
  curYear  = now.getFullYear();
  curMonth = now.getMonth();

  const MONTH_NAMES = {
    en: ['January','February','March','April','May','June','July','August','September','October','November','December'],
    fr: ['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'],
    de: ['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'],
    es: ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'],
    it: ['Gennaio','Febbraio','Marzo','Aprile','Maggio','Giugno','Luglio','Agosto','Settembre','Ottobre','Novembre','Dicembre'],
  };
  const DOW_NAMES = {
    en: ['Mo','Tu','We','Th','Fr','Sa','Su'],
    fr: ['Lu','Ma','Me','Je','Ve','Sa','Di'],
    de: ['Mo','Di','Mi','Do','Fr','Sa','So'],
    es: ['Lu','Ma','Mi','Ju','Vi','Sá','Do'],
    it: ['Lu','Ma','Me','Gi','Ve','Sa','Do'],
  };

  function monthNames() { return MONTH_NAMES[currentLang()] || MONTH_NAMES.en; }
  function dowNames()   { return DOW_NAMES[currentLang()] || DOW_NAMES.en; }

  function buildCalendar() {
    const grid = document.getElementById('cal-grid');
    const label = document.getElementById('cal-month-label');
    label.textContent = monthNames()[curMonth] + ' ' + curYear;
    grid.innerHTML = '';

    dowNames().forEach(d => {
      const el = document.createElement('div');
      el.className = 'cal-dow';
      el.textContent = d;
      grid.appendChild(el);
    });

    const firstDay = new Date(curYear, curMonth, 1).getDay(); // 0=Sun
    const offset = (firstDay + 6) % 7;                        // shift so Mon=0

    for (let i = 0; i < offset; i++) {
      const el = document.createElement('div');
      el.className = 'cal-day cal-day--empty';
      grid.appendChild(el);
    }

    const daysInMonth = new Date(curYear, curMonth + 1, 0).getDate();
    const today = new Date(); today.setHours(0, 0, 0, 0);

    for (let d = 1; d <= daysInMonth; d++) {
      const date = new Date(curYear, curMonth, d);
      const dow = date.getDay();
      const el = document.createElement('div');
      el.textContent = d;
      const isPast = date < today;
      const isAvail = AVAILABLE_DOW.includes(dow) && !isPast;
      el.className = 'cal-day' + (isAvail ? ' cal-day--available' : ' cal-day--disabled');

      if (selDate && date.toDateString() === selDate.toDateString()) {
        el.classList.add('cal-day--selected');
      }

      if (isAvail) {
        el.setAttribute('role', 'button');
        el.setAttribute('tabindex', '0');
        const pick = () => {
          selDate = date; selSlot = null;
          buildCalendar();
          buildSlots();
          updateSubmit();
        };
        el.addEventListener('click', pick);
        el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { pick(); e.preventDefault(); } });
      }
      grid.appendChild(el);
    }
  }

  function buildSlots() {
    const grid = document.getElementById('slots-grid');
    const title = document.getElementById('slots-title');
    grid.innerHTML = '';

    if (!selDate) {
      title.textContent = t('slots-pick');
      for (let i = 0; i < 6; i++) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'slot-btn slot--nodate';
        btn.textContent = '—';
        btn.disabled = true;
        grid.appendChild(btn);
      }
      return;
    }

    const opts = { weekday: 'long', day: 'numeric', month: 'long' };
    const strong = document.createElement('strong');
    strong.textContent = selDate.toLocaleDateString({ fr: 'fr-FR', de: 'de-DE', es: 'es-ES', it: 'it-IT' }[currentLang()] || 'en-GB', opts);
    title.innerHTML = '';
    title.appendChild(strong);

    SLOTS.forEach(s => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'slot-btn' + (selSlot === s ? ' slot--selected' : '');
      btn.textContent = s;
      btn.addEventListener('click', () => {
        selSlot = s;
        buildSlots();
        updateSubmit();
      });
      grid.appendChild(btn);
    });
  }

  function updateSubmit() {
    const btn = document.getElementById('bform-submit');
    btn.disabled = !(selDate && selSlot &&
      document.getElementById('bform-name').value.trim() &&
      document.getElementById('bform-email').value.trim());
  }

  document.getElementById('bform-name').addEventListener('input', updateSubmit);
  document.getElementById('bform-email').addEventListener('input', updateSubmit);

  document.getElementById('booking-form').addEventListener('submit', e => {
    e.preventDefault();
    if (!selDate || !selSlot) return;
    const yyyy = selDate.getFullYear();
    const mm = String(selDate.getMonth() + 1).padStart(2, '0');
    const dd = String(selDate.getDate()).padStart(2, '0');
    const name  = encodeURIComponent(document.getElementById('bform-name').value.trim());
    const email = encodeURIComponent(document.getElementById('bform-email').value.trim());
    window.open(`${CALENDLY_URL}?date=${yyyy}-${mm}-${dd}&name=${name}&email=${email}`, '_blank', 'noopener');
  });

  document.getElementById('cal-prev').addEventListener('click', () => {
    curMonth--; if (curMonth < 0) { curMonth = 11; curYear--; }
    buildCalendar();
  });
  document.getElementById('cal-next').addEventListener('click', () => {
    curMonth++; if (curMonth > 11) { curMonth = 0; curYear++; }
    buildCalendar();
  });

  buildCalendar();
  buildSlots();

  // Refresh month / day names when the language changes
  document.addEventListener('langchange', () => { buildCalendar(); buildSlots(); });
})();

/* ── COOKIE CONSENT + ANALYTICS ────────────────────── */
// ContentSquare is loaded only after the visitor accepts; the choice is asked again after ~6 months.
(function initConsent() {
  const KEY = 'lif-consent';
  const MAX_AGE = 1000 * 60 * 60 * 24 * 182;
  const box = document.getElementById('consent');
  if (!box) return;

  function loadAnalytics() {
    if (window.__lifAnalytics) return;
    window.__lifAnalytics = true;
    const s = document.createElement('script');
    s.src = 'https://t.contentsquare.net/uxa/09ed023976832.js';
    s.async = true;
    document.head.appendChild(s);
  }
  function read() {
    try {
      const v = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (v && Date.now() - v.t < MAX_AGE) return v.ok;
    } catch (e) { /* storage blocked */ }
    return null;
  }
  function save(ok) {
    try { localStorage.setItem(KEY, JSON.stringify({ ok, t: Date.now() })); } catch (e) { /* ignore */ }
    box.hidden = true;
    if (ok) loadAnalytics();
  }

  document.getElementById('consent-yes').addEventListener('click', () => save(true));
  document.getElementById('consent-no').addEventListener('click', () => save(false));
  const settings = document.getElementById('cookie-settings');
  if (settings) settings.addEventListener('click', () => { box.hidden = false; });

  const choice = read();
  if (choice === true) loadAnalytics();
  else if (choice === null) box.hidden = false;
})();

(function initDock() {
  const dock = document.getElementById('dock');
  if (!dock) return;
  const KEY = 'lif-dock-closed';
  const consent = document.getElementById('consent');
  let closed = false;
  try { closed = sessionStorage.getItem(KEY) === '1'; } catch (e) { /* storage blocked */ }
  const sync = () => {
    dock.hidden = closed || (consent && !consent.hidden);
    document.body.classList.toggle('has-dock', !dock.hidden);
  };
  sync();
  if (consent) new MutationObserver(sync).observe(consent, { attributes: true, attributeFilter: ['hidden'] });

  const tabs = [...dock.querySelectorAll('.dock-tab')];
  const open = tab => tabs.forEach(t => {
    const on = t === tab;
    t.setAttribute('aria-expanded', String(on));
    document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
  });
  tabs.forEach(t => t.addEventListener('click', () => open(t.getAttribute('aria-expanded') === 'true' ? null : t)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') open(null); });
  document.addEventListener('click', e => { if (!dock.contains(e.target)) open(null); });
  document.getElementById('dock-close').addEventListener('click', () => {
    closed = true;
    try { sessionStorage.setItem(KEY, '1'); } catch (e) { /* ignore */ }
    open(null);
    sync();
  });
})();
