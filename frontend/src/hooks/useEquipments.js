import {useQuery} from '@tanstack/react-query';
import {getEquipments,getEquipmentById} from '../api/equipments';

export const useEquipments = (params = {}) => {
    return useQuery ({
        queryKey: ['equipments', params],
        queryFn: () => getEquipments(params),
        staleTime : 1000 *60 *2
    });
};

export const useEquipment = (equipmentId) => {
    return useQuery({
        queryKey: ['equipments',equipmentId],
        queryFn : () => getEquipmentById(equipmentId),
        enabled:!!equipmentId,
    });
};