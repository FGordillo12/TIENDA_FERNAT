# Azul Nocturno — tema Shopify

Tema inicial Online Store 2.0, hecho con Liquid, plantillas JSON, CSS y JavaScript sin librerías externas. La portada ahora sigue la referencia de compra: avatar a la izquierda, categorías con imagen/precio, paneles de compra centrados, fichas rápidas de producto con descripción, variantes y cantidad, barra fija de progreso y nieve animada. La nieve usa canvas nativo, sin dependencias adicionales. Cambia el logo, tu avatar e imágenes de fondo desde el editor de Shopify.

## Qué incluye

- Portada nevada configurable con tu foto/avatar, imagen opcional de fondo, colores y enlaces.
- Categorías vinculadas a colecciones del catálogo. Al elegir una categoría se abre un panel con sus productos, variantes, inventario disponible y selector de cantidad; se pueden añadir varios productos al carrito juntos.
- Si las categorías todavía no tienen colección asignada, la portada presenta automáticamente productos del catálogo general. El catálogo de la portada también carga productos de la colección especial “Todos”.
- Colección, búsqueda básica, ficha de producto con variantes y página de carrito conectadas al catálogo de Shopify.
- Productos en tarjetas con ventana de selección y adición al carrito sin abrir la ficha completa. La portada no muestra boletín ni enlace a catálogo completo.
- Diseño adaptable: en móvil conserva la composición de avatar grande a la izquierda y productos a la derecha; encabezado fijo y barra de niveles despejada.
- Encabezado flotante con logo, acceso al carrito mediante icono y contador que se actualiza al añadir productos.
- Carrito lateral derecho con fondo desenfocado, borde azul luminoso, edición de cantidades, quitar productos y cierre con la X, clic fuera o tecla Escape.
- Fondo de temporada optimizado en WebP y encuadrado para móvil/escritorio.
- Medidor animado de envío gratis desde $100.000 COP; se actualiza al agregar, quitar o cambiar cantidades. Pie de página adaptable con teléfono, políticas de privacidad/envío/reembolso de Shopify y acceso directo a WhatsApp. El carrito prepara el detalle del pedido (productos, variantes, cantidades y subtotal) para enviarlo al chat.
- Control de música conectado al archivo de Shopify Files `lo_logre_cancion.mp3`; se puede cambiar desde la configuración del Encabezado. El cliente reproduce o pausa la canción con el botón. La reproducción inicia tras pulsarlo, según las reglas del navegador.

El teléfono de atención se configura desde **Personalizar → Configuración del tema → Marca → Teléfono de WhatsApp** (predeterminado: 322 968 3625). El comprador puede escribir al negocio desde el pie o abrir el carrito y pulsar **Pedir por WhatsApp**; el mensaje queda prellenado para revisar y enviar. El pie mantiene enlaces de texto a WhatsApp, teléfono y política de privacidad, con diseño compacto para móvil.

Los productos se administran desde **Shopify → Productos**. Aparecen en el catálogo de la página principal en cuanto están publicados en la tienda online. Para que el selector de cantidades agrupe productos, asígnalos a una colección y elige esa colección en el bloque Categorías desde el editor del tema. Elige también una colección en Productos destacados si quieres filtrar esa cuadrícula.

## Instalar como ZIP

1. En Shopify abre **Tienda online → Temas → Añadir tema → Subir archivo ZIP**.
2. Sube `azul-nocturno-shopify.zip` y previsualízalo antes de publicarlo.
3. En **Personalizar**, coloca tu logo e imagen/avatar de portada, elige tus colecciones, colores y enlaces. Si tienes audio autorizado, súbelo en **Contenido → Archivos**, copia su URL y pégala en **Encabezado → Audio de fondo**.

## Conectar desde GitHub

1. Crea un repositorio en GitHub y sube el contenido de esta carpeta (incluyendo `layout`, `sections`, `templates`, `assets`, `config` y `snippets` en la raíz del repositorio).
2. En el administrador Shopify, añade un tema desde GitHub, autoriza la integración oficial y selecciona el repositorio y la rama.
3. Los cambios subidos a la rama se sincronizan con el tema conectado. Mantén una rama de trabajo y revisa la vista previa antes de publicar.

También puedes trabajar localmente con Shopify CLI: `shopify theme dev --store tu-tienda.myshopify.com` para previsualizar y `shopify theme package` para preparar un ZIP.

## Avatar, precios por volumen y apps

La barra de niveles se actualiza con el subtotal actual y permite cambiar sus cuatro metas en el editor. El avatar ilustrado es una imagen provisional de marca: sustitúyela por tu foto/avatar en el editor. Los niveles solo muestran el progreso; los precios unitarios escalonados exactos y las reglas mayoristas deben configurarse con descuentos automáticos de Shopify o una app compatible, porque el tema no cambia el importe final de forma independiente.

Dropi u otro proveedor de dropshipping se conecta mediante su app/integración compatible con tu tienda. El tema muestra el catálogo de Shopify; no sincroniza proveedores, inventario o pedidos por sí mismo. Instala y configura la app en Shopify y los productos sincronizados se administran/publican allí.

## Antes de lanzar

Agrega tus productos, fotos, colecciones, menú y políticas; configura pagos, envíos, impuestos, dominio y cualquier integración de dropshipping; verifica precios, inventario, pedidos de prueba y el checkout de tu plan. Para que Shopify cobre $0 de envío al alcanzar la meta, configura además una tarifa de envío gratis con mínimo de $100.000 COP en **Configuración → Envío y entrega** para cada zona donde ofrecerás esa promoción. El medidor del tema no cambia por sí solo las tarifas del checkout. El tema no incluye credenciales, pagos, inventario ni una cuenta de Shopify.





