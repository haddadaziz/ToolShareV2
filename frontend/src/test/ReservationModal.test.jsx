import {describe, it , expect, vi, beforeEach} from 'vitest';
import {render,screen,fireEvent } from '@testing-library/react';
import ReservationModal from '../components/ReservationModal';
import * as ReservationsHook from '../hooks/useReservations';

describe('Parcours Client - ReservationModal' , () => {
    const mockMutate = vi.fn();
    const mockEquipment = {
        _id:'eq123',
        name:'Perceuse Bosch',
        dailyRate: 15
    };

    beforeEach(() =>{
        vi.clearAllMocks();
        vi.spyOn(ReservationHook,'useCreateReservation').mockReturnValue({
            mutate : mockMutate,
            isPending:false
        });
    });

    it(`ne s'affiche pas si isOpen est faux`,() =>{
        const {container} = render(
            <ReservationModal equipment = {mockEquipment} isOpen={false} onClose={() => {}}>

            </ReservationModal>
        );

        expect(container).toBeEmptyDOMElement();
    });

    it('affiche le nom du materiel et les champs quand la modale est ouverte',() => {
        render(
            <ReservationModal equipment={mockEquipment} isOpen={true} onClose={() =>{}}>

            </ReservationModal>
        );

        expect(screen.getByText('Réserver du matériel')).toBeInTheDocument();

        expect(screen.getByText('Perceuse Bosch Pro')).toBeInTheDocument();
    });

    it('bloque la soumission si la date de fin est anterieure a la date de debut', ()=>{
        render(
            <ReservationModal equipment={mockEquipment} isOpen={true} onClose={() => {}}>

            </ReservationModal>
        );

        const today = new Date().toISOString().split('T')[0];
        const inputs = screen.getAllByDisplayValue(today);

        const startDateInput = inputs[0];
        const endDateInput = inputs[1];

        fireEvent.change(startDateInput,{
            target:{value:'2026-12-10'}
        });
        fireEvent.change(endDateInput, {
            target:{value:'2026-12-05'}
        });
        fireEvent.click(screen.getByRole('button',{name:/confirmer/i}));

        expect(screen.getByText(/La date de fin ne peut pas etre anterieure a la date de debut/i)).toBeInTheDocument();

        expect(mockMutate).not.toHaveBeenCalled();
    })
})