export default {
  faq: {
    aiBadge: 'Soporte con IA',
    title: 'Pregúntale a Slay',
    subtitle: 'Nuestro asistente de IA conoce todas las funciones de Slay y te responde al instante. ¿Prefieres leer? Consulta los temas a continuación.',
    browseByTopic: 'O busca por tema',
    searchPlaceholder: 'Buscar preguntas…',
    noResults: 'No hay preguntas que coincidan con «{query}».',
    ctaEyebrow: '¿Necesitas ayuda?',
    ctaTitle: '¿Tienes más preguntas?',
    ctaSubtitle: 'Pregunta a nuestro asistente de IA o escríbenos y te ayudaremos con la configuración.',
    askAi: 'Preguntar al asistente de IA',
    categories: [
      {
        label: 'Gestor de proyectos',
        items: [
          { q: '¿Para qué sirve el gestor de proyectos?', a: 'Abre el proyecto en el programa adecuado con un clic, sin buscar entre carpetas ni usar el cuadro «Abrir carpeta» del IDE.' },
          { q: '¿Cómo agrego un proyecto?', a: 'Arrastra la carpeta del proyecto y un acceso directo al programa a Slay. ¡Listo!' },
          { q: '¿Tengo que asignar un IDE a cada proyecto?', a: 'No, asignar un programa predeterminado es opcional.' },
          { q: '¿Puedo fijar un proyecto que uso con frecuencia?', a: 'Sí. Márcalo como favorito para que aparezca al principio de la lista.' },
          { q: '¿Puedo buscar mis proyectos?', a: 'Sí, filtra la lista por nombre de proyecto.' },
        ],
      },
      {
        label: 'Inicio de aplicaciones',
        items: [
          { q: '¿Para qué sirve el iniciador de aplicaciones?', a: 'Reúne los programas que usas a diario para no tener que buscar cada acceso directo.' },
          { q: '¿Cómo agrego un programa?', a: 'Arrastra el acceso directo al área indicada.' },
          { q: '¿Puedo iniciar varios programas a la vez?', a: 'Sí. Selecciona los programas que necesitas e inícialos con un clic.' },
        ],
      },
      {
        label: 'Alias de consola',
        items: [
          { q: '¿Para qué sirven los alias?', a: 'Guarda comandos largos, como los de conexión SSH o compilación, con un nombre corto para no tener que escribirlos cada día.' },
          { q: '¿Dónde funcionan los alias?', a: 'La integración con la CLI permite usarlos en cualquier terminal de tu equipo, incluso fuera de Slay.' },
          { q: '¿Qué comandos ofrece la CLI?', a: 'slay run <alias> — ejecutar un alias guardado.\nslay alias list — elegir un alias en una lista interactiva.\nslay project list [ide] — seleccionar y abrir un proyecto.\nslay project run <project> [ide] — abrir directamente un proyecto concreto.\nslay profile — mostrar el perfil activo.\nslay profile list — elegir un perfil de la lista.\nslay profile use <name> — cambiar de perfil por nombre.\nslay version — mostrar la versión instalada de la CLI.\nslay help — mostrar la ayuda de los comandos.' },
        ],
      },
      {
        label: 'Gestor de contraseñas',
        items: [
          { q: '¿Para qué sirve?', a: 'Organiza tus credenciales de desarrollo en carpetas dentro de una bóveda para no tener que buscarlas en tus chats.' },
          { q: '¿Cómo se cifra la bóveda?', a: 'Slay usa Argon2id para derivar la clave y XChaCha20-Poly1305 para cifrar los datos. Todo se realiza en tu dispositivo.' },
          { q: '¿Qué pasa si olvido mi contraseña maestra?', a: 'Al crearla recibes un código de recuperación de un solo uso. Sin él no podrás recuperar los datos cifrados.' },
        ],
      },
      {
        label: 'SSH / SFTP',
        items: [
          { q: '¿Cómo detecta Slay la suplantación de un servidor?', a: 'Slay guarda la huella de la clave del servidor en la primera conexión y te avisa si cambia más adelante.' },
          { q: '¿Puedo transferir archivos entre dos de mis servidores?', a: 'Sí. Arrastra y suelta los archivos para transferirlos directamente entre servidores sin pasar por tu equipo.' },
          { q: '¿Hay una terminal integrada?', a: 'Sí, se abre directamente en la conexión SSH sin necesidad de otra aplicación.' },
          { q: '¿Se pueden redirigir puertos?', a: 'Sí, puedes configurarlo en la propia conexión SSH.' },
        ],
      },
      {
        label: 'Perfiles',
        items: [
          { q: '¿Qué es un perfil?', a: 'Un entorno independiente con sus proyectos, servidores, contraseñas, alias y programas. Así puedes separar tu trabajo, tus proyectos personales y los de cada cliente.' },
        ],
      },
      {
        label: 'Suscripción y facturación',
        items: [
          { q: '¿Hay una prueba gratuita?', a: 'Sí, durante un mes a partir del registro.' },
          { q: '¿Cómo cancelo mi suscripción?', a: 'Desde tu cuenta en el sitio web, en cualquier momento. Conservarás el acceso hasta el final del período pagado.' },
          { q: '¿Puedo solicitar un reembolso?', a: 'Sí, en los 14 días siguientes al primer pago. Paddle tramita el reembolso solo de la compra inicial. Se excluyen las renovaciones y el tiempo sin usar.' },
          { q: '¿Quién procesa los pagos?', a: 'Paddle gestiona la facturación y los impuestos, incluido el IVA. Los cargos pueden aparecer a nombre de Paddle.' },
        ],
      },
      {
        label: 'Seguridad y privacidad',
        items: [
          { q: '¿Puede Slay ver mis contraseñas o claves privadas?', a: 'No. Los datos se cifran y descifran en tu dispositivo. Las claves SSH privadas nunca se suben. Solo se guarda la ruta local del archivo.' },
          { q: '¿Venden mis datos?', a: 'No. Solo compartimos datos con los servicios necesarios para que Slay funcione, como Paddle para los pagos, Google si lo usas para iniciar sesión y los proveedores de infraestructura.' },
          { q: '¿Rastrean mi dirección IP o mi dispositivo?', a: 'No de forma intencional.' },
        ],
      },
      {
        label: 'General',
        items: [
          { q: '¿Qué plataformas son compatibles?', a: 'macOS (Intel y Apple Silicon), Windows y Linux.' },
          { q: '¿Necesito conexión a internet?', a: 'Sí, Slay no ofrece un modo totalmente sin conexión.' },
          { q: '¿Cómo funcionan las actualizaciones?', a: 'Se instalan automáticamente al iniciar la aplicación o de forma manual con el botón «Update» de tu perfil.' },
        ],
      },
    ],
  },
}
