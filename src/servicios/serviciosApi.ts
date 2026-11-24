import type { Servicio } from "../datos/servicios";

const API_URL = "http://localhost:8082/api/servicios";

export async function obtenerServiciosApi(): Promise<Servicio[]> {
  const respuesta = await fetch(API_URL);

  if (!respuesta.ok) {
    throw new Error("No fue posible obtener los servicios");
  }

  return respuesta.json();
}

export async function obtenerServicioPorIdApi(
  id: number
): Promise<Servicio> {
  const respuesta = await fetch(`${API_URL}/${id}`);

  if (!respuesta.ok) {
    throw new Error("Servicio no encontrado");
  }

  return respuesta.json();
}

export async function crearServicioApi(
  servicio: Omit<Servicio, "id">
): Promise<Servicio> {
  const respuesta = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(servicio),
  });

  if (!respuesta.ok) {
    throw new Error("No fue posible crear el servicio");
  }

  return respuesta.json();
}

export async function actualizarServicioApi(
  id: number,
  servicio: Omit<Servicio, "id">
): Promise<Servicio> {
  const respuesta = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(servicio),
  });

  if (!respuesta.ok) {
    throw new Error("No fue posible actualizar el servicio");
  }

  return respuesta.json();
}

export async function eliminarServicioApi(
  id: number
): Promise<void> {
  const respuesta = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!respuesta.ok) {
    throw new Error("No fue posible eliminar el servicio");
  }
}