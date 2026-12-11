/* Turncore y Streetcrown en español (traducción; prevalece la versión francesa). */
const SUP = 'https://deepfortgames.com/support/';
const G = 'https://support.google.com/googleplay/answer/2479637', A = 'https://reportaproblem.apple.com';
export default {
  tcPrivacy: {
    title: 'Política de privacidad de Turncore', updated: 'Última actualización: 11 de diciembre de 2026',
    s: [
      ['¿Quiénes somos?', [`Turncore es un juego publicado por Deepfort Games ({{SOCIETE}}). Responsable del tratamiento: Deepfort Games. Para cualquier pregunta: ${SUP} o {{EMAIL}}.`]],
      ['Lo esencial', [
        '• Sin cuenta ni registro. Deepfort Games no tiene servidor para el juego y no recibe ningún dato personal, salvo si nos escribes.',
        '• Tu progreso y tus ajustes se quedan en tu dispositivo.',
        '• El juego no muestra anuncios y no usa ninguna herramienta de estadísticas ni de seguimiento.',
        '• Las compras pasan por la App Store o Google Play: nunca vemos tus datos de pago.']],
      ['Datos guardados en tu dispositivo', [
        'El juego guarda en tu dispositivo: tu nivel de jugador, tus engranajes y gemas, tus récords, lo que has desbloqueado (Taller, Cuaderno, insignias, Pase), tu partida en curso, tus ajustes (idioma, sonido, música, ahorro de batería) y la lista de compras ya entregadas. Estos datos no se nos envían.',
        'Se borran si desinstalas el juego o borras sus datos; también puedes reiniciarlo todo en Ajustes › Cuenta › Borrar el progreso. Si la copia de seguridad de tu dispositivo (iCloud o copia de Android) está activada, estos datos pueden incluirse en ella; esa copia la gestiona Apple o Google, no nosotros.']],
      ['Publicidad y estadísticas', [
        'Hoy, Turncore no muestra anuncios, no contiene ninguna herramienta de medición de audiencia y no usa el identificador publicitario de tu dispositivo.',
        'Si algún día añadimos publicidad o estadísticas, esta política se actualizará antes, se indicará el nombre del proveedor y el juego te pedirá tu consentimiento cuando la ley lo exija.']],
      ['Compras en el juego', [
        'Las gemas, «Sin anuncios», el Pack de inicio y el Pase dorado se pagan con el sistema de compras integradas de la App Store (Apple) o de Google Play (Google), según sus propias políticas de privacidad. Deepfort Games no recibe ni tu nombre, ni tu correo, ni tus datos de pago. El juego solo recibe, en tu dispositivo, lo necesario para darte el contenido comprado (identificadores del producto y del pedido). «Restaurar compras» consulta la App Store o Google Play. Para un reembolso, acude a la tienda donde pagaste.']],
      ['Si nos escribes', [
        `Si nos contactas (formulario «Ayuda y contacto» de ${SUP} o correo), recibimos tu dirección de correo, tu mensaje y, si vienes del juego, el nombre del juego, su versión y tu tipo de dispositivo (iPhone, iPad o Android). El formulario se envía mediante el servicio Web3Forms (https://web3forms.com), que nos reenvía el mensaje por correo. Usamos esta información solo para responderte (base: nuestro interés legítimo en atender tu solicitud) y la conservamos como máximo 3 años después de nuestro último intercambio.`]],
      ['Lo que no hacemos', [
        '• Sin cuenta, sin mensajería entre jugadores, sin localización.',
        '• Ningún acceso a tus contactos, fotos, archivos, micrófono o cámara.',
        '• Ninguna venta ni alquiler de datos.']],
      ['Edad', ['Turncore está dirigido a jugadores de 13 años o más; no está pensado para niños menores de 13 años. Los menores deben pedir permiso a un padre o madre antes de cualquier compra.']],
      ['Bases legales, conservación y transferencias', ['Los datos guardados en tu dispositivo son necesarios para que el juego funcione (guardar tu progreso) y se quedan allí mientras el juego esté instalado o hasta que los borres. La entrega y la restauración de las compras son necesarias para darte lo que has comprado. Apple, Google y Web3Forms pueden tratar datos fuera de la Unión Europea, según sus propias normas y con las garantías previstas por el derecho europeo.']],
      ['Tus derechos', [`Puedes pedir el acceso a tus datos, su rectificación, su supresión u oponerte a su uso. Como Deepfort Games no guarda ningún dato de juego sobre ti, lo más sencillo es usar Ajustes › Cuenta › Borrar el progreso en el juego. También puedes escribirnos a través de ${SUP} o a {{EMAIL}} y, en Francia, acudir a la CNIL (https://www.cnil.fr).`]],
      ['Cambios', ['Si esta política cambia, se actualiza la fecha al principio de la página; cualquier cambio importante se anuncia en el juego.']],
    ],
  },
  tcFaq: { faq: 'Preguntas frecuentes', q: [
    ['¿Cuándo sale Turncore?', ['El juego está en desarrollo. La fecha de salida se anunciará en esta página y en la página del juego: https://deepfortgames.com/turncore/']],
    ['¿En qué dispositivos se podrá jugar?', ['Turncore saldrá en iPhone y iPad (App Store) y en Android (Google Play). Se juega en modo horizontal.']],
    ['He pagado pero no he recibido mi compra', [
      '1. Comprueba tu conexión a Internet, cierra el juego por completo y vuelve a abrirlo.',
      '2. Ve a Ajustes › Cuenta › Restaurar compras.',
      '3. Comprueba que has iniciado sesión con la misma cuenta de Google o Apple que al comprar.',
      '4. Si nada cambia, escríbenos con el formulario de abajo indicando el número de pedido del recibo recibido por correo (Google Play: empieza por GPA.; o el número de pedido de Apple).',
      `Los pagos y reembolsos los gestionan Google y Apple, no nosotros. Google Play: ${G} · App Store: ${A}`]],
    ['¿Cómo restauro mis compras?', [
      'Ve a Ajustes › Cuenta › Restaurar compras (el botón también está abajo en la Tienda), con la sesión iniciada en la cuenta de Google o Apple usada para la compra. «Sin anuncios» y el Pack de inicio vuelven gratis, en el mismo dispositivo o en uno nuevo.',
      'Las gemas y el Pase dorado se usan en el momento de la compra: no se pueden restaurar.',
      'Una compra hecha en Android no se restaura en iPhone o iPad, y viceversa: cada tienda guarda sus propias compras.']],
    ['He perdido mi progreso', [
      'Turncore no tiene cuenta: tu partida se guarda solo en tu dispositivo. No tenemos ninguna copia y no podemos recuperarla.',
      'Se borra si desinstalas el juego, borras sus datos o usas Ajustes › Cuenta › Borrar el progreso.',
      'Para conservarla al cambiar de dispositivo, activa la copia de seguridad (copia de Google en Android, iCloud en iPhone y iPad) y restáurala en el nuevo: según el dispositivo, los datos del juego te siguen.',
      'Tus compras «Sin anuncios» y Pack de inicio siempre se pueden restaurar (ver la pregunta anterior).']],
    ['¿Qué datos usa el juego?', ['Ningún dato sale de tu dispositivo: sin cuenta, sin anuncios, sin estadísticas. Todo se explica en la política de privacidad: https://deepfortgames.com/turncore/confidentialite/']],
    ['Me gustaría probar el juego antes de su salida', ['Escríbenos con el formulario de abajo indicando tu dispositivo (iPhone, iPad o Android). Te contactaremos cuando haya una versión de prueba lista.']],
  ] },
  scPrivacy: {
    title: 'Política de privacidad de Streetcrown', updated: 'Última actualización: 11 de diciembre de 2026',
    s: [
      ['¿Quiénes somos?', [`Streetcrown es un juego publicado por Deepfort Games ({{SOCIETE}}). Responsable del tratamiento: Deepfort Games. Para cualquier pregunta: ${SUP} o {{EMAIL}}.`]],
      ['Lo esencial', [
        '• Sin cuenta ni registro. Deepfort Games no tiene servidor para el juego y no recibe ningún dato personal, salvo si nos escribes.',
        '• Tu progreso, tu perfil y tus ajustes se quedan en tu teléfono.',
        '• El juego no muestra anuncios, no usa ninguna herramienta de estadísticas o seguimiento y no contacta con ningún servidor de terceros: imágenes, vídeos, textos y fuentes están incluidos en la aplicación.',
        '• Las posibles compras pasan por la App Store o Google Play: nunca vemos tus datos de pago.']],
      ['Datos guardados en tu teléfono', [
        'El juego guarda en tu dispositivo: tu perfil de jugador (el apodo que elijas, personaje inicial, tiempo de juego), el historial de tus vidas (orientación, personaje, puntuación, fortuna alcanzada, fecha), tus logros, tu partida en curso y tus ajustes (música, efectos, vibraciones, notificaciones, idioma, opciones de privacidad). Estos datos no se nos envían.',
        'Puedes descargarlos o borrarlos en cualquier momento en Opciones › Mis datos. También se borran si desinstalas el juego o borras sus datos. Si la copia de seguridad de tu teléfono (iCloud o copia de Android) está activada, estos datos pueden incluirse en ella; esa copia la gestiona Apple o Google, no nosotros. El apodo se queda en tu teléfono: evita poner tu nombre real.']],
      ['Publicidad y estadísticas', [
        'Hoy, Streetcrown no muestra anuncios, no contiene ninguna herramienta de medición de audiencia y no usa el identificador publicitario de tu teléfono. Los interruptores «Estadísticas» y «Publicidad» de Opciones › Consentimientos están desactivados por defecto y no envían nada.',
        'Si algún día añadimos publicidad o estadísticas, esta política se actualizará antes, se indicará el nombre del proveedor y el juego te pedirá tu consentimiento antes de cualquier recogida.']],
      ['Compras en el juego', ['Si el juego ofrece contenidos de pago, se pagan con el sistema de compras integradas de la App Store (Apple) o de Google Play (Google), según sus propias políticas de privacidad. Deepfort Games no recibe ni tu nombre, ni tu correo, ni tus datos de pago. El juego solo recibe, en tu teléfono, lo necesario para darte el contenido comprado (identificadores del producto y del pedido). «Restaurar mis compras» consulta la App Store o Google Play. Para un reembolso, acude a la tienda donde pagaste.']],
      ['Si nos escribes', [`Si nos contactas (formulario «Ayuda y contacto» de ${SUP} o correo), recibimos tu dirección de correo, tu mensaje y, si vienes del juego, el nombre del juego, su versión y tu tipo de teléfono (iPhone o Android). El formulario se envía mediante el servicio Web3Forms (https://web3forms.com), que nos reenvía el mensaje por correo. Usamos esta información solo para responderte (base: nuestro interés legítimo en atender tu solicitud) y la conservamos como máximo 3 años después de nuestro último intercambio.`]],
      ['Lo que no hacemos', [
        '• Sin cuenta, sin mensajería entre jugadores, sin localización.',
        '• Ningún acceso a tus contactos, fotos, archivos, micrófono o cámara.',
        '• Ninguna venta ni alquiler de datos.']],
      ['Edad', ['Streetcrown trata temas adultos (pobreza, dinero, violencia leve). Está dirigido a adolescentes y adultos y no está pensado para niños menores de 13 años. Los menores deben pedir permiso a un padre o madre antes de cualquier compra.']],
      ['Bases legales, conservación y transferencias', ['Los datos guardados en tu teléfono son necesarios para que el juego funcione (guardar tu progreso) y se quedan allí mientras el juego esté instalado o hasta que los borres. La entrega y la restauración de las compras son necesarias para darte lo que has comprado. Apple, Google y Web3Forms pueden tratar datos fuera de la Unión Europea, según sus propias normas y con las garantías previstas por el derecho europeo.']],
      ['Tus derechos', [`Puedes pedir el acceso a tus datos, su rectificación, su supresión u oponerte a su uso. Como Deepfort Games no guarda ningún dato de juego sobre ti, lo más sencillo es usar Opciones › Mis datos en el juego. También puedes escribirnos a través de ${SUP} o a {{EMAIL}} y, en Francia, acudir a la CNIL (https://www.cnil.fr).`]],
      ['Cambios', ['Si esta política cambia, se actualiza la fecha al principio de la página; cualquier cambio importante se anuncia en el juego.']],
    ],
  },
  scFaq: { faq: 'Preguntas frecuentes', q: [
    ['¿Cuándo sale Streetcrown?', ['El juego está en desarrollo. La fecha de salida se anunciará en esta página y en la página del juego: https://deepfortgames.com/streetcrown/']],
    ['¿En qué teléfonos se podrá jugar?', ['Streetcrown saldrá en iPhone (App Store) y en Android (Google Play). Se juega en vertical, con una mano.']],
    ['¿De qué trata el juego?', ['Encarnas a una persona arruinada que duerme en la calle y empieza de cero. Cada escena termina con una elección: tus decisiones cambian tu dinero, tu salud, tu reputación y el resto de tu historia.']],
    ['He pagado pero no he recibido mi compra', [
      '1. Comprueba tu conexión a Internet, cierra el juego por completo y vuelve a abrirlo.',
      '2. Ve a Opciones › Restaurar mis compras.',
      '3. Comprueba que has iniciado sesión con la misma cuenta de Google o Apple que al comprar.',
      '4. Si nada cambia, escríbenos con el formulario de abajo indicando el número de pedido del recibo recibido por correo (Google Play: empieza por GPA.; o el número de pedido de Apple).',
      `La tienda del juego todavía no está abierta. Cuando lo esté, los pagos y reembolsos los gestionarán Google y Apple, no nosotros. Google Play: ${G} · App Store: ${A}`]],
    ['¿Cómo restauro mis compras?', [
      'Ve a Opciones › Restaurar mis compras, con la sesión iniciada en la cuenta de Google o Apple usada para la compra. Los contenidos comprados de forma definitiva vuelven gratis, en el mismo teléfono o en uno nuevo.',
      'Una compra hecha en Android no se restaura en iPhone, y viceversa: cada tienda guarda sus propias compras.']],
    ['He perdido mi progreso', [
      'Streetcrown no tiene cuenta: tu partida se guarda solo en tu teléfono. No tenemos ninguna copia y no podemos recuperarla.',
      'Se borra si desinstalas el juego, borras sus datos o usas Opciones › Mis datos › Borrar mis datos y mi progreso.',
      'Para conservarla al cambiar de teléfono, activa la copia de seguridad (copia de Google en Android, iCloud en iPhone) y restáurala en el nuevo. Opciones › Mis datos › Descargar mis datos también te da una copia.']],
    ['¿Cómo cambio mis opciones sobre los datos?', ['En Opciones › Gestionar mis consentimientos. El juego no muestra anuncios y no envía estadísticas: todo se explica en la política de privacidad: https://deepfortgames.com/streetcrown/confidentialite/']],
    ['Me gustaría probar el juego antes de su salida', ['Escríbenos con el formulario de abajo indicando tu teléfono (iPhone o Android). Te contactaremos cuando haya una versión de prueba lista.']],
  ] },
};
