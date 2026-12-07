import api from './axios';

export const getAllUsers = async () => {
    const response = await api.get('/api/v1/auth/users');
    return response.data;
};

export const toggleUserActive = async ({userId,isActive}) => {
    const response = await api.put(`/api/v1/auth/desactive/${userId}` , {isActive});
    return response.data;
};

export const createStore = async(storeData) => {
    const response = await api.post('/api/v1/stores',storeData);
    return response.data;
};