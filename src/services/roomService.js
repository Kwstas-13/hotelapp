import api from './api';

export const getAllRooms = async () => {
  const response = await api.get('/rooms');
  return response.data;
};

export const getAvailableRooms = async () => {
  const response = await api.get('/rooms/available');
  return response.data;
};

export const createRoom = async (room) => {
  const response = await api.post('/rooms', room);
  return response.data;
};

export const deleteRoom = async (id) => {
  await api.delete(`/rooms/${id}`);
};