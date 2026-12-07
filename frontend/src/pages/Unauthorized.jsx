import { Link } from 'react-router-dom';

export default function Unauthorized() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
            <div className="text-center max-w-md">
                <h1 className="text-6xl font-bold text-red-600">
                    403
                </h1>
                <h2 className="mt-4 text-2xl font-bold text-gray-900">
                    Accès refusé
                </h2>
                <p className="m-2 text-gray-600">
                    Vous n'avez pas les autorisations nécessaires pour acceder a cette ressource
                </p>
                <Link to="/" className="mt-6 inline-block px-5 py-2.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition">
                Retour à l'acceuil
                </Link>
            </div>
        </div>
    )
}