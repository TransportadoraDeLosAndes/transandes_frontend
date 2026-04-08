import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';
// Importamos las 4 pantallas de la Torre de Control
import { Login } from './pages/Login';
import { Panel } from './pages/Panel';
import { Registrar } from './pages/Registrar';
import { Editar } from './pages/Editar';
import { Reportes } from './pages/Reportes';

function App() {
  return (
    <BrowserRouter>
    <Toaster position="top-right" richColors closeButton />
      <Routes>
        {/* Ruta raíz: Si alguien entra a la página principal, lo mandamos al Login */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        
        {/* Pantallas de la aplicación */}
        <Route path="/login" element={<Login />} />
        <Route path="/panel" element={<Panel />} />
        <Route path="/registrar" element={<Registrar />} />
        
        {/* Ruta para editar (recibe un parámetro dinámico llamado 'id') */}
        <Route path="/editar/:id" element={<Editar />} />
        <Route path="/reportes" element={<Reportes />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;