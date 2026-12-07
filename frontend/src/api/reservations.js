import api from './axios';

export const createReservation = async (reservationData) => {
    const response = await api.post('/api/v1/reservations',reservationData);
    return response.data;
};

export const getMyReservations = async() => {
    const response = await api.get('/api/v1/reservations');
    return response.data?.data || response.data || [];
};

export const cancelReservation = async (reservationId) => {
    const response = await api.patch(`/api/v1/reservations/${reservationId}/cancel`);
    return response.data;
};

export const checkOutReservation = async(reservationId) => {
    const response = await api.patch(`/api/v1/reservations/${reservationId}/checkout`);
    return response.data;
};

export const checkInReservation = async(reservationId) => {
    const response = await api.patch(`/api/v1/reservations/${reservationId}/checkin`);
    return response.data;
};

export const getOverdueReservations = async () => {
    const response = await api.get('/api/v1/reservations/overdue');
    return response.data?.data || response.data || [];
};

