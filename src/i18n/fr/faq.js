export default {
  faq: {
    aiBadge: 'Assistance par IA',
    title: 'Posez vos questions à Slay',
    subtitle: 'Notre assistant IA connaît toutes les fonctions de Slay et vous répond immédiatement. Vous préférez lire ? Parcourez les rubriques ci-dessous.',
    browseByTopic: 'Ou parcourez les rubriques',
    searchPlaceholder: 'Rechercher une question…',
    noResults: 'Aucune question ne correspond à « {query} ».',
    ctaEyebrow: 'Besoin d’aide ?',
    ctaTitle: 'Vous avez encore des questions ?',
    ctaSubtitle: 'Interrogez notre assistant IA ou contactez-nous pour obtenir de l’aide à la configuration.',
    askAi: 'Interroger l’assistant IA',
    categories: [
      {
        label: 'Gestionnaire de projets',
        items: [
          { q: 'À quoi sert le gestionnaire de projets ?', a: 'Ouvrez le projet dans le bon logiciel en un clic, sans parcourir vos dossiers ni la boîte de dialogue « Ouvrir un dossier » de votre IDE.' },
          { q: 'Comment ajouter un projet ?', a: 'Glissez le dossier du projet et un raccourci vers le logiciel dans Slay. C’est tout !' },
          { q: 'Dois-je associer un IDE à chaque projet ?', a: 'Non, le choix d’un logiciel par défaut est facultatif.' },
          { q: 'Puis-je épingler un projet souvent utilisé ?', a: 'Oui. Ajoutez-le aux favoris pour le garder en tête de liste.' },
          { q: 'Puis-je rechercher un projet ?', a: 'Oui, filtrez la liste par nom de projet.' },
        ],
      },
      {
        label: 'Lanceur d’applications',
        items: [
          { q: 'À quoi sert le lanceur d’applications ?', a: 'Regroupez vos logiciels du quotidien pour retrouver facilement tous vos raccourcis.' },
          { q: 'Comment ajouter un logiciel ?', a: 'Glissez son raccourci dans la zone de dépôt.' },
          { q: 'Puis-je lancer plusieurs logiciels à la fois ?', a: 'Oui. Sélectionnez-les et lancez-les tous en un clic.' },
        ],
      },
      {
        label: 'Alias de console',
        items: [
          { q: 'Pourquoi utiliser des alias ?', a: 'Enregistrez une longue commande de connexion SSH ou de compilation sous un nom court pour éviter de la retaper chaque jour.' },
          { q: 'Où puis-je utiliser les alias ?', a: 'L’intégration de la CLI permet de les utiliser dans tous les terminaux de votre ordinateur, même en dehors de Slay.' },
          { q: 'Quelles commandes propose la CLI ?', a: 'slay run <alias> — exécuter un alias enregistré.\nslay alias list — choisir un alias dans une liste interactive.\nslay project list [ide] — choisir et ouvrir un projet.\nslay project run <project> [ide] — ouvrir directement un projet précis.\nslay profile — afficher le profil actif.\nslay profile list — choisir un profil dans la liste.\nslay profile use <name> — changer de profil par son nom.\nslay version — afficher la version installée de la CLI.\nslay help — afficher l’aide des commandes.' },
        ],
      },
      {
        label: 'Gestionnaire de mots de passe',
        items: [
          { q: 'À quoi sert-il ?', a: 'Classez vos identifiants de développement par dossier dans un coffre-fort pour ne plus fouiller vos conversations.' },
          { q: 'Comment le coffre-fort est-il chiffré ?', a: 'Slay utilise Argon2id pour dériver la clé et XChaCha20-Poly1305 pour chiffrer les données, le tout sur votre appareil.' },
          { q: 'Que faire si j’oublie mon mot de passe principal ?', a: 'Un code de récupération à usage unique vous est fourni à la création du mot de passe. Sans ce code, les données chiffrées sont irrécupérables.' },
        ],
      },
      {
        label: 'SSH / SFTP',
        items: [
          { q: 'Comment Slay détecte-t-il une usurpation de serveur ?', a: 'Slay mémorise l’empreinte de la clé d’hôte à la première connexion et vous avertit explicitement en cas de changement.' },
          { q: 'Puis-je transférer des fichiers entre deux de mes serveurs ?', a: 'Oui, par glisser-déposer. Les fichiers passent directement d’un serveur à l’autre sans transiter par votre ordinateur.' },
          { q: 'Y a-t-il un terminal intégré ?', a: 'Oui, il utilise directement la connexion SSH, sans application de terminal distincte.' },
          { q: 'La redirection de ports est-elle prise en charge ?', a: 'Oui, elle se configure directement dans la connexion SSH.' },
        ],
      },
      {
        label: 'Profils',
        items: [
          { q: 'Qu’est-ce qu’un profil ?', a: 'Un environnement distinct avec ses projets, serveurs, mots de passe, alias et logiciels. Vous pouvez ainsi séparer travail, projets personnels et missions pour vos clients.' },
        ],
      },
      {
        label: 'Abonnement et facturation',
        items: [
          { q: 'Y a-t-il un essai gratuit ?', a: 'Oui, pendant un mois à compter de l’inscription.' },
          { q: 'Comment résilier mon abonnement ?', a: 'Résiliez à tout moment depuis votre compte sur le site. Vous conservez l’accès jusqu’à la fin de la période payée.' },
          { q: 'Puis-je obtenir un remboursement ?', a: 'Oui, dans les 14 jours suivant le premier paiement. Paddle traite le remboursement du premier achat uniquement, hors renouvellements et périodes inutilisées.' },
          { q: 'Qui traite les paiements ?', a: 'Paddle gère la facturation et les taxes, TVA comprise. Son nom peut apparaître sur votre relevé bancaire.' },
        ],
      },
      {
        label: 'Sécurité et confidentialité',
        items: [
          { q: 'Slay peut-il voir mes mots de passe ou mes clés privées ?', a: 'Non. Le chiffrement et le déchiffrement ont lieu sur votre appareil. Les clés SSH privées ne sont jamais envoyées. Seul le chemin local du fichier est enregistré.' },
          { q: 'Vendez-vous mes données ?', a: 'Non. Seuls les services nécessaires au fonctionnement de Slay reçoivent des données, dont Paddle pour les paiements, Google si vous l’utilisez pour vous connecter et nos prestataires d’infrastructure.' },
          { q: 'Suivez-vous mon adresse IP ou mon appareil ?', a: 'Non, pas intentionnellement.' },
        ],
      },
      {
        label: 'Généralités',
        items: [
          { q: 'Quelles plateformes sont compatibles ?', a: 'macOS (Intel et Apple Silicon), Windows et Linux.' },
          { q: 'Ai-je besoin d’une connexion Internet ?', a: 'Oui, Slay ne fonctionne pas entièrement hors ligne.' },
          { q: 'Comment se font les mises à jour ?', a: 'Elles se font automatiquement au lancement ou manuellement avec le bouton « Update » du profil.' },
        ],
      },
    ],
  },
}
