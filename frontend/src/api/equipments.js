import api from './axios';

export const getEquipments = async (params = {}) => {
    const response = await api.get('/api/v1/tools',{params});
    return response.data?.data || response.data || [];
};

export const getEquipmentById = async(id) => {
    const response = await api.get(`/api/v1/tools/${id}`);
    return response.data;
}