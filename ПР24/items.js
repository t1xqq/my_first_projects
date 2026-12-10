import client from './client';

export const fetchItems = () => client.get('/items').then(r => r.data);

export const fetchItem = (id) => client.get(`/items/${id}`).then(r => r.data);

export const createItem = (data) => client.post('/items', data).then(r => r.data);

export const updateItem = (id, data) =>
  client.put(`/items/${id}`, data).then(r => r.data);

export const patchItem = (id, data) =>
  client.patch(`/items/${id}`, data).then(r => r.data);

export const deleteItem = (id) =>
  client.delete(`/items/${id}`).then(r => r.data);