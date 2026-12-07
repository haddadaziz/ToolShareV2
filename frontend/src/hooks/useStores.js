import {useQuery} from '@tanstack/react-query';
import{getStores,getStoreById} from '../api/stores';

export const useStores = () => {
    return useQuery({
        queryKey: ['stores'],
        queryFn: getStores,
        staleTime:1000 * 60 *5,
    });
};

export const useStore = (storeId) => {
    return useQuery({
        queryKey: ['stores',storeId],
        queryFn: () => getStoreById(storeId),
        enabled: !!storeId
    });
};

