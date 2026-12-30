import faq from './faq.js'
import assistant from './assistant.js'
import seo from './seo.js'
import legal from './legal.js'

export default {
  ...faq,
  ...assistant,
  ...seo,
  ui: {
    google: 'Continue with Google',
    email: 'Or continue with email',
    navigation: 'Primary navigation',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    mobileNav: 'Mobile navigation',
    language: 'Language',
    ai: 'AI',
    tryNow: 'Try it now',
    openApp: 'Open Slay app',
    copyTransaction: 'Copy transaction ID',
    cancelPlan: 'Cancel plan',
    notFound: 'Page not found',
    home: 'Go home',
    sessionExpired: 'Session expired. Please log in again.',
    unknownError: 'Unknown error',
    connectionError: 'No connection to the server',
    loginError: 'Sign-in failed',
    registerError: 'Registration failed',
    openError: 'Cannot open Slay app',
    imageAlt: 'Slay desktop app showing the Projects Manager and a list of projects',
  },
  legal,
  routes: {
    faq: 'FAQ',
    pricing: 'Pricing',
    contacts: 'Contact Us',
    terms: 'Terms of Services',
    privacyPolicy: 'Privacy Policy',
    refundPolicy: 'Refund Policy',
    password: 'Password',
    feature: 'Features',
    download: 'Download',
  },
  buttons: {
    download: 'Download {data}',
    downloadFor: 'Download for',
    login: 'Log in',
    logout: 'Log out',
    signUp: 'Sign up',
    profile: 'Profile',
    edit: 'Edit',
    save: 'Save',
    cancel: 'Cancel',
    send: 'Send',
    delete: 'Delete',
    start: 'Start Free Trial',
    choose: 'Choose {data}',
    renew: 'Renew {data}',
    confirm: 'Confirm',
    continue: 'Continue',
    explore: 'Explore {data}'
  },
  inputData: {
    firstName: 'Name',
    email: 'Email',
    password: 'Password',
    passwordConfirmation: 'Confirm password',
    name: 'Name',
    message: 'Message',
    agreeTos: 'I have read and agree to the'
  },
  validation: {
    required: 'This field is required',
    notValid: 'This field is not valid',
    passwordMismatch: 'Passwords do not match',
    minLength: 'The minimum length is {min} characters',
  },
  pages: {
    home: {
      title: {
        note: 'Smart Launcher',
        title: 'Open your full dev workspace in seconds',
        description: 'Keep projects, apps, comments, passwords, and answers accessible in one place. Start working without hunting for tools, links, and credentials.',
        list: [
          {
            title: 'Project Management',
            description: 'Keep team projects, links, and context organized. Switch between workspaces without losing the thread.'
          },
          {
            title: 'Saved Access',
            description: 'Store passwords, credentials, and key links safely. Find what you need without digging through chats.'
          },
          {
            title: 'Routine Simplified',
            description: 'Reduce repeated setup and daily switching. Spend less time preparing and more time working.'
          },
          {
            title: 'Instant Launch',
            description: 'Open the right tools, apps, and tabs together. Start the day without rebuilding your setup.'
          },
        ],
      },
      workspace: {
        note: 'Workspace Control',
        title: 'Everything your project needs, always within reach',
        description: 'Stop searching for projects, reopening tools, and copying commands from old notes. Slay keeps your workspace organized and ready to work from a single place.',
        society: {
          title: 'Perfect for:',
          list: [
            {
              title: 'Developers',
              description: 'Launch your full development environment in one click.'
            },
            {
              title: 'QA Engineers',
              description: 'Switch between testing environments and projects faster.'
            },
            {
              title: 'Project Managers',
              description: 'Keep project resources, links, and documentation organized.'
            },
            {
              title: 'DevOps Engineers',
              description: 'Manage tools, credentials, and environments without repetitive setup.'
            },
          ],
        }
      },
      distinction: {
        note: 'Workflow Cost',
        title: 'How much does your scattered workflow cost you?',
        description: 'Instead of paying for separate launchers, vaults, SSH clients, and command tools, get one workspace that brings them together.',
        competitors: {
          title: 'Your current workflow receipt',
          subtitle: 'Total: $155-$371/year',
          list: [
            {
              title: 'SSH/SFTP client',
              price: '$120/year'
            },
            {
              title: 'Password vault',
              price: '$36/year'
            },
            {
              title: 'Terminal productivity',
              price: '$180/year'
            },
            {
              title: 'Workspace launcher',
              price: '$60/year'
            },
            {
              title: 'Manual setup',
              price: 'every week'
            },
            {
              title: 'Context switching',
              price: 'every day'
            },
          ],
        },
        features: {
          title: 'Slay workspace',
          subtitle: 'monthly',
          list: [
            {
              title: 'Projects',
            },
            {
              title: 'Apps',
            },
            {
              title: 'Commands',
            },
            {
              title: 'Credentials',
            },
            {
              title: 'Servers',
            },
            {
              title: 'SSH/SFTP',
            },
            {
              title: 'Database',
            },
          ],
        }
      },
      subsequence: {
        note: 'One-click Workflow',
        title: 'How many steps before work actually starts?',
        description: 'Every project starts with folders, apps, credentials, servers, commands, and context. Slay turns that setup into one workspace launch.',
        before: {
          note: 'Before Slay',
          badge: 'Repeat every morning',
          list: [
            {
              title: 'Find the project folder',
            },
            {
              title: 'Open the right IDE',
            },
            {
              title: 'Launch required apps',
            },
            {
              title: 'Search for credentials',
            },
            {
              title: 'Connect to SSH/SFTP',
            },
            {
              title: 'Run saved commands',
            },
            {
              title: 'Reopen notes and context',
            },
          ],
        },
        after: {
          note: 'With Slay',
          title: 'Start Workspace',
          subtitle: '1 Workspace Launch',
          list: [
            {
              title: 'Projects',
            },
            {
              title: 'Apps',
            },
            {
              title: 'Commands',
            },
            {
              title: 'Credentials',
            },
            {
              title: 'Servers',
            },
            {
              title: 'SSH/SFTP',
            },
            {
              title: 'Context',
            },
          ],
        }
      },
      aliases: {
        note: 'Smart Commands',
        title: 'Command aliases',
        description: 'Long commands shouldn\'t live in your head. If you frequently copy-paste commands from notes, terminal history, or README, it\'s likely the routine is taking up too much of your attention. In Slay, you can save commands as short aliases and run them whenever you need them.',
        before: {
          badge: 'Repeat every day',
          description: "find /var/log -type f -name '*.log' -mtime +30 -exec gzip -9 {} \\; && tar -czvf /backup/logs_$(date +%Y%m%d).tar.gz /var/log/*.gz | tee -a /var/log/backup.log | mail -s \"Backup done $(date +%Y-%m-%d)\" admin@example.com && echo 'Done' >> /var/log/cron.log"        },
        after: {
          badge: 'Simple Everyday',
          description: 'Slay_build_linux',
        },
      },
      passwords: {
        note: 'Project Credentials',
        title: 'Password manager',
        subtitle: 'Project access is too often scattered across chats, notes, and the browser',
        description: 'Passwords, API keys, test accounts, and access to admin panels and services quickly become a mess. Slay helps keep sensitive data close to your project and protects it with a master password and encryption.',
        list: [
          {
            icon: 'shield',
            title: 'Reliable AES-256-GCM encryption',
            subtitle: 'Maximum protection of your credentials using advanced encryption standards.'
          },
          {
            icon: 'lock',
            title: 'Master password protection',
            subtitle: 'Your data is encrypted with a unique master password known only to you.'
          },
          {
            icon: 'folder',
            title: 'Hierarchical folder structure',
            subtitle: 'Organize passwords and sensitive data into convenient folders and subfolders.'
          },
          {
            icon: 'verified_user',
            title: 'Secure storage of any information',
            subtitle: 'Store not only passwords, but also notes, API keys, and other sensitive data.'
          },
        ]
      },
      cta: {
        title: 'Server management',
        description: 'Project access is too often scattered across chats, notes, and the browser Finding access, opening the client, connecting, navigating to the desired folder, and transferring a file is a repeatable routine. Slay simplifies connecting to the server and working with project files from a single workspace.',
        banner: {
          title: 'Ready to stop losing time before the work even starts?',
          subtitle: 'Start using Slay today',
        },
      },
    },
    features: {
      projectsManager: {
        title: 'Projects Manager',
        subtitle: "Finding a project shouldn't be part of development",
        description: "You shouldn't have to remember where every project is stored or search through your IDE's recent projects. Slay keeps all your work within easy reach.",
        list: [
          {
            title: 'ADD YOUR PROJECTS',
            description: 'Drop your project folders into Slay and keep them organized by profile. No more searching for the right directory before work starts.',
          },
          {
            title: 'CHOOSE YOUR IDE',
            description: 'Add the apps you use to open project folders — VS Code, WebStorm, PhpStorm, Cursor, or any other editor. Keep them in your “Open with” list and choose the right tool when launching a project from Slay.',
          },
          {
            title: 'CREATE WORK PROFILES',
            description: 'Group projects by client, team, or workflow. Switch profiles when your context changes and keep the right projects, apps, commands, and access ready for work.',
          },
          {
            title: 'Project settings',
            description: 'Set the preferred app for each project. Choose the IDE or editor once, and Slay will automatically open the project with that editor next time.',
          },
        ],
        cta: {
          title: 'Project Access',
          description: 'Connect to the right server without re-entering IPs, ports, or passwords. Keep project folders, access details, saved commands, and server connections together in one workspace. Rename projects inside Slay to match your workflow — your original folders on the computer stay unchanged.'
        }
      },
      launcherWorkspace: {
        title: 'Launcher Workspace',
        note: "YOUR WORKSPACE, READY IN ONE CLICK",
        description: 'Save the apps you use for each workflow. Switch profiles, open your selected set, and start working without rebuilding your setup.',
        home: {
          start: 'START OF WORKDAY',
          end: 'One click<br> to start',
        },
        about: {
          title: 'Drop in the apps you already use',
          description: 'Drag apps and shortcuts into Slay. Their names, paths, and available icons are added automatically to the active profile.',
          note: 'ADD APPS',
          step1: 'STEP 1 — DROP',
          step2: 'STEP 2 — READY',
          list: [
            {
              title: 'No manual setup',
            },
            {
              title: 'Added to the active profile',
            },
            {
              title: 'Ready to select or launch',
            },
          ],
        },
        steps: {
          title: 'Set it once. <br>Start with one click.',
          description: 'Choose the apps you use in every session. Slay remembers your selection, so your regular workspace is ready whenever you return.',
          note: 'ONE-CLICK WORKSPACE',
          extra: 'No searching through menus. No opening the same apps one by one.',
          list: [
            {
              title: 'Choose your everyday apps',
            },
            {
              title: 'Slay remembers your selection',
            },
            {
              title: 'Click Open Selected',
            },
          ],
        },
        profiles: {
          title: 'Switch profiles. <br>Switch your workspace.',
          description: 'Every profile keeps its own app list and saved selection. Move between workflows without setting up the same tools again.',
          note: 'PROFILES',
          list: [
            {
              title: 'PROFILE-SPECIFIC LIST + SAVED EVERYDAY SET',
            },
            {
              title: 'PROFILE-SPECIFIC LIST + SAVED EVERYDAY SET',
            },
            {
              title: 'PROFILE-SPECIFIC LIST + SAVED EVERYDAY SET',
            },
          ],
        },
        essential: {
          title: 'Launch the essentials. <br>Keep everything else close.',
          description: 'Selected apps open together with Open Selected. Leave occasional tools unselected and launch them individually whenever you need them.',
          note: 'EVERYDAY AND OCCASIONAL TOOLS',
          list: [
            {
              title: 'READY FOR EVERY SESSION',
              subtitle: 'Keep your everyday tools selected and open the full set together.'
            },
            {
              title: 'AVAILABLE WHEN NEEDED',
              subtitle: 'Launch occasional tools individually with the Play button.'
            },
          ],
        },
        platforms: {
          title: 'Your workspace, on your platform',
          description: 'Build and launch your app setup on Windows, macOS, and Ubuntu.',
        },
        cta: {
          title: 'Make every workspace one click away',
          subtitle: 'Create a profile for each way you work and keep the right apps ready for every session.',
        }
      },
      consoleAliases: {
        title: 'Console Aliases',
        note: "Run command from terminal",
        description: 'Give recurring commands a clear name in Slay, then run them from your terminal without retyping the full command. Save a command once. Run it from any terminal.',
        home: {
          subtitle: 'Manage in Slay → Run in your terminal',
        },
        about: {
          title: 'Stop rebuilding commands from memory',
          description: 'Long SSH strings, project paths, and chained commands can be difficult to remember and easy to mistype. Save the exact command once and reuse it through a name you recognize.',
          note: 'LESS TO REMEMBER',
          before: 'MANUAL ENTRY',
          after: 'WITH CONSOLE ALIASES',
          notice: 'Save the full command once. Run it later by name.'
        },
        steps: {
          title: 'From recurring command to reusable alias',
          note: 'HOW IT WORKS',
          list: [
            {
              title: 'Save a command',
              description: 'Select Add New Alias in Slay, give the alias a memorable name, and enter the exact command it should run.',
              extra: {
                btn: 'Add New Alias',
                title: 'Name: start-dev',
                subtitle: 'Command',
                code: 'cd ~/Projects/shop/frontend && npm run dev',
              },
            },
            {
              title: 'Run it from your terminal',
              description: 'Use the Slay CLI and the alias name instead of entering the full command again.',
              code: 'slay run start-dev',
            },
            {
              title: 'Forgot the name? Pick it from the list',
              description: 'slay alias list shows all your aliases with their commands — choose one with the arrow keys and press Enter.',
              code: 'slay alias list',
            },
          ],
        },
        management: {
          title: 'Keep recurring commands easy to find',
          description: 'Create, search, edit, copy, and remove saved commands from one organized list in Slay.',
          note: 'SEARCH BY NAME: MOBILE',
          listContent: [
            {
              title: 'COMMAND MANAGEMENT',
            },
            {
              title: 'YOUR SAVED ALIASES',
            },
          ],
          list: [
            {
              title: 'Search aliases by name',
              icon: 'search',
            },
            {
              title: 'Edit alias names and commands',
              icon: 'edit',
            },
            {
              title: 'Copy a name or its full command',
              icon: 'content_copy',
            },
            {
              title: 'Delete aliases you no longer need',
              icon: 'delete',
            },
          ],
        },
        tasks: {
          title: 'One name for every repeated task',
          description: 'Save the commands behind recurring development and operational tasks, then call each one through a name you can remember.',
          note: 'YOUR RECURRING TASKS',
          notice: 'Examples shown are user-created aliases, not built-in Slay templates.',
          list: [
            {
              title: 'START THE PROJECT',
              icon: 'code',
              command: 'start-dev',
              saved: 'cd ~/Projects/shop/frontend && npm run dev',
              code: 'slay run start-dev',
            },
            {
              title: 'RUN MIGRATIONS IN DOCKER',
              icon: 'storage',
              command: 'migrate',
              saved: 'cd ~/Projects/shop && docker compose exec app php artisan migrate',
              code: 'slay run migrate',
            },
            {
              title: 'SWITCH NODE.JS VERSION',
              icon: 'swap_horiz',
              command: 'node 20',
              saved: 'nvm use 20',
              code: 'slay run node 20',
            },
            {
              title: 'TAIL SERVER LOGS',
              icon: 'dns',
              command: 'prod-logs',
              saved: 'ssh deploy@shop.example.com "tail -f /var/www/shop/storage/logs/laravel.log"',
              code: 'slay run prod-logs',
            },
          ],
        },
        arguments: {
          title: 'Add arguments when you need them',
          description: 'Anything entered after the alias name is appended to the end of the saved command.',
          subtitle: 'One alias for every case: artisan migrate, artisan tinker, artisan queue:work — only the arguments change.',
          note: 'ARGUMENTS',
          content: {
            before: 'SAVED COMMAND · ALIAS ARTISAN',
            after: 'RUN WITH ARGUMENTS',
            result: 'WHAT RUNS',
          },
        },
        commands: {
          title: 'Chain the steps you repeat',
          description: 'Save a sequence of terminal commands under one name. The && operator runs the next step only if the previous one succeeded: if the build fails, nothing is uploaded to the server.',
          note: 'COMMAND CHAINS',
          subtitle: 'The tools used by a saved command must already be installed and available in the user’s terminal.',
          notice: 'If an alias changes the folder or environment of the current terminal (cd, nvm use, export), it needs Slay shell integration. The desktop app installs it automatically — open a new terminal window once after installation. Chain syntax depends on the shell: Windows PowerShell 5.1 has no &&.',
          card: {
            title: 'SAVED COMMAND',
            command: "cd ~/Projects/shop && npm run build && scp -r dist deploy{'@'}staging.shop.example.com:/var/www/shop/",            list: [
              {
                title: 'Alias',
                command: 'release-staging',
              },
              {
                title: 'Run',
                command: 'slay run release-staging',
              },
            ],
          },
        },
        search: {
          title: 'Can’t remember the name? The list is one command away.',
          description: 'slay alias list shows every alias in your current CLI profile together with its command. Choose one with the arrow keys and press Enter. Mistyped a name in slay run? The list opens automatically.',
          notice: 'Choose from the aliases available in the current CLI profile.',
          note: 'ALIAS LIST IN YOUR TERMINAL',
        },
        profiles: {
          title: 'Keep command sets separated by profile',
          description: 'Console Aliases uses the profile selected in the Slay CLI. Switch CLI profiles to access the commands saved for a different context.',
          notice: 'The desktop app and Slay CLI select profiles independently.',
          note: 'CLI PROFILES',
          list: [
            {
              title: 'WORK: SHOP',
              command: 'slay run start-dev',
              subtitle: 'EXAMPLE ALIASES IN THIS CLI PROFILE',
              commandsList: ['start-dev', 'migrate', 'artisan', 'prod-logs'],
            },
            {
              title: 'SIDE PROJECT',
              command: 'slay run start',
              subtitle: 'EXAMPLE ALIASES IN THIS CLI PROFILE',
              commandsList: ['start', 'test', 'deploy', 'db-shell'],
            },
          ],
          switchCommand: 'slay profile use "Side Project"',
          listCommands: ['slay profile', 'slay profile list', 'slay profile use "profile-name"'],
        },
        faq: {
          title: 'Frequently asked questions',
          note: 'COMMON QUESTIONS',
          list: [
            {
              title: 'What is a Console Alias?',
              description: 'A Console Alias is a saved terminal command with a name. You manage aliases in Slay and run them through the Slay command-line tool.',
            },
            {
              title: 'How do I run an alias?',
              description: 'Enter slay run <alias-name> in your terminal. Names with spaces work with or without quotes, and matching is case-insensitive.',
            },
            {
              title: 'Can I run an alias without keeping Slay open?',
              description: 'Yes. Sign in to the Slay app once, then you can close the window. The CLI fetches your aliases from the Slay server, so it needs an internet connection.',
            },
            {
              title: 'What if I do not remember an alias name?',
              description: 'Run slay alias list and pick an alias with the arrow keys. If you mistype a name in slay run, the list opens automatically.',
            },
            {
              title: 'Can an alias accept additional arguments?',
              description: 'Yes. Everything after the alias name, including flags, is appended to the end of the saved command. The exceptions are --print-command and -h/--help, which Slay handles itself.',
            },
            {
              title: 'Can an alias contain several commands?',
              description: 'Yes. An alias can store a command chain. Its syntax and behavior depend on the tools and shell used by the command.',
            },
            {
              title: 'Can an alias change my current directory?',
              description: 'Yes, through Slay shell integration. The desktop app installs it automatically; after installation, open a new terminal window once.',
            },
            {
              title: 'Are aliases connected to profiles?',
              description: 'Yes. The aliases available through the Slay CLI come from the profile currently selected in the CLI. The desktop app and CLI select profiles independently.',
            },
            {
              title: 'Can I check a command before running it?',
              description: 'Yes. slay run <alias-name> --print-command shows the prepared command without running it.',
            },
            {
              title: 'Does it work in my IDE terminal?',
              description: 'Yes. Aliases work in the built-in terminal of VS Code, PhpStorm and other IDEs — just open a new terminal tab.',
            },
            {
              title: 'Can I create an alias from the terminal?',
              description: 'No. Aliases are created, edited and deleted in the Slay app; the CLI runs them.',
            },
            {
              title: 'Which shells are supported?',
              description: 'zsh, bash, PowerShell, cmd and Git Bash on macOS, Windows and Linux. Write each alias in the syntax of the shell you run it from.',
            },
          ],
        },
        cta: {
          title: 'Put recurring commands within reach',
          subtitle: 'Save the commands you want to reuse and run them by name from your terminal.',
          command: 'slay run your-next-command'
        }
      },
      passwords: {
        title: 'Passwords',
        note: "PASSWORDS · ENCRYPTED VAULT",
        home: {
          title: 'Keep every credential organized and protected',
          description: 'Store logins, passwords, secrets, and access details in an encrypted vault — organized by profile, folder, project, client, or personal use.',
          list: [
            {
              title: 'Encrypted on your device',
              icon: 'lock'
            },
            {
              title: 'Organized your way',
              icon: 'folder'
            },
            {
              title: 'Copy without revealing',
              icon: 'near_me'
            },
            {
              title: 'Connected to SSH/SFTP',
              icon: 'dns'
            },
          ]
        },
        security: {
          title: 'Your vault is protected by one Master Password',
          description: 'Your Master Password is separate from your Slay account password. It is used to encrypt and decrypt your vault locally on your device.',
          note: 'SECURITY',
          safety: {
            title: 'Encrypted before storage',
            description: 'Logins, URLs, passwords, secrets, and descriptions are encrypted on your device before storage. Slay cannot read their plaintext contents.',
            list: ['Your device', 'Encrypted data', 'Slay server'],
            notice: {
              title: 'TRANSPARENCY NOTE',
              description: 'Folder names and folder hierarchy are stored on Slay’s servers in plain form.'
            },
          },
          features: {
            title: 'One password. Every profile.',
            list: ['Minimum 8 characters', 'Entered twice during setup', 'One Master Password across all profiles', 'Separate from your Slay account password'],
            notice: {
              title: 'Forgot it? Use your recovery code',
              description: 'Slay emails a recovery code when the Master Password is created. Use it to create a new Master Password and restore access to the existing vault.'
            }
          },
          notice: {
            title: 'KEEP IT SAFE',
            description: 'If you lose both your Master Password and recovery code, no one — including Slay — can recover the vault.'
          }
        },
        steps: {
          title: 'From setup to the credential you need',
          note: 'HOW IT WORKS',
          list: [
            {
              title: 'Unlock your vault',
              description: 'Enter your Master Password to access your encrypted entries.'
            },
            {
              title: 'Add and organize',
              description: 'Save a login, URL, password or secret, and optional description.'
            },
            {
              title: 'Find and copy',
              description: 'Search for the entry and copy the value you need — without revealing the password.'
            },
          ],
          notice: {
            title: 'One place instead of scattered credentials',
            description: 'Keep work and personal access details in one encrypted vault instead of spreading them across notes, documents, messages, and files.',
            path: 'Notes / Docs / Messages / Files',
            code: 'Slay Passwords'
          }
        },
        organize: {
          title: 'Organize credentials your way',
          description: 'Separate credentials by profile, then use folders and subfolders inside each working set. Search when you need a specific entry or folder.',
          note: 'ORGANIZE & FIND',
          types: [
            {
              title: 'Profiles',
              description: 'Work · Client Project · Personal'
            },
            {
              title: 'Folders & subfolders',
              description: 'Staging · Production · Servers · Personal'
            },
            {
              title: 'Entries',
              description: 'Staging API · Database · SSH Access'
            },
          ],
          examples: [
            {
              title: 'Folders & subfolders',
              description: 'Navigate nested folders and manage them in place.'
            },
            {
              title: 'One profile for each working set',
              list: ['Work', 'Client Project', 'Personal']
            },
            {
              title: 'Find the entry, not the secret',
              description: 'Search by Name, URL, Login, or Description.'
            },
          ],
          contexts: [
            {
              title: 'A working set for every context',
              description: [
                'Each Slay working profile keeps its own set of password entries. One Master Password unlocks the vault across all profiles in the same Slay account.',
                'Use folders and nested subfolders to organize entries by project, client, environment, or personal use.'
              ]
            },
            {
              title: 'Search by Name, URL, Login, or Description',
              description: [
                'Search across all folders in the current profile. Folder search helps you navigate the vault structure.',
                'Search does not inspect password contents.'
              ]
            },
          ],
          instructions: [
            {
              title: 'Copy without revealing',
              description: 'Copy a masked password directly to your clipboard.'
            },
            {
              title: 'Reveal when needed',
              description: 'Use the eye icon only when you need to see the value.'
            },
            {
              title: 'Search without exposing secrets',
              description: 'Password contents are not included in search.'
            },
          ],
        },
        integration: {
          title: 'Credentials and SSH/SFTP work together',
          description: 'Save a password or passphrase while creating an SSH/SFTP connection — or reuse a credential you already saved in Passwords.',
          note: 'SSH/SFTP INTEGRATION',
          notice: 'SSH private key files stay on your computer. Slay stores only their local file paths.',
          connectionsList: ['Passwords', 'Servers'],
          list: [
            {
              title: 'Save as you connect',
              steps: ['Create SSH/SFTP connection', 'Save credential to Passwords', 'Choose folder'],
            },
            {
              title: 'Reuse what you already saved',
              steps: ['Existing password entry', 'Create SSH/SFTP connection', 'Select saved credential'],
            },
          ]
        },
        faq: {
          title: 'Frequently asked questions',
          note: 'COMMON QUESTIONS',
          description: 'The details behind your encrypted Slay vault.',
          list: [
            {
              title: 'What can I store in Passwords?',
              description: 'Save logins, URLs, passwords, secrets, and access details, with a name and optional description. Organize work and personal credentials in one encrypted vault.',
            },
            {
              title: 'Can Slay read my saved passwords?',
              description: 'No. Logins, URLs, passwords, secrets, and descriptions are encrypted on your device before storage. Slay cannot read their plaintext contents.',
            },
            {
              title: 'What is the Master Password?',
              description: 'It encrypts and decrypts your vault locally. It is separate from your Slay account password, has at least 8 characters, and unlocks the vault across all profiles in your account.',
            },
            {
              title: 'What if I forget my Master Password?',
              description: 'Use the recovery code emailed when you created it to set a new Master Password and restore vault access. If you lose both your Master Password and recovery code, no one can recover the vault.',
            },
            {
              title: 'Can I copy a password without revealing it?',
              description: 'Yes. Copy a masked password directly to your clipboard. Use the eye icon only when you need to see the value.',
            },
            {
              title: 'How do Passwords work with profiles and folders?',
              description: 'Each working profile has its own entries. Use folders and subfolders for projects, clients, environments, or personal use. One Master Password unlocks the vault across all profiles.',
            },
            {
              title: 'Are SSH private keys uploaded?',
              description: 'No. SSH private key files stay on your computer. Slay stores only their local file paths; passwords and passphrases can be saved in Passwords.',
            },
          ],
        },
        cta: {
          title: 'Keep the credentials you need within reach',
          subtitle: 'Store and organize work, project, server, and personal credentials in your encrypted Slay vault.',
        },
      },
      servers: {
        title: 'Servers',
        home: {
          title: 'Connect to development servers without leaving Slay',
          note: "SERVERS · SSH & SFTP",
          description: 'Save SSH connections, open a terminal, manage remote files, transfer data, and run port forwarding from the same developer workspace.',
          list: [
            {
              icon: 'lock',
              title: 'Saved SSH connections'
            },
            {
              icon: 'folder',
              title: 'Built-in terminal'
            },
            {
              icon: 'near_me',
              title: 'SFTP file access'
            },
            {
              icon: 'dns',
              title: 'Automatic port forwarding'
            },
          ]
        },
        workspace: {
          title: 'Terminal, files, and forwarding in one connection',
          note: "SERVER WORKSPACE",
          description: 'One saved server connection brings every part of remote development into the same workspace.',
          list: [
            {
              title: 'SSH terminal',
              description: 'Run commands through the saved SSH connection.'
            },
            {
              title: 'SFTP file manager',
              description: 'Browse and manage the server’s remote files.'
            },
            {
              title: 'File transfers',
              description: 'Upload files and follow every transfer in the queue.'
            },
            {
              title: 'Port forwarding',
              description: 'Access remote services through a localhost port.'
            },
          ]
        },
        steps: {
          title: 'From saved connection to active server',
          note: "HOW IT WORKS",
          list: [
            {
              title: 'Add a server',
              description: 'Save the server name, host, port, and username for your next session.'
            },
            {
              title: 'Choose authentication',
              description: 'Use a saved password, create a linked credential, or choose a local private key.'
            },
            {
              title: 'Connect and work',
              description: 'Open the connection to use a terminal, browse files, transfer data, and forward ports.'
            },
          ],
        },
        starts: {
          title: 'Keep server access ready for the next session',
          note: "ADD SERVER",
          description: 'Save the connection once, then return to it whenever the work needs a remote environment.',
          list: [
            {
              title: 'Name the connection',
              description: 'Use a recognizable server name so the right environment is easy to find.'
            },
            {
              title: 'Save the address',
              description: 'Enter the host, SSH port, and remote username.'
            },
            {
              title: 'Choose authentication',
              description: 'Select Password or Private key using the single authentication control.'
            },
          ],
        },
        server: {
          title: 'Keep the whole server task in one workspace',
          note: "BUILT FOR SERVER WORK",
          description: 'From checking a remote project to moving files or reaching a service — keep the work in Slay, not spread across separate tools.',
          list: [
            {
              title: 'Check a remote project',
              description: 'Browse remote folders, find the files you need, and open a terminal on the same saved connection.',
              note: 'INSPECT',
              space: 'SFTP + terminal'
            },
            {
              title: 'Send files where they belong',
              description: 'Upload local files, watch transfer progress, or move data directly between two connected servers.',
              note: 'DELIVER',
              space: 'Uploads + server transfers'
            },
            {
              title: 'Reach a remote service',
              description: 'Bring a remote service to localhost. Saved forwarding rules start automatically when you connect.',
              note: 'ACCESS',
              space: 'Automatic port forwarding'
            },
          ],
        },
        safety: {
          title: 'Connect your way.',
          description: 'Use a saved password or a local key, with an optional passphrase. The key stays on your computer; Slay stores only its path.',
          list: ['Saved password', 'Local private key'],
        },
        terminal: {
          title: 'Open a terminal from the saved connection',
          description: 'Open the SSH terminal from your saved server connection or switch to it while browsing remote files. Keep the connection details close to the command line.',
          note: 'BUILT-IN TERMINAL',
          notice: {
            icon: 'terminal',
            title: 'From files to commands',
            description: 'Use Open terminal in the SFTP toolbar to continue working on the same server.',
          },
        },
        sftp: {
          title: 'Browse and manage server files through SFTP',
          description: 'Go back, refresh the listing, and follow the current path. Copy the path from inside the field, open a terminal, upload files, search, and choose table columns.',
          note: 'SFTP FILE MANAGER',
        },
        loads: {
          title: 'Upload files without losing sight of your work',
          description: 'Select local files and send them to the current remote destination. Follow progress, speed, and remaining time in the transfer queue — or cancel an active transfer.',
          note: 'UPLOADS',
          list: ['Select local files', 'Follow the transfer queue'],
        },
        transfers: {
          title: 'Move data directly between connected servers',
          description: 'Drag a file or folder between two open server windows. Both server connections must remain open during the transfer. Files go directly between the servers and are never saved to your computer.',
          note: 'SERVER-TO-SERVER TRANSFERS',
          list: ['Source server · connected', 'Destination server · connected'],
        },
        ports: {
          title: 'Forward remote services through localhost',
          description: 'Save the forwarding rules with the server. The rules start automatically when the server connection is established.',
          note: 'PORT FORWARDING',
          notice: {
            title: 'Ready when you connect',
            description: 'Map the remote service port to a localhost port. Reconnect to the saved server and Slay starts its forwarding rules automatically.',
          },
          list: ['Remote service', 'SSH server', 'localhost port'],
        },
        profiles: {
          title: 'The right servers for every profile',
          description: 'Each Slay profile has its own saved servers and related credentials. Switch profiles to keep access aligned with the work in front of you.',
          note: 'PROFILES',
          list: [
            {
              title: 'Saved servers belong to the profile',
              description: 'Keep the connections for each context together instead of mixing unrelated environments.'
            },
            {
              title: 'Related credentials stay in scope',
              description: 'Choose Passwords entries associated with the active profile when you add a server.'
            },
          ]
        },
        verification: {
          title: 'Review unexpected server identity changes',
          description: 'A changed host key blocks the connection until the new fingerprint is reviewed and approved. Check the server identity before allowing access again.',
          note: 'HOST VERIFICATION',
          list: [
            {
              title: 'Connection blocked',
              description: 'Slay stops a connection when the saved host key no longer matches.'
            },
            {
              title: 'Review the fingerprint',
              description: 'Verify the new fingerprint with the server owner or a trusted source.'
            },
            {
              title: 'Approve and reconnect',
              description: 'Approve the new identity only after you have confirmed the change.'
            },
          ],
          notice: {
            title: 'REVIEW',
            description: 'Connection blocked until you review and approve the new server fingerprint.'
          }
        },
        faq: {
          title: 'Frequently asked questions',
          note: 'COMMON QUESTIONS',
          description: 'The details behind server access in Slay.',
          list: [
            {
              title: 'What information is required to add a server?',
              description: 'Enter a server name, host, SSH port, and username. Then choose Password or Private key authentication.'
            },
            {
              title: 'Which authentication methods are supported?',
              description: 'Use a saved password, create a new linked Passwords credential, or choose a private key file on your computer with an optional passphrase.'
            },
            {
              title: 'Are private SSH keys uploaded?',
              description: 'No. Your private key stays on your computer. Slay stores only its local file path and does not upload the key.'
            },
            {
              title: 'Can I use a saved Passwords entry?',
              description: 'Yes. Select Password authentication and choose a saved Passwords entry. You can also create a credential that is saved in Passwords and linked to the server.'
            },
            {
              title: 'When does port forwarding start?',
              description: 'Saved forwarding rules start automatically when the server connection is established.'
            },
            {
              title: 'Can I transfer files between servers?',
              description: 'Yes. You can move data between two connected servers. Both server connections must remain open during the transfer.'
            },
            {
              title: 'Why can a host-key change block a connection?',
              description: 'An unexpected host-key change can indicate a different server identity. Slay blocks the connection until you review and approve the new fingerprint.'
            },
          ],
        },
        cta: {
          title: 'Keep server access close to the work',
          subtitle: 'Connect, browse remote files, transfer data, and forward services from one Slay workspace.',
        },
      },
      database: {
        title: 'Database',
        home: {
          title: 'Your databases. Your entire workflow. One app.',
          description: 'Connect to databases, run queries, explore data, and review changes — right inside your Slay workspace.',
          note: 'DATABASES',
        },
        workflow: {
          title: 'Your database client already knows your servers and passwords',
          description: 'No need to set up SSH connections and credentials again. Reuse everything you already have in Slay.',
          note: 'ONE APP',
          list: [
            {
              title: 'Reuse your saved passwords',
              description: 'Connect using credentials from your encrypted Password Manager.',
              note: 'PASSWORDS',
              link: 'passwords',
            },
            {
              title: 'Connect through your servers',
              description: 'Use saved SSH connections, keys, and passphrases to access your databases.',
              note: 'SERVERS',
              link: 'servers',
            },
            {
              title: 'Keep workspaces separate',
              description: 'Organize your database connections, passwords, and servers by profile.',
              note: 'PROFILES',
            },
          ],
        },
        steps: {
          title: 'From connection to your first query',
          note: "HOW IT WORKS",
          list: [
            {
              title: 'Add a database',
              description: 'Choose your database type and enter the connection details.'
            },
            {
              title: 'Connect securely',
              description: 'Use saved credentials and an SSH tunnel when needed.'
            },
            {
              title: 'Start working with your data',
              description: 'Run queries, explore tables, and manage your database structure.'
            },
          ],
        },
        starts: {
          title: 'Save your connection once. Open it in one click.',
          note: "ADD CONNECTION",
          description: 'Keep your database connections organized and ready to use whenever you need them.',
          list: [
            {
              title: 'Choose your database driver',
              description: 'Select the database system you use.',
              icon: 'database',
            },
            {
              title: 'Paste a connection URL',
              description: 'Use a supported connection URL to simplify setup.',
              icon: 'link',
            },
            {
              title: 'Link a saved password',
              description: 'Reuse credentials from your Slay Password Manager.',
              icon: 'key',
            },
          ],
        },
        supports: {
          title: 'Your databases. One powerful client.',
          note: "SUPPORTED DATABASES",
          description: 'Connect to the databases you already use without switching tools.',
          notice: 'The versions listed above have been tested with Slay. Slay supports MongoDB SRV connections and replica sets, as well as Redis Cluster.',
          list: [
            {
              title: 'Relational databases',
              subList: [
                {
                  title: 'PostgreSQL',
                  version: '12–18',
                },
                {
                  title: 'MySQL',
                  version: '5.7 and 8.0',
                },
                {
                  title: 'MariaDB',
                  version: '10.6 and 11.4',
                },
                {
                  title: 'SQL Server',
                  version: '2017–2025',
                },
                {
                  title: 'SQLite',
                  version: 'Local database files',
                },
              ],
            },
            {
              title: 'Documents & search',
              subList: [
                {
                  title: 'MongoDB',
                  version: '6 and 7',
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
              title: 'Key-value stores',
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
          title: 'Connect to databases through your SSH servers',
          description: [
            'Use a saved SSH connection to reach databases you can’t access directly from your computer. Enable SSL/TLS where supported.',
            'Slay opens the tunnel when you connect and closes it when you disconnect. With SSL/TLS, you can verify the certificate and hostname.',
          ],
          list: [
            {
              icon: 'computer',
              title: 'Slay',
            },
            {
              icon: 'dns',
              title: 'SSH server',
            },
            {
              icon: 'database',
              title: 'Database',
            },
          ],
        },
        sql: {
          title: 'Write, check, and run queries',
          description: 'Slay highlights syntax for your SQL dialect, suggests completions based on your current schema, and flags errors before you run a query. Press ⌘+Enter to run the statement under the cursor.',
          note: 'SQL CONSOLE',
          notice: {
            title: 'Plan before you run',
            description: 'Use EXPLAIN to see the query plan or EXPLAIN ANALYZE to measure execution time. Slay warns you if the query would change data.',
            icon: 'account_tree',
          },
          flow: {
            title: 'Built for keyboard-first workflows',
            description: 'Spend less time clicking and more time working with your data.',
            list: [
              {
                title: 'Run query',
                icons: ['keyboard_command_key'],
                texts: ['Enter']
              },
              {
                title: 'Format SQL',
                icons: ['keyboard_command_key', 'keyboard_option_key'],
                texts: ['L'],
              },
              {
                title: 'Comment code',
                icons: ['keyboard_command_key'],
                texts: ['/'],
              },
            ]
          }
        },
        grid: {
          title: 'Browse and edit table data in a grid',
          description: 'View 100 to 5,000 rows per page. Copy cells as SQL INSERT statements or in CSV, TSV, JSON, or Markdown format. Export the full result as CSV or JSON.',
          note: 'DATA GRID',
          list: [
            {
              title: 'Inline editing',
              icon: 'edit',
            },
            {
              title: 'Sorting and filtering',
              icon: 'filter_list',
            },
            {
              title: 'Search',
              icon: 'search',
            },
            {
              title: 'Export data',
              icon: 'download',
            },
          ]
        },
        sqlPreview: {
          title: 'See the SQL before anything changes',
          note: "SQL PREVIEW",
          description: [
            'Review the SQL that Slay generates before you confirm changes to your database structure or table data.',
            'In PostgreSQL, SQL Server, and SQLite, Slay runs these changes in a single transaction. If one statement fails, the entire transaction rolls back.'
          ],
        },
        diagram: {
          title: 'See how your database fits together',
          note: 'RELATIONSHIP DIAGRAM',
          description: [
            'Explore your database structure and the relationships between tables in a diagram.',
            'View tables, columns, and foreign keys, and choose whether to show indexes. Zoom, pan, or open a table directly from the diagram.'
          ],
        },
        sqlBeyond: {
          title: 'More than just a SQL client',
          description: 'Work with documents, key-value stores, search engines, and local database files using tools designed for each database type.',
          note: 'BEYOND SQL',
          list: [
            {
              title: 'MongoDB',
              description: 'Explore documents as tables or JSON, use the mongosh-style console, and manage indexes and users.',
            },
            {
              title: 'Redis and Valkey',
              description: 'Browse keys by prefix, edit values, set TTL, and work with Pub/Sub.',
            },
            {
              title: 'Elasticsearch and OpenSearch',
              description: 'Check index health and size, inspect JSON documents, and use the REST console.',
            },
            {
              title: 'SQLite',
              description: 'Open a local database file directly from your project, without a separate database server or password.',
            },
          ]
        },
        import: {
          title: 'Move and compare your data with confidence',
          description: [
            'Compare schemas and generate a SQL migration script. Open it in the console to review it before you run it.',
            'You can only compare schemas within the same connection. Scheduled backups are not available.',
          ],
          note: 'IMPORT, EXPORT & COMPARE',
          list: [
            {
              title: 'Export to a SQL script',
              description: 'Export the structure, the data, or both. Include DROP before CREATE only if you want to remove and recreate existing objects during import.',
              icon: 'download',
            },
            {
              title: 'Create database dumps',
              description: 'Use pg_dump or mysqldump for a full dump. These tools also work through an SSH tunnel.',
              icon: 'database',
            },
            {
              title: 'Import SQL and CSV',
              description: 'Run a SQL script in a single transaction or load CSV data into an existing table.',
              icon: 'upload',
            },
            {
              title: 'Compare schemas',
              description: 'Compare tables, columns, keys, and indexes to see which objects would be added or changed and which are extra.',
              icon: 'compare_arrows',
            },
          ]
        },
        security: {
          title: 'Your data. Always under your control.',
          description: 'Protect your databases from accidental changes and keep your queries and data private.',
          note: 'SECURITY & PRIVACY',
          readMode: {
            title: 'Keep production safe from accidental changes',
            description: [
              'Enable read-only mode to explore your databases without accidentally modifying data.',
              'Select Read-only on the Options tab. Queries run in read-only transactions, and the grid blocks edits.',
            ],
            note: 'READ-ONLY MODE',
            notice: {
              title: 'Manual transactions',
              description: 'In “Tx: manual” mode, changes are saved only when you select Commit. Select Rollback to discard pending changes.',
            },
            list: [
              'Your query',
              'Read-only transaction',
              'Production database'
            ],
          },
          privacy: {
            title: 'Your queries never pass through Slay servers',
            note: 'PRIVACY',
            list: [
              {
                title: 'Direct connections',
                description: 'Connect directly to your database or through your SSH tunnel.',
                icon: 'link',
              },
              {
                title: 'Encrypted settings',
                description: 'Only connection settings are synced. Slay encrypts the host, port, username, and password reference with your vault key.',
                icon: 'key',
              },
              {
                title: 'Local consoles and query history',
                description: 'Console files and query history stay on this computer.',
                icon: 'computer',
              },
            ],
            notice: {
              description: 'Slay servers never receive or store your query text, table data, or query results.',
              list: [
                {
                  title: 'Your device',
                  icon: 'computer',
                },
                {
                  title: 'Your database',
                  icon: 'database',
                },
              ]
            }
          }
        },
        faq: {
          title: 'Frequently asked questions',
          note: 'COMMON QUESTIONS',
          description: 'What you need to know about working with databases in Slay.',
          list: [
            {
              title: 'Which databases does Slay support?',
              description: 'Slay supports PostgreSQL, MySQL, MariaDB, SQL Server, SQLite, MongoDB, Redis, Valkey, Elasticsearch, and OpenSearch. Oracle, ClickHouse, and other databases are not yet supported.',
            },
            {
              title: 'Are my queries or data sent to Slay servers?',
              description: 'No. Slay connects to the database directly from your computer or through your SSH tunnel. Only encrypted connection settings are synced.',
            },
            {
              title: 'Where is the database password stored?',
              description: 'In the Password Manager. The connection keeps only a reference, so changing the password in one place updates every connection that uses it.',
            },
            {
              title: 'Can I connect to a database that is only reachable from a server?',
              description: 'Yes. Enable the SSH tunnel and choose a saved server. Enter the address the server uses to reach the database, usually 127.0.0.1.',
            },
            {
              title: 'How do I protect a production database?',
              description: 'Enable Read-only in the connection options, or choose “Tx: manual” mode to save changes only when you select Commit.',
            },
            {
              title: 'Can I export data or a whole database?',
              description: 'Yes. Copy cells as SQL, CSV, TSV, JSON, or Markdown, export results to CSV or JSON, or save a schema as a SQL script. Use pg_dump or mysqldump for a full dump.',
            },
            {
              title: 'What is not available yet?',
              description: 'Exporting to .xlsx, saving a diagram as an image, comparing schemas across connections, and scheduling backups.',
            },
          ],
        },
        cta: {
          title: 'Bring your entire database workflow into Slay',
          subtitle: 'Connect with saved credentials, run queries, and explore data in one application.',
        },
      },
    },
  },
  components: {
    footer: {
      description: 'The multi-workspace developer environment & orchestration tool built for raw daily productivity.',
      allRightsReserved: 'All rights reserved',
      titles: {
        features: 'Features',
        start: 'Get SLAY',
        support: 'Support',
        legal: 'Legal',
      },
    },
  },
  account: {
    profile: {
      title: 'Profile',
      created_at: 'Created',
      updated_at: 'Updated',
      profileInfo: 'Profile information',
      profileDescription: 'View and manage your personal information.',
      profileAction: 'Account Actions',
      profileActionDescription: 'Manage your account settings.',
      profileRemove: 'Danger Zone',
      profileRemoveDescription: 'Irreversible and destructive actions',
      deleteAccount: 'Delete Account',
      deleteAccountDescription: 'Permanently delete your account and all of your data',
      deleteConfirm: {
        title: 'Deleting an account',
        text: 'Are you sure you want to permanently delete your account?',
      }
    },
    login: {
      title: 'Welcome to SLAY',
      reg_text: "Don’t you have an account?",
      forgotPassword: 'Forgot password?',
    },
    register: {
      title: 'Registration',
      have_account_text: 'If you already have an account, you can',
    },
    forgotPassword: {
      title: 'Reset your password',
      description: 'Enter your email and we will send you a password reset link.',
      submit: 'Send reset link',
    },
    resetPassword: {
      title: 'Create a new password',
      description: 'Choose a new password for your Slay account.',
      submit: 'Save new password',
      invalidLink: 'This reset link is incomplete or invalid. Request a new one.',
      backToLogin: 'Back to login',
    },
  },
  download: {
    title: 'Download SLAY',
    subtitle: 'Choose a platform and start developing faster',
    instruction: 'Instructions',
    list: [
      {
        title: 'Download and install SLAY',
      },
      {
        title: 'Run <code>slay help</code> to check the command line interface',
      },
      {
        title: 'Enjoy quick access to developer tools',
      },
    ]
  },
  pricing: {
    access: {
      trial: "You are on a free trial until {date}. You can choose a paid plan in your profile.",
      subscription: "You already have an active subscription. You can manage it in your profile.",
    },
    title: 'Start with 30 days free, or select a paid option whenever you\'re ready.',
    subtitle: 'Available after your free trial',
    description: 'Paid subscriptions renew automatically until canceled. Access continues until the end of the billing period. Taxes may apply at checkout based on your location.',
    cards: {
      trial: {
        title: "Try Slay free for 30 days",
        description: "Full access to every Slay feature. No credit card required. No automatic charge.",
        subtitle: "30-DAY FREE TRIAL",
        list: ["Every Slay feature included", "Available on macOS, Windows and Linux", "No payment details required"],
        btn: "Start 30-Day Free Trial",
        notice: "Your trial starts after you sign in and Slay opens in your account for the first time."
      },
      monthly: {
        title: "Monthly",
        discountPrice: "",
        badge: "",
        period: 'month',
        list: ["Billed monthly", "Cancel anytime"],
      },
      sixMonths: {
        title: "6 Months",
        discountPrice: "Equivalent to $8.99/month",
        badge: "Save 12%",
        period: '6 months',
        list: ["Billed every 6 months"]
      },
      yearly: {
        title: "Yearly",
        discountPrice: "Equivalent to $7.99/month",
        badge: "Save 25%",
        period: 'year',
        list: ["Billed annually"]
      }
    },
    steps: {
      title: 'Getting started in 4 simple steps',
      list: [
        {
          title: 'Download Slay',
          description: 'Get Slay for macOS, Windows, or Linux and start the quick local installation.'
        },
        {
          title: 'Sign In',
          description: 'Create a secure Slay account or sign in to configure your workspaces.'
        },
        {
          title: '30 Days Free',
          description: 'Explore every smart launcher feature unlocked. No payment details required.'
        },
        {
          title: 'Choose Billing',
          description: 'Only select a paid billing option when you are ready to continue after your trial.'
        },
      ],
    },
    features: {
      title: 'Everything is unlocked during your trial',
      note: 'EVERYTHING INCLUDED',
      description: 'Full access to all SLAY features in every plan',
      list: [
        {
          icon: 'folder',
          title: 'Projects',
          description: 'Organize your projects and open them with the tools you use.'
        },
        {
          icon: 'workspaces',
          title: 'Launch Workspace',
          description: 'Launch your project workspace, applications and tools together.'
        },
        {
          icon: 'terminal',
          title: 'Console Aliases',
          description: 'Save frequently used terminal commands as short, reusable aliases.'
        },
        {
          icon: 'key',
          title: 'Passwords',
          description: 'Keep passwords, API keys and sensitive information organized.'
        },
        {
          icon: 'cloud',
          title: 'Servers',
          description: 'Connect to servers and manage remote environments and files.'
        },
        {
          icon: 'database',
          title: 'Database',
          description: 'Run SQL queries, explore tables and edit individual records.'
        },
      ],
    },
    faq: {
      title: 'Frequently Asked Questions',
      description: 'Everything you need to know about the trial, payment, and getting started.',
      note: 'COMMON QUESTIONS',
      list: [
        {
          title: 'When does my trial start?',
          description: 'Your 30-day free trial starts the first time you sign in and launch SLAY.',
        },
        {
          title: 'Do I need a credit card?',
          description: 'No. You can start your 30-day free trial without adding a credit card or any payment details.',
        },
        {
          title: 'Will I be charged automatically?',
          description: 'Not during your free trial. You’ll only be charged after you choose and purchase a subscription plan.',
        },
        {
          title: 'What happens after 30 days?',
          description: 'Your free trial ends, but your account stays available. Choose a subscription plan to continue using SLAY.',
        },
      ],
    },
    cta: {
      title: 'Try every Slay feature free for 30 days',
      subtitle: 'No credit card. No automatic charge.',
      btn: 'Start 30-Day Free Trial',
    },
  },
  subscription: {
    title: 'Subscription',
    subtitle: 'Manage your subscription and billing',
    trial: {
      title: 'Trial Access',
      subtitle: 'You’re currently on a free trial.',
      description: 'Enjoy full access to all SLAY features and updates.',
      endDate: 'Ends on',
    },
    active: {
      title: 'Subscription',
      description: 'You have full access to all SLAY features and updates.',
      startDate: 'Started on',
      renewDate: 'Next renewal',
    },
    canceled: {
      title: 'No Active Plan',
      subtitle: 'You currently don’t have an active subscription.',
      description: 'Choose a plan to restore full access to SLAY features and updates.',
      endDate: 'Access ended on',
      status: 'Access status',
      isStatus: 'Limited',
      statusDescription: 'Premium features are locked',
      trial: {
        subtitle: 'Your free trial has ended.',
        description: 'Choose a plan to continue using SLAY.',
      },
      isBilling: {
        subtitle: 'Your subscription is no longer active.',
        description: 'Renew your plan to restore full access.',
      },
    },
    history: {
      title: 'Billing History',
      subTitle: 'View your past transactions and invoices.',
      table: {
        date: 'Date',
        invoice: 'Invoice',
        amount: 'Amount',
        tax: 'Tax',
        status: 'Status',
      }
    },
    cancel: {
      title: 'Cancel subscription?',
      description: 'Your subscription will remain active until the end of the current billing period. After that, access will be revoked unless you renew.'
    },
    thanks: {
      title: 'Thanks for your purchase',
      subtitle: 'Your subscription has been activated.',
      welcome: 'Welcome to SLAY!',
      description: 'You now have full access to all SLAY features.',
      info: {
        title: 'Subscription details',
        list: [
          {
            title: 'Plan',
          },
          {
            title: 'Next renewal',
          },
          {
            title: 'Amount paid',
          },
          {
            title: 'Payment method',
          },
        ]
      },
      receipt: 'Receipt sent to {data}',
      transaction: 'Transaction ID: {data}',
      tax: 'Incl. {data} tax'
    }
  },
  badges: {
    trial: 'Free Trial',
    active: 'Active',
    noActive: 'No Active Plan',
  },
  text: {
    haveQuestion: "Have a question or need help? We're here for you",
    and: 'and',
    charged: 'Charged {data}',
    monthly: 'monthly',
    semiannually: 'semiannually',
    annually: 'annually',
    option: 'OPTION'
  },
  consent: {
    title: 'Cookie settings',
    text: 'We use necessary cookies to run the site. With your consent we also use analytics cookies to see how the site is used.',
    accept: 'Accept',
    decline: 'Decline',
    settings: 'Settings',
    save: 'Save',
    necessary: 'Necessary',
    necessaryHint: 'Sign-in, language and this choice. Always on.',
    analytics: 'Analytics',
    analyticsHint: 'Google Analytics and Microsoft Clarity help us improve the site.',
    footerLink: 'Cookie settings',
  },
}
