# WizardCN — propuesta de dirección

Una librería de componentes instalables, inspirada en la magia física de las películas de Harry Potter. La idea no es añadir runas a un botón: es que el papel, la tinta y la cera respondan como si fueran objetos reales.

## Referente principal del sistema

La [web oficial de Hogwarts Legacy](https://www.hogwartslegacy.com/es-es) guía la base visual: fondo de piedra azul, marcos lineales de latón con remates en piezas destacadas, títulos serifa y luz fría reservada para el foco. La atmósfera tiene cabida en la web y las demos; Input y los controles de uso diario conservan límites simples y texto nativo. Midnight es la base; Parchment queda para papel, documentos o una superficie clara puntual. Sealed Letter y las OG aprobadas conservan sus recursos originales. El ritmo de la portada toma como referencia [beUI](https://beui.dev/): propuesta e instalación arriba, pieza destacada, catálogo filtrable y preguntas al cierre. Ni su apariencia ni su código se trasladan a WizardCN.

## Dirección visual y sonora

### Composición de producto y portada

Para plantillas nuevas, empezar por una tarea completa y sus estados, no por una lista de componentes. En el Scriptorium, el recorrido es redactar → recibir → leer → archivar → recuperar. La [demo Mail de shadcn/ui](https://v3.shadcn.com/examples/mail) sirve de referencia funcional: navegación persistente, cola buscable y lector contiguo. La implementación usa las piezas de WizardCN. El gráfico no compite con el correo: tiene su propia vista y cuenta los mismos informes que el registro.

La portada adopta el ritmo de una edición impresa en lugar del anterior catálogo largo: una apertura a doble página (texto y objeto manipulable), un índice sobre papel y la instalación bajo demanda. La tabla de contenidos lleva a destinos reales; las variantes y las fichas técnicas viven en la biblioteca. Reservar la textura de mayor contraste para el objeto o la encuadernación, nunca para filas de lectura intensiva.

- **Entorno:** una biblioteca antigua de noche. Piedra fría y sombras tinta; luz cálida solo donde ocurre algo. El latón y la cera envejecen, el papel tiene fibra y el texto sigue siendo legible.
- **Movimiento:** cada efecto tiene causa y consecuencia. El sello cede antes de que se abra el sobre; la tinta se extiende por la fibra antes de asentarse. Nada de partículas permanentes en toda la interfaz.
- **Sonido:** foley original, breve y sincronizado. Cera que cruje, papel que roza, vidrio que vibra. Sonido desactivado de inicio, activable con un control explícito; ninguna información depende de oírlo.
- **Identidad:** marca y materiales propios. Las películas son referencia de atmósfera y dirección de arte, no una fuente de logotipos, fotogramas ni música.

## Primer corte: Sealed Letter

Una notificación o invitación que llega cerrada con un sello de cera. Al activar «Abrir carta», suena el crujido, se levanta la solapa y aparece el mensaje. La demo muestra tanto el efecto como su uso real: abrir una invitación y actuar sobre ella.

La misma demo debe enseñar el resultado, la instalación y el código. La carta debe abrirse con teclado y tacto, revelar lo mismo en silencio y tener una transición reducida. Nada de esperar a que termine una animación para poder leer o continuar.

## Qué heredar de TheGridCN

El patrón de distribución: componentes copiables, código visible y registro compatible con shadcn. No heredar el catálogo entero ni diseñar cuatro temas antes de que el primero tenga carácter.

### Efectos instalables, no dependencias del componente

La base se instala sola: DOM semántico, CSS y SVG, sin importar el motor de HTML-in-Canvas. Los efectos que deforman contenido HTML serán entradas opcionales del registro. La aplicación instala el efecto elegido y lo compone explícitamente con la pieza. No habrá un proveedor obligatorio ni un atributo que arrastre todos los efectos al bundle.

El primer mapa usa SVG para la tinta y enlaces HTML para navegar, sin pliegue de página.

### Criterio de arte para la próxima iteración

La piedra es el entorno, no el acabado de todos los objetos. En el archivo, la ficha de papel se distingue de la mesa oscura y el metal se reserva para piezas que se manipulan. Concentrar el desgaste en el canto, dejar el centro limpio para leer. Usar la serifa grabada en títulos y cartelas, no en todas las instrucciones. Reservar la luz fría para un gesto localizado, nunca una animación ambiental permanente.

Cada ficha de efecto mostrará el mismo contenido con y sin efecto, el código de composición y los dos comandos de instalación por separado. Aceptación: el control base funciona sin instalar el efecto; el estado cambia inmediatamente con el efecto presente; teclado, tacto y movimiento reducido conservan el mismo destino.

## Piezas siguientes, si la primera fija el listón

| Pieza | Uso | Momento de magia |
| --- | --- | --- |
| Ink Map | Navegación o historial | Los recorridos aparecen como tinta que se propaga por el papel. |
| Potion Meter | Progreso y umbrales | El nivel y el menisco reaccionan al valor, con una lectura textual equivalente. |

Referencia técnica: [HTML-in-Canvas en Chrome 157](https://developer.chrome.com/blog/html-in-canvas).

## Lanzamiento: alcance propuesto

HBO anunció el estreno para el [25 de diciembre de 2026](https://press.wbd.com/us/media-release/whats-new-hbo-max-december-2?language_content_entity=en). Objetivo interno propuesto: publicar antes del 18 de diciembre, dejando una semana de margen.

- **Base instalable:** botones e inputs con estados, tarjetas, alertas, diálogo y tabs. Diseñarlos en un flujo real (p. ej. invitación, onboarding y configuración) antes de ampliar inventario.
- **Pieza insignia:** Sealed Letter para una invitación, con apertura separada de la aceptación. Si hay margen, añadir una segunda pieza o efecto con una función concreta: luz de hechizo para revelar contenido oculto, o estela espectral para un hito de onboarding. No usar efectos como único indicador de foco, éxito o error.
- **Paletas y materiales:** explorar colores inspirados en las casas como variaciones de tokens; madera, piedra y plantas como superficies o detalles opcionales. Ningún tema cambia la semántica o la interacción.
- **Salida:** registro y ejemplos probados desde un proyecto limpio, documentación y dos piezas promocionales: OG estática y animada. Usar la apertura del sello como motivo, una vez afinada. Mantener marca y assets propios.

## Prototipo

Abrir `prototype/index.html` en el navegador. Es una demo autónoma en HTML/SVG/CSS con foley sintetizado mediante Web Audio; no escribe datos ni envía invitaciones. Se conserva como referencia de arte para las OG. La web usa el componente React instalable en `registry/default/sealed-letter/`.
