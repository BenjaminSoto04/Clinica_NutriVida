export interface Reserva {
  id: number;
  rut: string;
  servicioId: number;
  profesionalId: number;
  fecha: string;
  hora: string;
  estado: "Confirmada" | "Cancelada" | "Atendido";
}

export interface NuevaReserva {
  rut: string;
  servicioId: number;
  profesionalId: number;
  fecha: string;
  hora: string;
}

const API_URL = "http://localhost:8084/api/reservas";

// ==============================
// OBTENER TODAS LAS RESERVAS
// ==============================

export async function obtenerReservasApi():
Promise<Reserva[]> {

  const respuesta = await fetch(API_URL);

  if (!respuesta.ok) {
    throw new Error(
      "No fue posible obtener las reservas."
    );
  }

  return respuesta.json();
}

// ==============================
// OBTENER RESERVAS POR USUARIO
// ==============================

export async function obtenerReservasPorRutApi(
  rut: string
): Promise<Reserva[]> {

  const respuesta = await fetch(
    `${API_URL}/usuario/${rut}`
  );

  if (!respuesta.ok) {
    throw new Error(
      "No fue posible obtener las reservas del usuario."
    );
  }

  return respuesta.json();
}

export async function obtenerReservasPorProfesionalApi(
  profesionalId: number
): Promise<Reserva[]> {

  const respuesta = await fetch(
    `${API_URL}/profesional/${profesionalId}`
  );

  if (!respuesta.ok) {
    throw new Error(
      "No fue posible obtener las reservas del profesional."
    );
  }

  return respuesta.json();
}

// ==============================
// CREAR RESERVA
// ==============================

export async function crearReservaApi(
  reserva: NuevaReserva
): Promise<Reserva> {

  const respuesta = await fetch(API_URL, {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify(reserva),
  });

  if (!respuesta.ok) {

    const mensaje = await respuesta.text();

    throw new Error(
      mensaje || "No fue posible crear la reserva."
    );
  }

  return respuesta.json();
}

// ==============================
// CANCELAR RESERVA
// ==============================

export async function cancelarReservaApi(
  id: number
): Promise<Reserva> {

  const respuesta = await fetch(
    `${API_URL}/${id}/cancelar`,
    {
      method: "PATCH",
    }
  );

  if (!respuesta.ok) {
    throw new Error(
      "No fue posible cancelar la reserva."
    );
  }

  return respuesta.json();
}

// ==============================
// MARCAR COMO ATENDIDA
// ==============================

export async function atenderReservaApi(
  id: number
): Promise<Reserva> {

  const respuesta = await fetch(
    `${API_URL}/${id}/atender`,
    {
      method: "PATCH",
    }
  );

  if (!respuesta.ok) {
    throw new Error(
      "No fue posible completar la atención."
    );
  }

  return respuesta.json();
}

// ==============================
// ELIMINAR RESERVA
// ==============================

export async function eliminarReservaApi(
  id: number
): Promise<void> {

  const respuesta = await fetch(
    `${API_URL}/${id}`,
    {
      method: "DELETE",
    }
  );

  if (!respuesta.ok) {
    throw new Error(
      "No fue posible eliminar la reserva."
    );
  }
}