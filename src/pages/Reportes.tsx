import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import './Panel.css'; 
import { io } from 'socket.io-client';
import { toast } from 'sonner';

interface Viaje {
  _id: string;
  telefonoCliente: string;
  nombreCliente: string;
  tipoServicio: string;
  origen: string;
  destino: string;
  estadoViaje: string;
  fechaCreacion: string;
  calificacion?: number;
  comentarioCalificacion?: string;
  conductorDetalle?: {
    nombre: string;
    placa: string;
    numeroInterno: string;
  } | null;
}

export const Reportes = () => {
  const [viajes, setViajes] = useState<Viaje[]>([]);
  // 👉 1. NUEVOS ESTADOS: Para saber en qué página estamos y cuántas hay en total
  const [paginaActual, setPaginaActual] = useState(1);
  const [totalPaginas, setTotalPaginas] = useState(1);
  
  const navigate = useNavigate();

  useEffect(() => {
    const cargarViajes = async () => {
      const token = localStorage.getItem('token_transandes');
      if (!token) {
        navigate('/login');
        return;
      }
      try {
        // 👉 2. LA MAGIA: Le pedimos a la API exactamente la página que queremos
        const respuesta = await axios.get(`https://transandes-backend.onrender.com/api/admin/viajes?page=${paginaActual}&limit=10`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        // 👉 3. LEEMOS EL NUEVO FORMATO DEL BACKEND
        setViajes(respuesta.data.viajes);
        setTotalPaginas(respuesta.data.paginacion.totalPages || 1);
      } catch (err) {
        console.error("Error al cargar viajes:", err);
      }
    };

    cargarViajes(); 

    const socket = io('https://transandes-backend.onrender.com'); 

    socket.on('viajes_actualizados', () => {
      toast.info('Novedad en la tabla de viajes', {
        description: 'La tabla se ha actualizado en tiempo real.',
        duration: 3000,
      });
      cargarViajes(); 
    });

    return () => {
      socket.disconnect();
    };
  }, [navigate, paginaActual]); // 👉 IMPORTANTE: Le decimos a React que recargue si 'paginaActual' cambia

  const formatearFecha = (fechaISO: string) => {
    const opciones: Intl.DateTimeFormatOptions = { 
      day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' 
    };
    return new Date(fechaISO).toLocaleDateString('es-CO', opciones);
  };

  const renderEstrellas = (calificacion?: number) => {
    if (!calificacion) return null;
    const estrellasLlenas = '★'.repeat(calificacion);
    const estrellasVacias = '☆'.repeat(3 - calificacion);
    return (
      <div style={{ color: 'var(--sol)', fontSize: '14px', fontWeight: 900, letterSpacing: '1px' }}>
        {estrellasLlenas}<span style={{ color: 'var(--gray-200)' }}>{estrellasVacias}</span>
      </div>
    );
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
        <div className="nav-links">
          <Link to="/panel" className="nl">Taxistas</Link>
          <Link to="/reportes" className="nl on">Reportes</Link> 
        </div>
        <div className="nav-user">
          <div><div className="u-role">Administrador</div><div className="u-name">Administrador</div></div>
          <div className="u-avatar">CM</div>
        </div>
      </div>

      {/* ── PAGE HEADER ── */}
      <div className="page-header">
        <div>
          <div className="ph-eyebrow">Auditoría y Trazabilidad</div>
          <div className="ph-title">Historial de Viajes</div>
          <div className="ph-desc">Registro en tiempo real de los servicios y calificaciones</div>
        </div>
      </div>

      {/* ── TABLE ── */}
      <div className="table-wrap" style={{ marginTop: '20px' }}>
        <table>
          <thead>
            <tr>
              <th>Fecha y Hora</th>
              <th>Cliente</th>
              <th>Ruta</th>
              <th>Taxista</th>
              <th>Estado</th>
              <th>Reseña</th>
            </tr>
          </thead>
          <tbody>
            {viajes.length === 0 ? (
              <tr><td colSpan={6} style={{ textAlign: 'center', padding: '30px', color: '#8fa886' }}>Aún no hay viajes registrados o cargando...</td></tr>
            ) : (
              viajes.map((v) => {
                let claseBadge = 'b-ina'; 
                if (v.estadoViaje === 'COMPLETADO') claseBadge = 'b-act'; 
                if (v.estadoViaje === 'EN_CURSO' || v.estadoViaje === 'ASIGNADO') claseBadge = 'b-act'; 
                if (v.estadoViaje === 'CANCELADO') claseBadge = 'b-sus'; 
                if (v.estadoViaje === 'PENDIENTE') claseBadge = 'b-ina'; 

                return (
                  <tr className="tr-row" key={v._id}>
                    <td><span style={{ fontWeight: 600, color: 'var(--gray-800)' }}>{formatearFecha(v.fechaCreacion)}</span></td>
                    
                    <td>
                      <div className="nm">{v.nombreCliente}</div>
                      <div className="tel" style={{ fontSize: '11px'}}>{v.telefonoCliente}</div>
                    </td>
                    
                    <td>
                      <div style={{ fontSize: '12px', color: 'var(--gray-800)', fontWeight: 700 }}>A: {v.destino}</div>
                      <div style={{ fontSize: '11px', color: 'var(--gray-400)' }}>De: {v.origen}</div>
                    </td>
                    
                    <td>
                      {v.conductorDetalle ? (
                        <div>
                          <div className="nm">{v.conductorDetalle.nombre}</div>
                          <div className="nsub"><span className="ni" style={{ padding: '2px 6px', fontSize: '11px'}}>{v.conductorDetalle.numeroInterno}</span> • {v.conductorDetalle.placa}</div>
                        </div>
                      ) : (
                        <span style={{ color: 'var(--warn)', fontWeight: 700, fontSize: '12px' }}>Sin asignar</span>
                      )}
                    </td>
                    
                    <td>
                      <span className={`badge ${claseBadge}`}>
                        {v.estadoViaje}
                      </span>
                    </td>

                    <td style={{ maxWidth: '150px' }}>
                      {v.calificacion ? (
                        <div>
                          {renderEstrellas(v.calificacion)}
                          {v.comentarioCalificacion && (
                            <div 
                              style={{ fontSize: '11px', color: 'var(--gray-400)', fontStyle: 'italic', marginTop: '3px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }} 
                              title={v.comentarioCalificacion}
                            >
                              "{v.comentarioCalificacion}"
                            </div>
                          )}
                        </div>
                      ) : (
                        <span style={{ fontSize: '11px', color: 'var(--gray-200)', fontWeight: 600 }}>Sin reseña</span>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* 👉 4. LOS BOTONES DE PAGINACIÓN */}
      {totalPaginas > 1 && (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '15px', marginTop: '20px', marginBottom: '40px' }}>
          <button 
            onClick={() => setPaginaActual(paginaActual - 1)} 
            disabled={paginaActual === 1}
            style={{ padding: '8px 16px', borderRadius: '8px', border: '1px solid #d1d5db', background: paginaActual === 1 ? '#f3f4f6' : 'white', cursor: paginaActual === 1 ? 'not-allowed' : 'pointer', color: '#374151', fontWeight: 600 }}
          >
            Anterior
          </button>
          
          <span style={{ color: '#4b5563', fontWeight: 500, fontSize: '14px' }}>
            Página <strong>{paginaActual}</strong> de {totalPaginas}
          </span>
          
          <button 
            onClick={() => setPaginaActual(paginaActual + 1)} 
            disabled={paginaActual === totalPaginas}
            style={{ padding: '8px 16px', borderRadius: '8px', border: '1px solid #d1d5db', background: paginaActual === totalPaginas ? '#f3f4f6' : 'white', cursor: paginaActual === totalPaginas ? 'not-allowed' : 'pointer', color: '#374151', fontWeight: 600 }}
          >
            Siguiente
          </button>
        </div>
      )}

    </div>
  );
};