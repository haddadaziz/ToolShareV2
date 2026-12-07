import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext';
import { LogOut, Wrench, Shield, Store, User } from 'lucide-react'

export default function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const getRoleBadge = (role) => {
        switch (role) {
            case 'ADMIN':
                return 'bg-purple-100 text-purple-800 border-purple-200';
            case 'MANAGER':
                return 'bg-amber-100 text-amber-800 border-amber-200';
            default:
                return 'bg-blue-100 text-blue-800 border-blue-200';
        }
    };

    return (
        <header className="bg-white border-b border-gray-200 sticky top-0 z-30 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <div className="flex items-center gap-8">
                        <Link to="/" className="flex items-center gap-2 text-xl font-bold text-blue-600 hover:text-blue-700">
                            <Wrench className="w-6 h-6 text-blue-600">
                            </Wrench>
                            <span>ToolShare</span>
                        </Link>
                        <nav className="hidden md:flex items-center gap-4">
                            <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium text-sm transition-colors">
                                Catalogue
                            </Link>
                            <Link to="/my-reservations" className="text-gray-700 hover:text-blue-600 font-medium text-sm transition-colors">
                                Mes Réservations
                            </Link>
                            {user?.role === 'MANAGER' && (
                                <Link to="/manager" className="flex items-center gap-1.5 text-gray-700 hover:text-amber-600 font-medium text-sm transition-colors">
                                    <Store className="w-4 h-4 text-amber-600">
                                    </Store>
                                    <span>Mon Magasin</span>
                                </Link>
                            )}

                            {user?.role === 'ADMIN' && (
                                <Link to="/admin" className="flex items-center gap-1.5 text-gray-700 hover:text-purple-600 font-medium text-sm transition-colors">
                                    <Shield className="w-4 h-4 text-purple-600"></Shield>
                                    <span>Supervision Admin</span>
                                </Link>
                            )}
                        </nav>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2 text-sm text-gray-700">
                            <div className="w-8 h-8 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center text-gray-600">
                                <User className="w-4 h-4"></User>
                            </div>
                            <div className="hidden sm:block text-left">
                                <p className="font-semibold text-gray-900 leading-tight">
                                    {user?.name || user?.email}
                                </p>
                                <span className={`inline-block px-2 py-0.5 text-xs font-medium rounded-full border ${getRoleBadge(user?.role)}`}>
                                    {user?.role || 'CLIENT'}
                                </span>
                            </div>
                        </div>

                        <button onClick={handleLogout} className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm fon-medium text-red-600 hover:bg-red-50 border border-red-200 transition-colors" title="Se déconnecter">
                            <LogOut className="w-4 h-4">
                            </LogOut>
                            <span className="hidden sm:inline">
                                Déconnexion
                            </span>
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
}