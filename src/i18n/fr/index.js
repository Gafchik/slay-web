import faq from './faq.js'
import assistant from './assistant.js'
import seo from './seo.js'
import legal from './legal.js'

export default {
  ...faq,
  ...assistant,
  ...seo,
  ui: {
    google: 'Continuer avec Google',
    email: 'Ou par e-mail',
    navigation: 'Navigation principale',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    mobileNav: 'Navigation mobile',
    language: 'Langue',
    ai: 'IA',
    tryNow: 'Essayer',
    openApp: 'Ouvrir Slay',
    copyTransaction: 'Copier l’identifiant de transaction',
    cancelPlan: 'Résilier l’abonnement',
    notFound: 'Page introuvable',
    home: 'Retour à l’accueil',
    sessionExpired: 'Session expirée. Veuillez vous reconnecter.',
    unknownError: 'Erreur inconnue',
    connectionError: 'Connexion au serveur impossible',
    loginError: 'Échec de la connexion',
    registerError: 'Échec de l’inscription',
    openError: 'Impossible d’ouvrir Slay',
    imageAlt: 'Application Slay avec le gestionnaire et la liste des projets',
  },
  legal,
  routes: {
    faq: 'FAQ',
    pricing: 'Tarifs',
    contacts: 'Contact',
    terms: 'Conditions d’utilisation',
    privacyPolicy: 'Politique de confidentialité',
    refundPolicy: 'Politique de remboursement',
    password: 'Mot de passe',
    feature: 'Fonctionnalités',
    download: 'Téléchargement',
  },
  buttons: {
    download: 'Télécharger {data}',
    downloadFor: 'Télécharger pour',
    login: 'Connexion',
    logout: 'Déconnexion',
    signUp: 'Créer un compte',
    profile: 'Profil',
    edit: 'Modifier',
    save: 'Enregistrer',
    cancel: 'Annuler',
    send: 'Envoyer',
    delete: 'Supprimer',
    start: 'Essai gratuit',
    choose: 'Choisir {data}',
    renew: 'Renouveler {data}',
    confirm: 'Confirmer',
    continue: 'Continuer',
    explore: 'Découvrir la rubrique « {data} »'
  },
  inputData: {
    firstName: 'Nom',
    email: 'E-mail',
    password: 'Mot de passe',
    passwordConfirmation: 'Confirmer le mot de passe',
    name: 'Nom',
    message: 'Message',
    agreeTos: 'J’ai lu et j’accepte les'
  },
  validation: {
    required: 'Ce champ est obligatoire',
    notValid: 'Ce champ est invalide',
    passwordMismatch: 'Les mots de passe ne correspondent pas',
    minLength: 'La longueur minimale est de {min} caractères',
  },
  pages: {
    home: {
      title: {
        note: 'Lanceur intelligent',
        title: 'Votre environnement de développement en quelques secondes',
        description: 'Gardez projets, applications, commentaires, mots de passe et réponses au même endroit. Commencez sans chercher vos outils, liens et identifiants.',
        list: [
          {
            title: 'Gestion de projets',
            description: 'Organisez les projets, liens et informations de votre équipe. Changez d’espace de travail sans perdre le fil.'
          },
          {
            title: 'Accès enregistrés',
            description: 'Conservez vos mots de passe, identifiants et liens importants en lieu sûr et retrouvez-les sans fouiller vos conversations.'
          },
          {
            title: 'Quotidien simplifié',
            description: 'Évitez de répéter les réglages et de passer sans cesse d’un outil à l’autre. Consacrez plus de temps à vos projets.'
          },
          {
            title: 'Lancement instantané',
            description: 'Ouvrez ensemble les bons outils, applications et onglets. Retrouvez votre configuration dès le matin.'
          },
        ],
      },
      workspace: {
        note: 'Votre espace de travail',
        title: 'Tout pour votre projet à portée de main',
        description: 'Avec Slay, votre espace est prêt. Plus besoin de chercher les projets, de rouvrir chaque outil ou de copier des commandes depuis d’anciennes notes.',
        society: {
          title: 'Idéal pour',
          list: [
            {
              title: 'Développeurs',
              description: 'Lancez tout votre environnement de développement en un clic.'
            },
            {
              title: 'Équipes qualité',
              description: 'Passez plus vite d’un environnement de test ou d’un projet à l’autre.'
            },
            {
              title: 'Chefs de projet',
              description: 'Organisez les ressources, les liens et la documentation de chaque projet.'
            },
            {
              title: 'Ingénieurs DevOps',
              description: 'Gérez outils, accès et environnements sans répéter les réglages.'
            },
          ],
        }
      },
      distinction: {
        note: 'Coût des outils',
        title: 'Combien vous coûte la dispersion de vos outils ?',
        description: 'Regroupez lanceurs, coffres-forts, clients SSH et gestion des commandes dans un seul espace au lieu de les payer séparément.',
        competitors: {
          title: 'Vos dépenses actuelles',
          subtitle: 'Total : 155 à 371 $/an',
          list: [
            {
              title: 'Client SSH/SFTP',
              price: '120 $/an'
            },
            {
              title: 'Coffre-fort',
              price: '36 $/an'
            },
            {
              title: 'Outils de terminal',
              price: '180 $/an'
            },
            {
              title: 'Lanceur d’espace',
              price: '60 $/an'
            },
            {
              title: 'Réglages manuels',
              price: 'chaque semaine'
            },
            {
              title: 'Changement de contexte',
              price: 'chaque jour'
            },
          ],
        },
        features: {
          title: 'Espace Slay',
          subtitle: 'chaque mois',
          list: [
            {
              title: 'Projets',
            },
            {
              title: 'Applications',
            },
            {
              title: 'Commandes',
            },
            {
              title: 'Identifiants',
            },
            {
              title: 'Serveurs',
            },
            {
              title: 'SSH/SFTP',
            },
            {
              title: 'Bases de données',
            },
          ],
        }
      },
      subsequence: {
        note: 'Démarrage en un clic',
        title: 'Combien d’étapes avant de commencer à travailler ?',
        description: 'Chaque projet a ses dossiers, applications, accès, serveurs, commandes et repères. Slay réunit le tout dans un espace que vous lancez en une fois.',
        before: {
          note: 'Avant Slay',
          badge: 'À refaire chaque matin',
          list: [
            {
              title: 'Trouver le dossier du projet',
            },
            {
              title: 'Ouvrir le bon IDE',
            },
            {
              title: 'Lancer les applications nécessaires',
            },
            {
              title: 'Chercher les identifiants',
            },
            {
              title: 'Se connecter en SSH/SFTP',
            },
            {
              title: 'Exécuter les commandes enregistrées',
            },
            {
              title: 'Retrouver les notes et le contexte',
            },
          ],
        },
        after: {
          note: 'Avec Slay',
          title: 'Ouvrir l’espace',
          subtitle: 'Un seul lancement',
          list: [
            {
              title: 'Projets',
            },
            {
              title: 'Applications',
            },
            {
              title: 'Commandes',
            },
            {
              title: 'Identifiants',
            },
            {
              title: 'Serveurs',
            },
            {
              title: 'SSH/SFTP',
            },
            {
              title: 'Contexte',
            },
          ],
        }
      },
      aliases: {
        note: 'Commandes intelligentes',
        title: 'Alias de commandes',
        description: 'Inutile de mémoriser de longues commandes. Les copier depuis des notes, l’historique du terminal ou un README prend du temps. Enregistrez-les sous des alias courts dans Slay et exécutez-les à volonté.',
        before: {
          badge: 'À répéter chaque jour',
          description: "find /var/log -type f -name '*.log' -mtime +30 -exec gzip -9 {} \\; && tar -czvf /backup/logs_$(date +%Y%m%d).tar.gz /var/log/*.gz | tee -a /var/log/backup.log | mail -s \"Backup done $(date +%Y-%m-%d)\" admin@example.com && echo 'Done' >> /var/log/cron.log"        },
        after: {
          badge: 'Plus simple au quotidien',
          description: 'Slay_build_linux',
        },
      },
      passwords: {
        note: 'Accès au projet',
        title: 'Gestionnaire de mots de passe',
        subtitle: 'Les accès aux projets sont souvent dispersés entre discussions, notes et navigateur',
        description: 'Mots de passe, clés API, comptes de test et accès aux services et interfaces d’administration s’accumulent vite. Slay les regroupe par projet et les protège par chiffrement et mot de passe principal.',
        list: [
          {
            icon: 'shield',
            title: 'Chiffrement fiable AES-256-GCM',
            subtitle: 'Des normes de chiffrement avancées protègent vos identifiants.'
          },
          {
            icon: 'lock',
            title: 'Protection par mot de passe principal',
            subtitle: 'Vos données sont chiffrées avec un mot de passe principal unique que vous seul connaissez.'
          },
          {
            icon: 'folder',
            title: 'Dossiers hiérarchisés',
            subtitle: 'Classez mots de passe et données sensibles dans des dossiers et sous-dossiers.'
          },
          {
            icon: 'verified_user',
            title: 'Stockage sécurisé de vos données',
            subtitle: 'Conservez aussi des notes, des clés API et d’autres données sensibles.'
          },
        ]
      },
      cta: {
        title: 'Gestion des serveurs',
        description: 'Retrouver les accès dans vos notes, discussions ou votre navigateur, ouvrir le client, se connecter, trouver le dossier et transférer un fichier… Avec Slay, accédez au serveur et gérez les fichiers du projet dans le même espace.',
        banner: {
          title: 'Prêt à gagner du temps dès le début de la journée ?',
          subtitle: 'Commencez avec Slay dès aujourd’hui',
        },
      },
    },
    features: {
      projectsManager: {
        title: 'Gestionnaire de projets',
        subtitle: 'Développez sans chercher vos projets',
        description: 'Plus besoin de mémoriser les chemins ni de parcourir les projets récents de votre IDE. Slay garde vos projets à portée de main.',
        list: [
          {
            title: 'AJOUTEZ VOS PROJETS',
            description: 'Glissez vos dossiers de projet dans Slay et classez-les par profil pour retrouver le bon répertoire dès le départ.',
          },
          {
            title: 'CHOISISSEZ VOTRE IDE',
            description: 'Ajoutez VS Code, WebStorm, PhpStorm, Cursor ou tout autre éditeur à la liste « Ouvrir avec ». Choisissez le bon outil au lancement du projet dans Slay.',
          },
          {
            title: 'CRÉEZ VOS PROFILS',
            description: 'Regroupez vos projets par client, équipe ou activité. Changez de profil pour retrouver les projets, applications, commandes et accès adaptés.',
          },
          {
            title: 'Paramètres du projet',
            description: 'Choisissez une fois l’IDE ou l’éditeur de chaque projet. Slay l’utilisera automatiquement à la prochaine ouverture.',
          },
        ],
        cta: {
          title: 'Accès aux projets',
          description: 'Connectez-vous au bon serveur sans ressaisir l’adresse IP, le port ou le mot de passe. Regroupez dossiers, accès, commandes et connexions. Renommez les projets dans Slay sans modifier les dossiers de votre ordinateur.'
        }
      },
      launcherWorkspace: {
        title: 'Lanceur d’applications',
        note: 'VOTRE ESPACE PRÊT EN UN CLIC',
        description: 'Enregistrez les applications de chaque activité. Changez de profil et lancez votre sélection sans tout reconfigurer.',
        home: {
          start: 'DÉBUT DE JOURNÉE',
          end: 'Un clic<br> pour commencer',
        },
        about: {
          title: 'Déposez vos applications habituelles',
          description: 'Glissez vos applications et raccourcis dans Slay. Leurs noms, chemins et icônes disponibles sont automatiquement ajoutés au profil actif.',
          note: 'AJOUT D’APPLICATIONS',
          step1: 'ÉTAPE 1 — DÉPOSER',
          step2: 'ÉTAPE 2 — C’EST PRÊT',
          list: [
            {
              title: 'Aucun réglage manuel',
            },
            {
              title: 'Ajout au profil actif',
            },
            {
              title: 'Prêt à sélectionner ou à lancer',
            },
          ],
        },
        steps: {
          title: 'Configurez une fois. <br>Lancez en un clic.',
          description: 'Choisissez les applications à lancer à chaque session. Slay mémorise votre sélection pour que votre espace soit prêt à votre retour.',
          note: 'ESPACE EN UN CLIC',
          extra: 'Plus besoin de parcourir les menus ni d’ouvrir les applications une à une.',
          list: [
            {
              title: 'Choisissez vos applications du quotidien',
            },
            {
              title: 'Slay mémorise votre sélection',
            },
            {
              title: 'Cliquez sur « Open Selected »',
            },
          ],
        },
        profiles: {
          title: 'Changez de profil. <br>Changez d’espace.',
          description: 'Chaque profil conserve sa liste d’applications et sa sélection. Passez d’une activité à l’autre sans reconfigurer vos outils.',
          note: 'PROFILS',
          list: [
            {
              title: 'LISTE ET SÉLECTION PAR PROFIL',
            },
            {
              title: 'LISTE ET SÉLECTION PAR PROFIL',
            },
            {
              title: 'LISTE ET SÉLECTION PAR PROFIL',
            },
          ],
        },
        essential: {
          title: 'Lancez l’essentiel. <br>Gardez le reste à portée de main.',
          description: '« Open Selected » lance les applications sélectionnées ensemble. Laissez les autres décochées et ouvrez-les au besoin.',
          note: 'OUTILS QUOTIDIENS ET OCCASIONNELS',
          list: [
            {
              title: 'À CHAQUE SESSION',
              subtitle: 'Gardez vos outils habituels sélectionnés pour les lancer ensemble.'
            },
            {
              title: 'À LA DEMANDE',
              subtitle: 'Lancez les autres outils individuellement avec le bouton de lecture.'
            },
          ],
        },
        platforms: {
          title: 'Votre espace sur votre plateforme',
          description: 'Composez et lancez votre sélection sous Windows, macOS et Ubuntu.',
        },
        cta: {
          title: 'Tous vos espaces à un clic',
          subtitle: 'Créez un profil par activité et retrouvez les bonnes applications à chaque session.',
        }
      },
      consoleAliases: {
        title: 'Alias de console',
        note: 'Exécutez vos commandes dans le terminal',
        description: 'Nommez vos commandes courantes dans Slay. Une fois enregistrées, exécutez-les depuis n’importe quel terminal sans les retaper.',
        home: {
          subtitle: 'Gérer dans Slay → Exécuter dans le terminal',
        },
        about: {
          title: 'Plus besoin de mémoriser vos commandes',
          description: 'Les longues commandes SSH, chemins et enchaînements sont difficiles à retenir et sujets aux erreurs de frappe. Enregistrez la commande exacte sous un nom familier.',
          note: 'MOINS À RETENIR',
          before: 'SAISIE MANUELLE',
          after: 'AVEC DES ALIAS',
          notice: 'Enregistrez la commande puis lancez-la par son nom.'
        },
        steps: {
          title: 'D’une commande fréquente à un alias',
          note: 'MODE D’EMPLOI',
          list: [
            {
              title: 'Enregistrez une commande',
              description: 'Dans Slay, choisissez « Ajouter un alias », donnez-lui un nom facile à retenir et saisissez la commande exacte.',
              extra: {
                btn: 'Ajouter un alias',
                title: 'Nom : start-dev',
                subtitle: 'Commande',
                code: 'cd ~/Projects/shop/frontend && npm run dev',
              },
            },
            {
              title: 'Lancez-la dans le terminal',
              description: 'Utilisez la CLI de Slay et le nom de l’alias pour éviter de retaper la commande.',
              code: 'slay run start-dev',
            },
            {
              title: 'Nom oublié ? Choisissez-le dans la liste',
              description: 'slay alias list affiche les alias et leurs commandes. Sélectionnez-en un avec les flèches et appuyez sur Entrée.',
              code: 'slay alias list',
            },
          ],
        },
        management: {
          title: 'Retrouvez facilement vos commandes',
          description: 'Créez, cherchez, modifiez, copiez et supprimez vos commandes depuis une liste unique dans Slay.',
          note: 'RECHERCHE PAR NOM : MOBILE',
          listContent: [
            {
              title: 'GESTION DES COMMANDES',
            },
            {
              title: 'VOS ALIAS',
            },
          ],
          list: [
            {
              title: 'Rechercher un alias par nom',
              icon: 'search',
            },
            {
              title: 'Modifier noms et commandes',
              icon: 'edit',
            },
            {
              title: 'Copier un nom ou la commande complète',
              icon: 'content_copy',
            },
            {
              title: 'Supprimer les alias inutiles',
              icon: 'delete',
            },
          ],
        },
        tasks: {
          title: 'Un nom pour chaque tâche récurrente',
          description: 'Enregistrez les commandes récurrentes de développement et d’exploitation sous des noms faciles à retenir.',
          note: 'VOS TÂCHES RÉCURRENTES',
          notice: 'Ces exemples sont des alias créés par des utilisateurs, pas des modèles intégrés à Slay.',
          list: [
            {
              title: 'LANCER LE PROJET',
              icon: 'code',
              command: 'start-dev',
              saved: 'cd ~/Projects/shop/frontend && npm run dev',
              code: 'slay run start-dev',
            },
            {
              title: 'MIGRATIONS DANS DOCKER',
              icon: 'storage',
              command: 'migrate',
              saved: 'cd ~/Projects/shop && docker compose exec app php artisan migrate',
              code: 'slay run migrate',
            },
            {
              title: 'CHANGER DE VERSION DE NODE.JS',
              icon: 'swap_horiz',
              command: 'node 20',
              saved: 'nvm use 20',
              code: 'slay run node 20',
            },
            {
              title: 'SUIVRE LES JOURNAUX DU SERVEUR',
              icon: 'dns',
              command: 'prod-logs',
              saved: 'ssh deploy@shop.example.com "tail -f /var/www/shop/storage/logs/laravel.log"',
              code: 'slay run prod-logs',
            },
          ],
        },
        arguments: {
          title: 'Ajoutez des arguments au besoin',
          description: 'Tout ce qui suit le nom de l’alias est ajouté à la fin de la commande enregistrée.',
          subtitle: 'Un seul alias pour artisan migrate, artisan tinker et artisan queue:work. Seuls les arguments changent.',
          note: 'ARGUMENTS',
          content: {
            before: 'COMMANDE ENREGISTRÉE · ALIAS ARTISAN',
            after: 'EXÉCUTION AVEC ARGUMENTS',
            result: 'COMMANDE EXÉCUTÉE',
          },
        },
        commands: {
          title: 'Enchaînez les étapes répétitives',
          description: 'Regroupez plusieurs commandes sous un nom. Avec &&, chaque étape ne démarre que si la précédente a réussi. Si la compilation échoue, rien n’est envoyé au serveur.',
          note: 'CHAÎNES DE COMMANDES',
          subtitle: 'Les outils utilisés par la commande doivent déjà être installés et accessibles dans le terminal.',
          notice: 'Pour changer de dossier ou d’environnement dans le terminal actif (cd, nvm use, export), un alias nécessite l’intégration de Slay au shell. L’application l’installe automatiquement. Ouvrez ensuite un nouveau terminal. La syntaxe dépend du shell. Windows PowerShell 5.1 ne prend pas en charge &&.',
          card: {
            title: 'COMMANDE ENREGISTRÉE',
            command: "cd ~/Projects/shop && npm run build && scp -r dist deploy{'@'}staging.shop.example.com:/var/www/shop/",            list: [
              {
                title: 'Alias',
                command: 'release-staging',
              },
              {
                title: 'Exécuter',
                command: 'slay run release-staging',
              },
            ],
          },
        },
        search: {
          title: 'Nom oublié ? Une commande affiche la liste.',
          description: 'slay alias list affiche les alias du profil CLI actif et leurs commandes. Choisissez un alias avec les flèches et appuyez sur Entrée. En cas d’erreur de saisie dans slay run, la liste s’ouvre automatiquement.',
          notice: 'Choisissez un alias du profil CLI actif.',
          note: 'LISTE DES ALIAS DANS LE TERMINAL',
        },
        profiles: {
          title: 'Séparez vos commandes par profil',
          description: 'Les alias dépendent du profil sélectionné dans la CLI de Slay. Changez de profil dans la CLI pour accéder aux commandes d’un autre contexte.',
          notice: 'L’application et la CLI ont chacune leur propre sélection de profil.',
          note: 'PROFILS CLI',
          list: [
            {
              title: 'TRAVAIL : BOUTIQUE',
              command: 'slay run start-dev',
              subtitle: 'EXEMPLES D’ALIAS DE CE PROFIL CLI',
              commandsList: ['start-dev', 'migrate', 'artisan', 'prod-logs'],
            },
            {
              title: 'PROJET ANNEXE',
              command: 'slay run start',
              subtitle: 'EXEMPLES D’ALIAS DE CE PROFIL CLI',
              commandsList: ['start', 'test', 'deploy', 'db-shell'],
            },
          ],
          switchCommand: 'slay profile use "Side Project"',
          listCommands: ['slay profile', 'slay profile list', 'slay profile use "profile-name"'],
        },
        faq: {
          title: 'Questions fréquentes',
          note: 'QUESTIONS ET RÉPONSES',
          list: [
            {
              title: 'Qu’est-ce qu’un alias de console ?',
              description: 'C’est une commande de terminal enregistrée sous un nom. Gérez vos alias dans Slay et lancez-les avec sa CLI.',
            },
            {
              title: 'Comment exécuter un alias ?',
              description: 'Tapez slay run <alias-name> dans le terminal. Les guillemets sont facultatifs pour les noms avec espaces et la casse est ignorée.',
            },
            {
              title: 'Puis-je utiliser un alias sans laisser Slay ouvert ?',
              description: 'Oui. Connectez-vous une fois à Slay puis fermez la fenêtre. La CLI récupère les alias sur le serveur Slay et nécessite donc Internet.',
            },
            {
              title: 'Et si j’oublie le nom d’un alias ?',
              description: 'Lancez slay alias list et choisissez avec les flèches. Si vous faites une faute dans slay run, la liste s’ouvre automatiquement.',
            },
            {
              title: 'Puis-je ajouter des arguments ?',
              description: 'Oui. Tout ce qui suit le nom, options comprises, est ajouté à la commande, sauf --print-command et -h/--help que Slay traite lui-même.',
            },
            {
              title: 'Un alias peut-il contenir plusieurs commandes ?',
              description: 'Oui. La syntaxe et le comportement de la chaîne dépendent du shell et des outils utilisés.',
            },
            {
              title: 'Un alias peut-il changer le répertoire courant ?',
              description: 'Oui, grâce à l’intégration au shell installée automatiquement par l’application. Ouvrez ensuite une nouvelle fenêtre de terminal.',
            },
            {
              title: 'Les alias sont-ils liés aux profils ?',
              description: 'Oui. La CLI utilise les alias de son profil actif. Son choix de profil est indépendant de celui de l’application.',
            },
            {
              title: 'Puis-je vérifier une commande avant de l’exécuter ?',
              description: 'Oui. slay run <alias-name> --print-command affiche la commande préparée sans l’exécuter.',
            },
            {
              title: 'Est-ce compatible avec le terminal de mon IDE ?',
              description: 'Oui. Ouvrez un nouvel onglet du terminal intégré de VS Code, PhpStorm ou d’un autre IDE.',
            },
            {
              title: 'Puis-je créer un alias dans le terminal ?',
              description: 'Non. Créez, modifiez et supprimez vos alias dans l’application. La CLI les exécute.',
            },
            {
              title: 'Quels shells sont compatibles ?',
              description: 'zsh, bash, PowerShell, cmd et Git Bash sous macOS, Windows et Linux. Respectez la syntaxe du shell utilisé.',
            },
          ],
        },
        cta: {
          title: 'Vos commandes à portée de main',
          subtitle: 'Enregistrez vos commandes récurrentes et lancez-les par leur nom dans le terminal.',
          command: 'slay run your-next-command'
        }
      },
      passwords: {
        title: 'Mots de passe',
        note: 'MOTS DE PASSE · COFFRE-FORT CHIFFRÉ',
        home: {
          title: 'Organisez et protégez vos identifiants',
          description: 'Conservez identifiants, mots de passe, secrets et accès dans un coffre-fort chiffré. Classez-les par profil, dossier, projet, client ou usage personnel.',
          list: [
            {
              title: 'Chiffrement sur votre appareil',
              icon: 'lock'
            },
            {
              title: 'Classement au choix',
              icon: 'folder'
            },
            {
              title: 'Copie sans affichage',
              icon: 'near_me'
            },
            {
              title: 'Intégration SSH/SFTP',
              icon: 'dns'
            },
          ]
        },
        security: {
          title: 'Un mot de passe principal protège votre coffre-fort',
          description: 'Le mot de passe principal est distinct de celui du compte Slay. Il chiffre et déchiffre le coffre-fort sur votre appareil.',
          note: 'SÉCURITÉ',
          safety: {
            title: 'Chiffrement avant enregistrement',
            description: 'Identifiants, URL, mots de passe, secrets et descriptions sont chiffrés sur votre appareil avant l’enregistrement. Slay ne peut pas les lire en clair.',
            list: ['Votre appareil', 'Données chiffrées', 'Serveur Slay'],
            notice: {
              title: 'TRANSPARENCE',
              description: 'Les noms et la hiérarchie des dossiers sont enregistrés en clair sur les serveurs de Slay.'
            },
          },
          features: {
            title: 'Un mot de passe pour tous les profils.',
            list: ['Au moins 8 caractères', 'À saisir deux fois à la création', 'Un mot de passe principal commun à tous les profils', 'Distinct du mot de passe du compte Slay'],
            notice: {
              title: 'Un oubli ? Utilisez le code de récupération',
              description: 'À la création du mot de passe principal, Slay vous envoie un code de récupération par e-mail. Utilisez-le pour définir un nouveau mot de passe principal et retrouver votre coffre-fort.'
            }
          },
          notice: {
            title: 'À CONSERVER EN LIEU SÛR',
            description: 'Si vous perdez à la fois le mot de passe principal et le code, personne, pas même Slay, ne pourra récupérer le coffre-fort.'
          }
        },
        steps: {
          title: 'De la configuration à vos identifiants',
          note: 'MODE D’EMPLOI',
          list: [
            {
              title: 'Déverrouillez le coffre-fort',
              description: 'Saisissez votre mot de passe principal pour accéder aux entrées chiffrées.'
            },
            {
              title: 'Ajoutez et classez',
              description: 'Enregistrez un identifiant, une URL, un mot de passe ou un secret avec une description facultative.'
            },
            {
              title: 'Trouvez et copiez',
              description: 'Trouvez l’entrée et copiez la valeur sans afficher le mot de passe.'
            },
          ],
          notice: {
            title: 'Tous vos accès au même endroit',
            description: 'Rassemblez les accès professionnels et personnels dispersés dans vos notes, documents, messages et fichiers dans un coffre-fort chiffré.',
            path: 'Notes / Documents / Messages / Fichiers',
            code: 'Mots de passe Slay'
          }
        },
        organize: {
          title: 'Classez vos identifiants à votre façon',
          description: 'Séparez les identifiants par profil, puis classez-les en dossiers et sous-dossiers. Utilisez la recherche pour trouver une entrée ou un dossier.',
          note: 'CLASSER ET RETROUVER',
          types: [
            {
              title: 'Profils',
              description: 'Travail · Projet client · Personnel'
            },
            {
              title: 'Dossiers et sous-dossiers',
              description: 'Préproduction · Production · Serveurs · Personnel'
            },
            {
              title: 'Entrées',
              description: 'API de préproduction · Base de données · Accès SSH'
            },
          ],
          examples: [
            {
              title: 'Dossiers et sous-dossiers',
              description: 'Parcourez et gérez vos sous-dossiers sur place.'
            },
            {
              title: 'Un profil par activité',
              list: ['Travail', 'Projet client', 'Personnel']
            },
            {
              title: 'Trouvez l’entrée sans exposer le secret',
              description: 'Recherchez par nom, URL, identifiant ou description.'
            },
          ],
          contexts: [
            {
              title: 'Des accès pour chaque contexte',
              description: [
                'Chaque profil Slay possède ses propres entrées. Un seul mot de passe principal déverrouille le coffre-fort de tous les profils du compte.',
                'Classez les entrées en dossiers et sous-dossiers par projet, client, environnement ou usage personnel.'
              ]
            },
            {
              title: 'Recherche par nom, URL, identifiant ou description',
              description: [
                'Recherchez dans tous les dossiers du profil actif. La recherche de dossiers facilite la navigation dans le coffre-fort.',
                'Le contenu des mots de passe est exclu de la recherche.'
              ]
            },
          ],
          instructions: [
            {
              title: 'Copie sans affichage',
              description: 'Copiez un mot de passe masqué dans le presse-papiers.'
            },
            {
              title: 'Afficher au besoin',
              description: 'Utilisez l’icône en forme d’œil uniquement pour voir la valeur.'
            },
            {
              title: 'Rechercher sans dévoiler les secrets',
              description: 'La recherche exclut le contenu des mots de passe.'
            },
          ],
        },
        integration: {
          title: 'Vos identifiants avec SSH et SFTP',
          description: 'Enregistrez un mot ou une phrase de passe à la création d’une connexion SSH/SFTP ou réutilisez un identifiant existant.',
          note: 'INTÉGRATION SSH/SFTP',
          notice: 'Les clés SSH privées restent sur votre ordinateur. Slay ne conserve que leur chemin local.',
          connectionsList: ['Mots de passe', 'Serveurs'],
          list: [
            {
              title: 'Enregistrer à la connexion',
              steps: ['Créer une connexion SSH/SFTP', 'Enregistrer dans Mots de passe', 'Choisir un dossier'],
            },
            {
              title: 'Réutiliser un accès enregistré',
              steps: ['Entrée existante', 'Créer une connexion SSH/SFTP', 'Choisir un identifiant enregistré'],
            },
          ]
        },
        faq: {
          title: 'Questions fréquentes',
          note: 'QUESTIONS ET RÉPONSES',
          description: 'Le fonctionnement de votre coffre-fort chiffré Slay.',
          list: [
            {
              title: 'Que puis-je conserver dans Mots de passe ?',
              description: 'Enregistrez identifiants, URL, mots de passe, secrets et accès avec un nom et une description facultative. Classez vos accès personnels et professionnels dans le coffre-fort chiffré.',
            },
            {
              title: 'Slay peut-il lire mes mots de passe ?',
              description: 'Non. Identifiants, URL, mots de passe, secrets et descriptions sont chiffrés localement avant l’enregistrement. Slay ne peut pas les lire en clair.',
            },
            {
              title: 'Qu’est-ce que le mot de passe principal ?',
              description: 'Il chiffre et déchiffre votre coffre-fort localement pour tous les profils du compte. Distinct du mot de passe du compte, il comporte au moins 8 caractères.',
            },
            {
              title: 'Et si j’oublie mon mot de passe principal ?',
              description: 'Utilisez le code reçu par e-mail à la création du mot de passe pour en définir un nouveau et retrouver l’accès. Si vous perdez les deux, personne ne peut récupérer le coffre-fort.',
            },
            {
              title: 'Puis-je copier un mot de passe sans l’afficher ?',
              description: 'Oui. Copiez-le masqué dans le presse-papiers. L’icône en forme d’œil permet de l’afficher au besoin.',
            },
            {
              title: 'Comment fonctionnent les profils et les dossiers ?',
              description: 'Chaque profil a ses entrées. Classez-les en dossiers et sous-dossiers par projet, client, environnement ou usage personnel. Un mot de passe principal suffit pour tous les profils.',
            },
            {
              title: 'Les clés SSH privées sont-elles envoyées ?',
              description: 'Non. Les fichiers restent sur votre ordinateur. Slay conserve seulement leur chemin local. Vous pouvez enregistrer mots et phrases de passe dans Mots de passe.',
            },
          ],
        },
        cta: {
          title: 'Vos identifiants à portée de main',
          subtitle: 'Classez vos accès professionnels, personnels, de projets et de serveurs dans le coffre-fort chiffré de Slay.',
        },
      },
      servers: {
        title: 'Serveurs',
        home: {
          title: 'Accédez aux serveurs de développement depuis Slay',
          note: 'SERVEURS · SSH ET SFTP',
          description: 'Enregistrez vos connexions SSH, ouvrez un terminal, gérez les fichiers distants, transférez des données et redirigez des ports dans le même espace.',
          list: [
            {
              icon: 'lock',
              title: 'Connexions SSH enregistrées'
            },
            {
              icon: 'folder',
              title: 'Terminal intégré'
            },
            {
              icon: 'near_me',
              title: 'Accès aux fichiers par SFTP'
            },
            {
              icon: 'dns',
              title: 'Redirection automatique de ports'
            },
          ]
        },
        workspace: {
          title: 'Terminal, fichiers et redirections sur une connexion',
          note: 'ESPACE SERVEUR',
          description: 'Une connexion enregistrée suffit pour réunir tout le développement à distance dans le même espace.',
          list: [
            {
              title: 'Terminal SSH',
              description: 'Exécutez des commandes via la connexion SSH enregistrée.'
            },
            {
              title: 'Gestionnaire de fichiers SFTP',
              description: 'Parcourez et gérez les fichiers du serveur distant.'
            },
            {
              title: 'Transferts de fichiers',
              description: 'Envoyez des fichiers et suivez chaque transfert dans la file d’attente.'
            },
            {
              title: 'Redirection de ports',
              description: 'Accédez aux services distants via un port de localhost.'
            },
          ]
        },
        steps: {
          title: 'De la connexion enregistrée au serveur actif',
          note: 'MODE D’EMPLOI',
          list: [
            {
              title: 'Ajoutez un serveur',
              description: 'Enregistrez le nom du serveur, l’hôte, le port et le nom d’utilisateur pour la prochaine session.'
            },
            {
              title: 'Choisissez le mode d’authentification',
              description: 'Utilisez un mot de passe enregistré, créez un identifiant lié ou choisissez une clé privée locale.'
            },
            {
              title: 'Connectez-vous et commencez',
              description: 'Ouvrez la connexion pour utiliser le terminal, parcourir les fichiers, transférer des données et rediriger des ports.'
            },
          ],
        },
        starts: {
          title: 'Préparez l’accès pour la prochaine session',
          note: 'AJOUT D’UN SERVEUR',
          description: 'Enregistrez la connexion une fois et retrouvez-la dès que vous avez besoin d’un environnement distant.',
          list: [
            {
              title: 'Nommez la connexion',
              description: 'Donnez au serveur un nom facile à reconnaître pour retrouver le bon environnement.'
            },
            {
              title: 'Enregistrez l’adresse',
              description: 'Saisissez l’hôte, le port SSH et le nom d’utilisateur distant.'
            },
            {
              title: 'Choisissez le mode d’authentification',
              description: 'Choisissez « Password » ou « Private key » dans le sélecteur d’authentification.'
            },
          ],
        },
        server: {
          title: 'Gérez le serveur dans un seul espace',
          note: 'TRAVAIL SUR SERVEUR',
          description: 'Vérifiez un projet distant, déplacez des fichiers ou accédez à un service sans quitter Slay.',
          list: [
            {
              title: 'Vérifier un projet distant',
              description: 'Parcourez les dossiers distants, trouvez les fichiers et ouvrez un terminal sur la même connexion enregistrée.',
              note: 'VÉRIFIER',
              space: 'SFTP + terminal'
            },
            {
              title: 'Envoyer les fichiers à destination',
              description: 'Envoyez des fichiers locaux, suivez la progression ou transférez des données directement entre deux serveurs connectés.',
              note: 'TRANSFÉRER',
              space: 'Envois et transferts entre serveurs'
            },
            {
              title: 'Accéder à un service distant',
              description: 'Accédez au service via localhost. Les redirections enregistrées démarrent automatiquement à la connexion.',
              note: 'ACCÈS',
              space: 'Redirection automatique de ports'
            },
          ],
        },
        safety: {
          title: 'Connectez-vous à votre façon.',
          description: 'Utilisez un mot de passe enregistré ou une clé locale avec une phrase de passe facultative. La clé reste sur votre ordinateur. Slay ne conserve que son chemin.',
          list: ['Mot de passe enregistré', 'Clé privée locale'],
        },
        terminal: {
          title: 'Ouvrez un terminal depuis la connexion enregistrée',
          description: 'Ouvrez le terminal SSH depuis le serveur enregistré ou depuis les fichiers distants. Gardez les paramètres de connexion près de la ligne de commande.',
          note: 'TERMINAL INTÉGRÉ',
          notice: {
            icon: 'terminal',
            title: 'Des fichiers aux commandes',
            description: 'Cliquez sur « Ouvrir le terminal » dans la barre SFTP pour continuer sur le même serveur.',
          },
        },
        sftp: {
          title: 'Parcourez et gérez les fichiers du serveur par SFTP',
          description: 'Revenez en arrière, actualisez la liste et suivez le chemin actif. Copiez-le depuis le champ, ouvrez un terminal, envoyez des fichiers, lancez une recherche et choisissez les colonnes.',
          note: 'GESTIONNAIRE SFTP',
        },
        loads: {
          title: 'Suivez vos envois sans interrompre votre travail',
          description: 'Envoyez des fichiers locaux vers la destination distante active. Suivez la progression, la vitesse et le temps restant dans la file ou annulez un transfert.',
          note: 'ENVOIS',
          list: ['Sélectionner des fichiers locaux', 'Suivre la file de transferts'],
        },
        transfers: {
          title: 'Transférez directement entre serveurs connectés',
          description: 'Glissez un fichier ou dossier entre deux fenêtres de serveur. Gardez les deux connexions ouvertes. Les fichiers passent directement entre les serveurs sans être enregistrés sur votre ordinateur.',
          note: 'TRANSFERT ENTRE SERVEURS',
          list: ['Serveur source · connecté', 'Serveur cible · connecté'],
        },
        ports: {
          title: 'Accédez aux services distants via localhost',
          description: 'Enregistrez les règles de redirection avec le serveur. Elles démarrent à la connexion.',
          note: 'REDIRECTION DE PORTS',
          notice: {
            title: 'Prêt dès la connexion',
            description: 'Associez le port du service distant à un port de localhost. Slay active automatiquement les règles à la reconnexion.',
          },
          list: ['Service distant', 'Serveur SSH', 'Port local'],
        },
        profiles: {
          title: 'Les bons serveurs pour chaque profil',
          description: 'Chaque profil Slay possède ses serveurs et identifiants. Changez de profil pour retrouver les accès adaptés à votre activité.',
          note: 'PROFILS',
          list: [
            {
              title: 'Des serveurs par profil',
              description: 'Regroupez les connexions liées pour garder vos environnements séparés.'
            },
            {
              title: 'Identifiants associés',
              description: 'À l’ajout du serveur, choisissez une entrée de Mots de passe liée au profil actif.'
            },
          ]
        },
        verification: {
          title: 'Vérifiez les changements d’identité du serveur',
          description: 'Si la clé d’hôte change, la connexion reste bloquée jusqu’à validation de la nouvelle empreinte. Vérifiez d’abord l’identité du serveur.',
          note: 'VÉRIFICATION DE L’HÔTE',
          list: [
            {
              title: 'Connexion bloquée',
              description: 'Slay bloque la connexion si la clé diffère de celle enregistrée.'
            },
            {
              title: 'Vérifier l’empreinte',
              description: 'Confirmez la nouvelle empreinte auprès du propriétaire du serveur ou d’une source fiable.'
            },
            {
              title: 'Approuver et se reconnecter',
              description: 'N’acceptez la nouvelle identité qu’après confirmation du changement.'
            },
          ],
          notice: {
            title: 'VÉRIFICATION',
            description: 'Connexion bloquée jusqu’à vérification et approbation de la nouvelle empreinte.'
          }
        },
        faq: {
          title: 'Questions fréquentes',
          note: 'QUESTIONS ET RÉPONSES',
          description: 'Tout sur l’accès aux serveurs dans Slay.',
          list: [
            {
              title: 'Quelles informations faut-il pour ajouter un serveur ?',
              description: 'Indiquez le nom du serveur, l’hôte, le port SSH et l’utilisateur. Choisissez ensuite un mot de passe ou une clé privée.'
            },
            {
              title: 'Quels modes d’authentification sont disponibles ?',
              description: 'Utilisez un mot de passe enregistré, créez une entrée liée ou choisissez une clé privée locale avec une phrase de passe facultative.'
            },
            {
              title: 'Les clés SSH privées sont-elles transférées ?',
              description: 'Non. La clé reste sur votre ordinateur. Slay ne conserve que le chemin local et ne transfère pas la clé.'
            },
            {
              title: 'Puis-je utiliser une entrée de Mots de passe ?',
              description: 'Oui. Choisissez « Password » puis une entrée existante. Vous pouvez aussi créer une entrée enregistrée dans Mots de passe et liée au serveur.'
            },
            {
              title: 'Quand la redirection démarre-t-elle ?',
              description: 'Les règles enregistrées démarrent dès la connexion au serveur.'
            },
            {
              title: 'Puis-je transférer des fichiers entre serveurs ?',
              description: 'Oui. Les deux connexions doivent rester ouvertes pendant le transfert.'
            },
            {
              title: 'Pourquoi un changement de clé d’hôte peut-il bloquer la connexion ?',
              description: 'Un changement inattendu peut indiquer un autre serveur. Slay bloque la connexion jusqu’à vérification et approbation de la nouvelle empreinte.'
            },
          ],
        },
        cta: {
          title: 'Vos serveurs à portée de main',
          subtitle: 'Connectez-vous, parcourez les fichiers distants, transférez des données et redirigez des ports dans Slay.',
        },
      },
      database: {
        title: 'Bases de données',
        home: {
          title: 'Vos bases de données. Tout votre travail. Une application.',
          description: 'Connectez-vous aux bases, exécutez des requêtes, explorez les données et vérifiez les modifications dans Slay.',
          note: 'BASES DE DONNÉES',
        },
        workflow: {
          title: 'Vos serveurs et mots de passe sont déjà disponibles dans le client',
          description: 'Réutilisez vos connexions SSH et identifiants enregistrés dans Slay sans les reconfigurer.',
          note: 'UNE SEULE APPLICATION',
          list: [
            {
              title: 'Réutilisez vos mots de passe',
              description: 'Connectez-vous avec les identifiants de votre gestionnaire de mots de passe chiffré.',
              note: 'MOTS DE PASSE',
              link: 'passwords',
            },
            {
              title: 'Passez par vos serveurs',
              description: 'Utilisez les connexions SSH, clés et phrases de passe enregistrées pour accéder aux bases.',
              note: 'SERVEURS',
              link: 'servers',
            },
            {
              title: 'Séparez vos espaces',
              description: 'Classez les connexions, mots de passe et serveurs par profil.',
              note: 'PROFILS',
            },
          ],
        },
        steps: {
          title: 'De la connexion à la première requête',
          note: 'MODE D’EMPLOI',
          list: [
            {
              title: 'Ajoutez une base',
              description: 'Choisissez le type de base et saisissez les paramètres de connexion.'
            },
            {
              title: 'Connectez-vous en toute sécurité',
              description: 'Utilisez vos identifiants enregistrés et, au besoin, un tunnel SSH.'
            },
            {
              title: 'Exploitez vos données',
              description: 'Exécutez des requêtes, explorez les tables et gérez la structure de la base.'
            },
          ],
        },
        starts: {
          title: 'Enregistrez la connexion et ouvrez-la en un clic',
          note: 'NOUVELLE CONNEXION',
          description: 'Organisez vos connexions pour les retrouver dès que vous en avez besoin.',
          list: [
            {
              title: 'Choisissez le pilote',
              description: 'Sélectionnez le système de base de données utilisé.',
              icon: 'database',
            },
            {
              title: 'Collez l’URL de connexion',
              description: 'Une URL compatible simplifie la configuration.',
              icon: 'link',
            },
            {
              title: 'Associez un mot de passe',
              description: 'Réutilisez les identifiants du gestionnaire de mots de passe Slay.',
              icon: 'key',
            },
          ],
        },
        supports: {
          title: 'Un client pour toutes vos bases',
          note: 'BASES COMPATIBLES',
          description: 'Accédez à vos bases habituelles sans changer d’outil.',
          notice: 'Les versions ci-dessus ont été testées avec Slay. Les connexions SRV et les jeux de réplicas de MongoDB ainsi que Redis Cluster sont pris en charge.',
          list: [
            {
              title: 'Bases relationnelles',
              subList: [
                {
                  title: 'PostgreSQL',
                  version: '12–18',
                },
                {
                  title: 'MySQL',
                  version: '5.7 et 8.0',
                },
                {
                  title: 'MariaDB',
                  version: '10.6 et 11.4',
                },
                {
                  title: 'SQL Server',
                  version: '2017–2025',
                },
                {
                  title: 'SQLite',
                  version: 'Fichiers locaux',
                },
              ],
            },
            {
              title: 'Documents et recherche',
              subList: [
                {
                  title: 'MongoDB',
                  version: '6 et 7',
                },
                {
                  title: 'Elasticsearch',
                  version: '8',
                },
                {
                  title: 'OpenSearch',
                  version: '2',
                },
              ],
            },
            {
              title: 'Bases clé-valeur',
              subList: [
                {
                  title: 'Redis',
                  version: '7',
                },
                {
                  title: 'Valkey',
                  version: '8',
                },
              ],
            },
          ],
        },
        safety: {
          title: 'Accédez aux bases via vos serveurs SSH',
          description: [
            'Utilisez une connexion SSH enregistrée pour atteindre les bases inaccessibles directement. Activez SSL/TLS si possible.',
            'Slay ouvre et ferme le tunnel avec la connexion. SSL/TLS permet de vérifier le certificat et le nom d’hôte.',
          ],
          list: [
            {
              icon: 'computer',
              title: 'Slay',
            },
            {
              icon: 'dns',
              title: 'Serveur SSH',
            },
            {
              icon: 'database',
              title: 'Bases de données',
            },
          ],
        },
        sql: {
          title: 'Écrivez, vérifiez et exécutez vos requêtes',
          description: 'Slay colore la syntaxe de votre dialecte SQL, suggère des complétions selon le schéma et signale les erreurs avant l’exécution. Appuyez sur ⌘+Entrée pour lancer l’instruction sous le curseur.',
          note: 'CONSOLE SQL',
          notice: {
            title: 'Vérifiez le plan d’exécution',
            description: 'EXPLAIN affiche le plan de requête et EXPLAIN ANALYZE mesure la durée. Slay vous avertit si la requête modifie des données.',
            icon: 'account_tree',
          },
          flow: {
            title: 'Travaillez au clavier',
            description: 'Moins de clics, plus de temps pour vos données.',
            list: [
              {
                title: 'Exécuter la requête',
                icons: ['keyboard_command_key'],
                texts: ['Enter']
              },
              {
                title: 'Formater le SQL',
                icons: ['keyboard_command_key', 'keyboard_option_key'],
                texts: ['L'],
              },
              {
                title: 'Commenter le code',
                icons: ['keyboard_command_key'],
                texts: ['/'],
              },
            ]
          }
        },
        grid: {
          title: 'Consultez et modifiez les données en grille',
          description: 'Affichez 100 à 5 000 lignes par page. Copiez les cellules en instructions SQL INSERT, CSV, TSV, JSON ou Markdown. Exportez le résultat complet en CSV ou JSON.',
          note: 'GRILLE DE DONNÉES',
          list: [
            {
              title: 'Édition directe',
              icon: 'edit',
            },
            {
              title: 'Tri et filtres',
              icon: 'filter_list',
            },
            {
              title: 'Recherche',
              icon: 'search',
            },
            {
              title: 'Export des données',
              icon: 'download',
            },
          ]
        },
        sqlPreview: {
          title: 'Vérifiez le SQL avant toute modification',
          note: 'APERÇU SQL',
          description: [
            'Vérifiez le SQL généré par Slay avant de confirmer les modifications de structure ou de données.',
            'Avec PostgreSQL, SQL Server et SQLite, Slay regroupe les modifications en une seule transaction. Un échec annule toute la transaction.'
          ],
        },
        diagram: {
          title: 'Visualisez la structure de votre base',
          note: 'DIAGRAMME DES RELATIONS',
          description: [
            'Explorez la structure et les relations entre les tables dans un diagramme.',
            'Affichez tables, colonnes, clés étrangères et, au choix, index. Zoomez, déplacez la vue ou ouvrez une table depuis le diagramme.'
          ],
        },
        sqlBeyond: {
          title: 'Bien plus qu’un client SQL',
          description: 'Utilisez des outils dédiés aux documents, bases clé-valeur, moteurs de recherche et fichiers de bases locales.',
          note: 'AU-DELÀ DE SQL',
          list: [
            {
              title: 'MongoDB',
              description: 'Consultez les documents en table ou en JSON, utilisez la console de type mongosh et gérez index et utilisateurs.',
            },
            {
              title: 'Redis et Valkey',
              description: 'Cherchez les clés par préfixe, modifiez les valeurs, réglez la durée de vie (TTL) et utilisez Pub/Sub.',
            },
            {
              title: 'Elasticsearch et OpenSearch',
              description: 'Vérifiez l’état et la taille des index, consultez les documents JSON et utilisez la console REST.',
            },
            {
              title: 'SQLite',
              description: 'Ouvrez un fichier de base locale depuis le projet, sans serveur distinct ni mot de passe.',
            },
          ]
        },
        import: {
          title: 'Transférez vos données et comparez les schémas',
          description: [
            'Comparez les schémas et générez un script SQL de migration. Vérifiez-le dans la console avant de le lancer.',
            'La comparaison se limite à une même connexion. Les sauvegardes planifiées sont indisponibles.',
          ],
          note: 'IMPORT, EXPORT ET COMPARAISON',
          list: [
            {
              title: 'Exporter en script SQL',
              description: 'Exportez la structure, les données ou les deux. Ajoutez DROP avant CREATE uniquement pour supprimer et recréer les objets existants à l’import.',
              icon: 'download',
            },
            {
              title: 'Créer des dumps de bases',
              description: 'Utilisez pg_dump ou mysqldump pour un dump complet, même par tunnel SSH.',
              icon: 'database',
            },
            {
              title: 'Importer SQL et CSV',
              description: 'Exécutez un script SQL en une transaction ou chargez un CSV dans une table existante.',
              icon: 'upload',
            },
            {
              title: 'Comparer les schémas',
              description: 'Comparez tables, colonnes, clés et index pour repérer les ajouts, modifications et objets en trop.',
              icon: 'compare_arrows',
            },
          ]
        },
        security: {
          title: 'Gardez le contrôle de vos données',
          description: 'Protégez vos bases contre les modifications accidentelles et préservez la confidentialité des requêtes et des données.',
          note: 'SÉCURITÉ ET CONFIDENTIALITÉ',
          readMode: {
            title: 'Protégez la production des modifications accidentelles',
            description: [
              'Activez la lecture seule pour explorer vos bases sans risquer de modifier les données.',
              'Cochez « Read-only » dans « Options ». Les transactions passent en lecture seule et la grille bloque les modifications.',
            ],
            note: 'LECTURE SEULE',
            notice: {
              title: 'Transactions manuelles',
              description: 'En mode « Tx: manual », seul « Commit » enregistre les modifications. « Rollback » annule les changements en attente.',
            },
            list: [
              'Votre requête',
              'Lecture seule',
              'Base de production'
            ],
          },
          privacy: {
            title: 'Vos requêtes ne transitent jamais par les serveurs de Slay',
            note: 'CONFIDENTIALITÉ',
            list: [
              {
                title: 'Connexions directes',
                description: 'Accédez à la base directement ou par votre tunnel SSH.',
                icon: 'link',
              },
              {
                title: 'Paramètres chiffrés',
                description: 'Seuls les paramètres de connexion sont synchronisés. Slay chiffre l’hôte, le port, le nom d’utilisateur et la référence au mot de passe avec la clé du coffre-fort.',
                icon: 'key',
              },
              {
                title: 'Consoles et historique en local',
                description: 'Les fichiers de console et l’historique des requêtes restent sur cet ordinateur.',
                icon: 'computer',
              },
            ],
            notice: {
              description: 'Les serveurs de Slay ne reçoivent ni ne stockent vos requêtes, données de tables ou résultats.',
              list: [
                {
                  title: 'Votre appareil',
                  icon: 'computer',
                },
                {
                  title: 'Votre base',
                  icon: 'database',
                },
              ]
            }
          }
        },
        faq: {
          title: 'Questions fréquentes',
          note: 'QUESTIONS ET RÉPONSES',
          description: 'Tout savoir sur les bases de données dans Slay.',
          list: [
            {
              title: 'Quelles bases de données sont compatibles ?',
              description: 'Slay prend en charge PostgreSQL, MySQL, MariaDB, SQL Server, SQLite, MongoDB, Redis, Valkey, Elasticsearch et OpenSearch. Oracle, ClickHouse et les autres bases ne sont pas encore compatibles.',
            },
            {
              title: 'Mes données ou requêtes sont-elles envoyées à Slay ?',
              description: 'Non. Slay accède à la base depuis votre ordinateur, directement ou par tunnel SSH. Seuls les paramètres de connexion chiffrés sont synchronisés.',
            },
            {
              title: 'Où le mot de passe de la base est-il enregistré ?',
              description: 'Dans le gestionnaire de mots de passe. Les connexions ne gardent qu’une référence. Une modification met donc à jour toutes les connexions liées.',
            },
            {
              title: 'Puis-je accéder à une base accessible uniquement depuis un serveur ?',
              description: 'Oui. Activez le tunnel SSH et choisissez un serveur enregistré. Saisissez l’adresse utilisée par le serveur pour joindre la base, souvent 127.0.0.1.',
            },
            {
              title: 'Comment protéger une base de production ?',
              description: 'Activez « Read-only » dans les options de connexion ou choisissez « Tx: manual » pour enregistrer les modifications uniquement avec « Commit ».',
            },
            {
              title: 'Puis-je exporter des données ou une base entière ?',
              description: 'Oui. Copiez les cellules en SQL, CSV, TSV, JSON ou Markdown, exportez les résultats en CSV ou JSON et le schéma en script SQL. Pour un dump complet, utilisez pg_dump ou mysqldump.',
            },
            {
              title: 'Quelles fonctions ne sont pas encore disponibles ?',
              description: 'L’export .xlsx, l’enregistrement du diagramme en image, la comparaison entre connexions et les sauvegardes planifiées.',
            },
          ],
        },
        cta: {
          title: 'Gérez vos bases de données dans Slay',
          subtitle: 'Connectez-vous avec vos identifiants enregistrés, exécutez des requêtes et explorez les données dans la même application.',
        },
      },
    },
  },
  components: {
    footer: {
      description: 'Un environnement de développement pour organiser vos outils et vos espaces de travail au quotidien.',
      allRightsReserved: 'Tous droits réservés',
      titles: {
        features: 'Fonctionnalités',
        start: 'Obtenir SLAY',
        support: 'Assistance',
        legal: 'Informations légales',
      },
    },
  },
  account: {
    profile: {
      title: 'Profil',
      created_at: 'Création',
      updated_at: 'Mise à jour',
      profileInfo: 'Informations du profil',
      profileDescription: 'Consultez et modifiez vos informations personnelles.',
      profileAction: 'Actions du compte',
      profileActionDescription: 'Gérez les paramètres de votre compte.',
      profileRemove: 'Zone sensible',
      profileRemoveDescription: 'Actions destructives et irréversibles',
      deleteAccount: 'Supprimer le compte',
      deleteAccountDescription: 'Supprimer définitivement votre compte et toutes vos données',
      deleteConfirm: {
        title: 'Suppression du compte',
        text: 'Voulez-vous vraiment supprimer définitivement votre compte ?',
      }
    },
    login: {
      title: 'Bienvenue sur SLAY',
      reg_text: 'Pas encore de compte ?',
      forgotPassword: 'Mot de passe oublié ?',
    },
    register: {
      title: 'Inscription',
      have_account_text: 'Vous avez déjà un compte ?',
    },
    forgotPassword: {
      title: 'Réinitialiser votre mot de passe',
      description: 'Saisissez votre adresse e-mail pour recevoir un lien de réinitialisation.',
      submit: 'Envoyer le lien',
    },
    resetPassword: {
      title: 'Créer un mot de passe',
      description: 'Choisissez un nouveau mot de passe pour votre compte Slay.',
      submit: 'Enregistrer le mot de passe',
      invalidLink: 'Ce lien est incomplet ou invalide. Demandez un nouveau lien.',
      backToLogin: 'Retour à la connexion',
    },
  },
  download: {
    title: 'Télécharger SLAY',
    subtitle: 'Choisissez votre plateforme et lancez-vous',
    instruction: 'Instructions',
    list: [
      {
        title: 'Téléchargez et installez SLAY',
      },
      {
        title: 'Exécutez <code>slay help</code> pour vérifier la CLI',
      },
      {
        title: 'Accédez rapidement à vos outils de développement',
      },
    ]
  },
  pricing: {
    access: {
      trial: "Vous êtes en période d'essai gratuite jusqu'au {date}. Vous pouvez choisir une offre payante dans votre profil.",
      subscription: "Vous avez déjà un abonnement actif. Vous pouvez le gérer dans votre profil.",
    },
    title: 'Commencez par 30 jours gratuits ou choisissez une formule payante quand vous le souhaitez.',
    subtitle: 'Disponible après l’essai',
    description: 'Les abonnements payants sont renouvelés automatiquement jusqu’à résiliation. L’accès reste actif jusqu’à la fin de la période facturée. Des taxes peuvent s’ajouter selon votre lieu de résidence.',
    cards: {
      trial: {
        title: 'Essayez Slay gratuitement pendant 30 jours',
        description: 'Toutes les fonctionnalités, sans carte bancaire ni prélèvement automatique.',
        subtitle: '30 JOURS GRATUITS',
        list: ['Toutes les fonctions incluses', 'Sur macOS, Windows et Linux', 'Aucune coordonnée bancaire requise'],
        btn: 'Démarrer l’essai de 30 jours',
        notice: 'L’essai démarre à la première connexion lorsque vous ouvrez Slay avec votre compte.'
      },
      monthly: {
        title: 'Mensuel',
        discountPrice: "",
        badge: "",
        period: 'mois',
        list: ['Facturation mensuelle', 'Résiliable à tout moment'],
      },
      sixMonths: {
        title: '6 mois',
        discountPrice: 'Soit 8,99 $/mois',
        badge: 'Économisez 12 %',
        period: '6 mois',
        list: ['Facturation tous les 6 mois']
      },
      yearly: {
        title: 'Annuel',
        discountPrice: 'Soit 7,99 $/mois',
        badge: 'Économisez 25 %',
        period: 'an',
        list: ['Facturation annuelle']
      }
    },
    steps: {
      title: 'Démarrez en 4 étapes',
      list: [
        {
          title: 'Télécharger Slay',
          description: 'Téléchargez Slay pour macOS, Windows ou Linux et lancez l’installation locale.'
        },
        {
          title: 'Se connecter',
          description: 'Créez un compte sécurisé ou connectez-vous pour configurer vos espaces de travail.'
        },
        {
          title: '30 jours gratuits',
          description: 'Explorez toutes les fonctions du lanceur sans fournir de coordonnées bancaires.'
        },
        {
          title: 'Choisir une offre',
          description: 'Choisissez une offre payante seulement si vous souhaitez continuer après l’essai.'
        },
      ],
    },
    features: {
      title: 'Tout est accessible pendant l’essai',
      note: 'TOUT COMPRIS',
      description: 'Toutes les fonctions de SLAY dans chaque offre',
      list: [
        {
          icon: 'folder',
          title: 'Projets',
          description: 'Organisez vos projets et ouvrez-les avec vos outils habituels.'
        },
        {
          icon: 'workspaces',
          title: 'Lancement de l’espace',
          description: 'Lancez l’espace du projet, les applications et les outils ensemble.'
        },
        {
          icon: 'terminal',
          title: 'Alias de console',
          description: 'Enregistrez les commandes fréquentes sous forme d’alias courts et réutilisables.'
        },
        {
          icon: 'key',
          title: 'Mots de passe',
          description: 'Classez vos mots de passe, clés API et données sensibles.'
        },
        {
          icon: 'cloud',
          title: 'Serveurs',
          description: 'Connectez-vous aux serveurs et gérez les environnements et fichiers distants.'
        },
        {
          icon: 'database',
          title: 'Bases de données',
          description: 'Exécutez des requêtes SQL, parcourez les tables et modifiez les enregistrements.'
        },
      ],
    },
    faq: {
      title: 'Questions fréquentes',
      description: 'Tout sur l’essai, le paiement et les premiers pas.',
      note: 'QUESTIONS ET RÉPONSES',
      list: [
        {
          title: 'Quand commence l’essai ?',
          description: 'Vos 30 jours gratuits commencent à votre première connexion et au lancement de SLAY.',
        },
        {
          title: 'Faut-il une carte bancaire ?',
          description: 'Non. Les 30 jours d’essai ne nécessitent aucune carte ni information de paiement.',
        },
        {
          title: 'Serai-je débité automatiquement ?',
          description: 'Pas pendant l’essai. Vous ne payez qu’après avoir choisi et acheté un abonnement.',
        },
        {
          title: 'Que se passe-t-il après 30 jours ?',
          description: 'L’essai prend fin, mais votre compte reste accessible. Choisissez une offre pour continuer à utiliser SLAY.',
        },
      ],
    },
    cta: {
      title: 'Essayez toutes les fonctions de Slay gratuitement pendant 30 jours',
      subtitle: 'Sans carte bancaire ni prélèvement automatique.',
      btn: 'Démarrer l’essai de 30 jours',
    },
  },
  subscription: {
    title: 'Abonnement',
    subtitle: 'Gérez votre abonnement et votre facturation',
    trial: {
      title: 'Accès d’essai',
      subtitle: 'Votre essai gratuit est en cours.',
      description: 'Profitez de toutes les fonctions et mises à jour de SLAY.',
      endDate: 'Fin',
    },
    active: {
      title: 'Abonnement',
      description: 'Vous avez accès à toutes les fonctions et mises à jour de SLAY.',
      startDate: 'Début',
      renewDate: 'Prochain renouvellement',
    },
    canceled: {
      title: 'Aucune offre active',
      subtitle: 'Vous n’avez aucun abonnement actif.',
      description: 'Choisissez une offre pour retrouver toutes les fonctions et mises à jour de SLAY.',
      endDate: 'Fin de l’accès',
      status: 'État de l’accès',
      isStatus: 'Limité',
      statusDescription: 'Fonctions premium verrouillées',
      trial: {
        subtitle: 'Votre essai gratuit est terminé.',
        description: 'Choisissez une offre pour continuer à utiliser SLAY.',
      },
      isBilling: {
        subtitle: 'Votre abonnement n’est plus actif.',
        description: 'Renouvelez votre abonnement pour retrouver l’accès complet.',
      },
    },
    history: {
      title: 'Historique de facturation',
      subTitle: 'Consultez vos transactions et factures passées.',
      table: {
        date: 'Date',
        invoice: 'Facture',
        amount: 'Montant',
        tax: 'Taxe',
        status: 'Statut',
      }
    },
    cancel: {
      title: 'Résilier l’abonnement ?',
      description: 'Votre abonnement reste actif jusqu’à la fin de la période de facturation. Sans renouvellement, votre accès prendra fin à cette date.'
    },
    thanks: {
      title: 'Merci pour votre achat',
      subtitle: 'Votre abonnement est activé.',
      welcome: 'Bienvenue sur SLAY !',
      description: 'Vous avez désormais accès à toutes les fonctions de SLAY.',
      info: {
        title: 'Détails de l’abonnement',
        list: [
          {
            title: 'Offre',
          },
          {
            title: 'Prochain renouvellement',
          },
          {
            title: 'Montant payé',
          },
          {
            title: 'Moyen de paiement',
          },
        ]
      },
      receipt: 'Reçu envoyé à {data}',
      transaction: 'Identifiant de transaction : {data}',
      tax: 'Dont {data} de taxes'
    }
  },
  badges: {
    trial: 'Essai gratuit',
    active: 'Actif',
    noActive: 'Aucune offre active',
  },
  text: {
    haveQuestion: 'Une question ? Besoin d’aide ? Nous sommes à votre écoute',
    and: 'et',
    charged: 'Facturation {data}',
    monthly: 'chaque mois',
    semiannually: 'tous les six mois',
    annually: 'chaque année',
    option: 'OPTION'
  },
  consent: {
    title: 'Paramètres des cookies',
    text: 'Nous utilisons des cookies nécessaires au fonctionnement du site. Avec votre accord, nous utilisons aussi des cookies d’analyse pour comprendre l’utilisation du site.',
    accept: 'Accepter',
    decline: 'Refuser',
    settings: 'Paramétrer',
    save: 'Enregistrer',
    necessary: 'Nécessaires',
    necessaryHint: 'Connexion, langue et ce choix. Toujours actifs.',
    analytics: 'Analyse',
    analyticsHint: 'Google Analytics et Microsoft Clarity nous aident à améliorer le site.',
    footerLink: 'Paramètres des cookies',
  },
}
