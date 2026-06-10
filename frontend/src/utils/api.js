const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const getHeaders = () => {
  const token = localStorage.getItem('token');
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;
  return headers;
};

export const api = {
  getSites: () => fetch(`${API_URL}/sites`, { headers: getHeaders() }).then(res => res.json()),
  getUsers: () => fetch(`${API_URL}/users`, { headers: getHeaders() }).then(res => res.json()),
  addUser: (user) =>
    fetch(`${API_URL}/users`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(user)
    }).then(res => res.json()),
  updateUser: (id, user) =>
    fetch(`${API_URL}/users/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(user)
    }).then(res => res.json()),
  deleteUser: (id) =>
    fetch(`${API_URL}/users/${id}`, { method: 'DELETE', headers: getHeaders() }),

  importData: (type, data) =>
    fetch(`${API_URL}/import/${type}`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data)
    }).then(res => res.json()),

  getEquipments: () => fetch(`${API_URL}/equipments`, { headers: getHeaders() }).then(res => res.json()),
  getInterventions: () => fetch(`${API_URL}/interventions`, { headers: getHeaders() }).then(res => res.json()),
  
  login: (username, password) => 
    fetch(`${API_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    }).then(res => res.ok ? res.json() : null),

  addEquipment: (eq) =>
    fetch(`${API_URL}/equipments`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(eq)
    }).then(res => res.json()),

  updateEquipment: (id, eq) =>
    fetch(`${API_URL}/equipments/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(eq)
    }).then(res => res.json()),

  deleteEquipment: (id) =>
    fetch(`${API_URL}/equipments/${id}`, { method: 'DELETE', headers: getHeaders() }),

  addIntervention: (int) =>
    fetch(`${API_URL}/interventions`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(int)
    }).then(res => res.json()),
};
