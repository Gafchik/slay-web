import faq from './faq.js'
import assistant from './assistant.js'
import seo from './seo.js'
import legal from './legal.js'

export default {
  ...faq,
  ...assistant,
  ...seo,
  ui: {
    google: 'Continuar con Google',
    email: 'O usa tu correo electrónico',
    navigation: 'Navegación principal',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    mobileNav: 'Navegación móvil',
    language: 'Idioma',
    ai: 'IA',
    tryNow: 'Probar ahora',
    openApp: 'Abrir Slay',
    copyTransaction: 'Copiar ID de transacción',
    cancelPlan: 'Cancelar suscripción',
    notFound: 'Página no encontrada',
    home: 'Ir al inicio',
    sessionExpired: 'La sesión ha caducado. Vuelve a iniciar sesión.',
    unknownError: 'Error desconocido',
    connectionError: 'Sin conexión con el servidor',
    loginError: 'No se pudo iniciar sesión',
    registerError: 'No se pudo completar el registro',
    openError: 'No se pudo abrir Slay',
    imageAlt: 'Aplicación de escritorio de Slay con el gestor y la lista de proyectos',
  },
  legal,
  routes: {
    faq: 'Preguntas frecuentes',
    pricing: 'Precios',
    contacts: 'Contacto',
    terms: 'Condiciones de uso',
    privacyPolicy: 'Política de privacidad',
    refundPolicy: 'Política de reembolso',
    password: 'Contraseña',
    feature: 'Funciones',
    download: 'Descargar',
  },
  buttons: {
    download: 'Descargar {data}',
    downloadFor: 'Descargar para',
    login: 'Iniciar sesión',
    logout: 'Cerrar sesión',
    signUp: 'Registrarse',
    profile: 'Perfil',
    edit: 'Editar',
    save: 'Guardar',
    cancel: 'Cancelar',
    send: 'Enviar',
    delete: 'Eliminar',
    start: 'Prueba gratuita',
    choose: 'Elegir {data}',
    renew: 'Renovar {data}',
    confirm: 'Confirmar',
    continue: 'Continuar',
    explore: 'Explorar «{data}»'
  },
  inputData: {
    firstName: 'Nombre',
    email: 'Correo electrónico',
    password: 'Contraseña',
    passwordConfirmation: 'Confirmar contraseña',
    name: 'Nombre',
    message: 'Mensaje',
    agreeTos: 'He leído y acepto las'
  },
  validation: {
    required: 'Este campo es obligatorio',
    notValid: 'Este campo no es válido',
    passwordMismatch: 'Las contraseñas no coinciden',
    minLength: 'La longitud mínima es de {min} caracteres',
  },
  pages: {
    home: {
      title: {
        note: 'Inicio inteligente',
        title: 'Tu entorno de desarrollo listo en segundos',
        description: 'Reúne proyectos, aplicaciones, comentarios, contraseñas y respuestas. Empieza sin tener que buscar herramientas, enlaces ni credenciales.',
        list: [
          {
            title: 'Gestión de proyectos',
            description: 'Organiza los proyectos, enlaces y recursos de tu equipo. Cambia de espacio de trabajo sin perder el hilo.'
          },
          {
            title: 'Accesos guardados',
            description: 'Guarda contraseñas, credenciales y enlaces importantes de forma segura. Encuentra lo que buscas sin revisar tus chats.'
          },
          {
            title: 'Rutina más sencilla',
            description: 'Evita repetir configuraciones y cambiar de herramienta a cada momento. Dedica más tiempo a tus proyectos.'
          },
          {
            title: 'Inicio inmediato',
            description: 'Abre a la vez las herramientas, aplicaciones y pestañas que necesitas. Empieza cada día con tu entorno listo.'
          },
        ],
      },
      workspace: {
        note: 'Tu espacio de trabajo',
        title: 'Todo para tu proyecto al alcance de la mano',
        description: 'Slay mantiene tu espacio organizado y listo. Olvídate de buscar proyectos, abrir cada herramienta y copiar comandos de notas antiguas.',
        society: {
          title: 'Ideal para',
          list: [
            {
              title: 'Desarrolladores',
              description: 'Inicia todo tu entorno de desarrollo con un clic.'
            },
            {
              title: 'Equipos de QA',
              description: 'Cambia más rápido de proyecto y de entorno de pruebas.'
            },
            {
              title: 'Responsables de proyectos',
              description: 'Organiza los recursos, enlaces y documentos de cada proyecto.'
            },
            {
              title: 'Equipos de DevOps',
              description: 'Gestiona herramientas, credenciales y entornos sin repetir configuraciones.'
            },
          ],
        }
      },
      distinction: {
        note: 'Costo de las herramientas',
        title: '¿Cuánto te cuesta trabajar con herramientas separadas?',
        description: 'Reúne el iniciador de aplicaciones, la bóveda, el cliente SSH y los comandos en un solo espacio sin pagar por cada herramienta por separado.',
        competitors: {
          title: 'Tus gastos actuales',
          subtitle: 'Total: 155–371 USD/año',
          list: [
            {
              title: 'Cliente SSH/SFTP',
              price: '120 USD/año'
            },
            {
              title: 'Bóveda de contraseñas',
              price: '36 USD/año'
            },
            {
              title: 'Herramientas de terminal',
              price: '180 USD/año'
            },
            {
              title: 'Inicio del entorno',
              price: '60 USD/año'
            },
            {
              title: 'Configuración manual',
              price: 'cada semana'
            },
            {
              title: 'Cambio de contexto',
              price: 'cada día'
            },
          ],
        },
        features: {
          title: 'Espacio de Slay',
          subtitle: 'mensual',
          list: [
            {
              title: 'Proyectos',
            },
            {
              title: 'Aplicaciones',
            },
            {
              title: 'Comandos',
            },
            {
              title: 'Credenciales',
            },
            {
              title: 'Servidores',
            },
            {
              title: 'SSH/SFTP',
            },
            {
              title: 'Bases de datos',
            },
          ],
        }
      },
      subsequence: {
        note: 'Inicio con un clic',
        title: '¿Cuántos pasos necesitas para empezar a trabajar?',
        description: 'Cada proyecto tiene sus carpetas, aplicaciones, credenciales, servidores, comandos y contexto. Slay reúne todo en un espacio que abres de una sola vez.',
        before: {
          note: 'Antes de Slay',
          badge: 'Repetir cada mañana',
          list: [
            {
              title: 'Buscar la carpeta del proyecto',
            },
            {
              title: 'Abrir el IDE adecuado',
            },
            {
              title: 'Iniciar las aplicaciones necesarias',
            },
            {
              title: 'Buscar credenciales',
            },
            {
              title: 'Conectarse por SSH/SFTP',
            },
            {
              title: 'Ejecutar los comandos guardados',
            },
            {
              title: 'Recuperar las notas y el contexto',
            },
          ],
        },
        after: {
          note: 'Con Slay',
          title: 'Abrir el espacio',
          subtitle: 'Un solo inicio',
          list: [
            {
              title: 'Proyectos',
            },
            {
              title: 'Aplicaciones',
            },
            {
              title: 'Comandos',
            },
            {
              title: 'Credenciales',
            },
            {
              title: 'Servidores',
            },
            {
              title: 'SSH/SFTP',
            },
            {
              title: 'Contexto',
            },
          ],
        }
      },
      aliases: {
        note: 'Comandos inteligentes',
        title: 'Alias de comandos',
        description: 'No hace falta memorizar comandos largos. Copiarlos de notas, del historial de la terminal o del README te quita tiempo. Guárdalos en Slay con alias cortos y ejecútalos cuando los necesites.',
        before: {
          badge: 'Repetir cada día',
          description: "find /var/log -type f -name '*.log' -mtime +30 -exec gzip -9 {} \\; && tar -czvf /backup/logs_$(date +%Y%m%d).tar.gz /var/log/*.gz | tee -a /var/log/backup.log | mail -s \"Backup done $(date +%Y-%m-%d)\" admin@example.com && echo 'Done' >> /var/log/cron.log"        },
        after: {
          badge: 'Más fácil cada día',
          description: 'Slay_build_linux',
        },
      },
      passwords: {
        note: 'Credenciales del proyecto',
        title: 'Gestor de contraseñas',
        subtitle: 'Los datos de acceso suelen quedar repartidos entre chats, notas y el navegador',
        description: 'Las contraseñas, claves de API, cuentas de prueba y accesos a servicios y paneles de administración se acumulan rápido. Slay los agrupa por proyecto y los protege con cifrado y una contraseña maestra.',
        list: [
          {
            icon: 'shield',
            title: 'Cifrado seguro AES-256-GCM',
            subtitle: 'Estándares avanzados de cifrado para proteger tus credenciales.'
          },
          {
            icon: 'lock',
            title: 'Protección con contraseña maestra',
            subtitle: 'Tus datos se cifran con una contraseña maestra única que solo tú conoces.'
          },
          {
            icon: 'folder',
            title: 'Carpetas y subcarpetas',
            subtitle: 'Organiza tus contraseñas y datos confidenciales en carpetas y subcarpetas.'
          },
          {
            icon: 'verified_user',
            title: 'Almacenamiento seguro',
            subtitle: 'Guarda también notas, claves de API y otros datos confidenciales.'
          },
        ]
      },
      cta: {
        title: 'Gestión de servidores',
        description: 'Buscar credenciales entre chats, notas y el navegador, abrir el cliente, conectarse, localizar la carpeta y transferir un archivo lleva tiempo. Con Slay te conectas al servidor y gestionas los archivos del proyecto desde un mismo espacio.',
        banner: {
          title: '¿Quieres empezar a trabajar sin perder tiempo?',
          subtitle: 'Empieza a usar Slay hoy',
        },
      },
    },
    features: {
      projectsManager: {
        title: 'Gestor de proyectos',
        subtitle: 'Dedícate a desarrollar sin perder tiempo buscando proyectos',
        description: 'No necesitas recordar dónde guardaste cada proyecto ni buscarlo entre los recientes de tu IDE. Slay los mantiene a mano.',
        list: [
          {
            title: 'AGREGA TUS PROYECTOS',
            description: 'Arrastra las carpetas de tus proyectos a Slay y organízalas por perfil para no tener que buscarlas al empezar.',
          },
          {
            title: 'ELIGE TU IDE',
            description: 'Agrega VS Code, WebStorm, PhpStorm, Cursor u otro editor a la lista «Abrir con». Elige la herramienta adecuada al abrir el proyecto desde Slay.',
          },
          {
            title: 'CREA PERFILES DE TRABAJO',
            description: 'Agrupa los proyectos por cliente, equipo o flujo de trabajo. Cambia de perfil para tener a mano los proyectos, aplicaciones, comandos y accesos adecuados.',
          },
          {
            title: 'Configuración del proyecto',
            description: 'Elige una vez el IDE o editor que prefieres para cada proyecto. Slay lo usará automáticamente la próxima vez.',
          },
        ],
        cta: {
          title: 'Acceso a proyectos',
          description: 'Conéctate al servidor sin volver a escribir direcciones IP, puertos ni contraseñas. Reúne carpetas, credenciales, comandos y conexiones. Puedes cambiar el nombre del proyecto en Slay sin modificar las carpetas originales del equipo.'
        }
      },
      launcherWorkspace: {
        title: 'Iniciador de aplicaciones',
        note: 'TU ESPACIO LISTO CON UN CLIC',
        description: 'Guarda las aplicaciones para cada tarea. Cambia de perfil y abre tu selección sin tener que configurar todo de nuevo.',
        home: {
          start: 'INICIO DE LA JORNADA',
          end: 'Un clic<br> para empezar',
        },
        about: {
          title: 'Arrastra las aplicaciones que ya usas',
          description: 'Arrastra aplicaciones y accesos directos a Slay. Sus nombres, rutas e iconos disponibles se agregan automáticamente al perfil activo.',
          note: 'AGREGAR APLICACIONES',
          step1: 'PASO 1 — SOLTAR',
          step2: 'PASO 2 — LISTO',
          list: [
            {
              title: 'Sin configuración manual',
            },
            {
              title: 'Se agrega al perfil activo',
            },
            {
              title: 'Listo para elegir o iniciar',
            },
          ],
        },
        steps: {
          title: 'Configura una vez. <br>Inicia con un clic.',
          description: 'Elige las aplicaciones que usas en cada sesión. Slay recuerda tu selección para que tu espacio esté listo cuando vuelvas.',
          note: 'ESPACIO CON UN CLIC',
          extra: 'Olvídate de recorrer menús y abrir las mismas aplicaciones una por una.',
          list: [
            {
              title: 'Elige tus aplicaciones habituales',
            },
            {
              title: 'Slay recuerda tu selección',
            },
            {
              title: 'Haz clic en «Open Selected»',
            },
          ],
        },
        profiles: {
          title: 'Cambia de perfil. <br>Cambia de espacio.',
          description: 'Cada perfil conserva su lista de aplicaciones y tu selección. Cambia de tarea sin volver a configurar las herramientas.',
          note: 'PERFILES',
          list: [
            {
              title: 'LISTA Y SELECCIÓN POR PERFIL',
            },
            {
              title: 'LISTA Y SELECCIÓN POR PERFIL',
            },
            {
              title: 'LISTA Y SELECCIÓN POR PERFIL',
            },
          ],
        },
        essential: {
          title: 'Inicia lo esencial. <br>Ten el resto a mano.',
          description: '«Open Selected» inicia todas las aplicaciones seleccionadas. Deja las de uso ocasional sin marcar y ábrelas por separado cuando las necesites.',
          note: 'HERRAMIENTAS HABITUALES Y OCASIONALES',
          list: [
            {
              title: 'PARA CADA SESIÓN',
              subtitle: 'Mantén seleccionadas las herramientas de uso diario para abrirlas a la vez.'
            },
            {
              title: 'CUANDO HAGAN FALTA',
              subtitle: 'Inicia cada herramienta de uso ocasional con el botón de reproducción.'
            },
          ],
        },
        platforms: {
          title: 'Tu espacio en tu plataforma',
          description: 'Configura e inicia tus aplicaciones en Windows, macOS y Ubuntu.',
        },
        cta: {
          title: 'Todos tus espacios a un clic',
          subtitle: 'Crea un perfil para cada forma de trabajar y ten las aplicaciones listas en cada sesión.',
        }
      },
      consoleAliases: {
        title: 'Alias de consola',
        note: 'Ejecuta comandos desde la terminal',
        description: 'Asigna un nombre claro a tus comandos frecuentes en Slay. Guárdalos una vez y ejecútalos desde cualquier terminal sin volver a escribirlos.',
        home: {
          subtitle: 'Gestiona en Slay → Ejecuta en la terminal',
        },
        about: {
          title: 'Deja de reconstruir comandos de memoria',
          description: 'Es fácil equivocarse al escribir comandos SSH largos, rutas y cadenas de comandos. Guarda el comando exacto una vez y úsalo con un nombre fácil de recordar.',
          note: 'MENOS QUE RECORDAR',
          before: 'ENTRADA MANUAL',
          after: 'CON ALIAS DE CONSOLA',
          notice: 'Guarda el comando y ejecútalo por nombre cuando quieras.'
        },
        steps: {
          title: 'De comando frecuente a alias reutilizable',
          note: 'CÓMO FUNCIONA',
          list: [
            {
              title: 'Guarda un comando',
              description: 'Selecciona «Añadir alias» en Slay, elige un nombre fácil de recordar e introduce el comando exacto.',
              extra: {
                btn: 'Añadir alias',
                title: 'Nombre: start-dev',
                subtitle: 'Comando',
                code: 'cd ~/Projects/shop/frontend && npm run dev',
              },
            },
            {
              title: 'Ejecútalo desde la terminal',
              description: 'Usa la CLI de Slay y el nombre del alias para no tener que escribir de nuevo el comando.',
              code: 'slay run start-dev',
            },
            {
              title: '¿Olvidaste el nombre? Elígelo de la lista',
              description: 'slay alias list muestra los alias y sus comandos. Elige uno con las flechas y pulsa Enter.',
              code: 'slay alias list',
            },
          ],
        },
        management: {
          title: 'Encuentra tus comandos habituales',
          description: 'Crea, busca, edita, copia y elimina comandos guardados desde una sola lista en Slay.',
          note: 'BUSCAR POR NOMBRE: MOBILE',
          listContent: [
            {
              title: 'GESTIÓN DE COMANDOS',
            },
            {
              title: 'TUS ALIAS',
            },
          ],
          list: [
            {
              title: 'Buscar alias por nombre',
              icon: 'search',
            },
            {
              title: 'Editar nombres y comandos',
              icon: 'edit',
            },
            {
              title: 'Copiar un nombre o el comando completo',
              icon: 'content_copy',
            },
            {
              title: 'Eliminar los alias que ya no usas',
              icon: 'delete',
            },
          ],
        },
        tasks: {
          title: 'Un nombre para cada tarea habitual',
          description: 'Guarda los comandos habituales de desarrollo y operaciones con nombres fáciles de recordar.',
          note: 'TUS TAREAS HABITUALES',
          notice: 'Estos ejemplos son alias creados por usuarios, no plantillas de Slay.',
          list: [
            {
              title: 'INICIAR EL PROYECTO',
              icon: 'code',
              command: 'start-dev',
              saved: 'cd ~/Projects/shop/frontend && npm run dev',
              code: 'slay run start-dev',
            },
            {
              title: 'MIGRACIONES EN DOCKER',
              icon: 'storage',
              command: 'migrate',
              saved: 'cd ~/Projects/shop && docker compose exec app php artisan migrate',
              code: 'slay run migrate',
            },
            {
              title: 'CAMBIAR VERSIÓN DE NODE.JS',
              icon: 'swap_horiz',
              command: 'node 20',
              saved: 'nvm use 20',
              code: 'slay run node 20',
            },
            {
              title: 'SEGUIR REGISTROS DEL SERVIDOR',
              icon: 'dns',
              command: 'prod-logs',
              saved: 'ssh deploy@shop.example.com "tail -f /var/www/shop/storage/logs/laravel.log"',
              code: 'slay run prod-logs',
            },
          ],
        },
        arguments: {
          title: 'Agrega argumentos cuando los necesites',
          description: 'Todo lo que escribas después del alias se añade al final del comando guardado.',
          subtitle: 'Un alias para cada caso: artisan migrate, artisan tinker, artisan queue:work. Solo cambian los argumentos.',
          note: 'ARGUMENTOS',
          content: {
            before: 'COMANDO GUARDADO · ALIAS ARTISAN',
            after: 'EJECUTAR CON ARGUMENTOS',
            result: 'COMANDO EJECUTADO',
          },
        },
        commands: {
          title: 'Encadena los pasos que repites',
          description: 'Guarda varios comandos con un nombre. El operador && ejecuta cada paso solo si el anterior tuvo éxito. Si falla la compilación, no se sube nada al servidor.',
          note: 'CADENAS DE COMANDOS',
          subtitle: 'Las herramientas que usa el comando deben estar instaladas y disponibles en la terminal.',
          notice: 'Si un alias cambia la carpeta o el entorno de la terminal actual (cd, nvm use, export), necesita la integración de Slay con la shell. La aplicación la instala automáticamente. Después abre una nueva ventana de terminal. La sintaxis depende de la shell. Windows PowerShell 5.1 no admite &&.',
          card: {
            title: 'COMANDO GUARDADO',
            command: "cd ~/Projects/shop && npm run build && scp -r dist deploy{'@'}staging.shop.example.com:/var/www/shop/",            list: [
              {
                title: 'Alias',
                command: 'release-staging',
              },
              {
                title: 'Ejecutar',
                command: 'slay run release-staging',
              },
            ],
          },
        },
        search: {
          title: '¿Olvidaste el nombre? Abre la lista con un comando.',
          description: 'slay alias list muestra cada alias del perfil activo de la CLI y su comando. Elige uno con las flechas y pulsa Enter. Si escribes mal un nombre en slay run, la lista se abre automáticamente.',
          notice: 'Elige un alias del perfil actual de la CLI.',
          note: 'LISTA DE ALIAS EN LA TERMINAL',
        },
        profiles: {
          title: 'Separa los comandos por perfil',
          description: 'Los alias usan el perfil seleccionado en la CLI de Slay. Cambia de perfil en la CLI para acceder a los comandos de otro contexto.',
          notice: 'La aplicación y la CLI seleccionan los perfiles de forma independiente.',
          note: 'PERFILES DE LA CLI',
          list: [
            {
              title: 'TRABAJO: TIENDA',
              command: 'slay run start-dev',
              subtitle: 'EJEMPLOS DE ALIAS DE ESTE PERFIL',
              commandsList: ['start-dev', 'migrate', 'artisan', 'prod-logs'],
            },
            {
              title: 'PROYECTO PERSONAL',
              command: 'slay run start',
              subtitle: 'EJEMPLOS DE ALIAS DE ESTE PERFIL',
              commandsList: ['start', 'test', 'deploy', 'db-shell'],
            },
          ],
          switchCommand: 'slay profile use "Side Project"',
          listCommands: ['slay profile', 'slay profile list', 'slay profile use "profile-name"'],
        },
        faq: {
          title: 'Preguntas frecuentes',
          note: 'PREGUNTAS Y RESPUESTAS',
          list: [
            {
              title: '¿Qué es un alias de consola?',
              description: 'Es un comando de terminal guardado con un nombre. Gestiona los alias en Slay y ejecútalos con su CLI.',
            },
            {
              title: '¿Cómo ejecuto un alias?',
              description: 'Escribe slay run <alias-name> en la terminal. Los nombres con espacios funcionan con o sin comillas y no se distinguen mayúsculas y minúsculas.',
            },
            {
              title: '¿Puedo ejecutar un alias con Slay cerrado?',
              description: 'Sí. Inicia sesión una vez en Slay y cierra la ventana. La CLI necesita internet para obtener tus alias del servidor de Slay.',
            },
            {
              title: '¿Qué hago si no recuerdo el nombre de un alias?',
              description: 'Ejecuta slay alias list y elige con las flechas. Si escribes mal el nombre en slay run, la lista se abre automáticamente.',
            },
            {
              title: '¿Puedo pasar argumentos adicionales?',
              description: 'Sí. Todo lo que sigue al nombre, incluidas las opciones, se añade al comando salvo --print-command y -h/--help, que procesa Slay.',
            },
            {
              title: '¿Un alias puede incluir varios comandos?',
              description: 'Sí. La sintaxis y el comportamiento de la cadena dependen de la shell y de las herramientas usadas.',
            },
            {
              title: '¿Puede un alias cambiar mi directorio actual?',
              description: 'Sí, con la integración de shell que instala la aplicación automáticamente. Después abre una nueva ventana de terminal.',
            },
            {
              title: '¿Los alias están vinculados a perfiles?',
              description: 'Sí. La CLI usa los alias de su perfil activo. La selección de perfil es independiente de la aplicación.',
            },
            {
              title: '¿Puedo revisar el comando antes de ejecutarlo?',
              description: 'Sí. slay run <alias-name> --print-command muestra el comando preparado sin ejecutarlo.',
            },
            {
              title: '¿Funciona en la terminal de mi IDE?',
              description: 'Sí. Abre una nueva pestaña en la terminal integrada de VS Code, PhpStorm u otro IDE.',
            },
            {
              title: '¿Puedo crear un alias desde la terminal?',
              description: 'No. Los alias se crean, editan y eliminan en la aplicación. La CLI los ejecuta.',
            },
            {
              title: '¿Qué shells son compatibles?',
              description: 'zsh, bash, PowerShell, cmd y Git Bash en macOS, Windows y Linux. Usa la sintaxis de la shell donde ejecutes el alias.',
            },
          ],
        },
        cta: {
          title: 'Tus comandos habituales a mano',
          subtitle: 'Guarda los comandos que quieras reutilizar y ejecútalos por nombre en la terminal.',
          command: 'slay run your-next-command'
        }
      },
      passwords: {
        title: 'Contraseñas',
        note: 'CONTRASEÑAS · BÓVEDA CIFRADA',
        home: {
          title: 'Organiza y protege tus credenciales',
          description: 'Guarda usuarios, contraseñas, secretos y accesos en una bóveda cifrada. Organízalos por perfil, carpeta, proyecto, cliente o uso personal.',
          list: [
            {
              title: 'Cifrado en tu dispositivo',
              icon: 'lock'
            },
            {
              title: 'Organización a tu medida',
              icon: 'folder'
            },
            {
              title: 'Copia sin mostrar',
              icon: 'near_me'
            },
            {
              title: 'Integración con SSH/SFTP',
              icon: 'dns'
            },
          ]
        },
        security: {
          title: 'Una contraseña maestra protege tu bóveda',
          description: 'La contraseña maestra es distinta de la de tu cuenta de Slay. Sirve para cifrar y descifrar la bóveda en tu dispositivo.',
          note: 'SEGURIDAD',
          safety: {
            title: 'Cifrado antes de guardar',
            description: 'Los usuarios, las URL, las contraseñas, los secretos y las descripciones se cifran en tu dispositivo antes de guardarse. Slay no puede leerlos en texto plano.',
            list: ['Tu dispositivo', 'Datos cifrados', 'Servidor de Slay'],
            notice: {
              title: 'TRANSPARENCIA',
              description: 'Los nombres y la jerarquía de carpetas se guardan sin cifrar en los servidores de Slay.'
            },
          },
          features: {
            title: 'Una contraseña para todos los perfiles.',
            list: ['Mínimo 8 caracteres', 'Se introduce dos veces al crearlo', 'Una contraseña maestra para todos los perfiles', 'Distinta de la contraseña de tu cuenta'],
            notice: {
              title: '¿La olvidaste? Usa el código de recuperación',
              description: 'Cuando creas la contraseña maestra, Slay te envía un código de recuperación por correo. Úsalo para crear una nueva contraseña maestra y recuperar el acceso a tu bóveda.'
            }
          },
          notice: {
            title: 'GUÁRDALO EN UN LUGAR SEGURO',
            description: 'Si pierdes la contraseña maestra y el código de recuperación, nadie podrá recuperar la bóveda, ni siquiera Slay.'
          }
        },
        steps: {
          title: 'De la configuración al acceso que necesitas',
          note: 'CÓMO FUNCIONA',
          list: [
            {
              title: 'Desbloquea la bóveda',
              description: 'Introduce tu contraseña maestra para acceder a las entradas cifradas.'
            },
            {
              title: 'Agrega y organiza',
              description: 'Guarda un usuario, una URL, una contraseña o un secreto y una descripción opcional.'
            },
            {
              title: 'Busca y copia',
              description: 'Busca la entrada y copia el valor sin mostrar la contraseña.'
            },
          ],
          notice: {
            title: 'Todos tus accesos en un solo lugar',
            description: 'Reúne los accesos personales y laborales dispersos entre notas, documentos, mensajes y archivos en una bóveda cifrada.',
            path: 'Notas / Documentos / Mensajes / Archivos',
            code: 'Contraseñas de Slay'
          }
        },
        organize: {
          title: 'Organiza tus credenciales a tu manera',
          description: 'Separa las credenciales por perfil y usa carpetas y subcarpetas. Busca una entrada o carpeta cuando la necesites.',
          note: 'ORGANIZA Y BUSCA',
          types: [
            {
              title: 'Perfiles',
              description: 'Trabajo · Proyecto de cliente · Personal'
            },
            {
              title: 'Carpetas y subcarpetas',
              description: 'Pruebas · Producción · Servidores · Personal'
            },
            {
              title: 'Entradas',
              description: 'API de pruebas · Base de datos · Acceso SSH'
            },
          ],
          examples: [
            {
              title: 'Carpetas y subcarpetas',
              description: 'Explora y gestiona las carpetas anidadas.'
            },
            {
              title: 'Un perfil para cada entorno',
              list: ['Trabajo', 'Proyecto de cliente', 'Personal']
            },
            {
              title: 'Encuentra la entrada sin exponer el secreto',
              description: 'Busca por nombre, URL, usuario o descripción.'
            },
          ],
          contexts: [
            {
              title: 'Un grupo de accesos para cada contexto',
              description: [
                'Cada perfil tiene sus propias entradas. Una sola contraseña maestra abre la bóveda para todos los perfiles de tu cuenta de Slay.',
                'Organiza las entradas en carpetas y subcarpetas por proyecto, cliente, entorno o uso personal.'
              ]
            },
            {
              title: 'Busca por nombre, URL, usuario o descripción',
              description: [
                'Busca en todas las carpetas del perfil actual. La búsqueda de carpetas te ayuda a navegar por la bóveda.',
                'La búsqueda no examina las contraseñas.'
              ]
            },
          ],
          instructions: [
            {
              title: 'Copia sin mostrar',
              description: 'Copia una contraseña oculta directamente al portapapeles.'
            },
            {
              title: 'Mostrar cuando sea necesario',
              description: 'Usa el icono del ojo solo si necesitas ver el valor.'
            },
            {
              title: 'Busca sin revelar secretos',
              description: 'Las contraseñas quedan fuera de la búsqueda.'
            },
          ],
        },
        integration: {
          title: 'Credenciales para SSH y SFTP',
          description: 'Guarda una contraseña o frase de paso al crear una conexión SSH/SFTP o reutiliza una credencial de Contraseñas.',
          note: 'INTEGRACIÓN CON SSH/SFTP',
          notice: 'Las claves SSH privadas se quedan en tu equipo. Slay solo guarda sus rutas locales.',
          connectionsList: ['Contraseñas', 'Servidores'],
          list: [
            {
              title: 'Guardar al conectar',
              steps: ['Crear conexión SSH/SFTP', 'Guardar en Contraseñas', 'Elegir carpeta'],
            },
            {
              title: 'Reutilizar credenciales',
              steps: ['Entrada existente', 'Crear conexión SSH/SFTP', 'Elegir credencial guardada'],
            },
          ]
        },
        faq: {
          title: 'Preguntas frecuentes',
          note: 'PREGUNTAS Y RESPUESTAS',
          description: 'Detalles de tu bóveda cifrada de Slay.',
          list: [
            {
              title: '¿Qué puedo guardar en Contraseñas?',
              description: 'Guarda usuarios, URL, contraseñas, secretos y datos de acceso con un nombre y una descripción opcional. Organiza tus credenciales personales y laborales en una bóveda cifrada.',
            },
            {
              title: '¿Puede Slay leer mis contraseñas?',
              description: 'No. Los usuarios, las URL, las contraseñas, los secretos y las descripciones se cifran en tu dispositivo antes de guardarse. Slay no puede leerlos en texto plano.',
            },
            {
              title: '¿Qué es la contraseña maestra?',
              description: 'Cifra y descifra la bóveda en tu dispositivo para todos tus perfiles. Es distinta de la contraseña de la cuenta y tiene al menos 8 caracteres.',
            },
            {
              title: '¿Qué pasa si olvido la contraseña maestra?',
              description: 'Usa el código que recibiste por correo al crearla para definir otra y recuperar el acceso. Si pierdes la contraseña maestra y el código, nadie podrá recuperar la bóveda.',
            },
            {
              title: '¿Puedo copiar una contraseña sin mostrarla?',
              description: 'Sí. Cópiala oculta al portapapeles. Usa el icono del ojo si necesitas verla.',
            },
            {
              title: '¿Cómo funcionan los perfiles y las carpetas?',
              description: 'Cada perfil tiene sus entradas. Usa carpetas y subcarpetas por proyecto, cliente, entorno o uso personal. Una contraseña maestra abre la bóveda en todos los perfiles.',
            },
            {
              title: '¿Se suben las claves SSH privadas?',
              description: 'No. Los archivos se quedan en tu equipo. Slay solo guarda la ruta local. Puedes guardar contraseñas y frases de paso en Contraseñas.',
            },
          ],
        },
        cta: {
          title: 'Tus credenciales siempre a mano',
          subtitle: 'Organiza tus credenciales de trabajo, proyectos, servidores y uso personal en la bóveda cifrada de Slay.',
        },
      },
      servers: {
        title: 'Servidores',
        home: {
          title: 'Conéctate a servidores de desarrollo sin salir de Slay',
          note: 'SERVIDORES · SSH Y SFTP',
          description: 'Guarda conexiones SSH, abre una terminal, gestiona archivos remotos, transfiere datos y redirige puertos desde el mismo espacio.',
          list: [
            {
              icon: 'lock',
              title: 'Conexiones SSH guardadas'
            },
            {
              icon: 'folder',
              title: 'Terminal integrada'
            },
            {
              icon: 'near_me',
              title: 'Acceso por SFTP'
            },
            {
              icon: 'dns',
              title: 'Redirección automática de puertos'
            },
          ]
        },
        workspace: {
          title: 'Terminal, archivos y redirección en una sola conexión',
          note: 'ENTORNO DEL SERVIDOR',
          description: 'Una conexión guardada reúne todas las tareas de desarrollo remoto en el mismo espacio.',
          list: [
            {
              title: 'Terminal SSH',
              description: 'Ejecuta comandos mediante la conexión SSH guardada.'
            },
            {
              title: 'Gestor de archivos SFTP',
              description: 'Explora y gestiona los archivos remotos del servidor.'
            },
            {
              title: 'Transferencias de archivos',
              description: 'Sube archivos y sigue cada transferencia en la cola.'
            },
            {
              title: 'Redirección de puertos',
              description: 'Accede a servicios remotos por un puerto de localhost.'
            },
          ]
        },
        steps: {
          title: 'De la conexión guardada al servidor activo',
          note: 'CÓMO FUNCIONA',
          list: [
            {
              title: 'Agrega un servidor',
              description: 'Guarda el nombre del servidor, el host, el puerto y el usuario para la próxima sesión.'
            },
            {
              title: 'Elige la autenticación',
              description: 'Usa una contraseña guardada, crea una credencial vinculada o elige una clave privada local.'
            },
            {
              title: 'Conéctate y empieza',
              description: 'Abre la conexión para usar la terminal, explorar archivos, transferir datos y redirigir puertos.'
            },
          ],
        },
        starts: {
          title: 'Prepara el acceso para la próxima sesión',
          note: 'AGREGAR SERVIDOR',
          description: 'Guarda la conexión una vez y úsala cada vez que necesites un entorno remoto.',
          list: [
            {
              title: 'Asigna un nombre',
              description: 'Usa un nombre reconocible para encontrar el entorno correcto.'
            },
            {
              title: 'Guarda la dirección',
              description: 'Introduce el host, el puerto SSH y el usuario remoto.'
            },
            {
              title: 'Elige la autenticación',
              description: 'Elige «Password» o «Private key» en el selector de autenticación.'
            },
          ],
        },
        server: {
          title: 'Gestiona el servidor desde un solo espacio',
          note: 'TRABAJO CON SERVIDORES',
          description: 'Revisa un proyecto remoto, mueve archivos o accede a un servicio sin cambiar de herramienta.',
          list: [
            {
              title: 'Revisar un proyecto remoto',
              description: 'Explora carpetas remotas, busca archivos y abre una terminal en la misma conexión.',
              note: 'REVISAR',
              space: 'SFTP + terminal'
            },
            {
              title: 'Enviar archivos a su destino',
              description: 'Sube archivos locales, sigue el progreso o transfiere datos directamente entre dos servidores conectados.',
              note: 'TRANSFERIR',
              space: 'Subidas y transferencias entre servidores'
            },
            {
              title: 'Acceder a un servicio remoto',
              description: 'Accede al servicio desde localhost. Las reglas guardadas se activan automáticamente al conectar.',
              note: 'ACCESO',
              space: 'Redirección automática de puertos'
            },
          ],
        },
        safety: {
          title: 'Conéctate a tu manera.',
          description: 'Usa una contraseña guardada o una clave local con una frase de paso opcional. La clave permanece en tu equipo. Slay solo guarda la ruta.',
          list: ['Contraseña guardada', 'Clave privada local'],
        },
        terminal: {
          title: 'Abre una terminal desde la conexión guardada',
          description: 'Abre la terminal SSH desde el servidor guardado o mientras exploras archivos remotos. Ten los datos de conexión junto a la línea de comandos.',
          note: 'TERMINAL INTEGRADA',
          notice: {
            icon: 'terminal',
            title: 'De archivos a comandos',
            description: 'Usa «Abrir terminal» en la barra de SFTP para seguir trabajando en el mismo servidor.',
          },
        },
        sftp: {
          title: 'Explora y gestiona archivos del servidor por SFTP',
          description: 'Retrocede, actualiza la lista y consulta la ruta actual. Cópiala desde el campo, abre una terminal, sube archivos, busca y elige las columnas de la tabla.',
          note: 'GESTOR DE ARCHIVOS SFTP',
        },
        loads: {
          title: 'Sube archivos sin perder de vista tu trabajo',
          description: 'Envía archivos locales al destino remoto actual. Consulta el progreso, la velocidad y el tiempo restante en la cola o cancela una transferencia.',
          note: 'SUBIDAS',
          list: ['Elegir archivos locales', 'Ver la cola de transferencias'],
        },
        transfers: {
          title: 'Transfiere datos entre servidores conectados',
          description: 'Arrastra un archivo o carpeta entre dos ventanas de servidor. Mantén abiertas ambas conexiones. Los archivos pasan directamente entre servidores sin guardarse en tu equipo.',
          note: 'TRANSFERENCIAS ENTRE SERVIDORES',
          list: ['Servidor de origen · conectado', 'Servidor de destino · conectado'],
        },
        ports: {
          title: 'Accede a servicios remotos desde localhost',
          description: 'Guarda las reglas de redirección con el servidor. Se activan al establecer la conexión.',
          note: 'REDIRECCIÓN DE PUERTOS',
          notice: {
            title: 'Listo al conectar',
            description: 'Asigna el puerto del servicio remoto a uno de localhost. Slay activa las reglas automáticamente al volver a conectar.',
          },
          list: ['Servicio remoto', 'Servidor SSH', 'Puerto local'],
        },
        profiles: {
          title: 'Los servidores adecuados para cada perfil',
          description: 'Cada perfil de Slay tiene sus servidores y credenciales. Cambia de perfil para acceder a los que necesitas en cada tarea.',
          note: 'PERFILES',
          list: [
            {
              title: 'Servidores por perfil',
              description: 'Agrupa las conexiones relacionadas sin mezclar entornos distintos.'
            },
            {
              title: 'Credenciales vinculadas',
              description: 'Al agregar un servidor, elige una entrada de Contraseñas del perfil activo.'
            },
          ]
        },
        verification: {
          title: 'Verifica cambios inesperados de identidad del servidor',
          description: 'Si cambia la clave del servidor, la conexión se bloquea hasta que revises y apruebes la nueva huella. Verifica antes la identidad del servidor.',
          note: 'VERIFICACIÓN DEL SERVIDOR',
          list: [
            {
              title: 'Conexión bloqueada',
              description: 'Slay bloquea la conexión si la clave no coincide con la guardada.'
            },
            {
              title: 'Verificar la huella',
              description: 'Confirma la nueva huella con el propietario del servidor o una fuente de confianza.'
            },
            {
              title: 'Aprobar y reconectar',
              description: 'Aprueba la nueva identidad solo tras confirmar el cambio.'
            },
          ],
          notice: {
            title: 'REVISIÓN',
            description: 'Conexión bloqueada hasta que revises y apruebes la nueva huella.'
          }
        },
        faq: {
          title: 'Preguntas frecuentes',
          note: 'PREGUNTAS Y RESPUESTAS',
          description: 'Cómo funciona el acceso a servidores en Slay.',
          list: [
            {
              title: '¿Qué datos necesito para agregar un servidor?',
              description: 'Introduce nombre del servidor, host, puerto SSH y usuario. Elige contraseña o clave privada.'
            },
            {
              title: '¿Qué métodos de autenticación se admiten?',
              description: 'Usa una contraseña guardada, crea una credencial vinculada o elige un archivo de clave privada local con frase de paso opcional.'
            },
            {
              title: '¿Se suben las claves privadas SSH?',
              description: 'No. La clave se queda en tu equipo. Slay solo guarda la ruta local y nunca sube la clave.'
            },
            {
              title: '¿Puedo usar una entrada de Contraseñas?',
              description: 'Sí. Elige «Password» y una entrada guardada. También puedes crear una credencial que se guarda en Contraseñas y se vincula al servidor.'
            },
            {
              title: '¿Cuándo se activa la redirección de puertos?',
              description: 'Las reglas guardadas se activan automáticamente al conectar con el servidor.'
            },
            {
              title: '¿Puedo transferir archivos entre servidores?',
              description: 'Sí. Ambas conexiones deben permanecer abiertas durante la transferencia.'
            },
            {
              title: '¿Por qué un cambio de clave puede bloquear la conexión?',
              description: 'Un cambio inesperado puede indicar que se trata de otro servidor. Slay bloquea la conexión hasta que revises y apruebes la nueva huella.'
            },
          ],
        },
        cta: {
          title: 'Tus servidores siempre a mano',
          subtitle: 'Conéctate, explora archivos remotos, transfiere datos y redirige puertos desde Slay.',
        },
      },
      database: {
        title: 'Bases de datos',
        home: {
          title: 'Tus bases de datos y todo tu trabajo en una aplicación',
          description: 'Conéctate a bases de datos, ejecuta consultas, explora datos y revisa cambios desde tu espacio de Slay.',
          note: 'BASES DE DATOS',
        },
        workflow: {
          title: 'El cliente ya conoce tus servidores y contraseñas',
          description: 'Usa las conexiones SSH y credenciales guardadas en Slay sin configurarlas otra vez.',
          note: 'UNA SOLA APLICACIÓN',
          list: [
            {
              title: 'Reutiliza tus contraseñas',
              description: 'Conéctate con las credenciales cifradas de tu gestor de contraseñas.',
              note: 'CONTRASEÑAS',
              link: 'passwords',
            },
            {
              title: 'Conéctate a través de tus servidores',
              description: 'Accede a las bases de datos con tus conexiones SSH, claves y frases de paso guardadas.',
              note: 'SERVIDORES',
              link: 'servers',
            },
            {
              title: 'Separa tus espacios',
              description: 'Organiza las conexiones, contraseñas y servidores por perfil.',
              note: 'PERFILES',
            },
          ],
        },
        steps: {
          title: 'De la conexión a tu primera consulta',
          note: 'CÓMO FUNCIONA',
          list: [
            {
              title: 'Agrega una base de datos',
              description: 'Elige el tipo de base de datos e introduce los datos de conexión.'
            },
            {
              title: 'Conéctate de forma segura',
              description: 'Usa las credenciales guardadas y un túnel SSH si hace falta.'
            },
            {
              title: 'Trabaja con los datos',
              description: 'Ejecuta consultas, explora tablas y gestiona la estructura de la base de datos.'
            },
          ],
        },
        starts: {
          title: 'Guarda la conexión y ábrela con un clic',
          note: 'NUEVA CONEXIÓN',
          description: 'Organiza tus conexiones a bases de datos para tenerlas siempre listas.',
          list: [
            {
              title: 'Elige el controlador',
              description: 'Selecciona el sistema de base de datos que usas.',
              icon: 'database',
            },
            {
              title: 'Pega la URL de conexión',
              description: 'Usa una URL compatible para simplificar la configuración.',
              icon: 'link',
            },
            {
              title: 'Vincula una contraseña',
              description: 'Usa las credenciales del gestor de contraseñas de Slay.',
              icon: 'key',
            },
          ],
        },
        supports: {
          title: 'Un cliente para todas tus bases de datos',
          note: 'BASES DE DATOS COMPATIBLES',
          description: 'Conéctate a las bases que ya usas sin cambiar de herramienta.',
          notice: 'Las versiones indicadas se probaron con Slay. Se admiten conexiones SRV y conjuntos de réplicas de MongoDB, además de Redis Cluster.',
          list: [
            {
              title: 'Bases de datos relacionales',
              subList: [
                {
                  title: 'PostgreSQL',
                  version: '12–18',
                },
                {
                  title: 'MySQL',
                  version: '5.7 y 8.0',
                },
                {
                  title: 'MariaDB',
                  version: '10.6 y 11.4',
                },
                {
                  title: 'SQL Server',
                  version: '2017–2025',
                },
                {
                  title: 'SQLite',
                  version: 'Archivos locales',
                },
              ],
            },
            {
              title: 'Documentos y búsqueda',
              subList: [
                {
                  title: 'MongoDB',
                  version: '6 y 7',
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
              title: 'Almacenes clave-valor',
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
          title: 'Accede a las bases de datos por tus servidores SSH',
          description: [
            'Usa una conexión SSH guardada si no puedes acceder directamente desde tu equipo. Activa SSL/TLS si está disponible.',
            'Slay abre el túnel al conectarte y lo cierra al desconectarte. Con SSL/TLS puedes verificar el certificado y el nombre del host.',
          ],
          list: [
            {
              icon: 'computer',
              title: 'Slay',
            },
            {
              icon: 'dns',
              title: 'Servidor SSH',
            },
            {
              icon: 'database',
              title: 'Bases de datos',
            },
          ],
        },
        sql: {
          title: 'Escribe, revisa y ejecuta consultas',
          description: 'Slay resalta la sintaxis de tu dialecto SQL, sugiere opciones según el esquema actual y detecta errores antes de ejecutar. Pulsa ⌘+Enter para ejecutar la instrucción bajo el cursor.',
          note: 'CONSOLA SQL',
          notice: {
            title: 'Revisa el plan de ejecución',
            description: 'EXPLAIN muestra el plan y EXPLAIN ANALYZE mide el tiempo de ejecución. Slay avisa si la consulta modifica datos.',
            icon: 'account_tree',
          },
          flow: {
            title: 'Trabaja con el teclado',
            description: 'Menos clics y más tiempo para tus datos.',
            list: [
              {
                title: 'Ejecutar consulta',
                icons: ['keyboard_command_key'],
                texts: ['Enter']
              },
              {
                title: 'Formatear SQL',
                icons: ['keyboard_command_key', 'keyboard_option_key'],
                texts: ['L'],
              },
              {
                title: 'Comentar código',
                icons: ['keyboard_command_key'],
                texts: ['/'],
              },
            ]
          }
        },
        grid: {
          title: 'Explora y edita datos en la cuadrícula',
          description: 'Muestra de 100 a 5000 filas por página. Copia celdas como instrucciones SQL INSERT, CSV, TSV, JSON o Markdown. Exporta todo el resultado en CSV o JSON.',
          note: 'CUADRÍCULA DE DATOS',
          list: [
            {
              title: 'Edición en celdas',
              icon: 'edit',
            },
            {
              title: 'Orden y filtros',
              icon: 'filter_list',
            },
            {
              title: 'Buscar',
              icon: 'search',
            },
            {
              title: 'Exportar datos',
              icon: 'download',
            },
          ]
        },
        sqlPreview: {
          title: 'Revisa el SQL antes de aplicar cambios',
          note: 'VISTA PREVIA DE SQL',
          description: [
            'Revisa el SQL generado por Slay antes de confirmar cambios en la estructura o los datos de las tablas.',
            'En PostgreSQL, SQL Server y SQLite, Slay aplica los cambios en una sola transacción. Si falla una instrucción, se revierte toda la transacción.'
          ],
        },
        diagram: {
          title: 'Visualiza la estructura de tu base de datos',
          note: 'DIAGRAMA DE RELACIONES',
          description: [
            'Explora la estructura y las relaciones entre tablas en un diagrama.',
            'Consulta tablas, columnas, claves externas y, si quieres, índices. Acerca la vista, desplázate o abre tablas desde el diagrama.'
          ],
        },
        sqlBeyond: {
          title: 'Más que un cliente SQL',
          description: 'Trabaja con documentos, almacenes clave-valor, motores de búsqueda y archivos de bases locales con herramientas específicas.',
          note: 'MÁS ALLÁ DE SQL',
          list: [
            {
              title: 'MongoDB',
              description: 'Explora documentos como tablas o JSON, usa la consola de estilo mongosh y gestiona índices y usuarios.',
            },
            {
              title: 'Redis y Valkey',
              description: 'Busca claves por prefijo, edita valores, define el TTL y usa Pub/Sub.',
            },
            {
              title: 'Elasticsearch y OpenSearch',
              description: 'Revisa el estado y tamaño de los índices, examina documentos JSON y usa la consola REST.',
            },
            {
              title: 'SQLite',
              description: 'Abre un archivo de base de datos local desde tu proyecto sin servidor adicional ni contraseña.',
            },
          ]
        },
        import: {
          title: 'Transfiere datos y compara esquemas',
          description: [
            'Compara esquemas y genera un script SQL de migración. Revísalo en la consola antes de ejecutarlo.',
            'Solo puedes comparar esquemas de la misma conexión. No hay copias de seguridad programadas.',
          ],
          note: 'IMPORTACIÓN, EXPORTACIÓN Y COMPARACIÓN',
          list: [
            {
              title: 'Exportar a un script SQL',
              description: 'Exporta la estructura, los datos o ambos. Incluye DROP antes de CREATE solo para eliminar y volver a crear objetos durante la importación.',
              icon: 'download',
            },
            {
              title: 'Crear volcados de bases de datos',
              description: 'Usa pg_dump o mysqldump para un volcado completo, incluso por un túnel SSH.',
              icon: 'database',
            },
            {
              title: 'Importar SQL y CSV',
              description: 'Ejecuta un script SQL en una transacción o carga datos CSV en una tabla existente.',
              icon: 'upload',
            },
            {
              title: 'Comparar esquemas',
              description: 'Compara tablas, columnas, claves e índices para ver qué se agregaría, qué cambiaría y qué sobra.',
              icon: 'compare_arrows',
            },
          ]
        },
        security: {
          title: 'Tus datos bajo tu control',
          description: 'Protege las bases de cambios accidentales y mantén la privacidad de tus datos y consultas.',
          note: 'SEGURIDAD Y PRIVACIDAD',
          readMode: {
            title: 'Protege la producción de cambios accidentales',
            description: [
              'Activa el modo de solo lectura para explorar bases de datos sin modificarlas por error.',
              'Selecciona «Read-only» en «Options». Las consultas se ejecutan en transacciones de solo lectura y la cuadrícula impide editar.',
            ],
            note: 'SOLO LECTURA',
            notice: {
              title: 'Transacciones manuales',
              description: 'En «Tx: manual» los cambios solo se guardan al elegir «Commit». Usa «Rollback» para descartarlos.',
            },
            list: [
              'Tu consulta',
              'Solo lectura',
              'Base de producción'
            ],
          },
          privacy: {
            title: 'Tus consultas nunca pasan por los servidores de Slay',
            note: 'PRIVACIDAD',
            list: [
              {
                title: 'Conexiones directas',
                description: 'Conéctate directamente a la base de datos o mediante tu túnel SSH.',
                icon: 'link',
              },
              {
                title: 'Configuración cifrada',
                description: 'Solo se sincronizan los ajustes de conexión. Slay cifra el host, el puerto, el usuario y la referencia a la contraseña con la clave de la bóveda.',
                icon: 'key',
              },
              {
                title: 'Consolas e historial locales',
                description: 'Los archivos de consola y el historial de consultas se quedan en este equipo.',
                icon: 'computer',
              },
            ],
            notice: {
              description: 'Los servidores de Slay nunca reciben ni almacenan el texto de las consultas, los datos de tablas ni los resultados.',
              list: [
                {
                  title: 'Tu dispositivo',
                  icon: 'computer',
                },
                {
                  title: 'Tu base de datos',
                  icon: 'database',
                },
              ]
            }
          }
        },
        faq: {
          title: 'Preguntas frecuentes',
          note: 'PREGUNTAS Y RESPUESTAS',
          description: 'Lo que necesitas saber sobre las bases de datos en Slay.',
          list: [
            {
              title: '¿Qué bases de datos admite Slay?',
              description: 'Slay admite PostgreSQL, MySQL, MariaDB, SQL Server, SQLite, MongoDB, Redis, Valkey, Elasticsearch y OpenSearch. Oracle, ClickHouse y otras bases aún no son compatibles.',
            },
            {
              title: '¿Se envían datos o consultas a los servidores de Slay?',
              description: 'No. Slay conecta tu equipo con la base directamente o mediante un túnel SSH. Solo se sincronizan los ajustes de conexión cifrados.',
            },
            {
              title: '¿Dónde se guarda la contraseña de la base de datos?',
              description: 'En el gestor de contraseñas. Cada conexión guarda solo una referencia. Si cambias la contraseña, se actualizan todas las conexiones vinculadas.',
            },
            {
              title: '¿Puedo acceder a una base disponible solo desde un servidor?',
              description: 'Sí. Activa el túnel SSH y elige un servidor guardado. Introduce la dirección que usa el servidor para acceder a la base, normalmente 127.0.0.1.',
            },
            {
              title: '¿Cómo protejo una base de datos de producción?',
              description: 'Activa «Read-only» en las opciones de conexión o elige «Tx: manual» para guardar los cambios solo al seleccionar «Commit».',
            },
            {
              title: '¿Puedo exportar datos o una base completa?',
              description: 'Sí. Copia celdas como SQL, CSV, TSV, JSON o Markdown, exporta resultados a CSV o JSON y guarda esquemas como scripts SQL. Usa pg_dump o mysqldump para un volcado completo.',
            },
            {
              title: '¿Qué funciones aún no están disponibles?',
              description: 'La exportación a .xlsx, guardar diagramas como imágenes, comparar esquemas entre conexiones y programar copias de seguridad.',
            },
          ],
        },
        cta: {
          title: 'Trabaja con tus bases de datos en Slay',
          subtitle: 'Conéctate con credenciales guardadas, ejecuta consultas y explora datos en una sola aplicación.',
        },
      },
    },
  },
  components: {
    footer: {
      description: 'Un entorno de desarrollo para organizar tus herramientas y espacios de trabajo y agilizar las tareas diarias.',
      allRightsReserved: 'Todos los derechos reservados',
      titles: {
        features: 'Funciones',
        start: 'Obtener SLAY',
        support: 'Soporte',
        legal: 'Información legal',
      },
    },
  },
  account: {
    profile: {
      title: 'Perfil',
      created_at: 'Creación',
      updated_at: 'Actualización',
      profileInfo: 'Información del perfil',
      profileDescription: 'Consulta y gestiona tus datos personales.',
      profileAction: 'Acciones de la cuenta',
      profileActionDescription: 'Gestiona la configuración de tu cuenta.',
      profileRemove: 'Zona de peligro',
      profileRemoveDescription: 'Acciones destructivas e irreversibles',
      deleteAccount: 'Eliminar cuenta',
      deleteAccountDescription: 'Eliminar de forma permanente tu cuenta y todos tus datos',
      deleteConfirm: {
        title: 'Eliminación de la cuenta',
        text: '¿Seguro que quieres eliminar tu cuenta de forma permanente?',
      }
    },
    login: {
      title: 'Te damos la bienvenida a SLAY',
      reg_text: '¿No tienes cuenta?',
      forgotPassword: '¿Olvidaste tu contraseña?',
    },
    register: {
      title: 'Registro',
      have_account_text: '¿Ya tienes cuenta?',
    },
    forgotPassword: {
      title: 'Restablecer contraseña',
      description: 'Introduce tu correo electrónico para recibir un enlace de restablecimiento.',
      submit: 'Enviar enlace',
    },
    resetPassword: {
      title: 'Crear una contraseña nueva',
      description: 'Elige una nueva contraseña para tu cuenta de Slay.',
      submit: 'Guardar contraseña nueva',
      invalidLink: 'El enlace está incompleto o no es válido. Solicita uno nuevo.',
      backToLogin: 'Volver al inicio de sesión',
    },
  },
  download: {
    title: 'Descargar SLAY',
    subtitle: 'Elige tu plataforma y empieza a desarrollar',
    instruction: 'Instrucciones',
    list: [
      {
        title: 'Descarga e instala SLAY',
      },
      {
        title: 'Ejecuta <code>slay help</code> para comprobar la CLI',
      },
      {
        title: 'Accede rápidamente a tus herramientas de desarrollo',
      },
    ]
  },
  pricing: {
    access: {
      trial: "Tienes una prueba gratuita hasta el {date}. Puedes elegir un plan de pago en tu perfil.",
      subscription: "Ya tienes una suscripción activa. Puedes gestionarla en tu perfil.",
    },
    title: 'Empieza con 30 días gratis o elige un plan de pago cuando quieras.',
    subtitle: 'Disponible después de la prueba',
    description: 'Los planes de pago se renuevan automáticamente hasta que los canceles. El acceso continúa hasta el final del período facturado. Según tu ubicación, pueden aplicarse impuestos al pagar.',
    cards: {
      trial: {
        title: 'Prueba Slay gratis durante 30 días',
        description: 'Todas las funciones, sin tarjeta de crédito ni cobros automáticos.',
        subtitle: '30 DÍAS GRATIS',
        list: ['Todas las funciones incluidas', 'Disponible en macOS, Windows y Linux', 'Sin datos de pago'],
        btn: 'Iniciar prueba de 30 días',
        notice: 'Tu prueba comienza al iniciar sesión y abrir Slay con tu cuenta por primera vez.'
      },
      monthly: {
        title: 'Mensual',
        discountPrice: "",
        badge: "",
        period: 'mes',
        list: ['Facturación mensual', 'Cancela cuando quieras'],
      },
      sixMonths: {
        title: '6 meses',
        discountPrice: 'Equivale a 8,99 USD/mes',
        badge: 'Ahorra un 12 %',
        period: '6 meses',
        list: ['Facturación cada 6 meses']
      },
      yearly: {
        title: 'Anual',
        discountPrice: 'Equivale a 7,99 USD/mes',
        badge: 'Ahorra un 25 %',
        period: 'año',
        list: ['Facturación anual']
      }
    },
    steps: {
      title: 'Empieza en 4 pasos',
      list: [
        {
          title: 'Descargar Slay',
          description: 'Descarga Slay para macOS, Windows o Linux e inicia la instalación local.'
        },
        {
          title: 'Iniciar sesión',
          description: 'Crea una cuenta segura o inicia sesión para configurar tus espacios.'
        },
        {
          title: '30 días gratis',
          description: 'Explora todas las funciones del iniciador sin dar datos de pago.'
        },
        {
          title: 'Elegir plan',
          description: 'Elige un plan de pago solo cuando decidas continuar después de la prueba.'
        },
      ],
    },
    features: {
      title: 'Todas las funciones durante la prueba',
      note: 'TODO INCLUIDO',
      description: 'Todas las funciones de SLAY en cada plan',
      list: [
        {
          icon: 'folder',
          title: 'Proyectos',
          description: 'Organiza tus proyectos y ábrelos con tus herramientas habituales.'
        },
        {
          icon: 'workspaces',
          title: 'Iniciar espacio de trabajo',
          description: 'Inicia el entorno del proyecto, las aplicaciones y las herramientas a la vez.'
        },
        {
          icon: 'terminal',
          title: 'Alias de consola',
          description: 'Guarda los comandos frecuentes como alias cortos y reutilizables.'
        },
        {
          icon: 'key',
          title: 'Contraseñas',
          description: 'Organiza contraseñas, claves de API y datos confidenciales.'
        },
        {
          icon: 'cloud',
          title: 'Servidores',
          description: 'Conéctate a servidores y gestiona entornos y archivos remotos.'
        },
        {
          icon: 'database',
          title: 'Bases de datos',
          description: 'Ejecuta consultas SQL, explora tablas y edita registros individuales.'
        },
      ],
    },
    faq: {
      title: 'Preguntas frecuentes',
      description: 'Todo sobre la prueba, el pago y los primeros pasos.',
      note: 'PREGUNTAS Y RESPUESTAS',
      list: [
        {
          title: '¿Cuándo empieza mi prueba?',
          description: 'Tus 30 días gratis comienzan la primera vez que inicias sesión y abres SLAY.',
        },
        {
          title: '¿Necesito tarjeta de crédito?',
          description: 'No. Puedes iniciar la prueba de 30 días sin tarjeta ni datos de pago.',
        },
        {
          title: '¿Me cobrarán automáticamente?',
          description: 'Durante la prueba no. Solo se te cobrará cuando elijas y compres una suscripción.',
        },
        {
          title: '¿Qué pasa después de 30 días?',
          description: 'La prueba termina, pero tu cuenta sigue disponible. Elige un plan para seguir usando SLAY.',
        },
      ],
    },
    cta: {
      title: 'Prueba todas las funciones de Slay gratis durante 30 días',
      subtitle: 'Sin tarjeta de crédito ni cobros automáticos.',
      btn: 'Iniciar prueba de 30 días',
    },
  },
  subscription: {
    title: 'Suscripción',
    subtitle: 'Gestiona tu suscripción y facturación',
    trial: {
      title: 'Acceso de prueba',
      subtitle: 'Estás usando la prueba gratuita.',
      description: 'Disfruta de todas las funciones y actualizaciones de SLAY.',
      endDate: 'Finaliza el',
    },
    active: {
      title: 'Suscripción',
      description: 'Tienes acceso a todas las funciones y actualizaciones de SLAY.',
      startDate: 'Inicio',
      renewDate: 'Próxima renovación',
    },
    canceled: {
      title: 'Sin plan activo',
      subtitle: 'No tienes ninguna suscripción activa.',
      description: 'Elige un plan para recuperar todas las funciones y actualizaciones de SLAY.',
      endDate: 'Fin del acceso',
      status: 'Estado del acceso',
      isStatus: 'Limitado',
      statusDescription: 'Funciones prémium bloqueadas',
      trial: {
        subtitle: 'Tu prueba gratuita ha terminado.',
        description: 'Elige un plan para seguir usando SLAY.',
      },
      isBilling: {
        subtitle: 'Tu suscripción ya no está activa.',
        description: 'Renueva tu plan para recuperar el acceso completo.',
      },
    },
    history: {
      title: 'Historial de facturación',
      subTitle: 'Consulta tus transacciones y facturas anteriores.',
      table: {
        date: 'Fecha',
        invoice: 'Factura',
        amount: 'Importe',
        tax: 'Impuesto',
        status: 'Estado',
      }
    },
    cancel: {
      title: '¿Cancelar la suscripción?',
      description: 'Tu suscripción seguirá activa hasta el final del período de facturación actual. Después perderás el acceso si no la renuevas.'
    },
    thanks: {
      title: 'Gracias por tu compra',
      subtitle: 'Tu suscripción se ha activado.',
      welcome: '¡Te damos la bienvenida a SLAY!',
      description: 'Ya tienes acceso a todas las funciones de SLAY.',
      info: {
        title: 'Detalles de la suscripción',
        list: [
          {
            title: 'Plan',
          },
          {
            title: 'Próxima renovación',
          },
          {
            title: 'Importe pagado',
          },
          {
            title: 'Método de pago',
          },
        ]
      },
      receipt: 'Recibo enviado a {data}',
      transaction: 'ID de transacción: {data}',
      tax: 'Incluye {data} de impuestos'
    }
  },
  badges: {
    trial: 'Prueba gratuita',
    active: 'Activa',
    noActive: 'Sin plan activo',
  },
  text: {
    haveQuestion: '¿Tienes preguntas o necesitas ayuda? Aquí estamos',
    and: 'y',
    charged: 'Cobro {data}',
    monthly: 'mensual',
    semiannually: 'semestral',
    annually: 'anual',
    option: 'OPCIÓN'
  },
  consent: {
    title: 'Configuración de cookies',
    text: 'Usamos cookies necesarias para que el sitio funcione. Con tu consentimiento también usamos cookies analíticas para entender cómo se usa el sitio.',
    accept: 'Aceptar',
    decline: 'Rechazar',
    settings: 'Configurar',
    save: 'Guardar',
    necessary: 'Necesarias',
    necessaryHint: 'Inicio de sesión, idioma y esta elección. Siempre activas.',
    analytics: 'Analíticas',
    analyticsHint: 'Google Analytics y Microsoft Clarity nos ayudan a mejorar el sitio.',
    footerLink: 'Configuración de cookies',
  },
}
