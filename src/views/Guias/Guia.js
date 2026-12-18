import React, { useEffect, useState } from "react";
import axios from "axios";
import { farmageo_api, image_path_server } from "../../config";
import { guiaPorSlug } from "./guias.config";

/**
 * Página pública (sin login, fuera del DefaultLayout) que muestra, a pantalla
 * completa, la última guía HTML subida desde Banners Ecommerce para el slug.
 * Rutas: #/guia/:slug y #/guia-bonos (slug "bonos").
 * El slug llega por prop o por la ruta (match.params.slug).
 */
const Guia = ({ slug: slugProp, match }) => {
  const slug = slugProp || match?.params?.slug;
  const guiaConfig = guiaPorSlug(slug);

  const [estado, setEstado] = useState("cargando"); // cargando | ok | error
  const [src, setSrc] = useState(null);

  useEffect(() => {
    // Slug desconocido: no hay nada que consultar.
    if (!guiaConfig) {
      setEstado("error");
      return undefined;
    }

    setEstado("cargando");
    setSrc(null);

    const tituloAnterior = document.title;
    document.title = guiaConfig.tituloPagina;
    let cancelado = false;

    // Sin scroll ni margen propios en html/body mientras la página está montada:
    // el único scroll es el de la guía dentro del iframe. Se restauran los
    // valores inline previos al desmontar.
    const html = document.documentElement;
    const body = document.body;
    const previo = {
      htmlOverflow: html.style.overflow,
      htmlMargin: html.style.margin,
      bodyOverflow: body.style.overflow,
      bodyMargin: body.style.margin,
    };
    html.style.overflow = "hidden";
    html.style.margin = "0";
    body.style.overflow = "hidden";
    body.style.margin = "0";

    // Instancia propia de axios: no hereda los interceptores globales de App.js
    // (que mandan el token y, ante ciertos errores, redirigen al login).
    const api = axios.create({
      headers: {
        "x-frontend-origin": "farmageo_admin",
        "x-connection": "farmageo",
      },
    });

    api
      .get(farmageo_api + "/publicidades")
      .then((res) => {
        if (cancelado) return;
        const filas = Array.isArray(res.data) ? res.data : [];
        // La API devuelve las más nuevas primero: find() toma la última subida.
        const guia = filas.find(
          (p) =>
            p.tipo === guiaConfig.tipo &&
            (p.habilitado === true || p.habilitado === "s") &&
            p.imagen
        );
        if (guia) {
          setSrc(image_path_server + guia.imagen);
          setEstado("ok");
        } else {
          setEstado("error");
        }
      })
      .catch(() => {
        if (!cancelado) setEstado("error");
      });

    return () => {
      cancelado = true;
      document.title = tituloAnterior;
      html.style.overflow = previo.htmlOverflow;
      html.style.margin = previo.htmlMargin;
      body.style.overflow = previo.bodyOverflow;
      body.style.margin = previo.bodyMargin;
    };
  }, [guiaConfig]);

  if (estado === "cargando") {
    return <div style={{ padding: 30, textAlign: "center" }}>Cargando guía…</div>;
  }

  if (estado === "error" || !guiaConfig) {
    return (
      <div style={{ padding: 30, textAlign: "center" }}>
        La guía no está disponible en este momento
      </div>
    );
  }

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        margin: 0,
        padding: 0,
      }}
    >
      <iframe
        title={guiaConfig.tituloPagina}
        src={src}
        style={{
          display: "block",
          width: "100%",
          height: "100%",
          border: 0,
        }}
      />
    </div>
  );
};

export default Guia;
