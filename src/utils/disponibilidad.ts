import type { Profesional } from "../servicios/profesionalesApi";
import type { Reserva } from "../servicios/reservasApi";

interface HorarioProfesional {
  correo: string;
  dias: number[];
  horaInicio: string;
  horaFin: string;
}

// La disponibilidad se identifica por correo y no por ID de base de datos.
// Así los horarios siguen funcionando aunque MySQL genere IDs diferentes.
const horarios: HorarioProfesional[] = [
  {
    correo: "carolina@demo.cl",
    dias: [1, 2, 3, 4],
    horaInicio: "09:00",
    horaFin: "14:00",
  },
  {
    correo: "rodrigo@demo.cl",
    dias: [2, 3, 4, 5],
    horaInicio: "14:00",
    horaFin: "19:30",
  },
  {
    correo: "daniela@demo.cl",
    dias: [1, 3, 5],
    horaInicio: "10:00",
    horaFin: "16:00",
  },
  {
    correo: "felipe@demo.cl",
    dias: [1, 2, 3, 4, 5],
    horaInicio: "09:00",
    horaFin: "13:00",
  },
];

const horasBase = [
  "09:00",
  "10:00",
  "11:00",
  "15:00",
  "16:00",
];

export function obtenerHorasDisponibles(
  profesional: Profesional | undefined,
  fecha: string,
  reservas: Reserva[]
): string[] {
  if (!profesional || !fecha) {
    return [];
  }

  const horario = horarios.find(
    (item) =>
      item.correo.toLowerCase() ===
      profesional.correo.toLowerCase()
  );

  if (!horario) {
    return [];
  }

  const fechaSeleccionada = new Date(`${fecha}T12:00:00`);

  if (Number.isNaN(fechaSeleccionada.getTime())) {
    return [];
  }

  const diaSemana = fechaSeleccionada.getDay();

  if (!horario.dias.includes(diaSemana)) {
    return [];
  }

  return horasBase.filter((hora) => {
    const dentroDelHorario =
      hora >= horario.horaInicio &&
      hora < horario.horaFin;

    const ocupada = reservas.some(
      (reserva) =>
        reserva.profesionalId === profesional.id &&
        reserva.fecha === fecha &&
        reserva.hora === hora &&
        reserva.estado === "Confirmada"
    );

    return dentroDelHorario && !ocupada;
  });
}
