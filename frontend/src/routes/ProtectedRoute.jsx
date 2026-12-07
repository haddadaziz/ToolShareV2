import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';


export default function ProtectedRoute() {
    const { user,loading } = useAuth();

    if(loading) {
        return (
            <div className="flex justify-center items-center h-screen">
                <p>
                    Chargement...
                </p>
            </div>
        );
    }

    if(!user) {
        return (
        <Navigate to="/login" replace>

        </Navigate>
        )
    }

    return (
        <Outlet>
            
        </Outlet>
    )
}