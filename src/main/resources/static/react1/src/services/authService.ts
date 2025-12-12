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
  // Limpiar localStorage
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  localStorage.removeItem('tokenExpiresAt');
  
  try {
    const response = await fetch(`${API}/logout`, {
      method: 'POST',
    });
    return response.ok;
  } catch {
    return true; // Logout local exitoso aunque falle el servidor
  }
};

export const getCurrentUser = async (): Promise<User> => {
  const response = await fetch(`${API}/usuario/actual`);

  if (!response.ok) {
    throw new Error('No hay sesión activa');
  }

  return response.json();
};

const API_URL = 'http://localhost:8081/api/auth';

interface AuthResponse {
  token: string;
  correo: string;
  nombre: string;
  role: string;
  expiresIn: number;
}

export async function login(credentials: LoginCredentials): Promise<AuthResponse> {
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

  const authResponse = (await response.json()) as AuthResponse;

  // Guardar token JWT en localStorage (dura 24 horas)
  localStorage.setItem('token', authResponse.token);
  
  // Guardar información del usuario
  localStorage.setItem('user', JSON.stringify({
    correo: authResponse.correo,
    nombre: authResponse.nombre,
    role: authResponse.role
  }));
  
  // Guardar tiempo de expiración
  const expiresAt = Date.now() + authResponse.expiresIn;
  localStorage.setItem('tokenExpiresAt', expiresAt.toString());

  return authResponse;
}

// Verificar si el token está expirado
export function isTokenExpired(): boolean {
  const expiresAt = localStorage.getItem('tokenExpiresAt');
  if (!expiresAt) return true;
  return Date.now() > parseInt(expiresAt);
}

// Obtener token si no está expirado
export function getValidToken(): string | null {
  if (isTokenExpired()) {
    logout();
    return null;
  }
  return localStorage.getItem('token');
}
