export interface LoginResponse {
  token: string;
  id: number;
  nombre: string;
  correo: string;
  rut: string;
  rol: string;
  profesionalId?: number | null;
}

const API_URL = "http://localhost:8081/auth";

export async function iniciarSesionApi(
  correo: string,
  password: string
): Promise<LoginResponse> {

  const respuesta = await fetch(
    `${API_URL}/login`,
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        correo,
        password,
      }),
    }
  );

  if (!respuesta.ok) {

    const mensaje = await respuesta.text();

    throw new Error(
      mensaje || "Correo o contraseña incorrectos."
    );
  }

  return respuesta.json();
}

export interface RegistroUsuarioRequest {
  nombre: string;
  correo: string;
  rut: string;
  password: string;
  region: string;
  comuna: string;
  direccion: string;
}

export async function registrarUsuarioApi(
  usuario: RegistroUsuarioRequest
) {

  const respuesta = await fetch(
    `${API_URL}/register`,
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify(usuario),
    }
  );

  if (!respuesta.ok) {

    const mensaje = await respuesta.text();

    throw new Error(
      mensaje || "No fue posible registrar el usuario."
    );
  }

  return respuesta.json();
}