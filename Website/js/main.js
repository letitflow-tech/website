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
    "hero-title": "Every intraoral scan arrives cleaned, with the subgingival margin already traced.",
    "hero-cta": "Book a meeting at IDS",
    "hero-cta2": "See the proof",
    "hero-ids": "We will be at IDS 2027 in Cologne, March 16 to 20, hall 2.2, stand C078.",
    "proof-title": "No more searching for the subgingival margin by hand. Let It Flow highlights and traces it for you.",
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
    "gain2-title": "Subgingival margin highlighted",
    "gain2-text": "On each preparation, the gingiva is moved aside and the margin it covered is highlighted and traced.",
    "gain3-title": "Undercuts filled",
    "gain3-text": "Undercuts around each preparation are filled, so the model is ready for design.",
    "proof-stat": "Let It Flow is built to do this before the case reaches you.",
    "study-title": "Poor fit at the margin is the leading cause of crown remakes.",
    "study1-num": "37.5%",
    "study1-text": "of the 1,518 remade crowns were sent back for a poor fit at the margin. No other reason was as frequent.",
    "study1-lif": "A crown fits at the margin only if the margin is placed correctly in the design. Let It Flow highlights and traces it on every case, even below the gingiva, and supplies the original scan for comparison. The technician checks the line instead of drawing it.",
    "study2-num": "55%",
    "study2-text": "of the errors found on 1,157 impressions were critical errors at the finish line. The most common was gingiva covering the line.",
    "study2-lif": "The finish line is the first place to look, and it is where Let It Flow works. On each preparation, it moves aside the gingiva that covers the line, highlights the subgingival margin and traces it, with the original scan supplied for checking.",
    "study3-num": "0.5 mm",
    "study3-text": "below the gingiva is the depth past which, without a retraction cord, two intraoral scanners lost accuracy at the margin.",
    "study3-lif": "Below the gingiva, the scan can be inaccurate precisely at the margin. Let It Flow highlights this subgingival margin, and every case comes with the untouched original scan, so that the technician sees what the scanner really recorded before designing.",
    "study3-kind": "laboratory study",
    "study4-num": "1,777",
    "study4-text": "US dentists answered the survey. On average, they ranked poor fit at the margin first among the reasons crowns are remade.",
    "study4-lif": "Let It Flow handles the margin first. When the technician opens the case, the subgingival margin is already highlighted and traced.",
    "study4-kind": "survey",
    "hiw-title": "Set up once for your lab, Let It Flow then prepares every case the way you work.",
    "hiw-once": "Once",
    "hiw-each": "For every case",
    "hiw-setup-t": "Your lab profile",
    "hiw-setup": "In one click, the software reads the settings of your exocad projects, practice by practice, and learns how you prepare your dies.",
    "hiw-s1-t": "The scan comes in",
    "hiw-s1": "The dentist takes the scan as usual, with Medit or Alliedstar. Residue on the die, such as blood, saliva or a fragment of gingiva, is removed, the gingiva is moved aside and the subgingival margin is highlighted.",
    "hiw-s3-t": "Removable die, ready for exocad",
    "hiw-s3": "The subgingival margin and the insertion axis are traced to your settings. This gives you a removable die cut the way you cut yours. It is ready to print and opens directly in exocad for checking.",
    "hiw-l-crown": "Crown thickness",
    "hiw-l-gap": "Cement gap",
    "hiw-l-margin": "Margin",
    "hiw-l-cut": "Removed",
    "hiw-l-traced": "Margin traced",
    "hiw-l-add": "To fill",
    "hiw-l-axis": "Insertion axis",
    "hiw-l-under": "Undercut",
    "hiw-l-debris": "Blood, saliva or gum",
    "hiw-l-gumline": "Gum over\nthe margin",
    "hiw-l-block": "Undercut filled",
    "team-title": "Built by a dentist and an AI engineer",
    "team-sub": "Clinical experience in dentistry decides what we automate. Our own research in 3D computer vision and geometric deep learning makes it work.",
    "team-radu": "Dentist since 1994 · President",
    "team-tudor": "3D computer vision engineer · R&D lead",
    "partners-label": "Supported by",
    "social-label": "Follow us",
    "faq-title": "Questions from labs and dentists",
    "faq-q1": "What does Let It Flow do?",
    "faq-a1": "Let It Flow cleans digital dental impressions automatically. It removes soft-tissue artefacts, moves the gingiva aside, highlights the subgingival margin and traces it, so the technician gets a model ready for crown design.",
    "faq-q2": "Which scanners and software does it work with?",
    "faq-a2": "Let It Flow works with scans taken with Medit and Alliedstar intraoral scanners. Each case opens in exocad for checking, and the original scan is supplied for comparison.",
    "faq-q3": "Who is it for?",
    "faq-a3": "Let It Flow is designed first for dental laboratories, and also for dentists who design restorations in their practice. Orthodontic analysis is on our roadmap.",
    "faq-q4": "When is it available, and how much does it cost?",
    "faq-a4": "The beta opens on June 15, 2027. Each product will be sold as a monthly or yearly subscription, with a 14-day free trial on your own scans. Book a demo to join the first testers.",
    "faq-q5": "Why is the margin hard to read on an intraoral scan?",
    "faq-a5": "Blood, saliva or gingiva can cover the margin when the scan is taken. Of the errors found on 1,157 impressions, 55% were critical errors at the finish line, and the most common was gingiva covering the line (Rau et al., JADA, 2017). A laboratory study also found that, without a retraction cord, two intraoral scanners lost accuracy at the margin deeper than 0.5 mm below the gingiva (Son, Son and Lee, Scientific Reports, 2022).",
    "faq-q6": "How does Let It Flow prepare a scan for CAD?",
    "faq-a6": "The software is set up once for each lab, by reading the settings of its exocad projects. For every case, it removes the residue on the die, moves the gingiva aside, highlights the subgingival margin and traces it to the lab’s settings. It then cuts a removable die the way the lab does, fills the undercuts, adds the cement gap and opens the case in exocad for checking.",
    "faq-q7": "Where can I meet Let It Flow at IDS 2027?",
    "faq-a7": "The team will be at IDS 2027 in Cologne, March 16 to 20, hall 2.2, stand C078. Half-hour meetings at the stand can be booked on this page, and the confirmation comes by email.",
    "faq-q8": "Does Let It Flow detect the margin line automatically?",
    "faq-a8": "Yes. On each prepared tooth in the intraoral scan, Let It Flow finds the preparation margin, also called the finish line or margin line, including when it lies under the gingiva. It traces the line and the insertion axis to the lab’s settings, cuts the removable die, blocks out the undercuts and adds the die spacer for the cement gap. The case then opens in exocad DentalCAD for crown design, with the original scan next to it.",
    "beta-title": "Book a meeting with us at IDS 2027.",
    "pubs-title": "Read our publications",
    "pub-remakes": "Why are crowns remade?",
    "pub-bad": "Poorly fitted",
    "pub-good": "Well fitted",
    "pub-gap": "Gap",
    "pub-sealed": "Sealed",
    "pub-remakes-desc": "Between 4 and 10 crowns in 100 go back to the lab, most often because the margin does not close on the tooth. What the studies show, and what it costs.",
    "pubs-more": "Read more",
    "beta-text": "We will meet you for half an hour at our stand to talk about your lab and a possible collaboration.",
    "cd-label": "IDS opens in",
    "cd-unit-days": "Days",
    "cd-unit-hours": "Hours",
    "cd-unit-mins": "Min",
    "cd-tagline": "Cologne, March 16 to 20, <strong>hall 2.2, stand C078</strong>",
    "booking-title": "Pick your time at the stand",
    "booking-confirm": "Email confirmation",
    "bform-lbl-name": "Your name",
    "bform-lbl-email": "Email",
    "bform-submit": "Confirm the meeting",
    "rdv-before": "If you would like to talk before the fair, <a href=\"mailto:support@letitflow.tech\" data-dock-open=\"dock-contact\">write to us</a>.",
    "rdv-done": "Your meeting: {date} at {time}, Cologne time. IDS 2027, hall 2.2, stand C078. Finish booking in the Calendly tab that just opened, the confirmation comes by email.",
    "slots-pick": "Select a date first",
    "footer-tagline": "AI preprocessing of intraoral scans for dental labs and clinics.",
    "footer-col1-title": "Product",
    "footer-col2-title": "Contact",
    "footer-col3-title": "Find us",
    "footer-how": "How it works",
    "footer-before-after": "The proof",
    "footer-demo": "Book a demo",
    "footer-faq": "FAQ",
    "footer-guides": "Guides",
    "footer-api": "API access",
    "footer-map-cta": "Open in Google Maps",
    "footer-copy": "© 2026 Let It Flow Dental Tech SAS. All rights reserved.",
    "footer-privacy": "Privacy Policy",
    "footer-legal": "Legal Notice",
    "footer-cookies": "Cookie settings",
    "footer-quip": "No dies were harmed in the making of this page.",
    "dock-collab": "Collaborate",
    "dock-login": "Log in",
    "dock-close": "Close",
    "contact-title": "Write to us",
    "contact-email": "Your email address",
    "contact-msg": "Your message",
    "contact-note": "Your address is used only to send you a summary of your message and to reply to you.",
    "contact-send": "Send the message",
    "contact-sending": "Sending…",
    "contact-sent": "Message sent. We will reply to the address you gave.",
    "contact-sent-recap": "Message sent. A summary has just been emailed to you, and we will reply to that address soon.",
    "contact-bad-address": "This email address cannot receive messages. Please check it and send again.",
    "contact-limit": "Too many messages have been sent from this address today. Please write to us directly at support@letitflow.tech.",
    "contact-error": "The message could not be sent. Please write to us directly at support@letitflow.tech.",
    "contact-alt": "You can also write to us at <a href=\"mailto:support@letitflow.tech\">support@letitflow.tech</a>.",
    "contact-copy": "Copy the address",
    "contact-copied": "Address copied",
    "dock-open": "Collaborate or contact us",
    "dock-contact": "Contact us",
    "dock-mail": "Write to us",
    "collab-title": "Become a development partner lab",
    "collab-text": "Test Let It Flow on your own scans before the launch and take part in its development. Built with you, it will match the way your lab works, and you will receive preferential terms at release.",
    "collab-cta": "Contact us",
    "login-title": "Log in with your scanner account",
    "login-note": "Medit Link opens on Medit’s site. For Alliedstar, write to us.",
    "consent-title": "Analytics cookies",
    "consent-text": "We would like to measure how visitors use this site with ContentSquare. Nothing is loaded unless you accept.",
    "consent-more": "Read our privacy policy",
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
    "hero-title": "Chaque scan intra-⁠oral arrive nettoyé, avec la limite sous-⁠gingivale déjà tracée.",
    "hero-cta": "Prendre rendez-vous à l’IDS",
    "hero-cta2": "Voir la preuve",
    "hero-ids": "Nous serons à l’IDS 2027 à Cologne, du 16 au 20 mars, hall 2.2, stand C078.",
    "proof-title": "Plus besoin de chercher la limite sous-gingivale à la main. Let It Flow la met en évidence et la trace pour vous.",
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
    "gain2-title": "Limite sous-gingivale mise en évidence",
    "gain2-text": "Sur chaque préparation, la gencive est écartée et la limite qu’elle recouvrait est mise en évidence et tracée.",
    "gain3-title": "Contre-dépouilles comblées",
    "gain3-text": "Les contre-dépouilles autour de chaque préparation sont comblées : le modèle est prêt pour la conception.",
    "proof-stat": "Let It Flow est conçu pour faire ce travail avant que le cas n’arrive chez vous.",
    "study-title": "Le défaut d’adaptation à la limite est la première cause de refabrication des couronnes.",
    "study1-num": "37,5 %",
    "study1-text": "des 1 518 couronnes refaites l’ont été pour un défaut d’adaptation à la limite. Aucun autre motif n’est aussi fréquent.",
    "study1-lif": "Une couronne ne s’adapte bien que si la limite est placée au bon endroit dans la conception. Let It Flow la met en évidence et la trace sur chaque cas, même sous la gencive, et fournit le scan d’origine pour comparaison. Le prothésiste vérifie le tracé au lieu de le dessiner.",
    "study2-num": "55 %",
    "study2-text": "des erreurs relevées sur 1 157 empreintes étaient des erreurs critiques à la limite. La plus fréquente était la présence de gencive sur la limite.",
    "study2-lif": "La limite est l’endroit où il faut regarder en premier, et c’est là qu’intervient Let It Flow. Sur chaque préparation, il écarte la gencive qui la recouvre, met en évidence la limite sous-gingivale et la trace, avec le scan d’origine fourni pour vérification.",
    "study3-num": "0,5 mm",
    "study3-text": "sous la gencive, c’est la profondeur au-delà de laquelle, sans fil de rétraction, deux scanners intra-oraux perdaient en précision à la limite.",
    "study3-lif": "Sous la gencive, le scan peut être inexact précisément à la limite. Let It Flow met en évidence cette limite sous-gingivale, et chaque cas est livré avec le scan d’origine intact, afin que le prothésiste voie ce que le scanner a réellement enregistré avant la conception.",
    "study3-kind": "étude en laboratoire",
    "study4-num": "1 777",
    "study4-text": "dentistes américains ont répondu à l’enquête. En moyenne, ils ont placé le défaut d’adaptation à la limite en premier parmi les causes de refabrication des couronnes.",
    "study4-lif": "Let It Flow traite la limite en premier. À l’ouverture du dossier, le prothésiste trouve la limite sous-gingivale déjà mise en évidence et tracée.",
    "study4-kind": "enquête",
    "hiw-title": "Réglé une seule fois pour votre laboratoire, Let It Flow prépare ensuite chaque cas comme vous le faites.",
    "hiw-once": "Une fois",
    "hiw-each": "Pour chaque cas",
    "hiw-setup-t": "Votre profil labo",
    "hiw-setup": "En un clic, le logiciel lit les réglages de vos projets exocad, cabinet par cabinet, et apprend votre façon de réaliser les moignons.",
    "hiw-s1-t": "Le scan arrive",
    "hiw-s1": "Le dentiste prend l’empreinte selon sa pratique habituelle, avec Medit ou Alliedstar. Les résidus sur le moignon, comme du sang, de la salive ou un fragment de gencive, sont retirés, la gencive est écartée et la limite sous-gingivale est mise en évidence.",
    "hiw-s3-t": "Moignon détachable, prêt pour exocad",
    "hiw-s3": "La limite sous-gingivale et l’axe d’insertion sont tracés selon vos réglages. Vous obtenez ainsi un moignon détachable, découpé selon votre méthode. Il est prêt à imprimer et s’ouvre directement dans exocad pour vérification.",
    "hiw-l-crown": "Épaisseur de\nla couronne",
    "hiw-l-gap": "Espace ciment",
    "hiw-l-margin": "Limite",
    "hiw-l-cut": "À retirer",
    "hiw-l-traced": "Limite tracée",
    "hiw-l-add": "À combler",
    "hiw-l-axis": "Axe d’insertion",
    "hiw-l-under": "Contre-dépouille",
    "hiw-l-debris": "Sang, salive ou gencive",
    "hiw-l-gumline": "Gencive sur\nla limite",
    "hiw-l-block": "Contre-dépouille comblée",
    "team-title": "Conçu par un chirurgien-dentiste et un ingénieur en IA",
    "team-sub": "L’expérience clinique en dentisterie décide de ce que nous automatisons. Notre recherche en vision 3D et en apprentissage profond géométrique le rend possible.",
    "team-radu": "Chirurgien-dentiste depuis 1994 · Président",
    "team-tudor": "Ingénieur en vision par ordinateur 3D · Responsable R&D",
    "partners-label": "Avec le soutien de",
    "social-label": "Suivez-nous",
    "faq-title": "Les questions des laboratoires et des dentistes",
    "faq-q1": "Que fait Let It Flow ?",
    "faq-a1": "Let It Flow nettoie automatiquement les empreintes dentaires numériques. Il supprime les artefacts de tissus mous, écarte la gencive, met en évidence la limite sous-gingivale et la trace, pour fournir au prothésiste un modèle prêt pour la conception de la couronne.",
    "faq-q2": "Avec quels scanners et logiciels fonctionne-t-il ?",
    "faq-a2": "Let It Flow fonctionne avec les scans pris sur les scanners intra-oraux Medit et Alliedstar. Chaque cas s’ouvre dans exocad pour vérification, et le scan d’origine est fourni pour comparaison.",
    "faq-q3": "À qui s'adresse-t-il ?",
    "faq-a3": "Let It Flow s’adresse d’abord aux laboratoires de prothèse, ainsi qu’aux chirurgiens-dentistes qui conçoivent leurs prothèses au cabinet. L’analyse orthodontique figure dans notre feuille de route.",
    "faq-q4": "Quand sera-t-il disponible, et combien coûte-t-il ?",
    "faq-a4": "La bêta ouvre le 15 juin 2027. Chaque produit sera proposé en abonnement mensuel ou annuel, avec un essai gratuit de 14 jours sur vos propres scans. Réservez une démo pour faire partie des premiers testeurs.",
    "faq-q5": "Pourquoi la limite est-elle difficile à lire sur un scan intra-oral ?",
    "faq-a5": "Du sang, de la salive ou de la gencive peuvent recouvrir la limite au moment du scan. Parmi les erreurs relevées sur 1 157 empreintes, 55 % étaient des erreurs critiques à la limite, et la plus fréquente était la présence de gencive sur la limite (Rau et al., JADA, 2017). Une étude en laboratoire montre aussi que, sans fil de rétraction, deux scanners intra-oraux perdaient en précision à la limite au-delà de 0,5 mm sous la gencive (Son, Son et Lee, Scientific Reports, 2022).",
    "faq-q6": "Comment Let It Flow prépare-t-il un scan pour la CAO ?",
    "faq-a6": "Le logiciel est réglé une seule fois pour chaque laboratoire, en lisant les réglages de ses projets exocad. Pour chaque cas, il retire les résidus présents sur le moignon, écarte la gencive, met en évidence la limite sous-gingivale et la trace selon les réglages du laboratoire. Il découpe ensuite le moignon selon la méthode du laboratoire, comble les contre-dépouilles, ajoute l’espace ciment et ouvre le cas dans exocad pour vérification.",
    "faq-q7": "Où rencontrer Let It Flow à l’IDS 2027 ?",
    "faq-a7": "L’équipe sera à l’IDS 2027 à Cologne, du 16 au 20 mars, hall 2.2, stand C078. Vous pouvez réserver sur cette page un rendez-vous d’une demi-heure au stand, et la confirmation arrive par e-mail.",
    "faq-q8": "Let It Flow détecte-t-il automatiquement la limite de préparation ?",
    "faq-a8": "Oui. Sur chaque dent préparée du scan intra-oral, Let It Flow repère la limite de préparation, aussi appelée limite cervicale ou ligne de finition, même quand elle est sous la gencive. Il trace la limite et l’axe d’insertion selon les réglages du laboratoire, découpe le moignon amovible, comble les contre-dépouilles et ajoute l’espace ciment. Le cas s’ouvre ensuite dans exocad DentalCAD pour la conception de la couronne, à côté du scan d’origine.",
    "beta-title": "Prenez rendez-vous avec nous à l’IDS 2027.",
    "pubs-title": "Lisez nos publications",
    "pub-remakes": "Pourquoi les couronnes sont-elles refaites ?",
    "pub-bad": "Mal ajustée",
    "pub-good": "Bien ajustée",
    "pub-gap": "Espace",
    "pub-sealed": "Étanche",
    "pub-remakes-desc": "Entre 4 et 10 couronnes sur 100 reviennent au laboratoire, le plus souvent parce que leur bord ne ferme pas sur la dent. Ce que disent les études, et ce que cela coûte.",
    "pubs-more": "Lire la suite",
    "beta-text": "Nous vous recevons une demi-heure sur notre stand pour parler de votre laboratoire et d’une éventuelle collaboration.",
    "cd-label": "L’IDS ouvre dans",
    "cd-unit-days": "Jours",
    "cd-unit-hours": "Heures",
    "cd-unit-mins": "Min",
    "cd-tagline": "Cologne, du 16 au 20 mars, <strong>hall 2.2, stand C078</strong>",
    "booking-title": "Choisissez votre horaire au stand",
    "booking-confirm": "Confirmation par e-mail",
    "bform-lbl-name": "Votre nom",
    "bform-lbl-email": "E-mail",
    "bform-submit": "Confirmer le rendez-vous",
    "rdv-before": "Si vous souhaitez en parler avant le salon, <a href=\"mailto:support@letitflow.tech\" data-dock-open=\"dock-contact\">écrivez-nous</a>.",
    "rdv-done": "Votre rendez-vous : {date} à {time}, heure de Cologne. IDS 2027, hall 2.2, stand C078. Terminez la réservation dans l’onglet Calendly qui vient de s’ouvrir, la confirmation arrive par e-mail.",
    "slots-pick": "Sélectionnez une date",
    "footer-tagline": "Prétraitement par IA des empreintes intra-orales pour laboratoires et cabinets dentaires.",
    "footer-col1-title": "Produit",
    "footer-col2-title": "Contact",
    "footer-col3-title": "Nous trouver",
    "footer-how": "Comment ça marche",
    "footer-before-after": "La preuve",
    "footer-demo": "Réserver une démo",
    "footer-faq": "FAQ",
    "footer-guides": "Guides",
    "footer-api": "Accès API",
    "footer-map-cta": "Ouvrir dans Google Maps",
    "footer-copy": "© 2026 Let It Flow Dental Tech SAS. Tous droits réservés.",
    "footer-privacy": "Politique de confidentialité",
    "footer-legal": "Mentions légales",
    "footer-cookies": "Gérer les cookies",
    "footer-quip": "Aucun MPU n’a été maltraité pour réaliser cette page.",
    "dock-collab": "Collaborer",
    "dock-login": "Connexion",
    "dock-close": "Fermer",
    "contact-title": "Écrivez-nous",
    "contact-email": "Votre adresse e-mail",
    "contact-msg": "Votre message",
    "contact-note": "Votre adresse sert uniquement à vous envoyer un récapitulatif de votre message et à vous répondre.",
    "contact-send": "Envoyer le message",
    "contact-sending": "Envoi en cours…",
    "contact-sent": "Message envoyé. Nous vous répondrons à l’adresse indiquée.",
    "contact-sent-recap": "Message envoyé. Un récapitulatif vient de vous être envoyé par e-mail et nous vous répondrons prochainement à cette adresse.",
    "contact-bad-address": "Cette adresse e-mail ne peut pas recevoir de messages. Vérifiez-la et envoyez à nouveau.",
    "contact-limit": "Trop de messages ont été envoyés depuis cette adresse aujourd’hui. Écrivez-nous directement à support@letitflow.tech.",
    "contact-error": "Le message n’a pas pu être envoyé. Écrivez-nous directement à support@letitflow.tech.",
    "contact-alt": "Vous pouvez aussi nous écrire à <a href=\"mailto:support@letitflow.tech\">support@letitflow.tech</a>.",
    "contact-copy": "Copier l’adresse",
    "contact-copied": "Adresse copiée",
    "dock-open": "Collaborer ou nous contacter",
    "dock-contact": "Nous contacter",
    "dock-mail": "Nous écrire",
    "collab-title": "Devenez laboratoire partenaire de développement",
    "collab-text": "Testez Let It Flow sur vos propres scans avant le lancement et contribuez à son développement. Conçu avec vous, il correspondra à la façon dont votre laboratoire travaille, et vous bénéficierez de conditions préférentielles à sa sortie.",
    "collab-cta": "Nous contacter",
    "login-title": "Connectez-vous avec le compte de votre scanner",
    "login-note": "Medit Link s’ouvre sur le site de Medit. Pour Alliedstar, écrivez-nous.",
    "consent-title": "Cookies de mesure d'audience",
    "consent-text": "Nous aimerions mesurer l'utilisation de ce site avec ContentSquare. Rien n'est chargé sans votre accord.",
    "consent-more": "Lire notre politique de confidentialité",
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
    "hero-title": "Jeder Intraoralscan kommt bereinigt an, mit bereits eingezeichneter subgingivaler Präparationsgrenze.",
    "hero-cta": "Termin auf der IDS vereinbaren",
    "hero-cta2": "Überzeugen Sie sich selbst",
    "hero-ids": "Wir sind auf der IDS 2027 in Köln, vom 16. bis 20. März, Halle 2.2, Stand C078.",
    "proof-title": "Nie mehr die subgingivale Präparationsgrenze von Hand suchen. Let It Flow hebt sie hervor und zeichnet sie für Sie ein.",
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
    "gain2-title": "Subgingivale Grenze hervorgehoben",
    "gain2-text": "An jeder Präparation wird das Zahnfleisch zur Seite geschoben, und die verdeckte Präparationsgrenze wird hervorgehoben und eingezeichnet.",
    "gain3-title": "Unterschnitte aufgefüllt",
    "gain3-text": "Unterschnitte rund um jede Präparation werden aufgefüllt, das Modell ist konstruktionsbereit.",
    "proof-stat": "Let It Flow soll diese Arbeit erledigen, bevor der Fall bei Ihnen ankommt.",
    "study-title": "Mangelhafte Randpassung ist der häufigste Grund für die Neuanfertigung von Kronen.",
    "study1-num": "37,5 %",
    "study1-text": "der 1.518 Kronen-Neuanfertigungen gingen auf eine mangelhafte Randpassung zurück. Kein anderer Grund war so häufig.",
    "study1-lif": "Eine Krone passt am Rand nur, wenn die Präparationsgrenze in der Konstruktion an der richtigen Stelle liegt. Let It Flow hebt sie bei jedem Fall hervor und zeichnet sie ein, auch unter dem Zahnfleisch, und liefert den Originalscan zum Vergleich mit. Der Techniker prüft die Linie, statt sie selbst zu zeichnen.",
    "study2-num": "55 %",
    "study2-text": "der Fehler an 1.157 Abformungen waren kritische Fehler an der Präparationsgrenze. Am häufigsten verdeckte Zahnfleisch die Grenze.",
    "study2-lif": "Die Präparationsgrenze ist die Stelle, die zuerst geprüft werden muss, und genau dort setzt Let It Flow an. An jeder Präparation schiebt es das Zahnfleisch zur Seite, hebt die subgingivale Grenze hervor und zeichnet sie ein. Der Originalscan wird zur Kontrolle mitgeliefert.",
    "study3-num": "0,5 mm",
    "study3-text": "unter dem Zahnfleisch ist die Tiefe, über die hinaus zwei Intraoralscanner ohne Retraktionsfaden an der Präparationsgrenze an Genauigkeit verloren.",
    "study3-lif": "Unter dem Zahnfleisch kann der Scan gerade an der Präparationsgrenze ungenau sein. Let It Flow hebt diese subgingivale Grenze hervor, und jeder Fall wird mit dem unveränderten Originalscan geliefert, damit der Techniker vor der Konstruktion sieht, was der Scanner tatsächlich erfasst hat.",
    "study3-kind": "Laborstudie",
    "study4-num": "1.777",
    "study4-text": "US-Zahnärzte haben an der Umfrage teilgenommen. Im Durchschnitt setzten sie die mangelhafte Passung am Rand an die erste Stelle der Gründe, warum Kronen neu angefertigt werden.",
    "study4-lif": "Let It Flow bearbeitet zuerst die Präparationsgrenze. Beim Öffnen des Falls findet der Techniker die subgingivale Grenze bereits hervorgehoben und eingezeichnet.",
    "study4-kind": "Umfrage",
    "hiw-title": "Einmal auf Ihr Labor eingestellt, bereitet Let It Flow danach jeden Fall so vor, wie Sie arbeiten.",
    "hiw-once": "Einmal",
    "hiw-each": "Für jeden Fall",
    "hiw-setup-t": "Ihr Laborprofil",
    "hiw-setup": "Mit einem Klick liest die Software die Einstellungen Ihrer exocad-Projekte, Praxis für Praxis, und lernt, wie Sie Ihre Stümpfe anlegen.",
    "hiw-s1-t": "Der Scan kommt an",
    "hiw-s1": "Die Praxis scannt wie gewohnt mit Medit oder Alliedstar. Rückstände am Stumpf wie Blut, Speichel oder Reste von Zahnfleisch werden entfernt, das Zahnfleisch wird zur Seite geschoben und die subgingivale Präparationsgrenze hervorgehoben.",
    "hiw-s3-t": "Sägestumpf, fertig für exocad",
    "hiw-s3": "Die subgingivale Präparationsgrenze und die Einschubachse werden nach Ihren Einstellungen eingezeichnet. So erhalten Sie einen Sägestumpf, gesägt wie bei Ihnen. Er ist druckfertig und lässt sich direkt in exocad prüfen.",
    "hiw-l-crown": "Wandstärke\nder Krone",
    "hiw-l-gap": "Zementspalt",
    "hiw-l-margin": "Grenze",
    "hiw-l-cut": "Wird entfernt",
    "hiw-l-traced": "Grenze eingezeichnet",
    "hiw-l-add": "Auffüllen",
    "hiw-l-axis": "Einschubachse",
    "hiw-l-under": "Unterschnitt",
    "hiw-l-debris": "Blut, Speichel oder Zahnfleisch",
    "hiw-l-gumline": "Zahnfleisch\nüber der Grenze",
    "hiw-l-block": "Unterschnitt aufgefüllt",
    "team-title": "Entwickelt von einem Zahnarzt und einem KI-Ingenieur",
    "team-sub": "Klinische Erfahrung entscheidet, was wir automatisieren. Eigene Forschung in 3D-Computer-Vision und geometrischem Deep Learning setzt es um.",
    "team-radu": "Zahnarzt seit 1994 · Präsident",
    "team-tudor": "Ingenieur für 3D-Computer-Vision · Leiter F&E",
    "partners-label": "Unterstützt von",
    "social-label": "Folgen Sie uns",
    "faq-title": "Fragen von Laboren und Zahnärzten",
    "faq-q1": "Was macht Let It Flow?",
    "faq-a1": "Let It Flow bereitet digitale Abformungen automatisch auf. Es entfernt Weichgewebsartefakte, schiebt das Zahnfleisch zur Seite, hebt die subgingivale Präparationsgrenze hervor und zeichnet sie ein, damit der Zahntechniker ein Modell erhält, das für die Kronenkonstruktion bereit ist.",
    "faq-q2": "Mit welchen Scannern und welcher Software funktioniert es?",
    "faq-a2": "Let It Flow arbeitet mit Scans der Intraoralscanner von Medit und Alliedstar. Jeder Fall öffnet sich zur Prüfung in exocad, und der Originalscan wird zum Vergleich mitgeliefert.",
    "faq-q3": "Für wen ist es gedacht?",
    "faq-a3": "Let It Flow richtet sich zuerst an Dentallabore und außerdem an Zahnärzte, die Restaurationen in der Praxis konstruieren. Die kieferorthopädische Analyse steht auf unserer Roadmap.",
    "faq-q4": "Wann ist es verfügbar, und was kostet es?",
    "faq-a4": "Die Beta startet am 15. Juni 2027. Jedes Produkt wird als Monats- oder Jahresabonnement angeboten, mit 14 Tagen kostenlosem Test an Ihren eigenen Scans. Buchen Sie eine Demo, um zu den ersten Testern zu gehören.",
    "faq-q5": "Warum ist die Präparationsgrenze auf einem Intraoralscan schwer zu erkennen?",
    "faq-a5": "Blut, Speichel oder Zahnfleisch können die Präparationsgrenze beim Scannen verdecken. Von den Fehlern, die an 1.157 Abformungen gefunden wurden, waren 55 % kritische Fehler an der Präparationsgrenze. Am häufigsten verdeckte Zahnfleisch die Grenze (Rau et al., JADA, 2017). Eine Laborstudie zeigt außerdem, dass zwei Intraoralscanner ohne Retraktionsfaden an der Präparationsgrenze an Genauigkeit verloren, sobald diese mehr als 0,5 mm unter dem Zahnfleisch lag (Son, Son und Lee, Scientific Reports, 2022).",
    "faq-q6": "Wie bereitet Let It Flow einen Scan für die CAD-Konstruktion vor?",
    "faq-a6": "Die Software wird einmal pro Labor eingerichtet und liest dazu die Einstellungen seiner exocad-Projekte. Bei jedem Fall entfernt sie Rückstände am Stumpf, schiebt das Zahnfleisch zur Seite, hebt die subgingivale Präparationsgrenze hervor und zeichnet sie nach den Einstellungen des Labors ein. Danach sägt sie den Stumpf so, wie das Labor es tut, füllt die Unterschnitte auf, legt den Zementspalt an und öffnet den Fall zur Prüfung in exocad.",
    "faq-q7": "Wo treffe ich Let It Flow auf der IDS 2027?",
    "faq-a7": "Das Team ist vom 16. bis 20. März auf der IDS 2027 in Köln, Halle 2.2, Stand C078. Auf dieser Seite können Sie ein halbstündiges Gespräch am Stand buchen, und die Bestätigung kommt per E-Mail.",
    "faq-q8": "Erkennt Let It Flow die Präparationsgrenze automatisch?",
    "faq-a8": "Ja. An jedem präparierten Zahn des Intraoralscans findet Let It Flow die Präparationsgrenze, auch Präparationsrand genannt, selbst wenn sie unter dem Zahnfleisch liegt. Die Software zeichnet die Grenze und die Einschubrichtung nach den Einstellungen des Labors ein, sägt den herausnehmbaren Stumpf, blockt die Unterschnitte aus und legt den Zementspalt an. Danach öffnet sich der Fall in exocad DentalCAD für die Kronenkonstruktion, neben dem Originalscan.",
    "beta-title": "Vereinbaren Sie einen Termin mit uns auf der IDS 2027.",
    "pubs-title": "Lesen Sie unsere Beiträge",
    "pub-remakes": "Warum werden Kronen neu angefertigt?",
    "pub-bad": "Schlecht angepasst",
    "pub-good": "Gut angepasst",
    "pub-gap": "Spalt",
    "pub-sealed": "Dicht",
    "pub-remakes-desc": "Zwischen 4 und 10 von 100 Kronen gehen zurück ins Labor, meist weil ihr Rand nicht auf dem Zahn schließt. Was die Studien zeigen und was es kostet.",
    "pubs-more": "Weiterlesen",
    "beta-text": "Wir nehmen uns an unserem Stand eine halbe Stunde Zeit, um über Ihr Labor und eine mögliche Zusammenarbeit zu sprechen.",
    "cd-label": "Die IDS beginnt in",
    "cd-unit-days": "Tage",
    "cd-unit-hours": "Stunden",
    "cd-unit-mins": "Min",
    "cd-tagline": "Köln, 16. bis 20. März, <strong>Halle 2.2, Stand C078</strong>",
    "booking-title": "Wählen Sie Ihren Termin am Stand",
    "booking-confirm": "Bestätigung per E-Mail",
    "bform-lbl-name": "Ihr Name",
    "bform-lbl-email": "E-Mail",
    "bform-submit": "Termin bestätigen",
    "rdv-before": "Wenn Sie schon vor der Messe mit uns sprechen möchten, <a href=\"mailto:support@letitflow.tech\" data-dock-open=\"dock-contact\">schreiben Sie uns</a>.",
    "rdv-done": "Ihr Termin: {date} um {time} Uhr Kölner Zeit. IDS 2027, Halle 2.2, Stand C078. Schließen Sie die Buchung im gerade geöffneten Calendly-Tab ab, die Bestätigung kommt per E-Mail.",
    "slots-pick": "Bitte zuerst ein Datum wählen",
    "footer-tagline": "KI-Aufbereitung von Intraoralscans für Dentallabore und Praxen.",
    "footer-col1-title": "Produkt",
    "footer-col2-title": "Kontakt",
    "footer-col3-title": "Standort",
    "footer-how": "So funktioniert's",
    "footer-before-after": "Der Beweis",
    "footer-demo": "Demo buchen",
    "footer-faq": "FAQ",
    "footer-guides": "Ratgeber (auf Englisch)",
    "footer-api": "API-Zugang",
    "footer-map-cta": "In Google Maps öffnen",
    "footer-copy": "© 2026 Let It Flow Dental Tech SAS. Alle Rechte vorbehalten.",
    "footer-privacy": "Datenschutz",
    "footer-legal": "Impressum",
    "footer-cookies": "Cookie-Einstellungen",
    "footer-quip": "Bei der Erstellung dieser Seite kam kein Stumpf zu Schaden.",
    "dock-collab": "Zusammenarbeit",
    "dock-login": "Anmelden",
    "dock-close": "Schließen",
    "contact-title": "Schreiben Sie uns",
    "contact-email": "Ihre E-Mail-Adresse",
    "contact-msg": "Ihre Nachricht",
    "contact-note": "Ihre Adresse dient nur dazu, Ihnen eine Zusammenfassung Ihrer Nachricht zu senden und Ihnen zu antworten.",
    "contact-send": "Nachricht senden",
    "contact-sending": "Wird gesendet…",
    "contact-sent": "Nachricht gesendet. Wir antworten an die angegebene Adresse.",
    "contact-sent-recap": "Nachricht gesendet. Sie haben soeben eine Zusammenfassung per E-Mail erhalten, wir antworten Ihnen in Kürze an diese Adresse.",
    "contact-bad-address": "An diese E-Mail-Adresse können keine Nachrichten zugestellt werden. Bitte prüfen Sie sie und senden Sie erneut.",
    "contact-limit": "Von dieser Adresse wurden heute zu viele Nachrichten gesendet. Bitte schreiben Sie uns direkt an support@letitflow.tech.",
    "contact-error": "Die Nachricht konnte nicht gesendet werden. Bitte schreiben Sie uns direkt an support@letitflow.tech.",
    "contact-alt": "Sie erreichen uns auch unter <a href=\"mailto:support@letitflow.tech\">support@letitflow.tech</a>.",
    "contact-copy": "Adresse kopieren",
    "contact-copied": "Adresse kopiert",
    "dock-open": "Zusammenarbeit oder Kontakt",
    "dock-contact": "Kontakt",
    "dock-mail": "Schreiben Sie uns",
    "collab-title": "Werden Sie Partnerlabor in der Entwicklung",
    "collab-text": "Testen Sie Let It Flow vor dem Start mit Ihren eigenen Scans und wirken Sie an der Entwicklung mit. Gemeinsam mit Ihnen entwickelt, entspricht es der Arbeitsweise Ihres Labors, und Sie erhalten zum Marktstart Vorzugskonditionen.",
    "collab-cta": "Kontakt aufnehmen",
    "login-title": "Mit Ihrem Scanner-Konto anmelden",
    "login-note": "Medit Link öffnet sich auf der Website von Medit. Für Alliedstar schreiben Sie uns.",
    "consent-title": "Analyse-Cookies",
    "consent-text": "Wir möchten mit ContentSquare messen, wie Besucher diese Website nutzen. Ohne Ihre Zustimmung wird nichts geladen.",
    "consent-more": "Unsere Datenschutzerklärung lesen",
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
    "hero-title": "Cada escaneo intraoral llega limpio, con el margen subgingival ya trazado.",
    "hero-cta": "Pedir cita en la IDS",
    "hero-cta2": "Compruébelo usted mismo",
    "hero-ids": "Estaremos en la IDS 2027 en Colonia, del 16 al 20 de marzo, pabellón 2.2, stand C078.",
    "proof-title": "Se acabó buscar el margen subgingival a mano. Let It Flow lo resalta y lo traza por usted.",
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
    "gain2-title": "Margen subgingival resaltado",
    "gain2-text": "En cada preparación se aparta la encía y el margen que cubría se resalta y se traza.",
    "gain3-title": "Retenciones rellenadas",
    "gain3-text": "Las retenciones alrededor de cada preparación se rellenan y el modelo queda listo para diseñar.",
    "proof-stat": "Let It Flow está pensado para hacer este trabajo antes de que el caso llegue a usted.",
    "study-title": "El mal ajuste marginal es la primera causa de repetición de coronas.",
    "study1-num": "37,5 %",
    "study1-text": "de las 1.518 coronas repetidas se debieron a un mal ajuste marginal. Ningún otro motivo fue tan frecuente.",
    "study1-lif": "Una corona solo ajusta en el margen si la línea de terminación está bien situada en el diseño. Let It Flow la resalta y la traza en cada caso, incluso bajo la encía, y adjunta el escaneo original para compararlo. El técnico revisa la línea en lugar de dibujarla.",
    "study2-num": "55 %",
    "study2-text": "de los errores hallados en 1.157 impresiones fueron errores críticos en la línea de terminación. El más frecuente fue la encía que cubría la línea.",
    "study2-lif": "La línea de terminación es lo primero que debe revisarse, y es ahí donde actúa Let It Flow. En cada preparación aparta la encía que la cubre, resalta el margen subgingival y lo traza, y adjunta el escaneo original para su comprobación.",
    "study3-num": "0,5 mm",
    "study3-text": "bajo la encía es la profundidad más allá de la cual, sin hilo de retracción, dos escáneres intraorales perdían precisión en el margen.",
    "study3-lif": "Bajo la encía, el escaneo puede ser inexacto justo en la línea de terminación. Let It Flow resalta ese margen subgingival, y cada caso se entrega con el escaneo original intacto, para que el técnico vea lo que el escáner registró realmente antes de diseñar.",
    "study3-kind": "estudio de laboratorio",
    "study4-num": "1.777",
    "study4-text": "dentistas de EE. UU. respondieron a la encuesta. De media, situaron el mal ajuste en el margen en el primer puesto de los motivos para rehacer coronas.",
    "study4-lif": "Let It Flow trata primero el margen. Al abrir el caso, el técnico encuentra el margen subgingival ya resaltado y trazado.",
    "study4-kind": "encuesta",
    "hiw-title": "Configurado una sola vez para su laboratorio, Let It Flow prepara después cada caso tal como usted trabaja.",
    "hiw-once": "Una vez",
    "hiw-each": "Para cada caso",
    "hiw-setup-t": "El perfil de su laboratorio",
    "hiw-setup": "Con un clic, el software lee los ajustes de sus proyectos exocad, clínica por clínica, y aprende cómo prepara usted sus troqueles.",
    "hiw-s1-t": "Llega el escaneo",
    "hiw-s1": "El dentista toma la impresión como de costumbre, con Medit o Alliedstar. Los restos sobre el troquel, como sangre, saliva o un fragmento de encía, se eliminan, la encía se aparta y se resalta el margen subgingival.",
    "hiw-s3-t": "Troquel desmontable, listo para exocad",
    "hiw-s3": "El margen subgingival y el eje de inserción se trazan según sus ajustes. Así obtiene un troquel desmontable cortado como lo hace usted. Está listo para imprimir y se abre directamente en exocad para su revisión.",
    "hiw-l-crown": "Grosor de la corona",
    "hiw-l-gap": "Espacio de cemento",
    "hiw-l-margin": "Margen",
    "hiw-l-cut": "Se retira",
    "hiw-l-traced": "Línea trazada",
    "hiw-l-add": "A rellenar",
    "hiw-l-axis": "Eje de inserción",
    "hiw-l-under": "Retención",
    "hiw-l-debris": "Sangre, saliva o encía",
    "hiw-l-gumline": "Encía sobre\nel margen",
    "hiw-l-block": "Retención rellenada",
    "team-title": "Creado por un dentista y un ingeniero de IA",
    "team-sub": "La experiencia clínica decide lo que automatizamos. Nuestra investigación en visión artificial 3D y aprendizaje profundo geométrico lo hace posible.",
    "team-radu": "Dentista desde 1994 · Presidente",
    "team-tudor": "Ingeniero de visión artificial 3D · Responsable de I+D",
    "partners-label": "Con el apoyo de",
    "social-label": "Síganos",
    "faq-title": "Preguntas de laboratorios y dentistas",
    "faq-q1": "¿Qué hace Let It Flow?",
    "faq-a1": "Let It Flow limpia automáticamente las impresiones dentales digitales. Elimina los artefactos de tejido blando, aparta la encía, resalta el margen subgingival y lo traza, para que el protésico disponga de un modelo listo para diseñar la corona.",
    "faq-q2": "¿Con qué escáneres y programas funciona?",
    "faq-a2": "Let It Flow trabaja con escaneos tomados con los escáneres intraorales Medit y Alliedstar. Cada caso se abre en exocad para su revisión, junto con el escaneo original para comparar.",
    "faq-q3": "¿Para quién es?",
    "faq-a3": "Let It Flow está pensado en primer lugar para laboratorios dentales, y también para dentistas que diseñan restauraciones en la clínica. El análisis ortodóncico figura en nuestra hoja de ruta.",
    "faq-q4": "¿Cuándo estará disponible y cuánto cuesta?",
    "faq-a4": "La beta abre el 15 de junio de 2027. Cada producto se ofrecerá con suscripción mensual o anual, con 14 días de prueba gratuita en sus propios escaneos. Reserve una demo para estar entre los primeros usuarios.",
    "faq-q5": "¿Por qué cuesta leer la línea de terminación en un escaneo intraoral?",
    "faq-a5": "La sangre, la saliva o la encía pueden cubrir la línea de terminación en el momento del escaneo. De los errores hallados en 1.157 impresiones, el 55 % fueron errores críticos en la línea de terminación, y el más frecuente fue la encía que cubría la línea (Rau et al., JADA, 2017). Un estudio de laboratorio muestra además que, sin hilo de retracción, dos escáneres intraorales perdían precisión en el margen a más de 0,5 mm bajo la encía (Son, Son y Lee, Scientific Reports, 2022).",
    "faq-q6": "¿Cómo prepara Let It Flow un escaneo para el CAD?",
    "faq-a6": "El software se configura una sola vez para cada laboratorio, leyendo los ajustes de sus proyectos exocad. En cada caso elimina los restos del troquel, aparta la encía, resalta el margen subgingival y lo traza según los ajustes del laboratorio. Después corta el troquel como lo hace el laboratorio, rellena las retenciones, añade el espacio de cemento y abre el caso en exocad para su revisión.",
    "faq-q7": "¿Dónde encontrar a Let It Flow en la IDS 2027?",
    "faq-a7": "El equipo estará en la IDS 2027 en Colonia, del 16 al 20 de marzo, pabellón 2.2, stand C078. En esta página puede reservar una cita de media hora en el stand, y la confirmación llega por correo.",
    "faq-q8": "¿Detecta Let It Flow automáticamente el margen de preparación?",
    "faq-a8": "Sí. En cada diente preparado del escaneo intraoral, Let It Flow localiza el margen de preparación, también llamado línea de terminación o límite cervical, incluso cuando queda bajo la encía. Traza la línea y el eje de inserción según los ajustes del laboratorio, corta el troquel removible, bloquea las zonas retentivas y añade el espacio de cemento. Después el caso se abre en exocad DentalCAD para diseñar la corona, junto al escaneo original.",
    "beta-title": "Reserve una cita con nosotros en la IDS 2027.",
    "pubs-title": "Lea nuestras publicaciones",
    "pub-remakes": "¿Por qué se rehacen las coronas?",
    "pub-bad": "Mal ajustada",
    "pub-good": "Bien ajustada",
    "pub-gap": "Espacio",
    "pub-sealed": "Sellada",
    "pub-remakes-desc": "Entre 4 y 10 de cada 100 coronas vuelven al laboratorio, casi siempre porque su borde no cierra sobre el diente. Lo que muestran los estudios y lo que cuesta.",
    "pubs-more": "Leer más",
    "beta-text": "Le recibimos media hora en nuestro stand para hablar de su laboratorio y de una posible colaboración.",
    "cd-label": "La IDS empieza en",
    "cd-unit-days": "Días",
    "cd-unit-hours": "Horas",
    "cd-unit-mins": "Min",
    "cd-tagline": "Colonia, del 16 al 20 de marzo, <strong>pabellón 2.2, stand C078</strong>",
    "booking-title": "Elija su hora en el stand",
    "booking-confirm": "Confirmación por correo",
    "bform-lbl-name": "Su nombre",
    "bform-lbl-email": "Correo electrónico",
    "bform-submit": "Confirmar la cita",
    "rdv-before": "Si desea hablar con nosotros antes de la feria, <a href=\"mailto:support@letitflow.tech\" data-dock-open=\"dock-contact\">escríbanos</a>.",
    "rdv-done": "Su cita: {date} a las {time}, hora de Colonia. IDS 2027, pabellón 2.2, stand C078. Termine la reserva en la pestaña de Calendly que se acaba de abrir, la confirmación llega por correo.",
    "slots-pick": "Seleccione primero una fecha",
    "footer-tagline": "Preprocesamiento con IA de escaneos intraorales para laboratorios y clínicas dentales.",
    "footer-col1-title": "Producto",
    "footer-col2-title": "Contacto",
    "footer-col3-title": "Dónde estamos",
    "footer-how": "Cómo funciona",
    "footer-before-after": "La prueba",
    "footer-demo": "Reservar una demo",
    "footer-faq": "Preguntas",
    "footer-guides": "Guías (en inglés)",
    "footer-api": "Acceso a la API",
    "footer-map-cta": "Abrir en Google Maps",
    "footer-copy": "© 2026 Let It Flow Dental Tech SAS. Todos los derechos reservados.",
    "footer-privacy": "Privacidad",
    "footer-legal": "Aviso legal",
    "footer-cookies": "Configurar cookies",
    "footer-quip": "Ningún muñón resultó herido durante la creación de esta página.",
    "dock-collab": "Colaborar",
    "dock-login": "Iniciar sesión",
    "dock-close": "Cerrar",
    "contact-title": "Escríbanos",
    "contact-email": "Su correo electrónico",
    "contact-msg": "Su mensaje",
    "contact-note": "Su dirección solo se utiliza para enviarle un resumen de su mensaje y responderle.",
    "contact-send": "Enviar el mensaje",
    "contact-sending": "Enviando…",
    "contact-sent": "Mensaje enviado. Le responderemos a la dirección indicada.",
    "contact-sent-recap": "Mensaje enviado. Acabamos de enviarle un resumen por correo electrónico y le responderemos pronto a esa dirección.",
    "contact-bad-address": "Esta dirección de correo no puede recibir mensajes. Compruébela y vuelva a enviar.",
    "contact-limit": "Hoy se han enviado demasiados mensajes desde esta dirección. Escríbanos directamente a support@letitflow.tech.",
    "contact-error": "No se ha podido enviar el mensaje. Escríbanos directamente a support@letitflow.tech.",
    "contact-alt": "También puede escribirnos a <a href=\"mailto:support@letitflow.tech\">support@letitflow.tech</a>.",
    "contact-copy": "Copiar la dirección",
    "contact-copied": "Dirección copiada",
    "dock-open": "Colaborar o contactar",
    "dock-contact": "Contacto",
    "dock-mail": "Escríbanos",
    "collab-title": "Sea laboratorio colaborador en el desarrollo",
    "collab-text": "Pruebe Let It Flow con sus propios escaneos antes del lanzamiento y participe en su desarrollo. Diseñado con usted, se adaptará a la forma de trabajar de su laboratorio, y disfrutará de condiciones preferentes en el lanzamiento.",
    "collab-cta": "Contáctenos",
    "login-title": "Inicie sesión con la cuenta de su escáner",
    "login-note": "Medit Link se abre en el sitio de Medit. Para Alliedstar, escríbanos.",
    "consent-title": "Cookies de analítica",
    "consent-text": "Nos gustaría medir cómo se usa este sitio con ContentSquare. No se carga nada sin su consentimiento.",
    "consent-more": "Leer nuestra política de privacidad",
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
    "hero-title": "Ogni scansione intraorale arriva pulita, con il margine sottogengivale già tracciato.",
    "hero-cta": "Prenota un incontro all’IDS",
    "hero-cta2": "Guardate con i vostri occhi",
    "hero-ids": "Saremo all’IDS 2027 a Colonia, dal 16 al 20 marzo, padiglione 2.2, stand C078.",
    "proof-title": "Basta cercare a mano il margine sottogengivale. Let It Flow lo evidenzia e lo traccia per voi.",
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
    "gain2-title": "Margine sottogengivale evidenziato",
    "gain2-text": "Su ogni preparazione la gengiva viene scostata e il margine che copriva viene evidenziato e tracciato.",
    "gain3-title": "Sottosquadri colmati",
    "gain3-text": "I sottosquadri attorno a ogni preparazione vengono colmati e il modello è pronto per la progettazione.",
    "proof-stat": "Let It Flow è pensato per fare questo lavoro prima che il caso arrivi da voi.",
    "study-title": "Il cattivo adattamento marginale è la prima causa di rifacimento delle corone.",
    "study1-num": "37,5%",
    "study1-text": "delle 1.518 corone rifatte erano dovute a un cattivo adattamento marginale. Nessun altro motivo è stato altrettanto frequente.",
    "study1-lif": "Una corona si adatta al margine solo se la linea di finitura è posizionata correttamente nel progetto. Let It Flow la evidenzia e la traccia su ogni caso, anche sotto la gengiva, e fornisce la scansione originale per il confronto. L’odontotecnico controlla la linea invece di disegnarla.",
    "study2-num": "55%",
    "study2-text": "degli errori rilevati su 1.157 impronte erano errori critici sulla linea di finitura. Il più frequente era la gengiva che copriva la linea.",
    "study2-lif": "La linea di finitura è il primo punto da controllare, ed è lì che interviene Let It Flow. Su ogni preparazione scosta la gengiva che la copre, evidenzia il margine sottogengivale e lo traccia, fornendo la scansione originale per la verifica.",
    "study3-num": "0,5 mm",
    "study3-text": "sotto la gengiva è la profondità oltre la quale, senza filo retrattore, due scanner intraorali perdevano precisione al margine.",
    "study3-lif": "Sotto la gengiva, la scansione può essere imprecisa proprio sulla linea di finitura. Let It Flow evidenzia questo margine sottogengivale, e ogni caso viene consegnato con la scansione originale intatta, perché l’odontotecnico veda ciò che lo scanner ha realmente acquisito prima della progettazione.",
    "study3-kind": "studio di laboratorio",
    "study4-num": "1.777",
    "study4-text": "dentisti statunitensi hanno risposto al sondaggio. In media, hanno messo il cattivo adattamento al margine al primo posto tra i motivi di rifacimento delle corone.",
    "study4-lif": "Let It Flow tratta per primo il margine. All’apertura del caso, l’odontotecnico trova il margine sottogengivale già evidenziato e tracciato.",
    "study4-kind": "sondaggio",
    "hiw-title": "Configurato una sola volta per il vostro laboratorio, Let It Flow prepara poi ogni caso come lavorate voi.",
    "hiw-once": "Una volta",
    "hiw-each": "Per ogni caso",
    "hiw-setup-t": "Il profilo del laboratorio",
    "hiw-setup": "Con un clic, il software legge le impostazioni dei vostri progetti exocad, studio per studio, e apprende il vostro modo di realizzare i monconi.",
    "hiw-s1-t": "Arriva la scansione",
    "hiw-s1": "Il dentista esegue la scansione come di consueto, con Medit o Alliedstar. I residui sul moncone, come sangue, saliva o frammenti di gengiva, vengono rimossi, la gengiva viene scostata e il margine sottogengivale viene evidenziato.",
    "hiw-s3-t": "Moncone sfilabile, pronto per exocad",
    "hiw-s3": "Il margine sottogengivale e l’asse di inserzione vengono tracciati secondo le vostre impostazioni. Ottenete così un moncone sfilabile tagliato come lo fate voi. È pronto per la stampa e si apre direttamente in exocad per il controllo.",
    "hiw-l-crown": "Spessore\ndella corona",
    "hiw-l-gap": "Spazio cemento",
    "hiw-l-margin": "Margine",
    "hiw-l-cut": "Da rimuovere",
    "hiw-l-traced": "Linea tracciata",
    "hiw-l-add": "Da colmare",
    "hiw-l-axis": "Asse di inserzione",
    "hiw-l-under": "Sottosquadro",
    "hiw-l-debris": "Sangue, saliva o gengiva",
    "hiw-l-gumline": "Gengiva sul\nmargine",
    "hiw-l-block": "Sottosquadro colmato",
    "team-title": "Creato da un dentista e da un ingegnere IA",
    "team-sub": "L’esperienza clinica decide cosa automatizziamo. La nostra ricerca in visione artificiale 3D e deep learning geometrico lo rende possibile.",
    "team-radu": "Dentista dal 1994 · Presidente",
    "team-tudor": "Ingegnere di visione artificiale 3D · Responsabile R&S",
    "partners-label": "Con il supporto di",
    "social-label": "Seguiteci",
    "faq-title": "Le domande di laboratori e dentisti",
    "faq-q1": "Cosa fa Let It Flow?",
    "faq-a1": "Let It Flow pulisce automaticamente le impronte dentali digitali. Rimuove gli artefatti dei tessuti molli, scosta la gengiva, evidenzia il margine sottogengivale e lo traccia, così l’odontotecnico riceve un modello pronto per la progettazione della corona.",
    "faq-q2": "Con quali scanner e software funziona?",
    "faq-a2": "Let It Flow lavora con le scansioni eseguite con gli scanner intraorali Medit e Alliedstar. Ogni caso si apre in exocad per il controllo, insieme alla scansione originale per il confronto.",
    "faq-q3": "A chi è rivolto?",
    "faq-a3": "Let It Flow si rivolge innanzitutto ai laboratori odontotecnici e anche ai dentisti che progettano i restauri in studio. L’analisi ortodontica è nella nostra roadmap.",
    "faq-q4": "Quando sarà disponibile e quanto costa?",
    "faq-a4": "La beta apre il 15 giugno 2027. Ogni prodotto sarà offerto in abbonamento mensile o annuale, con 14 giorni di prova gratuita sulle vostre scansioni. Prenotate una demo per essere tra i primi tester.",
    "faq-q5": "Perché il margine è difficile da leggere su una scansione intraorale?",
    "faq-a5": "Sangue, saliva o gengiva possono coprire il margine al momento della scansione. Degli errori rilevati su 1.157 impronte, il 55% erano errori critici sulla linea di finitura, e il più frequente era la gengiva che copriva la linea (Rau et al., JADA, 2017). Uno studio di laboratorio mostra inoltre che, senza filo retrattore, due scanner intraorali perdevano precisione al margine oltre 0,5 mm sotto la gengiva (Son, Son e Lee, Scientific Reports, 2022).",
    "faq-q6": "Come prepara Let It Flow una scansione per il CAD?",
    "faq-a6": "Il software viene configurato una sola volta per ogni laboratorio, leggendo le impostazioni dei suoi progetti exocad. Per ogni caso rimuove i residui sul moncone, scosta la gengiva, evidenzia il margine sottogengivale e lo traccia secondo le impostazioni del laboratorio. Poi taglia il moncone come lo fa il laboratorio, colma i sottosquadri, aggiunge lo spazio per il cemento e apre il caso in exocad per il controllo.",
    "faq-q7": "Dove incontrare Let It Flow all’IDS 2027?",
    "faq-a7": "Il team sarà all’IDS 2027 a Colonia, dal 16 al 20 marzo, padiglione 2.2, stand C078. Su questa pagina potete prenotare un incontro di mezz’ora allo stand, e la conferma arriva via e-mail.",
    "faq-q8": "Let It Flow rileva automaticamente il margine di preparazione?",
    "faq-a8": "Sì. Su ogni dente preparato della scansione intraorale, Let It Flow individua il margine di preparazione, detto anche linea di finitura o linea marginale, anche quando si trova sotto la gengiva. Traccia la linea e l’asse di inserzione secondo le impostazioni del laboratorio, taglia il moncone sfilabile, blocca i sottosquadri e aggiunge lo spazio per il cemento. Il caso si apre poi in exocad DentalCAD per la progettazione della corona, accanto alla scansione originale.",
    "beta-title": "Fissate un appuntamento con noi all’IDS 2027.",
    "pubs-title": "Leggete le nostre pubblicazioni",
    "pub-remakes": "Perché le corone vengono rifatte?",
    "pub-bad": "Mal adattata",
    "pub-good": "Ben adattata",
    "pub-gap": "Spazio",
    "pub-sealed": "Sigillata",
    "pub-remakes-desc": "Tra 4 e 10 corone su 100 tornano al laboratorio, il più delle volte perché il loro margine non chiude sul dente. Cosa mostrano gli studi e quanto costa.",
    "pubs-more": "Continua a leggere",
    "beta-text": "Vi riceviamo per mezz’ora al nostro stand per parlare del vostro laboratorio e di una possibile collaborazione.",
    "cd-label": "L’IDS apre tra",
    "cd-unit-days": "Giorni",
    "cd-unit-hours": "Ore",
    "cd-unit-mins": "Min",
    "cd-tagline": "Colonia, dal 16 al 20 marzo, <strong>padiglione 2.2, stand C078</strong>",
    "booking-title": "Scegliete il vostro orario allo stand",
    "booking-confirm": "Conferma via e-mail",
    "bform-lbl-name": "Il vostro nome",
    "bform-lbl-email": "E-mail",
    "bform-submit": "Confermare l’appuntamento",
    "rdv-before": "Se desiderate parlarne prima della fiera, <a href=\"mailto:support@letitflow.tech\" data-dock-open=\"dock-contact\">scriveteci</a>.",
    "rdv-done": "Il vostro appuntamento: {date} alle {time}, ora di Colonia. IDS 2027, padiglione 2.2, stand C078. Completate la prenotazione nella scheda Calendly appena aperta, la conferma arriva via e-mail.",
    "slots-pick": "Seleziona prima una data",
    "footer-tagline": "Pre-elaborazione con IA delle scansioni intraorali per laboratori e studi dentistici.",
    "footer-col1-title": "Prodotto",
    "footer-col2-title": "Contatti",
    "footer-col3-title": "Dove siamo",
    "footer-how": "Come funziona",
    "footer-before-after": "La prova",
    "footer-demo": "Prenota una demo",
    "footer-faq": "FAQ",
    "footer-guides": "Guide (in inglese)",
    "footer-api": "Accesso API",
    "footer-map-cta": "Apri in Google Maps",
    "footer-copy": "© 2026 Let It Flow Dental Tech SAS. Tutti i diritti riservati.",
    "footer-privacy": "Privacy",
    "footer-legal": "Note legali",
    "footer-cookies": "Impostazioni cookie",
    "footer-quip": "Nessun moncone è stato maltrattato durante la realizzazione di questa pagina.",
    "dock-collab": "Collaborazione",
    "dock-login": "Accedi",
    "dock-close": "Chiudi",
    "contact-title": "Scriveteci",
    "contact-email": "Il vostro indirizzo e-mail",
    "contact-msg": "Il vostro messaggio",
    "contact-note": "Il vostro indirizzo serve solo per inviarvi un riepilogo del vostro messaggio e per rispondervi.",
    "contact-send": "Invia il messaggio",
    "contact-sending": "Invio in corso…",
    "contact-sent": "Messaggio inviato. Vi risponderemo all’indirizzo indicato.",
    "contact-sent-recap": "Messaggio inviato. Vi abbiamo appena inviato un riepilogo per e-mail e vi risponderemo a breve a questo indirizzo.",
    "contact-bad-address": "Questo indirizzo e-mail non può ricevere messaggi. Verificatelo e inviate di nuovo.",
    "contact-limit": "Oggi sono stati inviati troppi messaggi da questo indirizzo. Scriveteci direttamente a support@letitflow.tech.",
    "contact-error": "Non è stato possibile inviare il messaggio. Scriveteci direttamente a support@letitflow.tech.",
    "contact-alt": "Potete anche scriverci a <a href=\"mailto:support@letitflow.tech\">support@letitflow.tech</a>.",
    "contact-copy": "Copia l’indirizzo",
    "contact-copied": "Indirizzo copiato",
    "dock-open": "Collaborazione o contatti",
    "dock-contact": "Contatti",
    "dock-mail": "Scriveteci",
    "collab-title": "Diventate laboratorio partner nello sviluppo",
    "collab-text": "Provate Let It Flow sulle vostre scansioni prima del lancio e contribuite al suo sviluppo. Sviluppato con voi, si adatterà al modo di lavorare del vostro laboratorio, e al lancio avrete condizioni agevolate.",
    "collab-cta": "Contattateci",
    "login-title": "Accedete con l’account del vostro scanner",
    "login-note": "Medit Link si apre sul sito di Medit. Per Alliedstar, scriveteci.",
    "consent-title": "Cookie di analisi",
    "consent-text": "Vorremmo misurare l'uso di questo sito con ContentSquare. Nulla viene caricato senza il vostro consenso.",
    "consent-more": "Leggi la nostra informativa sulla privacy",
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
    "hero-title": "Fiecare scanare intraorală ajunge curățată, cu limita subgingivală deja trasată.",
    "hero-cta": "Programați o întâlnire la IDS",
    "hero-cta2": "Vedeți dovada",
    "hero-ids": "Vom fi la IDS 2027 la Köln, între 16 și 20 martie, hala 2.2, standul C078.",
    "proof-title": "Nu mai trebuie să căutați manual limita subgingivală. Let It Flow o pune în evidență și o trasează în locul dumneavoastră.",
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
    "gain1-text": "Surplusul de obraz, limbă și gingie prins în jurul arcadei este îndepărtat.",
    "gain2-title": "Limita subgingivală pusă în evidență",
    "gain2-text": "La fiecare preparație, gingia este dată la o parte, iar limita subgingivală este pusă în evidență și trasată.",
    "gain3-title": "Retenții umplute",
    "gain3-text": "Retențiile din jurul fiecărei preparații sunt umplute, iar modelul este gata pentru proiectare.",
    "proof-stat": "Let It Flow este gândit să facă asta înainte să primiți cazul.",
    "study-title": "Adaptarea deficitară la limită este principala cauză a refacerii coroanelor.",
    "study1-num": "37,5%",
    "study1-text": "din cele 1.518 coroane refăcute s-au datorat unei adaptări deficitare la limită. Niciun alt motiv nu a fost la fel de frecvent.",
    "study1-lif": "O coroană se adaptează bine la limită numai dacă limita este plasată corect în proiect. Let It Flow o pune în evidență și o trasează la fiecare caz, chiar și sub gingie, și pune la dispoziție scanarea originală pentru comparație. Tehnicianul verifică linia în loc să o deseneze.",
    "study2-num": "55%",
    "study2-text": "dintre erorile găsite pe 1.157 de amprente au fost erori critice la limita preparației. Cea mai frecventă a fost gingia care acoperea limita.",
    "study2-lif": "Limita este primul loc care trebuie verificat, iar acolo intervine Let It Flow. La fiecare preparație, programul dă la o parte gingia care o acoperă, pune în evidență limita subgingivală și o trasează, iar scanarea originală este furnizată pentru verificare.",
    "study3-num": "0,5 mm",
    "study3-text": "sub gingie este adâncimea dincolo de care, fără fir de retracție, două scannere intraorale pierdeau din precizie la limită.",
    "study3-lif": "Sub gingie, scanarea poate fi imprecisă exact la limită. Let It Flow pune în evidență această limită subgingivală, iar fiecare caz este livrat împreună cu scanarea originală neatinsă, pentru ca tehnicianul să vadă ce a înregistrat de fapt scannerul înainte de proiectare.",
    "study3-kind": "studiu de laborator",
    "study4-num": "1.777",
    "study4-text": "medici dentiști din SUA au răspuns la sondaj. În medie, au pus adaptarea deficitară la limită pe primul loc între motivele de refacere a coroanelor.",
    "study4-lif": "Let It Flow tratează mai întâi limita. La deschiderea cazului, tehnicianul găsește limita subgingivală deja pusă în evidență și trasată.",
    "study4-kind": "sondaj",
    "hiw-title": "Configurat o singură dată pentru laboratorul dumneavoastră, Let It Flow pregătește apoi fiecare caz așa cum lucrați.",
    "hiw-once": "O dată",
    "hiw-each": "Pentru fiecare caz",
    "hiw-setup-t": "Profilul laboratorului",
    "hiw-setup": "Cu un singur clic, programul citește setările proiectelor dumneavoastră exocad, pentru fiecare cabinet în parte, și învață modul în care realizați bonturile.",
    "hiw-s1-t": "Sosește scanarea",
    "hiw-s1": "Medicul realizează scanarea ca de obicei, cu Medit sau Alliedstar. Resturile de pe bont, cum ar fi sânge, salivă sau fragmente de gingie, sunt îndepărtate, gingia este dată la o parte, iar limita subgingivală este pusă în evidență.",
    "hiw-s3-t": "Bont detașabil, gata pentru exocad",
    "hiw-s3": "Limita subgingivală și axa de inserție sunt trasate după setările dumneavoastră. Obțineți astfel un bont detașabil, decupat exact ca în laboratorul dumneavoastră. Este gata de imprimat și se deschide direct în exocad pentru verificare.",
    "hiw-l-crown": "Grosimea coroanei",
    "hiw-l-gap": "Spațiu ciment",
    "hiw-l-margin": "Limită",
    "hiw-l-cut": "De îndepărtat",
    "hiw-l-traced": "Limită trasată",
    "hiw-l-add": "De umplut",
    "hiw-l-axis": "Axa de inserție",
    "hiw-l-under": "Retenție",
    "hiw-l-debris": "Sânge, salivă sau gingie",
    "hiw-l-gumline": "Gingie peste\nlimită",
    "hiw-l-block": "Retenție umplută",
    "team-title": "Creat de un medic dentist și un inginer specializat în IA",
    "team-sub": "Experiența clinică în stomatologie decide ce automatizăm. Cercetarea noastră în viziune computerizată 3D și învățare profundă geometrică face ca totul să funcționeze.",
    "team-radu": "Medic dentist din 1994 · Președinte",
    "team-tudor": "Inginer în viziune computerizată 3D · Coordonator cercetare-dezvoltare",
    "partners-label": "Cu sprijinul",
    "social-label": "Urmăriți-ne",
    "faq-title": "Întrebări de la laboratoare și medici dentiști",
    "faq-q1": "Ce face Let It Flow?",
    "faq-a1": "Let It Flow curăță automat amprentele dentare digitale. Elimină artefactele de țesut moale, dă la o parte gingia, pune în evidență limita subgingivală și o trasează, astfel încât tehnicianul primește un model gata pentru proiectarea coroanei.",
    "faq-q2": "Cu ce scanere și programe funcționează?",
    "faq-a2": "Let It Flow lucrează cu scanările realizate cu scanerele intraorale Medit și Alliedstar. Fiecare caz se deschide în exocad pentru verificare, împreună cu scanarea originală pentru comparație.",
    "faq-q3": "Pentru cine este?",
    "faq-a3": "Let It Flow se adresează în primul rând laboratoarelor de tehnică dentară, dar și medicilor dentiști care proiectează restaurări în cabinet. Analiza ortodontică face parte din planurile noastre.",
    "faq-q4": "Când este disponibil și cât costă?",
    "faq-a4": "Versiunea beta se deschide pe 15 iunie 2027. Fiecare produs va fi vândut ca abonament lunar sau anual, cu o perioadă de probă gratuită de 14 zile pe propriile scanări. Programați o demonstrație ca să fiți printre primii care îl testează.",
    "faq-q5": "De ce este greu de citit limita pe o scanare intraorală?",
    "faq-a5": "Sângele, saliva sau gingia pot acoperi limita în momentul scanării. Dintre erorile găsite pe 1.157 de amprente, 55% au fost erori critice la limita preparației, iar cea mai frecventă a fost gingia care acoperea limita (Rau et al., JADA, 2017). Un studiu de laborator arată, de asemenea, că, fără fir de retracție, două scannere intraorale pierdeau din precizie la limită la peste 0,5 mm sub gingie (Son, Son și Lee, Scientific Reports, 2022).",
    "faq-q6": "Cum pregătește Let It Flow o scanare pentru CAD?",
    "faq-a6": "Programul se configurează o singură dată pentru fiecare laborator, citind setările proiectelor sale exocad. Pentru fiecare caz, îndepărtează resturile de pe bont, dă la o parte gingia, pune în evidență limita subgingivală și o trasează după setările laboratorului. Apoi decupează bontul exact ca laboratorul, umple retențiile, adaugă spațiul pentru ciment și deschide cazul în exocad pentru verificare.",
    "faq-q7": "Unde vă puteți întâlni cu Let It Flow la IDS 2027?",
    "faq-a7": "Echipa Let It Flow va fi la IDS 2027 la Köln, între 16 și 20 martie, hala 2.2, standul C078. Pe această pagină puteți programa o întâlnire de o jumătate de oră la stand, iar confirmarea vine pe e-mail.",
    "faq-q8": "Let It Flow detectează automat limita de preparație?",
    "faq-a8": "Da. Pe fiecare dinte preparat din scanarea intraorală, Let It Flow găsește limita de preparație, numită și marginea preparației sau linie de finisare, chiar și atunci când se află sub gingie. Trasează limita și axul de inserție după setările laboratorului, decupează bontul mobil, blochează retențiile și adaugă spațiul pentru ciment. Apoi cazul se deschide în exocad DentalCAD pentru proiectarea coroanei, lângă scanarea originală.",
    "beta-title": "Programați o întâlnire cu noi la IDS 2027.",
    "pubs-title": "Citiți publicațiile noastre",
    "pub-remakes": "De ce se refac coroanele?",
    "pub-bad": "Prost adaptată",
    "pub-good": "Bine adaptată",
    "pub-gap": "Spațiu",
    "pub-sealed": "Etanșă",
    "pub-remakes-desc": "Între 4 și 10 coroane din 100 se întorc în laborator, de cele mai multe ori pentru că marginea lor nu se închide pe dinte. Ce arată studiile și cât costă.",
    "pubs-more": "Citiți mai mult",
    "beta-text": "Vă primim o jumătate de oră la standul nostru pentru a discuta despre laboratorul dumneavoastră și despre o posibilă colaborare.",
    "cd-label": "IDS începe peste",
    "cd-unit-days": "Zile",
    "cd-unit-hours": "Ore",
    "cd-unit-mins": "Min",
    "cd-tagline": "Köln, între 16 și 20 martie, <strong>hala 2.2, standul C078</strong>",
    "booking-title": "Alegeți ora la stand",
    "booking-confirm": "Confirmare pe e-mail",
    "bform-lbl-name": "Numele dumneavoastră",
    "bform-lbl-email": "E-mail",
    "bform-submit": "Confirmați întâlnirea",
    "rdv-before": "Dacă doriți să discutăm înainte de târg, <a href=\"mailto:support@letitflow.tech\" data-dock-open=\"dock-contact\">scrieți-ne</a>.",
    "rdv-done": "Întâlnirea dumneavoastră: {date}, la ora {time}, ora Kölnului. IDS 2027, hala 2.2, standul C078. Finalizați rezervarea în fila Calendly tocmai deschisă, confirmarea vine pe e-mail.",
    "slots-pick": "Alegeți mai întâi o dată",
    "footer-tagline": "Preprocesare cu IA a scanărilor intraorale pentru laboratoare și cabinete dentare.",
    "footer-col1-title": "Produs",
    "footer-col2-title": "Contact",
    "footer-col3-title": "Unde ne găsiți",
    "footer-how": "Cum funcționează",
    "footer-before-after": "Dovada",
    "footer-demo": "Programați o demonstrație",
    "footer-faq": "Întrebări",
    "footer-guides": "Ghiduri (în engleză)",
    "footer-api": "Acces API",
    "footer-map-cta": "Deschideți în Google Maps",
    "footer-copy": "© 2026 Let It Flow Dental Tech SAS. Toate drepturile rezervate.",
    "footer-privacy": "Politica de confidențialitate",
    "footer-legal": "Mențiuni legale",
    "footer-cookies": "Setări cookie",
    "footer-quip": "Niciun bont nu a avut de suferit în timpul realizării acestei pagini.",
    "dock-collab": "Colaborare",
    "dock-login": "Conectare",
    "dock-close": "Închide",
    "contact-title": "Scrieți-ne",
    "contact-email": "Adresa dumneavoastră de e-mail",
    "contact-msg": "Mesajul dumneavoastră",
    "contact-note": "Adresa dumneavoastră este folosită doar pentru a vă trimite un rezumat al mesajului și pentru a vă răspunde.",
    "contact-send": "Trimiteți mesajul",
    "contact-sending": "Se trimite…",
    "contact-sent": "Mesajul a fost trimis. Vă vom răspunde la adresa indicată.",
    "contact-sent-recap": "Mesajul a fost trimis. V-am trimis un rezumat prin e-mail și vă vom răspunde în curând la această adresă.",
    "contact-bad-address": "Această adresă de e-mail nu poate primi mesaje. Verificați-o și trimiteți din nou.",
    "contact-limit": "Astăzi s-au trimis prea multe mesaje de la această adresă. Scrieți-ne direct la support@letitflow.tech.",
    "contact-error": "Mesajul nu a putut fi trimis. Scrieți-ne direct la support@letitflow.tech.",
    "contact-alt": "Ne puteți scrie și la <a href=\"mailto:support@letitflow.tech\">support@letitflow.tech</a>.",
    "contact-copy": "Copiați adresa",
    "contact-copied": "Adresa a fost copiată",
    "dock-open": "Colaborare sau contact",
    "dock-contact": "Contact",
    "dock-mail": "Scrieți-ne",
    "collab-title": "Deveniți laborator partener de dezvoltare",
    "collab-text": "Testați Let It Flow pe propriile scanări înainte de lansare și contribuiți la dezvoltarea lui. Dezvoltat împreună cu dumneavoastră, se va potrivi modului în care lucrează laboratorul, iar la lansare veți beneficia de condiții preferențiale.",
    "collab-cta": "Contactați-ne",
    "login-title": "Conectați-vă cu contul scannerului",
    "login-note": "Medit Link se deschide pe site-ul Medit. Pentru Alliedstar, scrieți-ne.",
    "consent-title": "Cookie-uri de analiză",
    "consent-text": "Am dori să măsurăm, cu ContentSquare, cum folosesc vizitatorii acest site. Nu se încarcă nimic dacă nu acceptați.",
    "consent-more": "Citiți politica noastră de confidențialitate",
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
    if (active) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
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
  const close = () => { langList.classList.remove('open'); langSelected.setAttribute('aria-expanded', 'false'); };
  document.addEventListener('click', e => { if (!dropdown.contains(e.target)) close(); });
  // Escape closes the menu and gives focus back to its button, focus leaving the menu closes it
  dropdown.addEventListener('keydown', e => {
    if (e.key === 'Escape' && langList.classList.contains('open')) { close(); langSelected.focus(); e.stopPropagation(); }
  });
  dropdown.addEventListener('focusout', e => { if (!dropdown.contains(e.relatedTarget)) close(); });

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
  const FULL_W = { 1: 1125, 2: 1061 };   // width of the full-size render of each case
  const swap = (img, n, kind) => {
    const base = img.getAttribute('srcset').match(/^(.*?)case-/)[1];
    img.srcset = `${base}case-${n}-${kind}-720.webp 720w, ${base}case-${n}-${kind}.webp ${FULL_W[n]}w`;
    img.src = `${base}case-${n}-${kind}.webp`;
  };
  btns.forEach(b => b.addEventListener('click', () => {
    const n = b.dataset.case;
    swap(before, n, 'raw');
    swap(after, n, 'clean');
    btns.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  }));
  // warm the cache with the size this screen actually uses
  window.addEventListener('load', () => btns.forEach(b => {
    const small = /-720\.webp/.test(before.currentSrc);
    ['raw', 'clean'].forEach(k => {
      const i = new Image();
      i.src = before.src.replace(/case-\d-(raw|clean)\.webp$/, `case-${b.dataset.case}-${k}${small ? '-720' : ''}.webp`);
    });
  }));
})();

