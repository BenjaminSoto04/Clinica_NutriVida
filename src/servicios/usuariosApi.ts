import type {
  UsuarioRegistrado,
} from "../datos/usuarioRegistrado";

const API_URL = "http://localhost:8081/api/usuarios";

export interface UsuarioGuardar {
  nombre: string;
  correo: string;
  rut: string;
  password?: string;
  rol: UsuarioRegistrado["rol"];
  region: string;
  comuna: string;
  direccion: string;
  profesionalId?: number;
  activo: boolean;
}

export async function obtenerUsuariosApi():
Promise<UsuarioRegistrado[]> {

  const respuesta = await fetch(API_URL);

  if (!respuesta.ok) {
    throw new Error("No fue posible obtener los usuarios");
  }

  return respuesta.json();
}

export async function crearUsuarioApi(
  usuario: UsuarioGuardar
): Promise<UsuarioRegistrado> {

  const respuesta = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(usuario),
  });

  if (!respuesta.ok) {
    throw new Error("No fue posible crear el usuario");
  }

  return respuesta.json();
}

export async function actualizarUsuarioApi(
  id: number,
  usuario: UsuarioGuardar
): Promise<UsuarioRegistrado> {

  const respuesta = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(usuario),
  });

  if (!respuesta.ok) {
    throw new Error("No fue posible actualizar el usuario");
  }

  return respuesta.json();
}

export async function eliminarUsuarioApi(
  id: number
): Promise<void> {

  const respuesta = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!respuesta.ok) {
    throw new Error("No fue posible eliminar el usuario");
  }
}