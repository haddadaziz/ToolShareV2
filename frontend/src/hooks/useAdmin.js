import {useQuery,useMutation,useQueryClient} from '@tanstack/react-query';
import {getAllUsers,toggleUserActive,createStore} from '../api/admin';

export const useAllUsers = () => {
    return useQuery({
        queryKey:['admin-users'],
        queryFn: getAllUsers,
    });
};

export const useToggleUserActive = () =>{
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: toggleUserActive,
        onSuccess: ()=>{
            queryClient.invalidateQueries({
                queryKey:['admin-users']
            });
        }
    });
}

export const useCreateStore = () =>{
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: createStore,
        onSuccess : () => {
            queryClient.invalidateQueries({
                queryKey:['stores']
            })
        }
    })
}