import { useAuth } from '../contexts/AuthContext.jsx';
import { useTheme } from '../contexts/ThemeContext.jsx';
import { useRenderCount } from '../hooks/useRenderCount.js';

export function ProfilePanel() {
  const { user, isAuthenticated } = useAuth();
  const { theme } = useTheme();
  const renderCount = useRenderCount();

  return (
    <section className="profile-panel">
      <div>
        <p className="eyebrow">useContext separado por dominio</p>
        <h2>Sesion y tema global</h2>
      </div>

      <dl className="profile-data">
        <div>
          <dt>Sesion</dt>
          <dd>{isAuthenticated ? user.name : 'Invitado'}</dd>
        </div>
        <div>
          <dt>Rol</dt>
          <dd>{isAuthenticated ? user.role : 'Sin rol activo'}</dd>
        </div>
        <div>
          <dt>Tema</dt>
          <dd>{theme}</dd>
        </div>
        <div>
          <dt>Renderizados</dt>
          <dd>{renderCount}</dd>
        </div>
      </dl>
    </section>
  );
}
