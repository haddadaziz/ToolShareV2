import { useMyReservations, useCancelReservation } from '../../hooks/useReservations';
import { Calendar, Clock, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';

export default function MyReservations() {
    const { data: reservations, isLoading, isError } = useMyReservations();
    const cancelMutation = useCancelReservation();

    const handleCancel = (reservationId) => {
        if (window.confirm('Etes-vous sûr de vouloir annuler cette réservation ?')) {
            cancelMutation.mutate(reservationId, {
                onSuccess: () => alert('Reservation annulée avec succès'),
                onError: (err) => alert(err.response?.data?.message || `Impossible d'annuler cette réservation`)
            });
        }
    };

    const getStatusBadge = (status) => {
        switch (status?.toUpperCase()) {
            case 'CONFIRMED':
            case 'ACTIVE':
                return <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800"><CheckCircle className="w-3.5 h-3.5" /> Confirmée</span>;
            case 'COMPLETED':
                return <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800"><CheckCircle className="w-3.5 h-3.5" /> Terminée</span>;
            case 'CANCELLED':
                return <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-800"><XCircle className="w-3.5 h-3.5" /> Annulée</span>;
            default:
                return <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800"><Clock className="w-3.5 h-3.5" /> En attente</span>;
        }
    };

    if (isLoading) {
        return (
            <div className="text-center py-12">
                <p className="text-gray-500">
                    Chargement de vos réservations...
                </p>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="bg-red-50 p-4 rounded-xl text-red-700 max-w-xl mx-auto text-center">
                Une erreur est survenue lors du chargement de vos réservations.
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <h1 className="text-2xl font-bold text-gray-900">
                    Mes réservations
                </h1>
                <p className="text-sm text-gray-500 m-1">
                    Suivez l'état de vos emprunts et réservations de matériel.
                </p>
            </div>

            {!reservations || reservations.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
                    <Calendar className="mx-auto h-12 w-12 text-gray-300"/>
                    <p className="mt-2 text-gray-500 font-medium">
                        Vous n'avez aucune reservation pour le moment
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-4">
                    {reservations.map((res) => {
                        const isCancellable = res.status !== 'CANCELLED' && res.status !== 'COMPLETED';
                        return (
                            <div key={res._id || res.id} className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                <div className="space-y-1">
                                    <div className="flex items-center gap-3">
                                        <h3 className="font-bold text-gray-900 text-lg">
                                            {res.equipmentId?.name || res.equipment?.Name || 'Matériel'}
                                        </h3>
                                        {getStatusBadge(res.status)}
                                    </div>
                                    <p className="text-sm text-gray-500">
                                        Magasin :
                                        <span className="font-medium text-gray-700">
                                            {res.storeId?.name || res.store?.name || 'Magasin partenaire'}
                                        </span>
                                    </p>

                                    <p className="text-sm text-gray-500 flex items-center gap-1 pt-1">
                                        <Calendar className="w-4 h-4 text-gray-700"/>
                                        Du <span className="font-medium text-gray-700">
                                            {new Date(res.startDate).toLocaleDateString()}
                                        </span>
                                        au (' ')
                                        <span className="font-medium text-gray-700">
                                            {new Date(res.endDate).toLocaleDateString()}
                                        </span>
                                    </p>
                                </div>

                                <div className="flex items-center justify-between sm:justify-end gap-4 pt-2 sm:pt-0 border-t sm:border-t-0 border-gray-100">
                                    {res.totalPrice && (
                                        <div className="text-right">
                                            <span className="text-xs text-gray-400">
                                                Prix total
                                            </span>
                                            <span className="text-lg font-bold text-blue-600">
                                                {res.totalPrice}
                                            </span>
                                        </div>
                                    )}

                                    {isCancellable && (
                                        <button onClick={() => handleCancel(res._id || res.id)} disabled = {cancelMutation.isPending} className="px-3.5 py-2 border border-red-200 text-red-600 hover:bg-red-50 text-sm font-medium rounded-lg transition disabled:opacity-50">
                                            Annuler
                                        </button>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    )
}