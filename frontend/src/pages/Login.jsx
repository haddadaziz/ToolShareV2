import {useState} from 'react';
import {useNavigate,Link} from 'react-router-dom';
import {useAuth} from '../contexts/AuthContext';

export default function LoginPage() {
    const [email,setEmail] = useState('');
    const [password,setPassword] = useState('');
    const [error,setError] = useState('');
    const [submitting,setIsSubmitting] = useState(false);
    const navigate = useNavigate();
    const {login} = useAuth();

    const handleSubmit = async(e) =>{
        e.preventDefault();
        setError('');
        setIsSubmitting(true);

        try{
            const loggedInUser = await login(email,password);
            if(loggedInUser.role === 'ADMIN'){
                navigate('/admin');
            }
            else if(loggedInUser.role === 'MANAGER'){
                navigate('/manager');
            }
            else{
                navigate('/');
            }
        }catch(err){
            setError(err.response?.data?.message || 'Identifiants invalides');
        } finally{
            setIsSubmitting(false);
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
            <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-xl shadow-lg border border-gray-100">
                <div className="text-center">
                    <h2 className="text-3xl font-extrabold text-gray-900">
                        ToolShare
                    </h2>
                    <p className="mt-2 text-sm text-gray-600">
                        Connectez-vous à votre espace
                    </p>
                </div>

                {error && (
                    <div className="bg-red-50 border-l-4 border-red-500 p-4 text-red-700 text-sm rounded">
                        {error}
                    </div>
                )}

                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">
                                Email
                            </label>
                            <input type="email" required value={email} onChange={(e)=>setEmail(e.target.value)} className="mt-1 block w-full px-3 py-2 border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" placeholder="votre@email.com">
                            </input>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">
                                Mot de passe
                            </label>
                            <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" placeholder="*********">
                            </input>
                        </div>
                    </div>

                    <button type="submit" disabled={submitting} className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 transition-colors">
                        {submitting ? 'Connexion en cours...' : 'Se connecter'}
                    </button>
                </form>
            </div>
        </div>
    )
}

