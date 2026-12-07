import {Navigate,Outlet} from 'react-router-dom'
import {useAuth} from '../contexts/AuthContext';

export default function RoleRoute({allowedRoles}){
    const {user} = useAuth();

    if(allowedRoles && allowedRoles.includes(user?.role)){
        return (
            <Outlet>

            </Outlet>
        )
    }

    return (
    <Navigate to="/unauthorized" replace>

    </Navigate>
    )
}