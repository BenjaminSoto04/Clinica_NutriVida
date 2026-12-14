export interface Profesional {
  id: number;
  nombre: string;
  especialidad: string;
  correo: string;
  telefono: string;
  descripcion: string;
  imagen: string;
  modalidad: string;
  horario: string;
  activo: boolean;
}

const API_URL =
  "http://localhost:8083/api/profesionales";

export async function obtenerProfesionalesApi():
  Promise<Profesional[]> {

  const respuesta = await fetch(API_URL);

  if (!respuesta.ok) {
    throw new Error(
      "No fue posible obtener los profesionales."
    );
  }

  return respuesta.json();
}