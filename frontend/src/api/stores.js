import api from './axios';

export const getStores = async () => {
    const response = await api.get('/api/v1/stores');
    return response.data?.data || response.data || [];
};

export const getStoreById = async (id) =>{
    const response = await api.get(`/api/v1/stores/${id}`);
    return response.data;
};