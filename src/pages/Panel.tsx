import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import './Panel.css';
import { toast } from 'sonner'; // 🔔 Alertas premium

interface Conductor {
  _id: string;
  nombre: string;
  numeroInterno: string;
  placa: string;
  telefono: string;
  estado: string;
}

export const Panel = () => {
  const [conductores, setConductores] = useState<Conductor[]>([]);
  const [busqueda, setBusqueda] = useState('');
  const navigate = useNavigate();

  // Estados para el Modal de Eliminar (¡Ya no necesitamos errorEliminar!)
  const [conductorAEliminar, setConductorAEliminar] = useState<Conductor | null>(null);
  const [cedulaConfirmacion, setCedulaConfirmacion] = useState('');

  // Carga inicial de datos
  useEffect(() => {
    const cargarConductores = async () => {
      const token = localStorage.getItem('token_transandes');
      if (!token) {
        navigate('/login');
        return;
      }
      try {
        const respuesta = await axios.get('https://transandes-backend.onrender.com/api/admin/conductores', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setConductores(respuesta.data);
      } catch (err) {
        console.error("Error al cargar conductores:", err);
        navigate('/login');
      }
    };
    cargarConductores();
  }, [navigate]);

  // Función para confirmar y ejecutar la eliminación con Sonner
  const confirmarEliminacion = async () => {
    if (cedulaConfirmacion !== 'ELIMINAR') {
      toast.error('Debes escribir ELIMINAR para confirmar'); // 🔔 Alerta Roja Flotante
      return;
    }
    
    try {
      const token = localStorage.getItem('token_transandes');
      await axios.delete(`https://transandes-backend.onrender.com/api/admin/conductores/${conductorAEliminar?._id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      setConductores(conductores.filter(c => c._id !== conductorAEliminar?._id));
      
      setConductorAEliminar(null);
      setCedulaConfirmacion('');
      
      toast.success('Taxista eliminado correctamente del sistema'); // 🔔 Alerta Verde Flotante
    } catch {
      toast.error('Error de conexión al intentar eliminar al conductor'); // 🔔 Alerta Roja Flotante
    }
  };

  // Cálculos en tiempo real
  const total = conductores.length;
  const activos = conductores.filter(c => c.estado === 'ACTIVO').length;
  const inactivos = conductores.filter(c => c.estado === 'INACTIVO').length;
  const suspendidos = conductores.filter(c => c.estado === 'SUSPENDIDO').length;

  // Filtro de búsqueda
  const conductoresFiltrados = conductores.filter((conductor) => {
    const termino = busqueda.toLowerCase();
    const coincideNombre = conductor.nombre?.toLowerCase().includes(termino) || false;
    const coincidePlaca = conductor.placa?.toLowerCase().includes(termino) || false;
    const coincideInterno = conductor.numeroInterno?.toLowerCase().includes(termino) || false;
    return coincideNombre || coincidePlaca || coincideInterno;
  });

  return (
    <div className="app">
      {/* ── TOP NAV ── */}
      <div className="topnav">
        <div className="logo-block">
          <div className="logo-circle">
            <svg viewBox="0 0 32 32" width="24" height="24">
              <path d="M4 22 C6 14 10 10 16 8 C22 10 26 14 28 22 Z" fill="none" stroke="#1a4d0f" strokeWidth="2"/>
              <ellipse cx="16" cy="22" rx="9" ry="3" fill="#1a4d0f"/>
              <circle cx="16" cy="11" r="4" fill="#f5c518"/>
              <line x1="16" y1="7" x2="16" y2="4" stroke="#f5c518" strokeWidth="1.5"/>
              <line x1="19.5" y1="8" x2="21.5" y2="5.5" stroke="#f5c518" strokeWidth="1.5"/>
              <line x1="12.5" y1="8" x2="10.5" y2="5.5" stroke="#f5c518" strokeWidth="1.5"/>
            </svg>
          </div>
          <div>
            <div className="logo-name">TRANSANDES S.A.S</div>
            <div className="logo-sub">Transportadora de los Andes</div>
          </div>
        </div>
        <div className="nav-links">
          <Link to="/panel" className="nl on">Taxistas</Link>
          <Link to="/reportes" className="nl">Reportes</Link>
        </div>
        <div className="nav-user">
          <div>
            <div className="u-role">Administrador</div>
            <div className="u-name">Administrador</div>
          </div>
          <div className="u-avatar">CM</div>
        </div>
      </div>

      {/* ── PAGE HEADER ── */}
      <div className="page-header">
        <div>
          <div className="ph-eyebrow">Gestión de conductores</div>
          <div className="ph-title">Taxistas afiliados</div>
          <div className="ph-desc">TransAndes S.A.S · Paipa, Boyacá, Colombia</div>
        </div>
        <button className="btn-new" onClick={() => navigate('/registrar')}>
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3">
            <path d="M12 5v14M5 12h14"/>
          </svg>
          Registrar taxista
        </button>
      </div>

      {/* ── STATS ── */}
      <div className="stats">
        <div className="stat"><div className="stat-accent sa-total"></div><div className="stat-n sn-total">{total}</div><div className="stat-l">Total afiliados</div></div>
        <div className="stat"><div className="stat-accent sa-act"></div><div className="stat-n sn-act">{activos}</div><div className="stat-l">Activos</div></div>
        <div className="stat"><div className="stat-accent sa-ina"></div><div className="stat-n sn-ina">{inactivos}</div><div className="stat-l">Inactivos</div></div>
        <div className="stat"><div className="stat-accent sa-sus"></div><div className="stat-n sn-sus">{suspendidos}</div><div className="stat-l">Suspendidos</div></div>
      </div>

      {/* ── TOOLBAR ── */}
      <div className="toolbar">
        <div className="search-box">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
          <input 
            type="text" 
            placeholder="Buscar por nombre o placa..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>
        <select className="fsel">
          <option>Todos los estados</option>
          <option>Activo</option>
          <option>Inactivo</option>
        </select>
        <div className="count-pill">{conductoresFiltrados.length} resultados</div>
      </div>

      {/* ── TABLE ── */}
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Taxista</th>
              <th>Placa</th>
              <th>N.° interno</th>
              <th>Teléfono</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {conductoresFiltrados.length === 0 ? (
              <tr>
                <td colSpan={6} style={{ textAlign: 'center', padding: '40px', color: '#8fa886', fontWeight: 600 }}>
                  No se encontraron taxistas para "{busqueda}"
                </td>
              </tr>
            ) : (
              conductoresFiltrados.map((c) => (
                <tr className="tr-row" key={c._id}>
                  <td>
                    <div className="nc">
                      <div className="av" style={{ background: '#e3f5d8', color: '#1a4d0f', borderColor: '#b8e09a' }}>
                        {c.nombre.substring(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <div className="nm">{c.nombre}</div>
                        <div className="nsub">Afiliado a la flota</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="placa">{c.placa}</span></td>
                  <td><span className="ni">{c.numeroInterno}</span></td>
                  <td><span className="tel">{c.telefono}</span></td>
                  <td>
                    <span className={`badge ${c.estado === 'ACTIVO' ? 'b-act' : (c.estado === 'SUSPENDIDO' ? 'b-sus' : 'b-ina')}`}>
                      {c.estado}
                    </span>
                  </td>
                  <td>
                    <div className="acts">
                      <button className="ai ai-e" onClick={() => navigate(`/editar/${c._id}`)}>
                        <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg> Editar
                      </button>
                      <button className="ai ai-d" onClick={() => setConductorAEliminar(c)}>
                        <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6M9 6V4h6v2"/></svg> Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* ── MODAL DE ELIMINAR ── */}
      {conductorAEliminar && (
        <div className="overlay">
          <div className="modal">
            <div className="modal-stripe"></div>
            <div className="modal-body">
              <div className="danger-ring">
                <svg viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6M9 6V4h6v2"/></svg>
              </div>
              <div className="modal-title">Eliminar taxista</div>
              <div className="modal-desc">
                Estás a punto de eliminar a <strong>{conductorAEliminar.nombre}</strong>. Esta acción es irreversible.
              </div>
              <div className="confirm-lbl">Escribe <strong>ELIMINAR</strong> para confirmar:</div>
              <input 
                className="confirm-in" 
                type="text" 
                placeholder="ELIMINAR" 
                value={cedulaConfirmacion} 
                onChange={(e) => setCedulaConfirmacion(e.target.value)} // Ya no hay setErrorEliminar
              />
            </div>
            <div className="modal-footer">
              <button className="btn-cancel" onClick={() => {setConductorAEliminar(null); setCedulaConfirmacion('');}}>Cancelar</button>
              <button className="btn-save" style={{background: 'var(--danger)', color: 'white', boxShadow: '0 4px 12px rgba(214,48,49,.35)'}} onClick={confirmarEliminacion}>
                Sí, eliminar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};