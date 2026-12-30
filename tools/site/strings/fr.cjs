// Marketing-site copy, French. Same keys as en.cjs (see its header).
// UI names follow src/i18n/fr.js: Autres et réglages, Ajouter une opération,
// Historique, Objectifs, Dettes, tableau de bord, vous.
module.exports = {
  name: 'Français',
  ogLocale: 'fr_FR',
  menu: { label: 'Langue' },
  brandLabel: "Stack'd Development Studio, accueil",
  nav: { label: "Site", studio: "Le studio", support: "Assistance", get: "Télécharger" },
  footer: {
    about: "Présentation", questions: "Questions", home: "Accueil",
    label: 'Mentions légales', privacy: 'Politique de confidentialité', terms: "Conditions d'utilisation", support: 'Assistance', contact: 'Contact',
    trademark: "Google Play et le logo Google Play sont des marques de Google LLC. App Store et le logo Apple sont des marques d'Apple Inc. Stack'd Finance n'est affilié à aucune banque ni institution financière, ni approuvé ou certifié par l'une d'elles."
  },
  ogAlt: "Stack'd Finance sur un téléphone, avec un solde total et des cartes de comptes, à côté du titre (en anglais) : le suivi de votre argent qui ne quitte jamais votre téléphone.",

  // L'accueil du studio : les deux applications, ce qu'elles savent faire, notre façon de travailler.
  home: {
    title: "Stack'd Development Studio",
    description: "Stack'd Development Studio crée deux applications pour ce que vous voulez garder à l'œil : Stack'd Finance, pour votre argent, et Stack'd Minimalist, pour vos tâches, notes et réunions. Ni publicité ni pistage.",
    hero: {
      h1: 'Deux applications pour tout ce que vous <em>gardez à l’œil</em>.',
      lede: "Finance, pour votre argent. Minimalist, pour vos tâches, notes et réunions. Toutes deux sont faites par Stack'd Development Studio, un studio de logiciels indépendant.",
      finance: 'Voir Finance',
      minimalist: 'Voir Minimalist'
    },
    finance: {
      lede: 'Vos comptes, gardés sur votre téléphone.',
      points: ['Comptes, budgets, opérations récurrentes et simulateur de prêt', 'Lit les relevés bancaires en CSV, camt.053 ou MT940', "Widgets pour l'écran d'accueil, cinq langues, aucun compte utilisateur"],
      more: 'En savoir plus sur Finance'
    },
    minimalist: {
      lede: 'Tableaux, tâches, notes et réunions, réunis dans un endroit calme.',
      points: ['Ajoutez, modifiez ou terminez une tâche en la disant ou en l’écrivant', 'Toutes les tâches ouvertes de chaque tableau, jour après jour', 'Des tableaux à partager, identiques sur chaque appareil'],
      more: 'En savoir plus sur Minimalist'
    },
    can: {
      h2: 'Ce que le studio sait faire',
      intro: 'Deux applications très différentes, bâties sur les mêmes savoir-faire.',
      items: [
        { h: 'Sur les écrans que vous utilisez déjà', p: "Finance fonctionne sur iPhone et Android. Minimalist fonctionne sur le web ; l'iPhone et Windows arrivent." },
        { h: 'Fonctionne sans connexion', p: "Les deux applications s'ouvrent et enregistrent hors ligne. Rien n'attend un serveur avant de vous laisser écrire." },
        { h: 'Synchronisation et partage, seulement si vous le voulez', p: "Minimalist propose un compte facultatif qui garde vos appareils identiques et vous permet de partager un tableau. Finance n'a pas de compte utilisateur du tout." },
        { h: 'Dites-le, ou écrivez-le', p: '« Add call the dentist to Personal for Friday at 3 pm. » Minimalist comprend la phrase, en anglais, sur l’appareil et vous montre une fiche avant d’enregistrer.' },
        { h: 'De vrais formats de fichiers', p: 'Minimalist exporte en CSV, Excel, Word et PDF. Finance importe et exporte en CSV, et lit les standards bancaires camt.053 et MT940.' },
        { h: 'Un verrou qui reste avec vous', p: "Finance peut demander à votre téléphone de confirmer que c'est vous avant de s'ouvrir, et les applications iPhone et Windows de Minimalist le feront aussi. Votre visage et votre empreinte ne quittent jamais l'appareil." }
      ]
    },
    studio: {
      h2: 'Notre façon de travailler',
      body: "Stack'd Development Studio est un studio de logiciels indépendant. Nous construisons chaque application comme nous voudrions que nos propres outils le soient.",
      principles: [
        { b: 'Ni publicité ni pistage', p: "Aucune des deux applications n'affiche d'annonces ni ne mesure ce que vous y faites." },
        { b: 'Vos données peuvent sortir', p: "Les deux applications exportent ce que vous y mettez dans des fichiers que d'autres programmes ouvrent." },
        { b: 'Du travail fini', p: "Clair et sombre, les bords de l'écran, l'endroit où vous aviez fait défiler : les petits détails reçoivent le même soin que les grandes fonctions." }
      ]
    }
  },

  // La page de Stack'd Minimalist. L'application est en anglais : les noms d'écrans restent en anglais.
  minimalist: {
    title: "Stack'd Minimalist : tâches, notes et réunions",
    description: "Stack'd Minimalist réunit tableaux, tâches, notes et réunions dans un endroit calme. Elle fonctionne hors ligne et sans compte ; un compte facultatif garde vos appareils identiques.",
    ogAlt: "Stack'd Minimalist : la liste des tâches ouvertes sur un téléphone, à côté d'un tableau sur un ordinateur.",
    hero: {
      h1: 'Tout ce que vous avez à faire, <em>dans un endroit calme</em>.',
      lede: "Stack'd Minimalist réunit vos tableaux, tâches, notes et réunions. Elle s'ouvre sur ce qui reste à faire, jour après jour, et fonctionne sans connexion et sans compte.",
      imgAlt: "L'écran All open tasks : les tâches ouvertes de chaque tableau, regroupées sous aujourd'hui, demain et les jours suivants."
    },
    web: "Ouvrir l'application web",
    soon: "Bientôt sur l'App Store et le Microsoft Store.",
    english: "L'application est en anglais pour l'instant.",
    deskAlt: 'Un tableau nommé Work sur un ordinateur, avec ses cartes en trois colonnes : Backlog, In progress et Done.',
    app: {
      h2: 'Petite en surface.',
      intro: 'Quatre choses, tâches, notes, réunions et tableaux, et un seul bouton pour tout ajouter.',
      items: [
        { h: 'Tableaux', p: 'Affichez un tableau en liste ou en colonnes que vous nommez vous-même. Chaque carte peut avoir une échéance, une priorité, des étiquettes, des sous-tâches et une description avec des listes.' },
        { h: 'Toutes les tâches ouvertes', p: 'Chaque tâche non terminée, de chaque tableau, sous le jour où elle est due. Celles en retard viennent en premier.' },
        { h: 'Dites-le, ou écrivez-le', p: '« Move buy milk to Shopping and make it high priority. » L’application montre ce qu’elle a compris, en anglais, et rien ne change avant votre accord.' },
        { h: 'Notes', p: 'Des notes simples avec du gras, des puces et des numéros, rangées dans des dossiers.' },
        { h: 'Réunions', p: 'Enregistrez une réunion ou apportez une transcription que vous avez déjà, et gardez-la à côté des tâches qui en sont sorties.' },
        { h: 'Tableaux partagés', p: "Invitez jusqu'à neuf personnes sur un tableau par e-mail. Chacun modifie ses cartes, et vous décidez qui reste." },
        { h: 'Import et export', p: "Importez vos tâches depuis un fichier CSV, Excel, JSON ou XML et vérifiez-les avant tout ajout. Exportez dans les mêmes formats, en PDF ou en Word." },
        { h: 'Répétitions et rappels', p: "Chaque jour, semaine, mois ou année : terminez une tâche et la suivante est prête. Les rappels viennent de votre appareil ; sur le web, tant que l'application est ouverte." }
      ]
    },
    screens: {
      h2: 'Trois écrans que vous connaîtrez par cœur.',
      items: [
        { alt: "L'écran All open tasks dans le thème clair.", title: 'Ce qui est ouvert', caption: 'Tous les tableaux en une liste, par jour.' },
        { alt: 'Un tableau nommé Work en liste, avec les échéances, priorités et étiquettes de ses tâches.', title: 'Un tableau', caption: 'En liste ou en colonnes.' },
        { alt: "Une fiche avec la tâche Call the dentist, son tableau, sa colonne, sa priorité et son échéance, au-dessus de la phrase dont elle vient.", title: 'Dire ou écrire', caption: "Vérifiez la fiche, puis ajoutez-la." }
      ]
    },
    privacy: {
      h2: 'Où vos données sont gardées.',
      intro: 'La version courte. La version complète est la <a href="{privacy}">politique de confidentialité</a> (en anglais).',
      items: [
        { h: 'Sans compte', p: "Tout reste sur l'appareil que vous utilisez. Notre serveur n'en conserve rien." },
        { h: 'Avec un compte', p: "Vos tableaux, tâches, notes et réunions sont aussi conservés sur notre serveur, dans l'Union européenne, pour que vos appareils restent identiques. Les enregistrements, jamais." },
        { h: 'Dans les deux cas', p: "Ni publicité, ni mesure d'audience, ni pistage. Vous pouvez tout exporter, et supprimer le compte supprime ce que le serveur conserve." }
      ]
    },
    faqH: 'Questions fréquentes',
    faq: [
      { q: 'Combien ça coûte ?', a: 'Les tableaux, tâches, notes, rappels, la synchronisation et les tableaux partagés sont gratuits.' },
      { q: "Ai-je besoin d'un compte ?", a: "Non. Sans compte, l'application garde tout sur votre appareil. Un compte sert à l'utiliser sur plusieurs appareils ou à partager un tableau. Vous vous connectez avec un code envoyé par e-mail : il n'y a donc pas de mot de passe. Les comptes sont réservés aux personnes de 18 ans ou plus." },
      { q: 'Fonctionne-t-elle hors ligne ?', a: "Oui. Vous pouvez tout lire, ajouter et modifier sans connexion. Avec un compte, les changements arrivent sur vos autres appareils quand vous êtes de nouveau en ligne." },
      { q: 'Sur quels appareils fonctionne-t-elle ?', a: "Dans tout navigateur récent, sur ordinateur ou téléphone. Les applications iPhone et Windows arrivent sur l'App Store et le Microsoft Store." },
      { q: "Comment apporter mes tâches depuis une autre application ?", a: "Exportez-les là-bas en CSV, Excel, JSON ou XML, puis utilisez Import dans l'application. Vous associez les colonnes et voyez chaque tâche avant son ajout." },
      { q: 'Comment supprimer mon compte ?', a: 'Dans l’application, sous Settings › Account. Si vous ne pouvez pas l’ouvrir, suivez <a href="{deletion}">ces étapes</a> (en anglais).' },
      { q: "Comment obtenir de l'aide ?", a: 'Écrivez à {email} et une personne vous répondra.' }
    ]
  },

  // Stack'd Finance's page (the site's home until 1.5.0).
  finance: {
    title: "Stack'd Finance : vos comptes, gardés sur votre téléphone",
    description: "Stack'd Finance est un gestionnaire de finances personnelles qui protège votre vie privée. Ni compte ni pistage : chaque compte, opération et budget reste sur votre appareil, et il ne le quitte que lorsque vous l'exportez ou le sauvegardez vous-même.",
    hero: {
      eyebrow: "Stack'd Finance · finances personnelles",
      h1: 'Vos comptes, gardés <em>sur votre téléphone</em>.',
      lede: "Stack'd Finance garde chaque compte, chaque opération et chaque budget sur votre appareil. Aucun compte utilisateur à créer, aucun cloud à synchroniser. Rien de ce que vous enregistrez ne passe en ligne : vos données ne quittent le téléphone que lorsque vous les exportez ou les sauvegardez vous-même.",
      play: 'Disponible sur Google Play',
      ios: "Télécharger dans l'App Store",
      facts: ['<b>0</b> compte utilisateur ni traceur', '<b>5</b> langues', '<b>CSV</b> en entrée et en sortie, toujours', '<b>Partout dans le monde</b> sur les deux stores'],
      imgAlt: "Tableau de bord de Stack'd Finance : solde total de €28 110,91, graphique du solde, cartes des comptes Banque principale et Revolut, et les dernières opérations."
    },
    app: {
      eyebrow: 'Ce qu’elle contient',
      h2: 'Construite à partir du registre.',
      intro: "Dans Stack'd Finance, un solde n'est jamais un chiffre saisi à la main. C'est la somme des opérations qui le composent, recalculée à chaque fois : ce que vous voyez correspond toujours à ce que vous avez enregistré.",
      items: [
        { h: 'Comptes et opérations', p: "Banque, carte, espèces, épargne, carte de crédit, investissement : deux comptes avec l'offre gratuite, autant que dans la vraie vie avec Stack'd Pro, chacun dans sa propre devise. Enregistrez une dépense, un revenu ou un virement entre deux comptes en quelques touches, avec une note et des tags." },
        { h: 'Opérations récurrentes', p: "Loyer, salaire, abonnements : définissez un calendrier une fois et toute la série est inscrite à l'avance. Modifiez une seule échéance, celle-ci et les suivantes, ou toute la série." },
        { h: 'Objectifs', p: "Un budget mensuel par catégorie. L'onglet Objectifs montre ce qui est déjà dépensé, ce qui reste engagé par les opérations récurrentes et comment le mois va se terminer, pas seulement où il en est aujourd'hui." },
        { h: 'Simulateur de prêt', p: "Saisissez un montant, un taux et une durée et lisez le tableau d'amortissement complet : chaque échéance, sa part d'intérêts et le capital restant. Reliez un prêt à son paiement récurrent et la progression se suit toute seule." },
        { h: 'Import de relevés bancaires', p: "Déposez un relevé au format <code>CSV</code>, <code>camt.053</code> ou <code>MT940</code>. Stack'd Finance associe les colonnes, ignore ce que vous avez déjà saisi, apparie les virements entre vos propres comptes et affiche un récapitulatif avant tout enregistrement. Le fichier lui-même n'est jamais conservé." },
        { h: "Un tableau de bord à votre façon", p: "Composez le tableau de bord avec neuf types de widgets : dernières opérations, soldes des comptes, revenus et dépenses, principales catégories, budgets, taux d'épargne, 50/30/20 et plus. Faites glisser le doigt sur un graphique pour lire chaque jour ou chaque mois, et secouez le téléphone pour masquer tous les montants." },
        { h: "Des widgets sur votre téléphone", p: "Soldes, revenus et dépenses, catégories, budgets, paiements à venir et courbe du solde, directement sur l'écran d'accueil de l'iPhone ou d'Android, avec un ajout rapide pour une dépense, un revenu ou un virement. Quand les soldes sont masqués, les widgets les masquent aussi." },
        { h: "Astuces intelligentes", p: "Un onglet de notes courtes tirées de vos propres opérations : un budget en avance sur le mois, une catégorie qui augmente, un paiement dû cette semaine. Chacune ouvre l'écran dont elle parle, et tout est calculé sur le téléphone." }
      ]
    },
    pricing: {
      eyebrow: 'Ce que ça coûte',
      h2: 'Gratuite, avec un achat possible.',
      intro: "Rien n'est loué, rien n'expire. L'offre gratuite, c'est toute l'application à plus petite échelle ; le seul produit payant est présenté, avec son prix, dans l'application avant l'achat.",
      items: [
        { h: 'Gratuit', p: "Jusqu'à deux comptes et les catégories fournies avec l'application. Tout le reste est inclus : opérations récurrentes, objectifs, simulateur de prêt, import de relevés, widgets, export et import CSV, cinq langues, thème clair et sombre." },
        { h: "Stack'd Pro", p: "Un achat unique, facturé une seule fois par Google ou Apple au prix affiché dans l'application. Il lève définitivement les deux limites de l'offre gratuite : autant de comptes que nécessaire, et vos propres catégories. Ce n'est pas un abonnement, il ne se renouvelle jamais, et vous pouvez le restaurer sur tout appareil connecté au même compte de la boutique." }
      ]
    },
    screens: {
      eyebrow: 'Les écrans',
      h2: 'Sobre par principe.',
      intro: 'Peu de couleurs, de grands chiffres, une chose par écran. Thème clair et sombre, et une interface en anglais, français, italien, espagnol ou portugais.',
      items: [
        { alt: "Écran Historique listant les opérations regroupées par jour, avec montants, catégories et comptes.", title: 'Historique', caption: 'Chaque opération, filtrable par compte, catégorie, tag et période.' },
        { alt: "Écran Astuces intelligentes : notes courtes sur les dépenses du mois, les budgets et les paiements à venir.", title: "Astuces intelligentes", caption: "Ce qui a changé ce mois-ci, en une ligne chacun." },
        { alt: "Résultat d'un prêt : €18 000 à 4,05 % sur 5 ans donnent une mensualité de €331,90, €1 914,23 d'intérêts au total, 60 échéances.", title: 'Dettes', caption: 'Simulez un prêt avant de le signer, puis suivez le vrai.' },
        { alt: 'Le même tableau de bord en thème clair.', title: 'Clair et sombre', caption: 'Choisissez un thème, ou laissez-le suivre le système.' }
      ]
    },
    privacy: {
      eyebrow: 'Confidentialité',
      h2: 'Rien ne sort, sauf si vous le décidez.',
      intro: 'L\'application fonctionne hors ligne et la seule copie de vos données est celle de votre appareil. Voici la liste tirée de notre <a href="{privacy}">politique de confidentialité</a>.',
      listLabel: "Ce que l'application ne fait pas",
      nots: [
        "Aucun compte utilisateur ni inscription",
        'Aucune synchronisation cloud de vos données',
        'Aucun envoi des fichiers importés',
        "Aucune analyse d'audience ni suivi d'utilisation",
        'Aucune publicité ni identifiant publicitaire',
        'Aucun partage de données avec qui que ce soit'
      ],
      rights: [
        { eyebrow: "Accès et portabilité", h: "Tout sauvegarder, tout exporter", p: "La sauvegarde enregistre toutes vos données dans un seul fichier, sur iCloud Drive ou sur le téléphone, quand vous touchez Sauvegarder maintenant ou une fois par jour, et les restaure en une étape. Chaque élément sort aussi en CSV simple, lisible par n'importe quel tableur." },
        { eyebrow: 'Rectification', h: 'Modifier tout, à tout moment', p: "Rien n'est verrouillé après l'enregistrement. Modifiez une opération, un compte ou un budget et chaque chiffre qui en dépend suit." },
        { eyebrow: 'Effacement', h: 'Une réinitialisation, et tout disparaît', p: "Supprimez un élément ou effacez tout depuis les réglages. Comme aucune copie n'existe ailleurs, personne, nous compris, ne peut le récupérer. Gardez vos sauvegardes CSV en lieu sûr." }
      ]
    },
    how: {
      h2: "Comment elle est faite",
      body: "La plupart des applications de finances demandent vos identifiants bancaires dès le premier jour et se financent avec vos données. Pour nous, un gestionnaire de budget doit être un carnet privé doté d'une très bonne arithmétique : c'est ce que nous faisons.",
      principles: [
        { b: "Local d'abord", p: "Chaque fonction, import de relevés et tableaux d'amortissement compris, tourne sur le téléphone, hors ligne." },
        { b: 'Des chiffres honnêtes', p: "Les soldes sont calculés à partir des opérations, jamais stockés. Les calculs de prêt se font en centimes entiers : un tableau d'amortissement tombe juste au centime près." },
        { b: 'Des formats ouverts', p: "Export et import CSV de tout, plus les standards bancaires camt.053 et MT940. Vos données ne sont jamais prisonnières." },
        { b: 'Du travail fini', p: "Cinq langues, clair et sombre, Android et iOS en natif. Les petits détails, comme la zone de sécurité de l'écran et la position de défilement, reçoivent le même soin que les grands." }
      ]
    },
    contact: { h: 'Une question, une idée, un bug ?', p: "Écrivez-nous. Votre adresse e-mail sert uniquement à vous répondre et n'est jamais ajoutée à une liste." }
  },

  support: {
    other: "Une question sur Minimalist ? Les réponses sont sur <a href=\"{minimalist}\">sa propre page</a>.",
    title: "Assistance · Stack'd Finance",
    description: "Aide pour Stack'd Finance : premiers pas, sauvegardes, import de relevés bancaires, achats, et comment joindre le studio.",
    eyebrow: "Stack'd Finance · Assistance",
    h1: 'Comment pouvons-nous vous aider ?',
    lede: "L'application contient son propre Manuel d'utilisation et sa FAQ : touchez le bouton +, puis Autres et réglages. Les questions les plus courantes ont leur réponse ci-dessous. Pour tout le reste, écrivez à {email} et une personne vous répondra.",
    status: {
      h: 'État du service',
      p: "Tout fonctionne normalement. Stack'd Finance marche hors ligne  et ne dépend d'aucun serveur à nous : elle continue de fonctionner quoi qu'il arrive ici. En cas de problème, nous l'indiquons sur cette ligne."
    },
    tips: [
      { h: "Sauvegardez avant de changer de téléphone", p: "Stack'd Finance ne garde aucune copie de vos données ailleurs que sur votre appareil. Avant de désinstaller l'application ou de passer à un nouveau téléphone, ouvrez Autres et réglages → <b>Sauvegarde</b>, touchez <b>Sauvegarder maintenant</b> et restaurez ce fichier sur le nouvel appareil. Sur iPhone, une sauvegarde sur iCloud Drive vous y attend déjà." },
      { h: "Nous ne pouvons pas récupérer des données perdues", p: "Il n'y a pas de compte utilisateur ni de copie de vos données sur un serveur : nous ne pouvons donc rien restaurer. Si vous avez un fichier de sauvegarde ou un export CSV, restaurez-le dans Autres et réglages → <b>Sauvegarde</b> : les comptes et les catégories reviennent aussi." },
      { h: 'Signaler un bug', p: "Envoyez-nous la version de l'application (affichée dans Autres et réglages), le modèle de votre téléphone et ce que vous attendiez. N'envoyez jamais un vrai relevé bancaire ; décrivez plutôt son format." }
    ],
    faqH: 'Questions fréquentes',
    faq: [
      { q: 'Comment créer un compte ?', a: "Touchez le bouton + dans la barre du bas et choisissez <b>Ajouter un compte</b>, ou utilisez la tuile Ajouter un wallet à la fin de la rangée des comptes sur le tableau de bord. Donnez-lui un nom, une icône et un solde initial. Ensuite, le solde est toujours calculé à partir de vos opérations : il reste donc synchronisé automatiquement." },
      { q: 'Comment ajouter une nouvelle opération ?', a: 'Touchez le bouton + et choisissez <b>Ajouter une opération</b>. Sélectionnez Dépense, Revenu ou Virement, puis saisissez le montant, la date, le compte et la catégorie. Vous pouvez aussi ajouter une note et des tags, ou activer la récurrence (quotidienne, hebdomadaire, mensuelle…).' },
      { q: 'Comment modifier ou supprimer une opération ?', a: "Ouvrez l'<b>Historique</b> (l'icône de liste dans la barre du bas) et touchez une opération pour l'ouvrir dans l'éditeur. Modifiez ce que vous voulez et enregistrez, ou utilisez Supprimer. Si l'opération fait partie d'une série récurrente, il vous sera demandé si le changement s'applique à celle-ci uniquement, à celle-ci et aux suivantes, ou à toute la série." },
      { q: "Comment importer un relevé bancaire ?", a: "Allez dans Autres et réglages → <b>Importer et exporter</b> et choisissez Importer. Stack'd Finance lit les relevés bancaires au format CSV, camt.053 (ISO 20022) ou MT940, les fichiers QIF et les exports de MoneyStats. Vérifier ouvre un récapitulatif de ce qui sera ajouté, de ce qui est déjà saisi et des lignes qui sont des virements entre vos propres comptes ; rien n'est enregistré avant que vous touchiez Importer." },
      { q: "Comment configurer les widgets du tableau de bord ?", a: "Sur le tableau de bord, dans la section <b>Widgets</b>, touchez <b>Ajouter</b> pour en choisir un dans la galerie, le prévisualiser avec vos propres données et choisir sa taille. Touchez <b>Modifier</b>, ou appuyez longuement sur un widget, pour réorganiser : faites-le glisser ailleurs, changez sa taille et ses options, ou retirez-le." },
      { q: "Comment ajouter les widgets Stack'd Finance sur mon téléphone ?", a: "Mettez Stack'd Finance à jour et ouvrez-le une fois, puis ajoutez un widget comme votre téléphone le prévoit. Sur iPhone, maintenez le doigt sur un espace vide de l'écran d'accueil, touchez <b>Modifier</b> → <b>Ajouter un widget</b> (ou <b>+</b>) et cherchez Finance (Stack'd avant la version 1.5) ; l'écran verrouillé a aussi son +. Sur Android, maintenez le doigt sur l'écran d'accueil, touchez <b>Widgets</b> et choisissez Finance. Quand les soldes sont masqués dans l'application, les widgets masquent leurs montants." },
      { q: 'Comment créer un prêt ?', a: "Touchez le bouton + et choisissez <b>Dettes</b>. Sélectionnez un type de prêt pour ouvrir le simulateur, saisissez le montant, le taux et la durée, puis consultez le tableau d'amortissement complet. Vous pouvez le garder comme simulation ou le suivre comme prêt actif. Le suivi le relie à une dépense récurrente, donc votre progression se met à jour automatiquement à mesure que les échéances sont enregistrées." },
      { q: 'Comment gérer les catégories ?', a: "Allez dans <b>Autres → Catégories</b> pour voir toutes vos catégories, ou touchez une catégorie pour voir son activité ou modifier son nom, son icône et sa couleur. Stack'd Finance est livré avec un jeu par défaut, celui de l'offre gratuite. Créer vos propres catégories fait partie de Stack'd Pro ; une fois Pro débloqué, cela se fait avec le bouton +, puis <b>Ajouter une catégorie</b>." },
      { q: "Comment utiliser les tags ?", a: "Les tags sont des libellés libres que vous saisissez dans le champ <b>Tags</b> lors de la création ou de la modification d'une opération ; le sélecteur propose ceux que vous utilisez déjà. Dans <b>Autres → Tags</b>, vous pouvez ajouter un tag, en renommer un, en fusionner deux en donnant à l'un le nom de l'autre, et relier des tags à des catégories. Filtrez l'Historique par tag pour voir tout ce qui porte ce libellé." },
      { q: 'Puis-je changer la langue ou la devise ?', a: "Oui, les deux se trouvent dans Autres et réglages. L'interface existe en anglais, français, italien, espagnol et portugais et change instantanément. Chaque compte peut avoir sa propre devise ; les comptes dans une devise autre que la principale sont affichés à part, sans conversion." },
      { q: 'Comment supprimer toutes mes données ?', a: "Autres et réglages contient une Réinitialisation, dans la Zone sensible, qui efface définitivement chaque compte, budget et opération. Désinstaller l'application a le même effet. Cela couvre tout ce que vous enregistrez, puisque tout est stocké uniquement sur votre appareil. Pour tout ce qui concerne ces traces et que l'application ne peut pas faire elle-même, écrivez à {email}." }
    ],
    buyH: 'Achats',
    buy: [
      { q: "Qu'est-ce qui est gratuit, et qu'est-ce qui est payant ?", a: "Stack'd Finance est gratuit, avec un achat facultatif. L'offre gratuite vous donne jusqu'à deux comptes et les catégories fournies avec l'application ; tout le reste, des opérations récurrentes au simulateur de prêt, en passant par l'import de relevés, les widgets et l'export CSV, est inclus. <b>Stack'd Pro</b> est un achat unique qui lève ces deux limites. Son prix est affiché dans l'application avant l'achat, dans votre devise." },
      { q: "Que débloque Stack'd Pro ?", a: "Autant de comptes que nécessaire, et vos propres catégories. Il est facturé une seule fois par Google Play ou l'App Store via votre compte de la boutique ; ce n'est pas un abonnement et il ne se renouvelle jamais. Rien de ce que vous avez déjà enregistré n'est jamais masqué ni supprimé avec l'offre gratuite, seule la création de nouveaux éléments est limitée : débloquer Pro plus tard ne change donc rien à vos données." },
      { q: "J'ai acheté Stack'd Pro. Comment le retrouver sur un nouveau téléphone ?", a: "Ouvrez <b>Autres et réglages → Achats intégrés</b> et touchez <b>Restaurer l'achat</b>. Tout appareil connecté au même compte Google ou Apple que celui de l'achat retrouve le déblocage, sans frais supplémentaires. Vos données ne voyagent pas avec l'achat : transférez-les avec un export et un import CSV, comme décrit plus haut." },
      { q: 'Puis-je obtenir un remboursement ?', a: "Les remboursements sont gérés par la boutique qui a encaissé le paiement, selon ses propres règles : Google Play ou l'App Store. Nous ne pouvons pas les émettre nous-mêmes, car l'argent ne passe jamais par nous. Si quelque chose ne va pas dans l'application, écrivez-nous quand même et nous essaierons de le corriger." }
    ],
    still: { h: 'Toujours bloqué ?', p: "Écrivez-nous. Votre adresse e-mail sert uniquement à vous répondre et n'est jamais ajoutée à une liste." }
  },

  notFound: {
    title: "Page introuvable · Stack'd",
    h1: "Cette page n'est pas dans le registre.",
    lede: "L'adresse est peut-être mal saisie, ou la page a été déplacée.",
    back: "Retour à l'accueil"
  },

  legal: {
    termsTitle: "Conditions d'utilisation", privacyTitle: 'Politique de confidentialité',
    seeTerms: "Voir aussi les Conditions d'utilisation", seePrivacy: 'Voir aussi la Politique de confidentialité',
    metaTerms: "Les conditions sous lesquelles Stack'd Finance, le gestionnaire de finances personnelles axé sur la confidentialité, vous est concédé.",
    metaPrivacy: "Stack'd Finance garde votre argent sur votre téléphone. La seule exception est Bank Connect, une fonctionnalité facultative que vous activez vous-même ; cette politique explique exactement ce qui est transmis et ce qui est conservé.",
    website: {
      h: 'Ce site web',
      d: "Ce site web est un ensemble de pages statiques. Il ne dépose aucun cookie, n'exécute aucune analyse d'audience et n'intègre aucun script tiers. Quand vous arrivez depuis un autre site, il lit la langue demandée par votre navigateur pour ouvrir la page dans cette langue ; rien n'en est conservé. Notre hébergeur peut conserver des journaux serveur standard et de courte durée (adresse IP, page demandée), comme tout hébergeur."
    }
  }
};
