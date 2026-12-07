import { Link } from 'react-router-dom';

export default function NotFound() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
            <div className="text-center max-w-md">
                <h1 className="text-6xl font-bold text-gray-400">404</h1>
                <h2 className="mt-4 text-2xl font-bold text-gray-900">Page Non Trouvée</h2>
                <p className="mt-2 text-gray-600">
                    La page que vous recherchez n'existe pas ou a été déplacée.
                </p>
                <Link
                    to="/"
                    className="mt-6 inline-block px-5 py-2.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition"
                >
                    Retour à l'accueil
                </Link>
            </div>
        </div>
    );
}