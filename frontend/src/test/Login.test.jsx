import {describe,it,expect,vi,beforeEach} from 'vitest';
import {render,screen,fireEvent,waitFor} from '@testing-library-react';
import {BrowserRouter} from 'react-router-dom';
import LoginPage from '../pages/Login';
import * as AuthContext from '../contexts/AuthContext';

const mockNavigate = vi.fn();

vi.mock('react-router-dom',async() =>{
    const actual = await vi.importActual('react-router-dom');
    return {
        ...actual,
        useNavigate: () => mockNavigate,
    }
});

describe('Parcours Authentification - LoginPage' , () => {
    const mockLogin = vi.fn();

    beforeEach(() => {
        vi.clearAllMocks();
        vi.spyOn(AuthContext,'useAuth').mockReturnValue({
            login: mockLogin,
            user:null,
            loading:false
        });
    });

    it('affiche correctement les champs du formulaire de connexion', () => {
        render(
            <BrowserRouter>
                <LoginPage></LoginPage>
            </BrowserRouter>
        );

    expect(screen.getByPlaceholderText('votre@email.com')).toBeInTheDocument();

    expect(screen.getByRole('button', {name: /se connecter/i})).toBeInTheDocument();
    });

    it('redirige vers /admin lors d une connexiojn reussie avec un role ADMIN', async() =>{
        mockLogin.mockResolvedValueOnce({
            role:'ADMIN'
        });

        render(
            <BrowserRouter>
            <LoginPage></LoginPage>
            </BrowserRouter>
        );

        fireEvent.change(screen.getByPlacedholderText('votre@email.com'), {
            target:{value:'admin@example.test'}
        });

        fireEvent.change(screen.getByPlaceholderText('*********'),{
            target:{value:'Admin123!'}
        });

        fireEvent.click(screen.getByRole('button',{name:/se connecter/i}))

        await waitFor(() =>{
            expect(mockLogin).toHaveBeenCalledWith('admin@example.test','Admin123!');
            expect (mockNavigate).toHaveBeenCalledWith('/admin');
        });
    });

    it(`affiche un message d'erreur en cas d'échec d'authentification`, async() =>{
        mockLogin.mockRejectedValueOnce({
            response:{data:{message:'Identifiants invalides'}}
        });

        render(
            <BrowserRouter>
                <LoginPage></LoginPage>
            </BrowserRouter>
        );

        fireEvent.change(screen.getByPlaceholderText('votre@email.com'),{
            target:{value:'fake@example.text'}
        });

        fireEvent.change(screen.getByPlaceholderText('********'),{
            target:{value:'mauvaispass'}
        });

        fireEvent.click(screen.getByRole('button', {name:/se connecter/i}));

        await waitFor(() =>{
            expect(screen.getByText('Identifiants invalides')).toBeInTheDocument();
        });
    });
});
