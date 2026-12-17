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
    "nav-cta-text": "Book a meeting at IDS",
    "nav-cta-short": "IDS 2027",
    "hero-title": "Your scans arrive clean, the margin already traced.",
    "hero-sub": "Let It Flow cleans every intraoral scan before it reaches you and traces the finish line. You open the case in exocad next to the original scan and go straight to the crown.",
    "hero-cta": "Book a meeting at IDS",
    "hero-cta2": "See the proof",
    "hero-ids": "We will be at IDS 2027 in Cologne, March 16 to 20, hall 2.2, stand C078.",
    "ids-pop-title": "Meet us at IDS 2027",
    "ids-pop-text": "Cologne, March 16 to 20, hall 2.2, stand C078. Pick a free 30-minute slot.",
    "ids-pop-open": "Open in Calendly",
    "proof-title": "Every case, someone clears the margins by hand.",
    "proof-text": "Real lab cases. Left of the line, the raw scan as it came off the scanner. On the right, the same case cleaned by a technician, in the same position. Red shows what was cut away, and the redder it is, the farther it lay from the final surface. That is the work Let It Flow does instead.",
    "badge-before": "Raw, as scanned",
    "badge-after": "Cleaned",
    "cases-label": "Choose a case",
    "case-1": "Upper jaw",
    "case-2": "Lower jaw",
    "compare-label": "Compare the raw scan with the cleaned model",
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
    "study1-text": "of 2,612 remakes were sent back for margin fit. No other reason came up as often. For crowns alone, it was 37.5%.",
    "study1-lif": "A crown only fits at the margin if the margin sits in the right place in the design. Let It Flow traces it on every case and leaves the original scan beside it. Your technician checks the line instead of drawing it.",
    "study2-num": "55%",
    "study2-text": "of the errors found on 1,157 impressions were critical errors at the finish line. The most common was gum lying over the line.",
    "study2-lif": "So the finish line is the first place to look, and it is where Let It Flow works. It clears the gum around each preparation and traces the line, with the original scan beside it for checking.",
    "study3-num": "0.5 mm",
    "study3-text": "under the gum is where the scan starts to lose accuracy at the margin.",
    "study3-lif": "The scan itself can be wrong right at the line. That is why every Let It Flow case arrives with the untouched original scan beside it. Your technician sees what the scanner really captured before designing.",
    "study3-kind": "laboratory study",
    "study4-num": "1,777",
    "study4-text": "US dentists surveyed put poor fit at the margin at the top of the reasons crowns are remade.",
    "study4-lif": "Let It Flow starts every case there. The margin is already cleared and traced when your technician opens the file.",
    "study4-kind": "survey",
    "hiw-title": "Set up once, to fit your lab. Then every case arrives ready, your way.",
    "hiw-once": "Once",
    "hiw-each": "For every case",
    "hiw-setup-t": "Your lab profile",
    "hiw-setup": "In one click, the software reads the settings of your exocad projects, practice by practice, and learns how you make your dies. Never the scans.",
    "hiw-s1-t": "The scan comes in",
    "hiw-s1": "The dentist scans as usual, with Medit or Alliedstar. Blood, saliva or a scrap of gum can stick to the die.",
    "hiw-s2-t": "Cleaned and traced",
    "hiw-s2": "What stuck to the die is removed, the gum cleared and the margin traced to your settings. Left on the die, it would be copied into the crown and leave a void once it is seated.",
    "hiw-s3-t": "Removable die, ready for exocad",
    "hiw-s3": "Cut the way you cut yours, it is ready to print and opens in exocad for checking. Undercuts are blocked out first, then the cement gap is added.",
    "hiw-l-crown": "Crown thickness",
    "hiw-l-gap": "Cement gap",
    "hiw-l-margin": "Margin",
    "hiw-l-cut": "Removed",
    "hiw-l-traced": "Margin traced",
    "hiw-l-add": "To fill",
    "hiw-l-axis": "Insertion axis",
    "hiw-l-under": "Undercut",
    "hiw-l-debris": "Blood, saliva or gum",
    "hiw-l-gumline": "Gum over the margin",
    "hiw-l-block": "Undercut blocked out",
    "team-title": "Built by a dentist and an AI engineer",
    "team-sub": "Clinical experience in dentistry decides what we automate. Our own research in 3D computer vision and geometric deep learning makes it work.",
    "team-radu": "Dentist since 1994 · President",
    "team-tudor": "3D computer vision engineer · R&D lead",
    "partners-label": "Supported by",
    "social-label": "Follow us",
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
    "collab-text": "Try Let It Flow on your own scans before the launch and help us shape it. Built with you, it will fit the way your lab works, and you will get preferential terms when it comes out.",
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
    "nav-cta-text": "Prendre rendez-vous à l’IDS",
    "nav-cta-short": "IDS 2027",
    "hero-title": "Vos scans arrivent propres, la limite déjà tracée.",
    "hero-sub": "Let It Flow nettoie chaque scan intra-oral avant qu’il n’arrive chez vous et trace la limite cervicale. Vous ouvrez le cas dans exocad, à côté du scan d’origine, et vous passez directement à la couronne.",
    "hero-cta": "Prendre rendez-vous à l’IDS",
    "hero-cta2": "Voir la preuve",
    "hero-ids": "Nous serons à l’IDS 2027 à Cologne, du 16 au 20 mars, hall 2.2, stand C078.",
    "ids-pop-title": "Rendez-vous à l’IDS 2027",
    "ids-pop-text": "Cologne, du 16 au 20 mars, hall 2.2, stand C078. Choisissez un créneau libre de 30 minutes.",
    "ids-pop-open": "Ouvrir dans Calendly",
    "proof-title": "À chaque cas, quelqu’un dégage les limites à la main.",
    "proof-text": "De vrais cas de laboratoire. À gauche du trait, le scan brut tel qu’il sort du scanner. À droite, le même cas nettoyé par un prothésiste, dans la même position. Le rouge montre ce qu’il a enlevé, et plus c’est rouge, plus c’était loin de la surface finale. C’est ce travail que Let It Flow fait à sa place.",
    "badge-before": "Brut, tel que scanné",
    "badge-after": "Nettoyé",
    "cases-label": "Choisir un cas",
    "case-1": "Maxillaire",
    "case-2": "Mandibule",
    "compare-label": "Comparer le scan brut et le modèle nettoyé",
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
    "study1-text": "des 2 612 refabrications ont été renvoyées pour l’adaptation marginale. Aucun autre motif ne revient aussi souvent. Pour les seules couronnes, c’est 37,5 %.",
    "study1-lif": "Une couronne ne s’adapte à la limite que si la limite est au bon endroit dans la conception. Let It Flow la trace sur chaque cas et laisse le scan d’origine à côté. Le prothésiste vérifie le tracé au lieu de le dessiner.",
    "study2-num": "55 %",
    "study2-text": "des erreurs relevées sur 1 157 empreintes étaient des erreurs critiques à la limite. La plus fréquente était de la gencive posée sur la limite.",
    "study2-lif": "C’est donc à la limite qu’il faut regarder en premier, et c’est là que Let It Flow travaille. Il dégage la gencive autour de chaque préparation et trace la limite, avec le scan d’origine à côté pour vérifier.",
    "study3-num": "0,5 mm",
    "study3-text": "sous la gencive, c’est la profondeur à partir de laquelle le scan perd en précision à la limite.",
    "study3-lif": "Le scan peut donc se tromper juste à la limite. C’est pour ça que chaque cas Let It Flow arrive avec le scan d’origine intact à côté. Le prothésiste voit ce que le scanner a vraiment capté avant de concevoir.",
    "study3-kind": "étude en laboratoire",
    "study4-num": "1 777",
    "study4-text": "dentistes américains interrogés placent le défaut d’adaptation à la limite en tête des causes de refabrication des couronnes.",
    "study4-lif": "Let It Flow commence chaque cas par là. La limite est déjà dégagée et tracée quand le prothésiste ouvre le dossier.",
    "study4-kind": "enquête",
    "hiw-title": "Réglé une fois, sur mesure pour votre labo. Ensuite, chaque cas arrive prêt, à votre façon.",
    "hiw-once": "Une fois",
    "hiw-each": "Pour chaque cas",
    "hiw-setup-t": "Votre profil labo",
    "hiw-setup": "En un clic, le logiciel lit les réglages de vos projets exocad, cabinet par cabinet, et apprend comment vous faites vos moignons. Jamais les scans.",
    "hiw-s1-t": "Le scan arrive",
    "hiw-s1": "Le dentiste scanne comme d’habitude, avec Medit ou Alliedstar. Du sang, de la salive ou un bout de gencive peuvent rester collés au moignon.",
    "hiw-s2-t": "Nettoyé et tracé",
    "hiw-s2": "Ce qui s’est collé au moignon est retiré, la gencive dégagée et la limite tracée selon vos réglages. Laissé sur le moignon, il serait recopié dans la couronne et laisserait un vide une fois posée.",
    "hiw-s3-t": "Moignon détachable, prêt pour exocad",
    "hiw-s3": "Découpé comme vous le faites, il est prêt à imprimer et s’ouvre dans exocad pour être vérifié. Les contre-dépouilles sont comblées d’abord, puis vient l’espace ciment.",
    "hiw-l-crown": "Épaisseur de la couronne",
    "hiw-l-gap": "Espace ciment",
    "hiw-l-margin": "Limite",
    "hiw-l-cut": "À retirer",
    "hiw-l-traced": "Limite tracée",
    "hiw-l-add": "À combler",
    "hiw-l-axis": "Axe d’insertion",
    "hiw-l-under": "Contre-dépouille",
    "hiw-l-debris": "Sang, salive ou gencive",
    "hiw-l-gumline": "Gencive sur la limite",
    "hiw-l-block": "Contre-dépouille comblée",
    "team-title": "Conçu par un chirurgien-dentiste et un ingénieur en IA",
    "team-sub": "L’expérience clinique en dentisterie décide de ce que nous automatisons. Notre recherche en vision 3D et en apprentissage profond géométrique le rend possible.",
    "team-radu": "Chirurgien-dentiste depuis 1994 · Président",
    "team-tudor": "Ingénieur en vision par ordinateur 3D · Responsable R&D",
    "partners-label": "Avec le soutien de",
    "social-label": "Suivez-nous",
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
    "collab-text": "Testez Let It Flow sur vos propres scans avant le lancement et aidez-nous à le façonner. Construit avec vous, il collera à la façon dont votre labo travaille, et vous profiterez de conditions préférentielles à sa sortie.",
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
    "nav-cta-text": "Termin auf der IDS vereinbaren",
    "nav-cta-short": "IDS 2027",
    "hero-title": "Ihre Scans kommen sauber an, die Präparationsgrenze schon gezogen.",
    "hero-sub": "Let It Flow bereinigt jeden Intraoralscan, bevor er bei Ihnen ankommt, und zieht die Präparationsgrenze. Sie öffnen den Fall in exocad neben dem Originalscan und machen direkt mit der Krone weiter.",
    "hero-cta": "Termin auf der IDS vereinbaren",
    "hero-cta2": "Den Beweis ansehen",
    "hero-ids": "Wir sind auf der IDS 2027 in Köln, vom 16. bis 20. März, Halle 2.2, Stand C078.",
    "ids-pop-title": "Treffen Sie uns auf der IDS 2027",
    "ids-pop-text": "Köln, 16. bis 20. März, Halle 2.2, Stand C078. Wählen Sie einen freien Termin von 30 Minuten.",
    "ids-pop-open": "In Calendly öffnen",
    "proof-title": "Bei jedem Fall legt jemand die Ränder von Hand frei.",
    "proof-text": "Echte Laborfälle. Links vom Strich der Rohscan, so wie er aus dem Scanner kam. Rechts derselbe Fall, von einem Zahntechniker bereinigt, in derselben Lage. Rot zeigt, was entfernt wurde, und je röter, desto weiter lag es von der Endfläche entfernt. Genau diese Arbeit übernimmt Let It Flow.",
    "badge-before": "Roh, wie gescannt",
    "badge-after": "Bereinigt",
    "cases-label": "Fall auswählen",
    "case-1": "Oberkiefer",
    "case-2": "Unterkiefer",
    "compare-label": "Rohscan und bereinigtes Modell vergleichen",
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
    "study1-text": "der 2.612 Neuanfertigungen gingen wegen der Randpassung zurück. Kein anderer Grund kam so oft vor. Bei Kronen allein waren es 37,5 %.",
    "study1-lif": "Eine Krone passt am Rand nur, wenn die Präparationsgrenze in der Konstruktion an der richtigen Stelle liegt. Let It Flow zieht sie bei jedem Fall und legt den Originalscan daneben. Der Techniker prüft die Linie, statt sie selbst zu zeichnen.",
    "study2-num": "55 %",
    "study2-text": "der Fehler an 1.157 Abformungen waren kritische Fehler an der Präparationsgrenze. Am häufigsten lag Zahnfleisch über der Grenze.",
    "study2-lif": "An der Grenze lohnt sich also der erste Blick, und genau dort arbeitet Let It Flow. Es legt das Zahnfleisch um jede Präparation frei und zieht die Grenze, mit dem Originalscan daneben zur Kontrolle.",
    "study3-num": "0,5 mm",
    "study3-text": "unter dem Zahnfleisch: Ab dieser Tiefe verliert der Scan an der Grenze an Genauigkeit.",
    "study3-lif": "Der Scan kann also genau an der Grenze danebenliegen. Deshalb kommt jeder Fall von Let It Flow mit dem unveränderten Originalscan daneben. Der Techniker sieht, was der Scanner wirklich erfasst hat, bevor er konstruiert.",
    "study3-kind": "Laborstudie",
    "study4-num": "1.777",
    "study4-text": "befragte US-Zahnärzte setzen die mangelhafte Passung am Rand an die Spitze der Gründe, warum Kronen neu angefertigt werden.",
    "study4-lif": "Let It Flow beginnt jeden Fall genau dort. Die Grenze ist schon freigelegt und gezogen, wenn der Techniker den Fall öffnet.",
    "study4-kind": "Umfrage",
    "hiw-title": "Einmal auf Ihr Labor abgestimmt. Danach kommt jeder Fall fertig an, so wie Sie arbeiten.",
    "hiw-once": "Einmal",
    "hiw-each": "Für jeden Fall",
    "hiw-setup-t": "Ihr Laborprofil",
    "hiw-setup": "Mit einem Klick liest die Software die Einstellungen Ihrer exocad-Projekte, Praxis für Praxis, und lernt, wie Sie Ihre Stümpfe anlegen. Nie die Scans.",
    "hiw-s1-t": "Der Scan kommt an",
    "hiw-s1": "Die Praxis scannt wie gewohnt, mit Medit oder Alliedstar. Blut, Speichel oder ein Stück Zahnfleisch können am Stumpf haften.",
    "hiw-s2-t": "Bereinigt und gezogen",
    "hiw-s2": "Was am Stumpf haftet, wird entfernt, das Zahnfleisch freigelegt und die Grenze nach Ihren Einstellungen gezogen. Bliebe es auf dem Stumpf, würde es in die Krone übernommen und hinterließe nach dem Einsetzen einen Hohlraum.",
    "hiw-s3-t": "Herausnehmbarer Stumpf, bereit für exocad",
    "hiw-s3": "Gesägt wie bei Ihnen, ist er druckfertig und lässt sich in exocad prüfen. Erst werden Unterschnitte ausgeblockt, dann kommt der Zementspalt.",
    "hiw-l-crown": "Wandstärke der Krone",
    "hiw-l-gap": "Zementspalt",
    "hiw-l-margin": "Präparationsgrenze",
    "hiw-l-cut": "Wird entfernt",
    "hiw-l-traced": "Grenze gezogen",
    "hiw-l-add": "Auffüllen",
    "hiw-l-axis": "Einschubachse",
    "hiw-l-under": "Unterschnitt",
    "hiw-l-debris": "Blut, Speichel oder Zahnfleisch",
    "hiw-l-gumline": "Zahnfleisch über der Grenze",
    "hiw-l-block": "Unterschnitt ausgeblockt",
    "team-title": "Entwickelt von einem Zahnarzt und einem KI-Ingenieur",
    "team-sub": "Klinische Erfahrung entscheidet, was wir automatisieren. Eigene Forschung in 3D-Computer-Vision und geometrischem Deep Learning setzt es um.",
    "team-radu": "Zahnarzt seit 1994 · Präsident",
    "team-tudor": "Ingenieur für 3D-Computer-Vision · Leiter F&E",
    "partners-label": "Unterstützt von",
    "social-label": "Folgen Sie uns",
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
    "collab-text": "Testen Sie Let It Flow vor dem Start mit Ihren eigenen Scans und gestalten Sie es mit. Mit Ihnen entwickelt, passt es zur Arbeitsweise Ihres Labors, und Sie erhalten zum Marktstart Vorzugskonditionen.",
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
    "nav-cta-text": "Pedir cita en la IDS",
    "nav-cta-short": "IDS 2027",
    "hero-title": "Sus escaneos llegan limpios, con la línea de terminación ya trazada.",
    "hero-sub": "Let It Flow limpia cada escaneo intraoral antes de que llegue a su laboratorio y traza la línea de terminación. Abre el caso en exocad junto al escaneo original y pasa directamente a la corona.",
    "hero-cta": "Pedir cita en la IDS",
    "hero-cta2": "Ver la prueba",
    "hero-ids": "Estaremos en la IDS 2027 en Colonia, del 16 al 20 de marzo, pabellón 2.2, stand C078.",
    "ids-pop-title": "Reúnase con nosotros en la IDS 2027",
    "ids-pop-text": "Colonia, del 16 al 20 de marzo, pabellón 2.2, stand C078. Elija un hueco libre de 30 minutos.",
    "ids-pop-open": "Abrir en Calendly",
    "proof-title": "En cada caso, alguien despeja los márgenes a mano.",
    "proof-text": "Casos reales de laboratorio. A la izquierda de la línea, el escaneo en bruto tal como salió del escáner. A la derecha, el mismo caso limpiado por un técnico, en la misma posición. El rojo muestra lo que se recortó, y cuanto más rojo, más lejos estaba de la superficie final. Ese es el trabajo que Let It Flow hace por él.",
    "badge-before": "Escaneo en bruto",
    "badge-after": "Limpio",
    "cases-label": "Elegir un caso",
    "case-1": "Maxilar",
    "case-2": "Mandíbula",
    "compare-label": "Comparar el escaneo en bruto con el modelo limpio",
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
    "study1-text": "de las 2.612 repeticiones se devolvieron por el ajuste marginal. Ningún otro motivo apareció tanto. Solo en coronas, fue el 37,5 %.",
    "study1-lif": "Una corona solo ajusta en el margen si la línea de terminación está en el lugar correcto del diseño. Let It Flow la traza en cada caso y deja el escaneo original al lado. El técnico revisa la línea en vez de dibujarla.",
    "study2-num": "55 %",
    "study2-text": "de los errores hallados en 1.157 impresiones fueron errores críticos en la línea de terminación. El más frecuente fue encía sobre la línea.",
    "study2-lif": "Por eso la línea de terminación es lo primero que hay que mirar, y es ahí donde trabaja Let It Flow. Despeja la encía alrededor de cada preparación y traza la línea, con el escaneo original al lado para comprobar.",
    "study3-num": "0,5 mm",
    "study3-text": "bajo la encía es la profundidad a partir de la cual el escaneo pierde precisión en el margen.",
    "study3-lif": "El escaneo puede fallar justo en la línea. Por eso cada caso de Let It Flow llega con el escaneo original intacto al lado. El técnico ve lo que el escáner captó de verdad antes de diseñar.",
    "study3-kind": "estudio de laboratorio",
    "study4-num": "1.777",
    "study4-text": "dentistas de EE. UU. encuestados sitúan el mal ajuste en el margen en el primer puesto de los motivos para rehacer coronas.",
    "study4-lif": "Let It Flow empieza cada caso por ahí. El margen ya está despejado y trazado cuando el técnico abre el caso.",
    "study4-kind": "encuesta",
    "hiw-title": "Se ajusta una vez, a la medida de su laboratorio. Después, cada caso llega listo, a su manera.",
    "hiw-once": "Una vez",
    "hiw-each": "Para cada caso",
    "hiw-setup-t": "El perfil de su laboratorio",
    "hiw-setup": "En un clic, el software lee los ajustes de sus proyectos exocad, clínica por clínica, y aprende cómo hace sus muñones. Nunca los escaneos.",
    "hiw-s1-t": "Llega el escaneo",
    "hiw-s1": "El dentista escanea como siempre, con Medit o Alliedstar. Sangre, saliva o un trozo de encía pueden quedar pegados al muñón.",
    "hiw-s2-t": "Limpio y trazado",
    "hiw-s2": "Lo que quedó pegado al muñón se retira, la encía se despeja y el margen se traza según sus ajustes. Si se quedara en el muñón, se copiaría en la corona y dejaría un hueco una vez colocada.",
    "hiw-s3-t": "Muñón removible, listo para exocad",
    "hiw-s3": "Cortado como usted lo hace, está listo para imprimir y se abre en exocad para revisarlo. Primero se rellenan las retenciones, después el espacio de cemento.",
    "hiw-l-crown": "Grosor de la corona",
    "hiw-l-gap": "Espacio de cemento",
    "hiw-l-margin": "Margen",
    "hiw-l-cut": "Se retira",
    "hiw-l-traced": "Línea trazada",
    "hiw-l-add": "A rellenar",
    "hiw-l-axis": "Eje de inserción",
    "hiw-l-under": "Retención",
    "hiw-l-debris": "Sangre, saliva o encía",
    "hiw-l-gumline": "Encía sobre el margen",
    "hiw-l-block": "Retención rellenada",
    "team-title": "Creado por un dentista y un ingeniero de IA",
    "team-sub": "La experiencia clínica decide lo que automatizamos. Nuestra investigación en visión artificial 3D y aprendizaje profundo geométrico lo hace posible.",
    "team-radu": "Dentista desde 1994 · Presidente",
    "team-tudor": "Ingeniero de visión artificial 3D · Responsable de I+D",
    "partners-label": "Con el apoyo de",
    "social-label": "Síganos",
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
    "collab-text": "Pruebe Let It Flow con sus propios escaneos antes del lanzamiento y ayúdenos a darle forma. Hecho con usted, se ajustará a la manera de trabajar de su laboratorio, y tendrá condiciones preferentes cuando salga.",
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
    "nav-cta-text": "Fissare un incontro all’IDS",
    "nav-cta-short": "IDS 2027",
    "hero-title": "Le vostre scansioni arrivano pulite, con la linea di finitura già tracciata.",
    "hero-sub": "Let It Flow pulisce ogni scansione intraorale prima che arrivi in laboratorio e traccia la linea di finitura. Aprite il caso in exocad accanto alla scansione originale e passate subito alla corona.",
    "hero-cta": "Fissare un incontro all’IDS",
    "hero-cta2": "Vedi la prova",
    "hero-ids": "Saremo all’IDS 2027 a Colonia, dal 16 al 20 marzo, padiglione 2.2, stand C078.",
    "ids-pop-title": "Incontriamoci all’IDS 2027",
    "ids-pop-text": "Colonia, dal 16 al 20 marzo, padiglione 2.2, stand C078. Scegliete uno spazio libero di 30 minuti.",
    "ids-pop-open": "Apri in Calendly",
    "proof-title": "In ogni caso, qualcuno libera i margini a mano.",
    "proof-text": "Casi reali di laboratorio. A sinistra della linea, la scansione grezza così come è uscita dallo scanner. A destra, lo stesso caso pulito da un odontotecnico, nella stessa posizione. Il rosso mostra ciò che è stato rimosso, e più è rosso, più era lontano dalla superficie finale. È questo il lavoro che Let It Flow fa al suo posto.",
    "badge-before": "Grezzo, come scansionato",
    "badge-after": "Pulito",
    "cases-label": "Scegli un caso",
    "case-1": "Mascellare",
    "case-2": "Mandibola",
    "compare-label": "Confrontare la scansione grezza con il modello pulito",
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
    "study1-text": "dei 2.612 rifacimenti sono tornati per l’adattamento marginale. Nessun altro motivo è comparso così spesso. Per le sole corone, il 37,5%.",
    "study1-lif": "Una corona si adatta al margine solo se la linea di finitura è nel punto giusto del progetto. Let It Flow la traccia su ogni caso e lascia accanto la scansione originale. L’odontotecnico controlla la linea invece di disegnarla.",
    "study2-num": "55%",
    "study2-text": "degli errori trovati su 1.157 impronte erano errori critici sulla linea di finitura. Il più frequente era gengiva sopra la linea.",
    "study2-lif": "La linea di finitura è quindi la prima cosa da guardare, ed è lì che lavora Let It Flow. Libera la gengiva intorno a ogni preparazione e traccia la linea, con la scansione originale accanto per il controllo.",
    "study3-num": "0,5 mm",
    "study3-text": "sotto la gengiva è la profondità oltre la quale la scansione perde precisione al margine.",
    "study3-lif": "La scansione può quindi sbagliare proprio sulla linea. Per questo ogni caso Let It Flow arriva con la scansione originale intatta accanto. L’odontotecnico vede ciò che lo scanner ha davvero acquisito prima di progettare.",
    "study3-kind": "studio di laboratorio",
    "study4-num": "1.777",
    "study4-text": "dentisti statunitensi intervistati mettono il cattivo adattamento al margine in cima ai motivi di rifacimento delle corone.",
    "study4-lif": "Let It Flow parte sempre da lì. Il margine è già liberato e tracciato quando l’odontotecnico apre il caso.",
    "study4-kind": "sondaggio",
    "hiw-title": "Impostato una volta, su misura per il vostro laboratorio. Poi ogni caso arriva pronto, a modo vostro.",
    "hiw-once": "Una volta",
    "hiw-each": "Per ogni caso",
    "hiw-setup-t": "Il profilo del laboratorio",
    "hiw-setup": "In un clic, il software legge le impostazioni dei vostri progetti exocad, studio per studio, e impara come fate i vostri monconi. Mai le scansioni.",
    "hiw-s1-t": "Arriva la scansione",
    "hiw-s1": "Il dentista scansiona come sempre, con Medit o Alliedstar. Sangue, saliva o un lembo di gengiva possono restare attaccati al moncone.",
    "hiw-s2-t": "Pulito e tracciato",
    "hiw-s2": "Ciò che è rimasto attaccato al moncone viene tolto, la gengiva liberata e il margine tracciato secondo le vostre impostazioni. Se restasse sul moncone, verrebbe copiato nella corona e lascerebbe un vuoto una volta cementata.",
    "hiw-s3-t": "Moncone sfilabile, pronto per exocad",
    "hiw-s3": "Tagliato come lo fate voi, è pronto da stampare e si apre in exocad per il controllo. Prima si colmano i sottosquadri, poi lo spazio per il cemento.",
    "hiw-l-crown": "Spessore della corona",
    "hiw-l-gap": "Spazio cemento",
    "hiw-l-margin": "Margine",
    "hiw-l-cut": "Da rimuovere",
    "hiw-l-traced": "Linea tracciata",
    "hiw-l-add": "Da colmare",
    "hiw-l-axis": "Asse di inserzione",
    "hiw-l-under": "Sottosquadro",
    "hiw-l-debris": "Sangue, saliva o gengiva",
    "hiw-l-gumline": "Gengiva sul margine",
    "hiw-l-block": "Sottosquadro colmato",
    "team-title": "Creato da un dentista e da un ingegnere IA",
    "team-sub": "L’esperienza clinica decide cosa automatizziamo. La nostra ricerca in visione artificiale 3D e deep learning geometrico lo rende possibile.",
    "team-radu": "Dentista dal 1994 · Presidente",
    "team-tudor": "Ingegnere di visione artificiale 3D · Responsabile R&S",
    "partners-label": "Con il supporto di",
    "social-label": "Seguiteci",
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
    "collab-text": "Provate Let It Flow sulle vostre scansioni prima del lancio e aiutateci a dargli forma. Costruito con voi, si adatterà al modo di lavorare del vostro laboratorio, e avrete condizioni agevolate al momento dell’uscita.",
    "collab-cta": "Contattateci",
    "login-title": "Accedete con l’account del vostro scanner",
    "login-note": "Medit Link si apre sul sito di Medit. Per Alliedstar, scriveteci.",
    "consent-title": "Cookie di analisi",
    "consent-text": "Vorremmo misurare l'uso di questo sito con ContentSquare. Nulla viene caricato senza il vostro consenso.",
    "consent-more": "Scopri di più",
    "consent-no": "Rifiuta",
    "consent-yes": "Accetta"
  },
  "ro": {
    "skip": "Sari la conținut",
    "nav-demo": "Dovada",
    "nav-how": "Cum funcționează",
    "nav-faq": "Întrebări",
    "nav-cta-text": "Programați o întâlnire la IDS",
    "nav-cta-short": "IDS 2027",
    "hero-title": "Scanările vă ajung curate, cu limita deja trasată.",
    "hero-sub": "Let It Flow curăță fiecare scanare intraorală înainte să ajungă în laborator și trasează limita preparației. Deschideți cazul în exocad, lângă scanarea originală, și treceți direct la coroană.",
    "hero-cta": "Programați o întâlnire la IDS",
    "hero-cta2": "Vedeți dovada",
    "hero-ids": "Vom fi la IDS 2027 la Köln, între 16 și 20 martie, hala 2.2, standul C078.",
    "ids-pop-title": "Întâlnire la IDS 2027",
    "ids-pop-text": "Köln, între 16 și 20 martie, hala 2.2, standul C078. Alegeți un interval liber de 30 de minute.",
    "ids-pop-open": "Deschide în Calendly",
    "proof-title": "La fiecare caz, cineva curăță marginile de mână.",
    "proof-text": "Cazuri reale de laborator. În stânga liniei, scanarea brută, așa cum a ieșit din scanner. În dreapta, același caz curățat de un tehnician, în aceeași poziție. Roșul arată ce s-a tăiat, și cu cât e mai roșu, cu atât era mai departe de suprafața finală. Aceasta este munca pe care o preia Let It Flow.",
    "badge-before": "Brut, așa cum a fost scanat",
    "badge-after": "Curățat",
    "cases-label": "Alegeți un caz",
    "case-1": "Maxilar",
    "case-2": "Mandibulă",
    "compare-label": "Comparați scanarea brută cu modelul curățat",
    "legend-kept": "Păstrat",
    "legend-cut": "Tăiat, între 0,05 mm și peste 1 mm față de suprafața finală",
    "proof-quip": "Trageți de linie. Scanarea nu mușcă.",
    "gain1-title": "Țesuturi moi eliminate",
    "gain1-text": "Surplusul de obraz, limbă și gingie prins în jurul arcadei este tăiat.",
    "gain2-title": "Limita cervicală pusă în evidență",
    "gain2-text": "Limita fiecărei preparații iese în evidență, gata de trasat în programul de CAD.",
    "gain3-title": "Retenții umplute",
    "gain3-text": "Retențiile din jurul fiecărei preparații sunt blocate, iar modelul este gata pentru proiectare.",
    "proof-stat": "Let It Flow este gândit să facă asta înainte să primiți cazul.",
    "study-title": "Coroanele se întorc din cauza marginii.",
    "study1-num": "29,5%",
    "study1-text": "din cele 2.612 refaceri au fost trimise înapoi pentru adaptarea marginală. Niciun alt motiv nu a apărut atât de des. Doar la coroane, procentul a fost de 37,5%.",
    "study1-lif": "O coroană se adaptează la margine doar dacă limita stă la locul ei în proiect. Let It Flow o trasează la fiecare caz și lasă scanarea originală alături. Tehnicianul verifică linia în loc să o deseneze.",
    "study2-num": "55%",
    "study2-text": "dintre erorile găsite pe 1.157 de amprente au fost erori critice la limita preparației. Cea mai frecventă era gingia așezată peste linie.",
    "study2-lif": "Limita este deci primul loc la care trebuie să vă uitați, și exact acolo lucrează Let It Flow. Eliberează gingia din jurul fiecărei preparații și trasează linia, cu scanarea originală alături pentru verificare.",
    "study3-num": "0,5 mm",
    "study3-text": "sub gingie este punctul de la care scanarea începe să piardă precizie la margine.",
    "study3-lif": "Scanarea poate greși chiar pe linie. De aceea fiecare caz Let It Flow vine cu scanarea originală, neatinsă, alături. Tehnicianul vede ce a prins de fapt scannerul înainte să proiecteze.",
    "study3-kind": "studiu de laborator",
    "study4-num": "1.777",
    "study4-text": "medici dentiști din SUA chestionați pun adaptarea proastă la margine pe primul loc între motivele de refacere a coroanelor.",
    "study4-lif": "Let It Flow începe fiecare caz de acolo. Limita este deja eliberată și trasată când tehnicianul deschide cazul.",
    "study4-kind": "sondaj",
    "hiw-title": "Configurat o dată, pe măsura laboratorului dumneavoastră. Apoi fiecare caz sosește gata, așa cum lucrați.",
    "hiw-once": "O dată",
    "hiw-each": "Pentru fiecare caz",
    "hiw-setup-t": "Profilul laboratorului",
    "hiw-setup": "Cu un clic, programul citește setările proiectelor dumneavoastră exocad, cabinet cu cabinet, și învață cum vă faceți bonturile. Niciodată scanările.",
    "hiw-s1-t": "Sosește scanarea",
    "hiw-s1": "Medicul scanează ca de obicei, cu Medit sau Alliedstar. Sânge, salivă sau o bucată de gingie pot rămâne lipite de bont.",
    "hiw-s2-t": "Curățat și trasat",
    "hiw-s2": "Ce s-a lipit de bont este îndepărtat, gingia eliberată și limita trasată după setările dumneavoastră. Lăsat pe bont, ar fi copiat în coroană și ar lăsa un gol după fixare.",
    "hiw-s3-t": "Bont detașabil, gata pentru exocad",
    "hiw-s3": "Decupat așa cum îl decupați dumneavoastră, este gata de imprimat și se deschide în exocad pentru verificare. Întâi se umplu retențiile, apoi se adaugă spațiul pentru ciment.",
    "hiw-l-crown": "Grosimea coroanei",
    "hiw-l-gap": "Spațiu ciment",
    "hiw-l-margin": "Limită",
    "hiw-l-cut": "Se îndepărtează",
    "hiw-l-traced": "Limită trasată",
    "hiw-l-add": "De umplut",
    "hiw-l-axis": "Axa de inserție",
    "hiw-l-under": "Retenție",
    "hiw-l-debris": "Sânge, salivă sau gingie",
    "hiw-l-gumline": "Gingie peste limită",
    "hiw-l-block": "Retenție umplută",
    "team-title": "Construit de un medic dentist și un inginer în IA",
    "team-sub": "Experiența clinică în stomatologie decide ce automatizăm. Cercetarea noastră în viziune computerizată 3D și învățare profundă geometrică face ca totul să funcționeze.",
    "team-radu": "Medic dentist din 1994 · Președinte",
    "team-tudor": "Inginer în viziune computerizată 3D · Coordonator cercetare-dezvoltare",
    "partners-label": "Cu sprijinul",
    "social-label": "Urmăriți-ne",
    "faq-title": "Întrebări de la laboratoare și medici dentiști",
    "faq-q1": "Ce face Let It Flow?",
    "faq-a1": "Let It Flow curăță automat amprentele dentare digitale. Elimină zgomotul și artefactele de țesut moale și scoate în evidență limita cervicală, astfel încât tehnicianul primește un model gata pentru proiectarea coroanei.",
    "faq-q2": "Cu ce scanere și programe funcționează?",
    "faq-a2": "Ne conectăm la platformele cloud ale mai multor mărci importante de scanere intraorale. Modelul curățat se deschide în programul de CAD dentar pe care îl folosiți deja.",
    "faq-q3": "Pentru cine este?",
    "faq-a3": "În primul rând pentru laboratoarele de tehnică dentară, apoi pentru medicii dentiști care proiectează restaurări în cabinet. Analiza ortodontică este în planurile noastre.",
    "faq-q4": "Când este disponibil și cât costă?",
    "faq-a4": "Versiunea beta se deschide pe 15 iunie 2027. Fiecare produs va fi vândut ca abonament lunar sau anual, cu o perioadă de probă gratuită de 14 zile pe propriile scanări. Programați o demonstrație ca să fiți printre primii care îl testează.",
    "beta-title": "Beta privată, iunie 2027.",
    "beta-text": "Duceți laboratorul la nivelul următor prin automatizare. Vă conectați cu contul scannerului: fără export, fără încărcare, fără clicuri.",
    "cd-label": "Disponibil în",
    "cd-unit-days": "Zile",
    "cd-unit-hours": "Ore",
    "cd-unit-mins": "Min",
    "cd-tagline": "Lansarea beta — <strong>15 iunie 2027</strong>",
    "booking-title": "Programați o demonstrație",
    "booking-confirm": "✓ Confirmare pe e-mail",
    "bform-lbl-name": "Numele dumneavoastră",
    "bform-lbl-email": "E-mail",
    "bform-submit": "Programați pe Calendly →",
    "slots-pick": "Alegeți mai întâi o dată",
    "footer-tagline": "Preprocesare cu IA a scanărilor intraorale pentru laboratoare și cabinete dentare.",
    "footer-col1-title": "Produs",
    "footer-col2-title": "Contact",
    "footer-col3-title": "Unde ne găsiți",
    "footer-how": "Cum funcționează",
    "footer-before-after": "Dovada",
    "footer-demo": "Programați o demonstrație",
    "footer-faq": "Întrebări",
    "footer-api": "Acces API",
    "footer-map-cta": "Deschideți în Google Maps →",
    "footer-copy": "© 2026 Let It Flow Dental Tech SAS. Toate drepturile rezervate.",
    "footer-privacy": "Politica de confidențialitate",
    "footer-legal": "Mențiuni legale",
    "footer-cookies": "Setări cookie",
    "footer-quip": "Niciun bont nu a avut de suferit în timpul realizării acestei pagini.",
    "dock-collab": "Colaborați",
    "dock-login": "Conectare",
    "dock-close": "Închide",
    "collab-title": "Deveniți laborator partener de dezvoltare",
    "collab-text": "Testați Let It Flow pe propriile scanări înainte de lansare și ajutați-ne să îl modelăm. Construit împreună cu dumneavoastră, se va potrivi modului în care lucrează laboratorul, iar la lansare veți beneficia de condiții preferențiale.",
    "collab-cta": "Contactați-ne",
    "login-title": "Conectați-vă cu contul scannerului",
    "login-note": "Medit Link se deschide pe site-ul Medit. Pentru Alliedstar, scrieți-ne.",
    "consent-title": "Cookie-uri de analiză",
    "consent-text": "Am dori să măsurăm, cu ContentSquare, cum folosesc vizitatorii acest site. Nu se încarcă nimic dacă nu acceptați.",
    "consent-more": "Aflați mai multe",
    "consent-no": "Refuz",
    "consent-yes": "Accept"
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
  // one button per case: swap both renders, keep the line where it is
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

/* Workflow cross-sections: the lines draw in each time a card comes into view. */
(function initSections() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('.wf-fig').forEach(fig => {
    fig.classList.add('will-draw');
    new IntersectionObserver(es => es.forEach(e => fig.classList.toggle('is-drawn', e.isIntersecting)), { threshold: 0.35 }).observe(fig);
  });
})();

