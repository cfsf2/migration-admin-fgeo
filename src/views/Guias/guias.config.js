/**
 * Guías HTML (autocontenidas) que se suben desde Banners Ecommerce y se muestran
 * en la página pública #/guia/<slug>.
 *
 * Para sumar una guía nueva:
 *   1) SQL: un registro en tbl_publicidad_tipo (nombre = tipo, debe cumplir
 *      /^guia_[a-z0-9_]+$/) y una fila en tbl_publicidad de ese tipo.
 *   2) Una entrada en esta lista.
 *
 * Campos:
 *  - tipo:         nombre en tbl_publicidad_tipo.
 *  - slug:         parte final de la URL pública (#/guia/<slug>).
 *  - tituloBoton:  texto del botón del dashboard.
 *  - tabAdmin:     texto de la pestaña en Banners Ecommerce.
 *  - tituloPagina: document.title de la página pública.
 *  - icono:        ícono del botón del dashboard.
 *  - order:        posición en el dashboard (TRANSFERS = 10).
 */
export const guias = [
  {
    tipo: "guia_bonos",
    slug: "bonos",
    tituloBoton: "GUÍA BONOS Y PROGRAMAS DE DESCUENTOS",
    tabAdmin: "Guía de Bonos",
    tituloPagina: "Guía de Bonos y Programas de Descuento",
    icono: require("../../assets/images/icons/6.png"),
    order: 20,
  },
  {
    tipo: "guia_protocolos",
    slug: "protocolos",
    tituloBoton: "PROTOCOLOS DE ATENCIÓN FARMACÉUTICA",
    tabAdmin: "Protocolos de Atención",
    tituloPagina: "Protocolos de Atención Farmacéutica",
    icono: require("../../assets/images/icons/3.png"),
    order: 25,
  },
];

export const guiaPorSlug = (slug) => guias.find((g) => g.slug === slug);

export const guiaPorTipo = (tipo) => guias.find((g) => g.tipo === tipo);

export const esTipoGuia = (tipo) => !!guiaPorTipo(tipo);
