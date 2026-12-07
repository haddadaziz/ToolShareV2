import { useState } from 'react';
import { useAllUsers, useToggleUserActive, useCreateStore } from '../../hooks/useAdmin';
import { useStores } from '../../hooks/useStores';
import { Shield, Users, Store, Plus, CheckCircle, XCircle } from 'lucide-react';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('users');
  const [showAddStoreModal, setShowAddStoreModal] = useState(false);
  const [newStoreName, setNewStoreName] = useState('');
  const [newStoreCity, setNewStoreCity] = useState('');

  const { data: users, isLoading: loadingUsers } = useAllUsers();
  const { data: stores, isLoading: loadingStores } = useStores();

  const toggleActiveMutation = useToggleUserActive();
  const createStoreMutation = useCreateStore();

  const handleToggleActive = (userId, currentStatus) => {
    const nextStatus = !currentStatus;
    const actionLabel = nextStatus ? 'activer' : 'désactiver';
    if (window.confirm(`Êtes-vous sûr de vouloir ${actionLabel} cet utilisateur ?`)) {
      toggleActiveMutation.mutate(
        { userId, isActive: nextStatus },
        {
          onSuccess: () => alert(`Utilisateur mis à jour avec succès.`),
          onError: (err) => alert(err.response?.data?.message || 'Erreur lors de la mise à jour.'),
        }
      );
    }
  };

  const handleAddStore = (e) => {
    e.preventDefault();
    createStoreMutation.mutate(
      { name: newStoreName, city: newStoreCity },
      {
        onSuccess: () => {
          alert('Magasin créé avec succès !');
          setNewStoreName('');
          setNewStoreCity('');
          setShowAddStoreModal(false);
        },
        onError: (err) => alert(err.response?.data?.message || 'Erreur lors de la création du magasin.'),
      }
    );
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-purple-600 font-semibold text-sm mb-1">
            <Shield className="w-4 h-4" /> Supervision Globale
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Panneau d'Administration</h1>
          <p className="text-sm text-gray-500">Supervisez les magasins, managers et comptes utilisateurs.</p>
        </div>

        <div className="flex gap-4">
          <div className="bg-purple-50 border border-purple-100 rounded-lg px-4 py-2 text-center">
            <span className="text-xs text-purple-600 font-medium block">Utilisateurs</span>
            <span className="text-xl font-bold text-purple-900">{users?.length || 0}</span>
          </div>
          <div className="bg-blue-50 border border-blue-100 rounded-lg px-4 py-2 text-center">
            <span className="text-xs text-blue-600 font-medium block">Magasins</span>
            <span className="text-xl font-bold text-blue-900">{stores?.length || 0}</span>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center">
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('users')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition ${
              activeTab === 'users' ? 'bg-purple-600 text-white' : 'bg-white text-gray-700 border border-gray-200'
            }`}
          >
            <Users className="w-4 h-4" /> Utilisateurs & Rôles
          </button>
          <button
            onClick={() => setActiveTab('stores')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition ${
              activeTab === 'stores' ? 'bg-purple-600 text-white' : 'bg-white text-gray-700 border border-gray-200'
            }`}
          >
            <Store className="w-4 h-4" /> Magasins Partenaires
          </button>
        </div>

        {activeTab === 'stores' && (
          <button
            onClick={() => setShowAddStoreModal(true)}
            className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition"
          >
            <Plus className="w-4 h-4" /> Nouveau Magasin
          </button>
        )}
      </div>

      {activeTab === 'users' && (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          {loadingUsers ? (
            <div className="p-8 text-center text-gray-500">Chargement des utilisateurs...</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-gray-600">
                <thead className="bg-gray-50 text-xs uppercase text-gray-700 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3">Nom</th>
                    <th className="px-6 py-3">Email</th>
                    <th className="px-6 py-3">Rôle</th>
                    <th className="px-6 py-3">Statut</th>
                    <th className="px-6 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {users?.map((u) => (
                    <tr key={u.id || u._id} className="hover:bg-gray-50/80 transition">
                      <td className="px-6 py-4 font-medium text-gray-900">{u.name || 'Sans nom'}</td>
                      <td className="px-6 py-4">{u.email}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                          u.role === 'ADMIN' ? 'bg-purple-100 text-purple-800' :
                          u.role === 'MANAGER' ? 'bg-amber-100 text-amber-800' : 'bg-blue-100 text-blue-800'
                        }`}>
                          {u.role}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-1 text-xs font-semibold ${
                          u.isActive ? 'text-green-600' : 'text-red-500'
                        }`}>
                          {u.isActive ? <CheckCircle className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                          {u.isActive ? 'Actif' : 'Désactivé'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        {u.role !== 'ADMIN' && (
                          <button
                            onClick={() => handleToggleActive(u.id || u._id, u.isActive)}
                            disabled={toggleActiveMutation.isPending}
                            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                              u.isActive
                                ? 'border border-red-200 text-red-600 hover:bg-red-50'
                                : 'border border-green-200 text-green-600 hover:bg-green-50'
                            }`}
                          >
                            {u.isActive ? 'Désactiver' : 'Activer'}
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {activeTab === 'stores' && (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          {loadingStores ? (
            <div className="p-8 text-center text-gray-500">Chargement des magasins...</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-gray-600">
                <thead className="bg-gray-50 text-xs uppercase text-gray-700 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3">Magasin</th>
                    <th className="px-6 py-3">Ville / Emplacement</th>
                    <th className="px-6 py-3">ID Magasin</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {stores?.map((s) => (
                    <tr key={s._id || s.id} className="hover:bg-gray-50/80 transition">
                      <td className="px-6 py-4 font-semibold text-gray-900">{s.name}</td>
                      <td className="px-6 py-4">{s.city || s.location || 'Non précisé'}</td>
                      <td className="px-6 py-4 text-xs font-mono text-gray-400">{s._id || s.id}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {showAddStoreModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6 relative">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Créer un nouveau magasin</h2>
            <form onSubmit={handleAddStore} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nom du magasin</label>
                <input
                  type="text"
                  required
                  value={newStoreName}
                  onChange={(e) => setNewStoreName(e.target.value)}
                  placeholder="Ex: ToolShare Paris Nord"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Ville / Emplacement</label>
                <input
                  type="text"
                  required
                  value={newStoreCity}
                  onChange={(e) => setNewStoreCity(e.target.value)}
                  placeholder="Ex: Paris"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddStoreModal(false)}
                  className="flex-1 py-2 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  disabled={createStoreMutation.isPending}
                  className="flex-1 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
                >
                  {createStoreMutation.isPending ? 'Création...' : 'Créer'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}