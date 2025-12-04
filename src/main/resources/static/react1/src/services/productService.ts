// src/services/productService.ts
const API = '/api';

export const listar = () => 
  fetch(`${API}/productos`).then(r => r.json());

export const crear = (p: any) => 
  fetch(`${API}/productos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(p)
  }).then(r => r.json());

export const actualizar = (id: number, p: any) => 
  fetch(`${API}/productos/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(p)
  }).then(r => r.json());

export const eliminar = (id: number) => 
  fetch(`${API}/productos/${id}`, {
    method: 'DELETE'
  });
