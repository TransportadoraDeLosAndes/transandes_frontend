import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import './Registrar.css'; // Usamos los mismos estilos premium

export const Editar = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  
  const [nombre, setNombre] = useState('');
  const [cedula, setCedula] = useState(''); // Agregado para mantener la cuadrícula igual
  const [telefono, setTelefono] = useState('');
  const [placa, setPlaca] = useState('');
  const [numeroInterno, setNumeroInterno] = useState('');
  const [estado, setEstado] = useState('ACTIVO');
  const [error, setError] = useState('');

  // Cargar los datos al entrar
  useEffect(() => {
    const cargarDatos = async () => {
      try {
        const token = localStorage.getItem('token_transandes');
        const respuesta = await axios.get(`https://transandes-backend.onrender.com/api/admin/conductores/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        const c = respuesta.data;
        setNombre(c.nombre || '');
        setCedula(c.cedula || '');
        setTelefono(c.telefono || '');
        setPlaca(c.placa || '');
        setNumeroInterno(c.numeroInterno || '');
        setEstado(c.estado || 'ACTIVO');
      } catch {
        setError('Error al cargar datos del taxista');
      }
    };
    cargarDatos();
  }, [id]);

  // Guardar los cambios
  const actualizarTaxista = async () => {
    try {
      const token = localStorage.getItem('token_transandes');
      await axios.put(`https://transandes-backend.onrender.com/api/admin/conductores/${id}`, {
        nombre, cedula, telefono, placa, numeroInterno, estado
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      navigate('/panel');
    } catch {
      setError('Error al actualizar el taxista. Verifica tu conexión.');
    }
  };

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
          <div><div className="logo-name">TRANSANDES S.A.S</div><div className="logo-sub">Transportadora de los Andes</div></div>
        </div>
        <div className="nav-user">
          <div><div className="u-role">Administrador</div><div className="u-name">Administrador</div></div>
          <div className="u-avatar">CM</div>
        </div>
      </div>

      {/* ── SUBBAR ── */}
      <div className="subbar">
        <div>
          <div className="sb-eyebrow">Taxistas &rsaquo; {nombre || 'Cargando...'}</div>
          <div className="sb-title">Editar taxista</div>
        </div>
        <button className="back-btn" onClick={() => navigate('/panel')}>
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
          Volver a la lista
        </button>
      </div>

      {/* ── BODY ── */}
      <div style={{ padding: '24px 28px' }}>
        {error && <p style={{ color: 'red', marginBottom: '10px', fontWeight: 'bold' }}>{error}</p>}
        
        <div className="fcard">
          <div className="fcard-hdr">
            <div className="fcard-icon"><svg viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></div>
            <div>
              <div className="fcard-title">Datos del conductor</div>
              <div className="fcard-sub">Modifica la información del taxista afiliado</div>
            </div>
          </div>
          
          <div className="fcard-body">
            <div className="fg">
              <div className="f s2">
                <label>Nombre completo <span className="req">*</span></label>
                <div className="fw">
                  <svg className="fw-icon" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                  <input type="text" value={nombre} onChange={(e) => setNombre(e.target.value)} />
                </div>
              </div>

              <div className="f">
                <label>Cédula de ciudadanía <span className="req">*</span></label>
                <div className="fw mono">
                  <svg className="fw-icon" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M8 8h.01M8 12h8M8 16h5"/></svg>
                  <input type="text" value={cedula} onChange={(e) => setCedula(e.target.value)} />
                </div>
              </div>

              <div className="f">
                <label>Teléfono <span className="req">*</span></label>
                <div className="fw">
                  <svg className="fw-icon" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.41 2 2 0 0 1 3.59 1h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.56a16 16 0 0 0 6.29 6.29l.92-.92a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                  <input type="text" value={telefono} onChange={(e) => setTelefono(e.target.value)} />
                </div>
              </div>

              <div className="f">
                <label>Placa del vehículo <span className="req">*</span></label>
                <div className="fw mono">
                  <svg className="fw-icon" viewBox="0 0 24 24"><rect x="1" y="3" width="15" height="13" rx="1"/><path d="M16 8h4l3 5v3h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
                  <input type="text" value={placa} onChange={(e) => setPlaca(e.target.value)} />
                </div>
              </div>

              <div className="f">
                <label>Número interno <span className="req">*</span></label>
                <div className="fw mono">
                  <svg className="fw-icon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg>
                  <input type="text" value={numeroInterno} onChange={(e) => setNumeroInterno(e.target.value)} />
                </div>
              </div>
            </div>

            <div className="sep"></div>

            <div className="estado-lbl">Estado actual</div>
            <div className="estado-row">
              <div className={`eo ${estado === 'ACTIVO' ? 'sel' : ''}`} onClick={() => setEstado('ACTIVO')}>
                <div className="eo-dot ed-a"></div>
                <div><div className="eo-name">Activo</div><div className="eo-desc">En servicio</div></div>
                <div className={`eo-check ${estado === 'ACTIVO' ? 'on' : ''}`}><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg></div>
              </div>
              <div className={`eo ${estado === 'INACTIVO' ? 'sel' : ''}`} onClick={() => setEstado('INACTIVO')}>
                <div className="eo-dot ed-i"></div>
                <div><div className="eo-name">Inactivo</div><div className="eo-desc">Sin operar</div></div>
                <div className={`eo-check ${estado === 'INACTIVO' ? 'on' : ''}`}><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg></div>
              </div>
              <div className={`eo ${estado === 'SUSPENDIDO' ? 'sel' : ''}`} onClick={() => setEstado('SUSPENDIDO')}>
                <div className="eo-dot ed-s"></div>
                <div><div className="eo-name">Suspendido</div><div className="eo-desc">Inhabilitado</div></div>
                <div className={`eo-check ${estado === 'SUSPENDIDO' ? 'on' : ''}`}><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg></div>
              </div>
            </div>
          </div>
          
          <div className="fcard-foot">
            <div className="foot-note">Los campos marcados con <strong>*</strong> son obligatorios</div>
            <div className="foot-btns">
              <button className="btn-cancel" onClick={() => navigate('/panel')}>Cancelar</button>
              <button className="btn-save" onClick={actualizarTaxista}>
                <svg viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                Actualizar taxista
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};