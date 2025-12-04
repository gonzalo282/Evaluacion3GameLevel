// src/services/authService.ts
const API = '/api';

export interface LoginCredentials {
  correo: string;
  password: string;
}

export interface User {
  id: number;
  username: string;
  email?: string;
  // Agrega otros campos según tu modelo de usuario
}

/*export const login = async (credentials: LoginCredentials) => {
  const response = await fetch(`${API}/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(credentials),
  });

  if (!response.ok) {
    throw new Error('Error en la autenticación');
  }

  return response.json();
};*/

export const logout = async () => {
  const response = await fetch(`${API}/logout`, {
    method: 'POST',
  });

  if (!response.ok) {
    throw new Error('Error al cerrar sesión');
  }

  return response.json();
};

export const getCurrentUser = async (): Promise<User> => {
  const response = await fetch(`${API}/usuario/actual`);

  if (!response.ok) {
    throw new Error('No hay sesión activa');
  }

  return response.json();
};

const API_URL = 'http://localhost:8080/api/auth';
export async function login(credentials: LoginCredentials): Promise<User> {
  const response = await fetch(`${API_URL}/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(credentials),
  });

  if (!response.ok) {
    throw new Error('Credenciales inválidas');
  }

  const user = (await response.json()) as User;

  // Guardar usuario en localStorage (opcional)
  localStorage.setItem('user', JSON.stringify(user));

  return user;
};