/* ── COUNTDOWN ─────────────────────────────────────── */
(function initCountdown() {
  const LAUNCH = new Date('2027-03-16T09:00:00+01:00');   // IDS 2027 opens, Cologne time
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
  // IDS 2027, Cologne, 16-20 March (Tue-Sat), fair open 9:00-18:00: 30-minute meetings with 20 minutes between them
  const IDS_FIRST = new Date(2027, 2, 16), IDS_LAST = new Date(2027, 2, 20);
  const SLOTS = [];
  for (let m = 9 * 60; m + 30 <= 18 * 60; m += 50) SLOTS.push(String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'));
  let curYear, curMonth, selDate = null, selSlot = null;
  const loc = () => ({ fr: 'fr-FR', de: 'de-DE', es: 'es-ES', it: 'it-IT', ro: 'ro-RO' }[currentLang()] || 'en-GB');

  curYear  = 2027;
  curMonth = 2;   // March

  const MONTH_NAMES = {
    en: ['January','February','March','April','May','June','July','August','September','October','November','December'],
    fr: ['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'],
    de: ['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'],
    es: ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'],
    it: ['Gennaio','Febbraio','Marzo','Aprile','Maggio','Giugno','Luglio','Agosto','Settembre','Ottobre','Novembre','Dicembre'],
    ro: ['Ianuarie','Februarie','Martie','Aprilie','Mai','Iunie','Iulie','August','Septembrie','Octombrie','Noiembrie','Decembrie'],
  };
  const DOW_NAMES = {
    en: ['Mo','Tu','We','Th','Fr','Sa','Su'],
    fr: ['Lu','Ma','Me','Je','Ve','Sa','Di'],
    de: ['Mo','Di','Mi','Do','Fr','Sa','So'],
    es: ['Lu','Ma','Mi','Ju','Vi','Sá','Do'],
    it: ['Lu','Ma','Me','Gi','Ve','Sa','Do'],
    ro: ['Lu','Ma','Mi','Jo','Vi','Sâ','Du'],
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
      const isPast = date < today;
      const isAvail = date >= IDS_FIRST && date <= IDS_LAST && !isPast;
      if (!isAvail) {
        const el = document.createElement('div');
        el.className = 'cal-day cal-day--disabled';
        el.textContent = d;
        grid.appendChild(el);
        continue;
      }
      // a bookable day is a real radio button: keyboards, screen readers and agents all see a choice
      const el = document.createElement('label');
      el.className = 'cal-day cal-day--available';
      const input = document.createElement('input');
      input.type = 'radio'; input.name = 'date'; input.required = true; input.className = 'radio-hidden';
      input.value = `${curYear}-${String(curMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      input.setAttribute('toolparamdescription', 'Day of the meeting at IDS 2027 in Cologne, between 16 and 20 March 2027.');
      input.checked = !!(selDate && date.toDateString() === selDate.toDateString());
      input.setAttribute('aria-label', date.toLocaleDateString(loc(), { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }));
      const num = document.createElement('span');
      num.setAttribute('aria-hidden', 'true');
      num.textContent = d;
      el.append(input, num);
      grid.appendChild(el);
    }
  }

  function buildSlots() {
    const grid = document.getElementById('slots-grid');
    const title = document.getElementById('slots-title');
    if (!selDate) title.textContent = t('slots-pick');
    else {
      const strong = document.createElement('strong');
      strong.textContent = selDate.toLocaleDateString(loc(), { weekday: 'long', day: 'numeric', month: 'long' });
      title.replaceChildren(strong);
    }
    if (grid.childElementCount) return;   // the times are the same every day: built once
    SLOTS.forEach(s => {
      const el = document.createElement('label');
      el.className = 'slot-btn';
      const input = document.createElement('input');
      input.type = 'radio'; input.name = 'time'; input.value = s; input.required = true; input.className = 'radio-hidden';
      input.setAttribute('toolparamdescription', 'Start time of the 30-minute meeting, Cologne time (CET, UTC+1).');
      const txt = document.createElement('span');
      txt.textContent = s;
      el.append(input, txt);
      grid.appendChild(el);
    });
  }

  // the form is the source of truth: a person clicking and an agent filling it in end up in the same state
  const form = document.getElementById('booking-form');
  function sync() {
    const dv = form.elements.date ? form.elements.date.value : '';
    const tv = form.elements.time ? form.elements.time.value : '';
    if (dv) { const [y, m, d] = dv.split('-').map(Number); selDate = new Date(y, m - 1, d); }
    selSlot = tv || null;
    buildSlots();
  }
  form.addEventListener('change', sync);

  form.addEventListener('submit', e => {
    e.preventDefault();
    sync();
    if (!form.reportValidity() || !selDate || !selSlot) return;
    const yyyy = selDate.getFullYear();
    const mm = String(selDate.getMonth() + 1).padStart(2, '0');
    const dd = String(selDate.getDate()).padStart(2, '0');
    const name  = encodeURIComponent(document.getElementById('bform-name').value.trim());
    const email = encodeURIComponent(document.getElementById('bform-email').value.trim());
    window.open(`${CALENDLY_URL}/${yyyy}-${mm}-${dd}T${selSlot}:00+01:00?month=${yyyy}-${mm}&date=${yyyy}-${mm}-${dd}&name=${name}&email=${email}`, '_blank', 'noopener');
    const done = document.getElementById('booking-done');
    const day = selDate.toLocaleDateString(loc(), { weekday: 'long', day: 'numeric', month: 'long' });
    done.textContent = t('rdv-done').replace('{date}', day).replace('{time}', selSlot);
    done.hidden = false;
    done.focus();
    if (e.agentInvoked && e.respondWith) e.respondWith(Promise.resolve(done.textContent));
  });

  // an agent that fills the booking form brings the visitor to it
  if (document.modelContext && document.modelContext.addEventListener) {
    document.modelContext.addEventListener('toolactivated', ({ toolName }) => {
      if (toolName !== 'book_ids_meeting') return;
      document.getElementById('rdv').scrollIntoView({ behavior: 'smooth', block: 'start' });
      sync();
    });
  }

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
  let opener = null;
  function save(ok) {
    try { localStorage.setItem(KEY, JSON.stringify({ ok, t: Date.now() })); } catch (e) { /* ignore */ }
    const hadFocus = box.contains(document.activeElement);
    box.hidden = true;
    if (hadFocus && opener) opener.focus();
    opener = null;
    if (ok) loadAnalytics();
  }

  document.getElementById('consent-yes').addEventListener('click', () => save(true));
  document.getElementById('consent-no').addEventListener('click', () => save(false));
  const settings = document.getElementById('cookie-settings');
  if (settings) settings.addEventListener('click', () => {
    box.hidden = false; opener = settings;
    document.getElementById('consent-no').focus();
  });

  const choice = read();
  if (choice === true) loadAnalytics();
  else if (choice === null) box.hidden = false;
})();

(function initDock() {
  // Full bar while the hero is on screen; further down it folds into a small Let It Flow square at the bottom right.
  // A click on the square brings the bar back (it folds again once the visitor scrolls on), the cross folds it.
  const dock = document.getElementById('dock');
  const mini = document.getElementById('dock-mini');
  if (!dock || !mini) return;
  const KEY = 'lif-dock-folded';
  const consent = document.getElementById('consent');
  const hero = document.querySelector('.hero');
  let keepFolded = false, openedAt = null, folded = null, ticking = false;
  try { keepFolded = sessionStorage.getItem(KEY) === '1'; } catch (e) { /* storage blocked */ }
  const tabs = [...dock.querySelectorAll('.dock-tab[aria-controls]')];
  const open = tab => {
    dock.classList.toggle('has-panel', !!tab);
    tabs.forEach(t => {
      const on = t === tab;
      t.setAttribute('aria-expanded', String(on));
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
  };
  const panelOpen = () => tabs.some(t => t.getAttribute('aria-expanded') === 'true');
  function sync() {
    ticking = false;
    const blocked = !!(consent && !consent.hidden);
    dock.hidden = blocked; mini.hidden = blocked;
    document.body.classList.toggle('has-dock', !blocked);
    const atHero = !hero || hero.getBoundingClientRect().bottom > window.innerHeight * 0.45;
    if (openedAt !== null && Math.abs(window.scrollY - openedAt) > 160 && !panelOpen()) openedAt = null;
    const fold = keepFolded || (!atHero && openedAt === null && !panelOpen());
    if (fold === folded) return;
    folded = fold;
    if (fold) {
      open(null);
      const r = dock.getBoundingClientRect();
      if (r.width) dock.style.setProperty('--dock-dx', (window.innerWidth - 16 - r.right).toFixed(0) + 'px');
    }
    dock.classList.toggle('is-folded', fold);
    mini.classList.toggle('is-on', fold);
    mini.setAttribute('aria-expanded', String(!fold));
  }
  tabs.forEach(t => t.addEventListener('click', () => {
    const opening = t.getAttribute('aria-expanded') !== 'true';
    open(opening ? t : null); sync();
    if (opening) document.getElementById(t.getAttribute('aria-controls')).focus();
  }));
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || !panelOpen()) return;
    const tab = tabs.find(x => x.getAttribute('aria-expanded') === 'true');
    const inside = document.getElementById(tab.getAttribute('aria-controls')).contains(document.activeElement);
    open(null); sync();
    if (inside) tab.focus();
  });
  dock.addEventListener('click', e => { if (e.target.closest('a[href^="#"]')) open(null); });
  document.addEventListener('click', e => {
    // links such as "write to us" under the calendar open the message form in the dock
    const opener = e.target.closest('[data-dock-open]');
    if (opener) {
      const tab = tabs.find(t => t.getAttribute('aria-controls') === opener.dataset.dockOpen);
      if (tab) {
        e.preventDefault(); e.stopPropagation();
        keepFolded = false; openedAt = window.scrollY;
        try { sessionStorage.removeItem(KEY); } catch (err) { /* ignore */ }
        open(tab); sync();
        const first = document.getElementById(opener.dataset.dockOpen).querySelector('input, textarea');
        if (first) setTimeout(() => first.focus({ preventScroll: true }), 60);
        return;
      }
    }
    if (!dock.contains(e.target) && !mini.contains(e.target)) open(null);
  });
  document.getElementById('dock-close').addEventListener('click', () => {
    keepFolded = true; openedAt = null;
    try { sessionStorage.setItem(KEY, '1'); } catch (e) { /* ignore */ }
    sync();
  });
  mini.addEventListener('click', () => {
    keepFolded = false; openedAt = window.scrollY;
    try { sessionStorage.removeItem(KEY); } catch (e) { /* ignore */ }
    sync();
  });
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(sync); } }, { passive: true });
  if (consent) new MutationObserver(sync).observe(consent, { attributes: true, attributeFilter: ['hidden'] });
  sync();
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
  let dist = 0, start = 0, ticking = false, lastW = 0, stops = [0], pinTop = 0, padTop = 0;
  function update() {
    ticking = false;
    if (!dist) return;
    // sections above are laid out late (content-visibility), so their final height is known only on the way down
    start = sec.getBoundingClientRect().top + window.scrollY + padTop - pinTop;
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
    const x0 = cards[0].getBoundingClientRect().left;
    stops = [...cards].map(c => Math.min(dist, c.getBoundingClientRect().left - x0));
    if (dist < 8 || wh > vh - navH) {
      sec.classList.remove('is-pinned');
      row.style.transform = '';
      dist = 0;
      return;
    }
    const top = navH + Math.max(0, (vh - navH - wh) / 2);
    sec.style.setProperty('--hs-top', top.toFixed(0) + 'px');
    run.style.height = dist.toFixed(0) + 'px';
    padTop = parseFloat(getComputedStyle(sec).paddingTop) || 0;
    pinTop = top;
    start = sec.getBoundingClientRect().top + window.scrollY + padTop - top;
    update();
  }
  // Left-right gestures move through the cards as well: the page position drives the cards, so a sideways
  // move scrolls the page by the same amount, and a swipe or drag settles on the next card
  const inRange = () => dist && window.scrollY >= start - window.innerHeight * 0.6 && window.scrollY <= start + dist + 4;
  const clampY = y => Math.min(start + dist, Math.max(start, y));
  const go = (y, smooth) => window.scrollTo({ top: clampY(y), behavior: smooth ? 'smooth' : 'instant' });
  function settle(dx) {
    const cur = window.scrollY - start;
    let to = cur;
    if (dx < -24) to = stops.find(s => s > cur + 4) ?? dist;
    else if (dx > 24) to = [...stops].reverse().find(s => s < cur - 4) ?? 0;
    else to = stops.reduce((a, s) => Math.abs(s - cur) < Math.abs(a - cur) ? s : a, 0);
    go(start + to, true);
  }
  sec.addEventListener('wheel', e => {
    if (!inRange() || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault();
    go(window.scrollY + e.deltaX * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1));
  }, { passive: false });
  let px = 0, py = 0, sy = 0, axis = '', dragged = false;
  row.addEventListener('pointerdown', e => {
    if (!inRange() || (e.pointerType === 'mouse' && e.button !== 0)) return;
    px = e.clientX; py = e.clientY; sy = window.scrollY; axis = '?'; dragged = false;
  });
  row.addEventListener('pointermove', e => {
    if (!axis) return;
    const dx = e.clientX - px, dy = e.clientY - py;
    if (axis === '?') {
      if (Math.hypot(dx, dy) < 8) return;
      axis = Math.abs(dx) > Math.abs(dy) ? 'x' : '';
      if (!axis) return;
      dragged = true; row.classList.add('is-dragging');
      try { row.setPointerCapture(e.pointerId); } catch (_) {}
    }
    go(sy - dx);
  });
  function release(e) {
    if (axis === 'x') settle(e.clientX - px);
    axis = ''; row.classList.remove('is-dragging');
  }
  row.addEventListener('pointerup', release);
  row.addEventListener('pointercancel', release);
  row.addEventListener('click', e => { if (dragged) { e.preventDefault(); e.stopPropagation(); dragged = false; } }, true);
  row.addEventListener('dragstart', e => e.preventDefault());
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

/* Section drawings: each pointer ends under (or over) the middle of its label, in every language and card width */
(function initPointers() {
  const figs = [...document.querySelectorAll('.wf-fig')].filter(f => f.querySelector('[data-to]'));
  if (!figs.length) return;
  function place() {
    figs.forEach(fig => {
      const svg = fig.querySelector('svg');
      const sr = svg.getBoundingClientRect();
      if (!sr.width) return;
      const k = svg.viewBox.baseVal.width / sr.width;
      fig.querySelectorAll('[data-to]').forEach(p => {
        const lab = fig.querySelector('[data-i18n="hiw-l-' + p.dataset.to + '"]');
        if (!lab) return;
        const r = lab.getBoundingClientRect();
        const x1 = +p.dataset.x1, y1 = +p.dataset.y1, rr = +p.dataset.r || 0;
        const top = (r.top - sr.top) * k, bottom = (r.bottom - sr.top) * k;
        const x2 = (r.left + r.width / 2 - sr.left) * k;
        const y2 = top > y1 ? top - 3 : bottom + 3;
        const dx = x2 - x1, dy = y2 - y1, n = Math.hypot(dx, dy) || 1;
        const d = 'M' + (x1 + rr * dx / n).toFixed(1) + ' ' + (y1 + rr * dy / n).toFixed(1) + ' L' + x2.toFixed(1) + ' ' + y2.toFixed(1);
        p.setAttribute('d', d);
        const halo = p.previousElementSibling;
        if (halo && halo.classList.contains('sx-lead-halo')) halo.setAttribute('d', d);
      });
    });
  }
  let t = 0;
  addEventListener('resize', () => { clearTimeout(t); t = setTimeout(place, 120); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
  addEventListener('load', place);
  figs.forEach(f => new MutationObserver(place).observe(f, { subtree: true, characterData: true, childList: true }));
  place();
})();

(function initContact() {
  // The message goes to /api/contact (a Netlify function that mails the visitor a summary, then passes the message on to us),
  // the visitor's address is required
  const form = document.getElementById('contact-form');
  if (!form) return;
  const status = document.getElementById('cf-status');
  const send = document.getElementById('cf-send');
  const say = (key, err) => { status.textContent = t(key); status.classList.toggle('is-error', !!err); status.hidden = false; };
  form.addEventListener('submit', e => {
    e.preventDefault();
    const agent = e.agentInvoked && e.respondWith;
    if (!form.reportValidity()) {
      if (agent) e.respondWith(Promise.resolve('Not sent: the email address or the message is missing or not valid.'));
      return;
    }
    send.disabled = true; say('contact-sending');
    const data = { email: form.email.value.trim(), message: form.message.value.trim(), website: document.getElementById('cf-web').value,
                   lang: currentLang(), page: location.pathname };
    const job = (async () => {
      try {
        const r = await fetch('/api/contact', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(data) });
        const res = await r.json().catch(() => ({}));
        if (!r.ok || res.ok !== true) throw Object.assign(new Error('send'), { why: res.error });
        form.reset(); say(res.recap ? 'contact-sent-recap' : 'contact-sent');
        return res.recap ? `Sent. A summary was emailed to ${data.email}, and the Let It Flow team will reply to that address.`
                         : `Sent. The Let It Flow team will reply by email to ${data.email}.`;
      } catch (err) {
        // an address that cannot receive mail is the visitor's to correct, the other failures leave our address as the way to write
        if (err.why === 'domain' || err.why === 'email') {
          say('contact-bad-address', true); form.email.focus();
          return `Not sent: ${data.email} cannot receive email. A working address is needed for the reply.`;
        }
        say(err.why === 'limit' ? 'contact-limit' : 'contact-error', true);
        return err.why === 'limit' ? 'Not sent: the daily limit for this address is reached. The address support@letitflow.tech can be used instead.'
                                   : 'Not sent: the server did not accept the message. The address support@letitflow.tech can be used instead.';
      } finally {
        send.disabled = false;
      }
    })();
    if (agent) e.respondWith(job);
  });
  // an agent that fills the contact form opens the panel that holds it
  if (document.modelContext && document.modelContext.addEventListener) {
    document.modelContext.addEventListener('toolactivated', ({ toolName }) => {
      if (toolName !== 'send_message' || !document.getElementById('dock-contact').hidden) return;
      const tab = document.querySelector('.dock-tab[aria-controls="dock-contact"]');
      if (tab) tab.click();
    });
  }
  const copy = document.getElementById('cf-copy');
  copy.addEventListener('click', async () => {
    const addr = 'support@letitflow.tech';
    let done = false;
    try { await navigator.clipboard.writeText(addr); done = true; } catch (err) {
      const tmp = document.createElement('textarea'); tmp.value = addr; tmp.setAttribute('readonly', '');
      tmp.style.position = 'fixed'; tmp.style.opacity = '0'; document.body.appendChild(tmp); tmp.select();
      try { done = document.execCommand('copy'); } catch (e2) { done = false; }
      tmp.remove();
    }
    if (!done) return;
    copy.textContent = t('contact-copied');
    clearTimeout(copy._t); copy._t = setTimeout(() => { copy.textContent = t('contact-copy'); }, 2500);
  });
})();

// A link to one FAQ answer (for example /fr/#faq-scanners, as cited by an answer engine) opens that answer
(function openLinkedAnswer() {
  const open = () => {
    const el = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (!el || el.tagName !== 'DETAILS') return;
    el.open = true;
    // the pinned sections above change the page height while it loads: scroll once the layout is final
    const go = () => (document.fonts ? document.fonts.ready : Promise.resolve())
      .then(() => requestAnimationFrame(() => el.scrollIntoView({ block: 'start', behavior: 'instant' })));
    if (document.readyState === 'complete') go(); else window.addEventListener('load', go, { once: true });
  };
  open();
  window.addEventListener('hashchange', open);
})();

/* Publication cards open the guide in the language of the reader's device when the guide exists in it;
   the flag at the top of the guide lets the reader change it */
(function cardsInDeviceLang() {
  const prefs = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''])
    .map(l => String(l).slice(0, 2).toLowerCase());
  document.querySelectorAll('.pub-card[data-langs]').forEach(a => {
    let map;
    try { map = JSON.parse(a.dataset.langs); } catch (e) { return; }
    /* a reader who chose this page's language and also reads it keeps it */
    const page = (document.documentElement.lang || 'en').slice(0, 2).toLowerCase();
    if (prefs.includes(page) && map[page]) { a.href = map[page]; return; }
    const lang = prefs.find(p => map[p]);
    if (lang) a.href = map[lang];
  });
})();
