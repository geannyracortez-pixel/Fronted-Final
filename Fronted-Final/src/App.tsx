import { BrowserRouter, Navigate, Outlet, Route, Routes, useNavigate} from 'react-router-dom';
import LocationDetailPage from './pages/LocationDetailPage';
import LocationsPage from './pages/LocationPage';
import Login Page from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage;

function ProctectedLayout () {
  cont navigate = useNavigate();
  if(!localStorage.getItem('token')) return <Navigate to= "/login" replace />;

  const logout = () => {
    localStorage.removeItem('token');
    navigate('/login');

  };
  return (
    <>
    <header className= "flex items-center justify-between border-b bg-white px-6 py-3">
      <span className= "font-bold"> Soporte aula </span>
      <button onClick= {logout} className= "rounded bg-slate-700 px-3 py-1 text-white">
        Cerrar sesión
        </button>
        </header>
        <main className = "mx-auto max-w-4xl p-6">
          <Outlet/>
          </main>
          </>
  );
  } 

  export default function App(){
    return (
      <BrowserRouter>
      <Routes>
        <Route path="/" element ={<Navigate to="/locations" replace />} />
        <Route path ="/login" element ={<LoginPage/>} />
        <Route path ="/register" element ={<RegisterPage/>} />
        <Route element= {<ProctectedLayout />} >
        <Route path= "/locations" element={<LocationsPage/>} />
        <Route path= "/locations/:id" element={<LocationDetailPage/>} />
        </Route>
      </Routes>
      </BrowserRouter>
    );
    }