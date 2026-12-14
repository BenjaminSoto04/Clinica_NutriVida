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

function headersAutenticados(
  incluirJson = false
): HeadersInit {
  const token = localStorage.getItem("nutrivida_token");

  const headers: Record<string, string> = {};

  if (incluirJson) {
    headers["Content-Type"] = "application/json";
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return headers;
}

export async function obtenerUsuariosApi():
Promise<UsuarioRegistrado[]> {
  const respuesta = await fetch(API_URL, {
    headers: headersAutenticados(),
  });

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
    headers: headersAutenticados(true),
    body: JSON.stringify(usuario),
  });

  if (!respuesta.ok) {
    const detalle = await respuesta.text();
    throw new Error(
      detalle || "No fue posible crear el usuario"
    );
  }

  return respuesta.json();
}

export async function actualizarUsuarioApi(
  id: number,
  usuario: UsuarioGuardar
): Promise<UsuarioRegistrado> {
  const respuesta = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: headersAutenticados(true),
    body: JSON.stringify(usuario),
  });

  if (!respuesta.ok) {
    const detalle = await respuesta.text();
    throw new Error(
      detalle || "No fue posible actualizar el usuario"
    );
  }

  return respuesta.json();
}

export async function eliminarUsuarioApi(
  id: number
): Promise<void> {
  const respuesta = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    headers: headersAutenticados(),
  });

  if (!respuesta.ok) {
    const detalle = await respuesta.text();
    throw new Error(
      detalle || "No fue posible eliminar el usuario"
    );
  }
}
