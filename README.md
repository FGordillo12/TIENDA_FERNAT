# Azul Nocturno — tema Shopify

Tema inicial Online Store 2.0, hecho con Liquid, plantillas JSON, CSS y JavaScript sin librerías externas. El diseño toma como referencia el fondo oscuro, acentos azules, tarjetas de categorías y selector de cantidades de las imágenes compartidas. Cambia el logo, avatar e imágenes desde el editor de Shopify.

## Qué incluye

- Portada configurable con imagen propia, logo, colores y enlaces.
- Categorías vinculadas a colecciones del catálogo. Al elegir una categoría se abre un panel con sus productos, variantes, inventario disponible y selector de cantidad; se pueden añadir varios productos al carrito juntos.
- Colección, búsqueda básica, ficha de producto con variantes y página de carrito conectadas al catálogo de Shopify.
- Productos destacados, alta opcional a boletín y navegación de tienda.
- Diseño adaptable a móvil y escritorio.

Los productos se administran desde **Shopify → Productos**. Para que aparezcan en una categoría, asígnalos a la colección correspondiente y elige esa colección en el bloque Categorías desde el editor del tema. Elige también una colección en Productos destacados.

## Instalar como ZIP

1. En Shopify abre **Tienda online → Temas → Añadir tema → Subir archivo ZIP**.
2. Sube `azul-nocturno-shopify.zip` y previsualízalo antes de publicarlo.
3. En **Personalizar**, coloca tu logo e imagen/avatar de portada, elige tus colecciones, colores, enlaces y menú.

## Conectar desde GitHub

1. Crea un repositorio en GitHub y sube el contenido de esta carpeta (incluyendo `layout`, `sections`, `templates`, `assets`, `config` y `snippets` en la raíz del repositorio).
2. En el administrador Shopify, añade un tema desde GitHub, autoriza la integración oficial y selecciona el repositorio y la rama.
3. Los cambios subidos a la rama se sincronizan con el tema conectado. Mantén una rama de trabajo y revisa la vista previa antes de publicar.

También puedes trabajar localmente con Shopify CLI: `shopify theme dev --store tu-tienda.myshopify.com` para previsualizar y `shopify theme package` para preparar un ZIP.

## Avatar, precios por volumen y apps

La portada admite una foto tuya como imagen/avatar, y el logo se cambia desde el editor. El cambio de vestuario del avatar por niveles, los precios unitarios escalonados exactos y las reglas mayoristas necesitan una capa adicional de configuración: descuentos automáticos de Shopify o una app compatible, y para un avatar que cambie según el total del carrito, una sección a medida con tus ilustraciones/estados. El tema no inventa esos descuentos: el importe final debe provenir del carrito y checkout de Shopify.

Dropi u otro proveedor de dropshipping se conecta mediante su app/integración compatible con tu tienda. El tema muestra el catálogo de Shopify; no sincroniza proveedores, inventario o pedidos por sí mismo. Instala y configura la app en Shopify y los productos sincronizados se administran/publican allí.

## Antes de lanzar

Agrega tus productos, fotos, colecciones, menú y políticas; configura pagos, envíos, impuestos, dominio y cualquier integración de dropshipping; verifica precios, inventario, pedidos de prueba y el checkout de tu plan. El tema no incluye credenciales, pagos, inventario ni una cuenta de Shopify.