/* Workflow cards: while the section is held on screen, vertical scrolling slides the cards sideways,
   so every step gets seen. Without motion, or when the section is taller than the window, the cards stay as they are. */
(function initHowScroll() {
  const sec = document.querySelector('.hiw');
  const wrap = sec && sec.querySelector('.wrap');
  const row = sec && sec.querySelector('.wf');
  const cards = row ? row.querySelectorAll('.wf-card') : [];
  if (!cards.length || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const nav = document.querySelector('.nav');
  const run = document.createElement('div');
  run.setAttribute('aria-hidden', 'true');
  wrap.after(run);
  let dist = 0, start = 0, ticking = false, lastW = 0;
  function update() {
    ticking = false;
    if (!dist) return;
    const p = Math.min(1, Math.max(0, (window.scrollY - start) / dist));
    row.style.transform = 'translate3d(' + (-p * dist).toFixed(1) + 'px,0,0)';
  }
  function layout() {
    lastW = window.innerWidth;
    sec.classList.add('is-pinned');
    row.style.transform = 'none';
    run.style.height = '0px';
    const navH = nav ? nav.getBoundingClientRect().height : 0;
    const vh = window.innerHeight;
    const wh = wrap.getBoundingClientRect().height;
    const wr = wrap.getBoundingClientRect();
    const padR = parseFloat(getComputedStyle(wrap).paddingRight) || 0;
    dist = Math.max(0, cards[cards.length - 1].getBoundingClientRect().right - (wr.right - padR));
    if (dist < 8 || wh > vh - navH) {
      sec.classList.remove('is-pinned');
      row.style.transform = '';
      dist = 0;
      return;
    }
    const top = navH + Math.max(0, (vh - navH - wh) / 2);
    sec.style.setProperty('--hs-top', top.toFixed(0) + 'px');
    run.style.height = dist.toFixed(0) + 'px';
    const padT = parseFloat(getComputedStyle(sec).paddingTop) || 0;
    start = sec.getBoundingClientRect().top + window.scrollY + padT - top;
    update();
  }
  let t = 0;
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener('resize', () => {
    clearTimeout(t);
    t = setTimeout(() => { if (window.innerWidth !== lastW || !dist) layout(); }, 150);
  });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
  addEventListener('load', layout);
  layout();
})();

/* IDS 2027 booking: the IDS buttons open a window with the Calendly calendar, loaded only on that click.
   Without script, or without <dialog>, the buttons open Calendly in a new tab. */
(function initIdsBooking() {
  const dlg = document.getElementById('ids-pop');
  if (!dlg || typeof dlg.showModal !== 'function') return;
  const IDS_BOOKING_URL = 'https://calendly.com/letitflow-support/30min';
  const frame = dlg.querySelector('.ids-pop-frame');
  document.querySelectorAll('[data-ids-book]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    if (!frame.firstChild) {
      const f = document.createElement('iframe');
      f.src = IDS_BOOKING_URL + '?embed_domain=' + encodeURIComponent(location.hostname || 'letitflow.tech') + '&embed_type=Inline&month=2027-03';
      f.title = dlg.querySelector('h2').textContent;
      frame.appendChild(f);
    }
    dlg.showModal();
  }));
  dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('[data-close]')) dlg.close(); });
})();
