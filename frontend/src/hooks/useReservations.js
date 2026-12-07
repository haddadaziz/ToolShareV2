import {useQuery,useMutation,useQueryClient} from '@tanstack/react-query';
import {createReservation,getMyReservations,cancelReservation} from '../api/reservations';

export const useMyReservations = () =>{
    return useQuery({
        queryKey: ['my-reservations'],
        queryFn: getMyReservations
    });
};

export const useCreateReservation = () =>{
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: createReservation,
        onSuccess: () =>{
            queryClient.invalidateQueries({
                queryKey:['my-reservations']
            });
            queryClient.invalidateQueries({
                queryKey: ['equipments']
            });
        }
    })
}

export const useCancelReservation = () =>{
    const queryClient = useQueryClient();
    
    return useMutation({
        mutationFn: cancelReservation,
        onSuccess: () =>{
            queryClient.invalidateQueries({
                queryKey:['my-reservations']
            });
        }
    })
}

export const useCheckOutReservation = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: checkOutReservation,
        onSuccess:() => {
            queryClient.invalidateQueries({
                queryKey : ['reservations']
            });
            queryClient.invalidateQueries({
                queryKey :['equipments']
            });
        }
    });
};

export const useCheckInReservation = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: checkInReservation,
        onSuccess : () =>{
            queryClient.invalidateQueries({
                queryKey:['reservations']
            });
            queryClient.invalidateQueries({
                queryKey: ['equipments']
            });
            queryClient.invalidateQueries({
                queryKey:['overdue-reservations']
            })
        }
    })
}

export const useOverdueReservations = () => {
    return useQuery({
        queryKey: ['overdue-reservations'],
        queryFn: getOverdueReservations
    });
}