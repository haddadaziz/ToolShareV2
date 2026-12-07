import { useState } from 'react';
import { useCreateReservation } from '../hooks/useReservations';
import { X, Calendar, AlertCircle } from 'lucide-react';

export default function ReservationModal({ equipment, isOpen, onClose }) {
    if (!isOpen || !equipment) return null;

    const today = new Date().toISOString().split('T')[0];

    const [startDate, setStartDate] = useState(today);
    const [endDate, setEndDate] = useState(today);
    const [errorMessage, setErrorMessage] = useState('');

    const createReservationMutation = useCreateReservation();

    const calculateDays = () => {
        if (!startDate || !endDate) return 1;
        const start = new Date(startDate);
        const end = new Date(endDate);
        const diffTime = end - start;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
        return diffDays > 0 ? diffDays : 0;
    };

    const days = calculateDays();
    const dailyRate = equipment.pricePerDay || equipment.dailyRate || 0;
    const totalPrice = days * dailyRate;

    const handleSubmit = (e) => {
        e.preventDefault();
        setErrorMessage('');

        if (new Date(endDate) < new Date(startDate)) {
            setErrorMessage('La date de fin ne peut pas etre anterieure a la date de debut');
            return;
        }

        createReservationMutation.mutate({
            equipmentId: equipment._id || equipment.id,
            startDate,
            endDate,
        },
            {
                onSuccess: () => {
                    alert('Réservation effectuee avec succes');
                    onClose();
                },
                onError: (err) => {
                    const msg = err.response?.data?.message || 'Ce matériel est indisponible sur cette période ou une erreur est survenue';
                    setErrorMessage(msg);
                },
            });
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6 relative animate-in fade-in zoom-in duration-150">
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition">
                    <X className="w-6 h-6"></X>
                </button>
                <h2 className="text-xl font-bold text-gray-900 mb-1">
                    Réserver du matériel
                </h2>
                <p className="text-sm text-gray-500 mb-4">
                    {equipment.name}
                </p>

                {errorMessage && (
                    <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2 text-red-700 text-sm">
                        <AlertCircle className="w-5 h-4 flex-shrink-0 mt-0.5"/>
                        <span>{errorMessage}</span>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Date de début
                        </label>
                        <div className="relative">
                            <Calendar className="absolute left-3 top-2.5 h-5 w-5 text-gray-400"></Calendar>
                            <input type="date" min={today} required value={startDate} onChange={(e) => setStartDate(e.target.value)} className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none">
                            </input>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Date de fin
                        </label>
                        <div className="relative">
                            <Calendar className="absolute left-3 top-2.5 h-5 w-5 text-gray-400"></Calendar>
                            <input type="date" min={startDate || today} required value={endDate} onChange={(e) => setEndDate(e.target.value)} className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none">
                            </input>
                        </div>
                    </div>

                    <div className="bg-gray-50 p-4 rounded-lg flex justify-between items-center text-sm">
                        <div>
                            <p className="text-gray-600">
                                Durée : <span className="font-semibold">{days} jours(s)</span>
                            </p>
                            <p className="text-gray-400 text-xs">
                                {dailyRate} $ / jour
                            </p>
                        </div>
                        <div className="text-right">
                            <p className="text-xs text-gray-500">
                                Total estimé
                            </p>
                            <p className="text-xl font-bold text-blue-600">
                                {totalPrice}
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-3 pt-2">
                        <button type="button" onClick={onClose} className="flex-1 py-2.5 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition">
                            Annuler
                        </button>
                        <button type="submit" disabled={createReservationMutation.isPending || days <= 0} className="flex-1 py-2.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition disabled:opacity-50">
                            {createReservationMutation.isPending ? 'En cours...' : 'Confirmer'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}