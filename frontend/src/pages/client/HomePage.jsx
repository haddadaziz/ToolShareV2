import {useState,useMemo} from 'react';
import {useStores} from '../../hooks/useStores';
import {useEquipments} from '../../hooks/useEquipments';
import {Store,Search,Wrench} from 'lucide-react';
import ReservationModal from '../../components/ReservationModal';

export default function ClientHomePage() {
  const [selectedStore, setSelectedStore] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedEquipmentForReservation,setSelectedEquipmentForReservation] = useState(null);

  const { data: stores, isLoading: loadingStores } = useStores();
  
  const { data: equipments, isLoading: loadingEquipments, isError } = useEquipments(
    selectedStore ? { storeId: selectedStore } : {}
  );

  const filteredEquipments = useMemo(() => {
    return (equipments || []).filter((item) => item.name.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [equipments,searchTerm])

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Catalogue du Matériel</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher un outil..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div className="relative">
            <Store className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <select
              value={selectedStore}
              onChange={(e) => setSelectedStore(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white"
            >
              <option value="">Tous les magasins</option>
              {stores?.map((store) => (
                <option key={store._id || store.id} value={store._id || store.id}>
                  {store.name} - {store.city || store.location}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {loadingEquipments ? (
        <div className="text-center py-12">
          <p className="text-gray-500">Chargement du matériel...</p>
        </div>
      ) : isError ? (
        <div className="bg-red-50 p-4 rounded-lg text-red-700">
          Erreur lors du chargement des équipements.
        </div>
      ) : filteredEquipments.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
          <Wrench className="mx-auto h-12 w-12 text-gray-300" />
          <p className="mt-2 text-gray-500 font-medium">Aucun matériel disponible pour ces critères.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEquipments.map((equipment) => (
            <div
              key={equipment._id || equipment.id}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 flex flex-col justify-between hover:shadow-md transition"
            >
              <div>
                <span className="inline-block px-2.5 py-0.5 text-xs font-semibold rounded-full bg-blue-50 text-blue-700 mb-2">
                  {equipment.category || 'Outillage'}
                </span>
                <h3 className="text-lg font-bold text-gray-900">{equipment.name}</h3>
                <p className="text-sm text-gray-500 mt-1 line-clamp-2">{equipment.description}</p>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
                <div>
                  <span className="text-xl font-bold text-gray-900">{equipment.pricePerDay || equipment.dailyRate || 0} €</span>
                  <span className="text-xs text-gray-500"> / jour</span>
                </div>
                <button
                  onClick={() => setSelectedEquipmentForReservation(equipment)}
                  className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition"
                >
                  Réserver
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

<ReservationModal equipment={selectedEquipmentForReservation} isOpen={!!selectedEquipmentForReservation} onClose={() => setSelectedEquipmentForReservation(null)}>

</ReservationModal>
    </div>
  );
}