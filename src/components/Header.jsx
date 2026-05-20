import { useAuth } from '../contexts/AuthContext.jsx';
import { useTheme } from '../contexts/ThemeContext.jsx';

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const { user, isAuthenticated, login, logout } = useAuth();

  return (
    <header className="app-header">
      <div>
        <p className="eyebrow">Practica guiada</p>
        <h1>React Hooks y ciclo de renderizado</h1>
      </div>

      <div className="header-actions" aria-label="Controles globales">
        <button type="button" className="ghost-button" onClick={toggleTheme}>
          {theme === 'light' ? 'Tema oscuro' : 'Tema claro'}
        </button>
        <button
          type="button"
          className="primary-button"
          onClick={isAuthenticated ? logout : login}
        >
          {isAuthenticated ? `Salir: ${user.name}` : 'Iniciar sesion'}
        </button>
      </div>
    </header>
  );
}
