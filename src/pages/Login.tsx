import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './Login.css'; // Conectamos los nuevos estilos

export const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  // Estado visual para el checkbox de recordarme (solo estético por ahora)
  const [recordarme, setRecordarme] = useState(true);
  
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // 🚀 Apuntando al puerto 3333 de tu backend
      const respuesta = await axios.post('https://transandes-backend.onrender.com/api/admin/login', {
        username,
        password
      });

      localStorage.setItem('token_transandes', respuesta.data.token);
      navigate('/panel');
    } catch {
      setError('Credenciales incorrectas o error de conexión.');
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-page">
        {/* ── LEFT PANEL (Branding) ── */}
        <div className="login-left">
          <div className="left-top">
            <div className="logo-wrap">
              <div className="logo-ring">
                <svg viewBox="0 0 48 48" fill="none">
                  <path d="M6 36 L16 18 L22 28 L28 16 L42 36 Z" fill="#1a4d0f" opacity=".9"/>
                  <path d="M6 36 L16 18 L22 28" fill="#6abf3e" opacity=".6"/>
                  <circle cx="32" cy="14" r="6" fill="#f5c518"/>
                  <line x1="32" y1="5" x2="32" y2="2" stroke="#f5c518" strokeWidth="2" strokeLinecap="round"/>
                  <line x1="40" y1="8" x2="42.5" y2="5.5" stroke="#f5c518" strokeWidth="2" strokeLinecap="round"/>
                  <line x1="43" y1="16" x2="46" y2="16" stroke="#f5c518" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M18 42 Q24 30 30 42" fill="#333" opacity=".8"/>
                  <line x1="24" y1="33" x2="24" y2="40" stroke="#f5c518" strokeWidth="1.5" strokeDasharray="2,2"/>
                </svg>
              </div>
              <div>
                <div className="logo-n1">TRANSANDES S.A.S</div>
                <div className="logo-n2">Transportadora de los Andes</div>
              </div>
            </div>

            <div className="left-headline">
              Gestiona tu flota<br/>de taxistas <span>fácil</span><br/>y seguro.
            </div>
            <div className="left-sub">Sistema administrativo de conductores afiliados. Paipa, Boyacá, Colombia.</div>
          </div>

          <div className="features">
            <div className="feat">
              <div className="feat-dot">
                <svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>
              </div>
              <div>
                <div className="feat-title">Registro de taxistas</div>
                <div className="feat-desc">Crea, edita y gestiona conductores afiliados</div>
              </div>
            </div>
            <div className="feat">
              <div className="feat-dot">
                <svg viewBox="0 0 24 24"><rect x="1" y="3" width="15" height="13" rx="1"/><path d="M16 8h4l3 5v3h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
              </div>
              <div>
                <div className="feat-title">Control vehicular</div>
                <div className="feat-desc">Placas, números internos y estado de flota</div>
              </div>
            </div>
            <div className="feat">
              <div className="feat-dot">
                <svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
              </div>
              <div>
                <div className="feat-title">Reportes y auditoría</div>
                <div className="feat-desc">Historial de cambios y trazabilidad completa</div>
              </div>
            </div>
          </div>

          <div className="left-bottom">
            <div className="road-deco"></div>
            <div className="company-full"><strong>TRANSANDES S.A.S</strong> · Paipa, Boyacá · Colombia · NIT 900.XXX.XXX-X</div>
          </div>
        </div>

        {/* ── RIGHT PANEL (Formulario) ── */}
        <div className="login-right">
          <div className="form-eyebrow">Bienvenido</div>
          <div className="form-title">Inicia sesión</div>
          <div className="form-sub">Ingresa tus credenciales para acceder al sistema</div>

          {/* Formulario */}
          <form onSubmit={handleLogin}>
            <div className="field">
              <label>Usuario o correo electrónico</label>
              <div className="fw">
                <svg className="fw-ic" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                <input 
                  type="text" 
                  placeholder="Ej. admin_transandes" 
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>
            </div>

            <div className="field">
              <label>Contraseña</label>
              <div className="fw">
                <svg className="fw-ic" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                <input 
                  type="password" 
                  placeholder="Tu contraseña" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <svg className="fw-eye" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
              </div>
            </div>

            {/* Error Message */}
            {error && <p style={{ color: 'var(--danger)', fontSize: '13px', fontWeight: 700, marginBottom: '15px' }}>{error}</p>}

            <div className="field-row">
              <label className="remember" onClick={() => setRecordarme(!recordarme)}>
                <div className={`cb ${recordarme ? 'on' : ''}`}>
                  <svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
                <span className="remember-lbl">Recordarme</span>
              </label>
              <a className="forgot">¿Olvidaste tu contraseña?</a>
            </div>

            <button type="submit" className="btn-login">
              <svg viewBox="0 0 24 24"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>
              Ingresar al sistema
            </button>
          </form>

          <div className="divider">
            <div className="div-line"></div>
            <span className="div-txt">¿Nuevo en el sistema?</span>
            <div className="div-line"></div>
          </div>

          <div className="register-link">
            ¿No tienes cuenta? <a>Solicitar acceso</a>
          </div>

          <div className="bottom-badge">
            <div className="bb-icon">
              <svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            </div>
            <div className="bb-text"><strong>Acceso seguro y cifrado.</strong> Solo personal autorizado de TransAndes S.A.S puede ingresar.</div>
          </div>
        </div>
      </div>
    </div>
  );
};