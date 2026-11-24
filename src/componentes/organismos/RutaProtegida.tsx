import { Navigate, Outlet } from "react-router-dom";

import type { RolUsuario } from "../../datos/usuario";

interface RutaProtegidaProps {
  rolPermitido: RolUsuario;
}

function RutaProtegida({
  rolPermitido,
}: RutaProtegidaProps) {

  const datosUsuario =
    localStorage.getItem("nutrivida_usuario");

  const token =
    localStorage.getItem("nutrivida_token");

  if (!datosUsuario || !token) {
    return <Navigate to="/login" replace />;
  }

  let usuario;

  try {
    usuario = JSON.parse(datosUsuario);
  } catch {
    return <Navigate to="/login" replace />;
  }

  console.log("Rol del usuario:", usuario.rol);
  console.log("Rol requerido:", rolPermitido);

  if (usuario.rol !== rolPermitido) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

export default RutaProtegida;