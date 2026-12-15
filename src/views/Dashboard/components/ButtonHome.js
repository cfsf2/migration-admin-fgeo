import React from "react";
import { useHistory } from "react-router-dom";

const ButtonHome = (props) => {
  const history = useHistory();

  const pushHandler = () => {
    if (props.to) {
      if (props.target) {
        // Base = URL actual sin el hash: funciona en localhost, develop y producción
        // (también si la app no está en la raíz del dominio; homepage "." en package.json).
        const base = window.location.href.split("#")[0];
        return window.open(base + "#/" + props.to, props.target);
      }
      history.push(props.to);
    }
  };
  // El subtítulo `<br />` (usado como "sin subtítulo") no se renderiza, para que
  // el título quede centrado verticalmente.
  const subtitulo = props.subtitulo;
  const tieneSubtitulo =
    subtitulo !== undefined &&
    subtitulo !== null &&
    subtitulo !== "" &&
    !(React.isValidElement(subtitulo) && subtitulo.type === "br");

  // Contenedor flex: ícono en caja fija + columna de texto que puede ocupar
  // varias líneas (el botón crece en alto en lugar de recortar el texto).
  return (
    <div>
      <a
        onClick={pushHandler}
        className="btn"
        href={props.href}
        target={props.target}
        rel={props.target === "_blank" ? "noopener noreferrer" : undefined}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          width: "100%",
          padding: "2px 12px",
          textAlign: "left",
          whiteSpace: "normal", // anula un posible nowrap de .btn
          color: "rgb(0, 120, 143)",
        }}
      >
        <div
          style={{
            flex: "0 0 48px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <img
            alt=""
            src={props.icono}
            style={{ width: "25px", maxHeight: "40px", margin: 0 }}
          />
        </div>
        <div
          style={{
            flex: "1 1 auto",
            minWidth: 0,
            textAlign: props.align || "left",
          }}
        >
          <p
            style={{
              fontSize: 12,
              margin: 0,
              lineHeight: 1.15,
              fontWeight: "bold",
              whiteSpace: "normal",
              overflowWrap: "anywhere",
              wordBreak: "break-word",
            }}
          >
            {props.titulo}
          </p>
          {tieneSubtitulo && (
            <p
              style={{
                fontSize: 10,
                margin: 0,
                lineHeight: 1.15,
                whiteSpace: "normal",
                overflowWrap: "anywhere",
                wordBreak: "break-word",
              }}
            >
              {subtitulo}
            </p>
          )}
        </div>
      </a>
    </div>
  );
};

export default ButtonHome;
