export interface NuevoContacto {
  nombre_completo: string;
  correo: string;
  mensaje: string;
}

const API_URL = "http://localhost:8085/api/contacto";

export async function crearContactoApi(
  contacto: NuevoContacto
): Promise<void> {
  const respuesta = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(contacto),
  });

  if (!respuesta.ok) {
    const detalle = await respuesta.text();
    throw new Error(
      detalle || "No fue posible enviar el mensaje de contacto."
    );
  }
}
