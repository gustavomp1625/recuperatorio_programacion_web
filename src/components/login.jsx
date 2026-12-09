import { useState } from "react";
import { validarLogin, USUARIO, CLAVE } from "../auth js/auth.jsx";

export default function Login() {
  const [usuario, setUsuario] = useState(null);
  const [contraseña, setContraseña] = useState(null);

  return (
    <>
      <label htmlFor="usuario">usuario</label>
      <input type="text" placeholder="Usuario..." id="usuario" name="usuario" />
      <label htmlFor="contraseña">contraseña</label>
      <input
        type="password"
        value={useState}
        placeholder="contraseña..."
        id="contraseña"
        name="contraseña"
      />
      <button onClick={manejarClick}>Ingresar</button>? :
    </>
  );
}
