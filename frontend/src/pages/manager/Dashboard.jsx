import { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useMyReservations, useCheckOutReservation, useCheckInReservation, useOverdueReservations } from '../../hooks/useReservations';
import { Store, ArrowUpRight, ArrowDownLeft, AlertCircle, Clock, CheckCircle } from 'lucide-react';

export default function ManagerDashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('all');

  const { data: reservations, isLoading } = useMyReservations();
  const { data: overdueList } = useOverdueReservations();

  const checkOutMutation = useCheckOutReservation();
  const checkInMutation = useCheckInReservation();

  const handleCheckOut = (id) => {
    if (window.confirm('Confirmer la remise du matériel au client ?')) {
      checkOutMutation.mutate(id, {
        onSuccess: () => alert('Remise enregistrée avec succès.'),
        onError: (err) => alert(err.response?.data?.message || 'Erreur lors de la remise.'),
      });
    }
  };

  const handleCheckIn = (id) => {
    if (window.confirm('Confirmer le retour du matériel en magasin ?')) {
      checkInMutation.mutate(id, {
        onSuccess: () => alert('Retour enregistré avec succès.'),
        onError: (err) => alert(err.response?.data?.message || 'Erreur lors du retour.'),
      });
    }
  };

  const displayedList = activeTab === 'overdue' ? overdueList || [] : reservations || [];

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-amber-600 font-semibold text-sm mb-1">
            <Store className="w-4 h-4" /> Espace Gestion Magasin
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Tableau de Bord Manager</h1>
          <p className="text-sm text-gray-500">Gérez les remises, retours et réservations de votre point de vente.</p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
              activeTab === 'all'
                ? 'bg-amber-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Toutes les réservations ({reservations?.length || 0})
          </button>
          <button
            onClick={() => setActiveTab('overdue')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition ${
              activeTab === 'overdue'
                ? 'bg-red-600 text-white'
                : 'bg-red-50 text-red-700 hover:bg-red-100'
            }`}
          >
            <AlertCircle className="w-4 h-4" />
            Retards ({overdueList?.length || 0})
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        {isLoading ? (
          <div className="p-8 text-center text-gray-500">Chargement des données...</div>
        ) : displayedList.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            {activeTab === 'overdue' ? 'Aucun retard constaté.' : 'Aucune réservation trouvée.'}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-gray-600">
              <thead className="bg-gray-50 text-xs uppercase text-gray-700 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3">Client</th>
                  <th className="px-6 py-3">Matériel</th>
                  <th className="px-6 py-3">Période</th>
                  <th className="px-6 py-3">Statut</th>
                  <th className="px-6 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {displayedList.map((res) => {
                  const status = res.status?.toUpperCase();
                  const canCheckOut = status === 'PENDING' || status === 'CONFIRMED';
                  const canCheckIn = status === 'ACTIVE' || status === 'BORROWED';

                  return (
                    <tr key={res._id || res.id} className="hover:bg-gray-50/80 transition">
                      <td className="px-6 py-4 font-medium text-gray-900">
                        {res.userId?.name || res.user?.name || res.userId?.email || 'Client'}
                      </td>
                      <td className="px-6 py-4 font-semibold text-gray-800">
                        {res.equipmentId?.name || res.equipment?.name || 'Outil'}
                      </td>
                      <td className="px-6 py-4">
                        {new Date(res.startDate).toLocaleDateString()} au {new Date(res.endDate).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                          status === 'COMPLETED' ? 'bg-green-100 text-green-800' :
                          status === 'CANCELLED' ? 'bg-red-100 text-red-800' :
                          canCheckIn ? 'bg-blue-100 text-blue-800' : 'bg-amber-100 text-amber-800'
                        }`}>
                          {status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right space-x-2">
                        {canCheckOut && (
                          <button
                            onClick={() => handleCheckOut(res._id || res.id)}
                            disabled={checkOutMutation.isPending}
                            className="inline-flex items-center gap-1 px-3 py-1.5 bg-green-600 text-white rounded-lg text-xs font-medium hover:bg-green-700 transition disabled:opacity-50"
                          >
                            <ArrowUpRight className="w-3.5 h-3.5" /> Remettre
                          </button>
                        )}
                        {canCheckIn && (
                          <button
                            onClick={() => handleCheckIn(res._id || res.id)}
                            disabled={checkInMutation.isPending}
                            className="inline-flex items-center gap-1 px-3 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-medium hover:bg-blue-700 transition disabled:opacity-50"
                          >
                            <ArrowDownLeft className="w-3.5 h-3.5" /> Retour
                          </button>
                        )}
                        {!canCheckOut && !canCheckIn && (
                          <span className="text-gray-400 text-xs italic">Aucune action</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}