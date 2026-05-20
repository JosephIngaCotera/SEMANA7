import { AuthProvider } from './contexts/AuthContext.jsx';
import { ThemeProvider, useTheme } from './contexts/ThemeContext.jsx';
import { Header } from './components/Header.jsx';
import { PostExplorer } from './components/PostExplorer.jsx';
import { ProfilePanel } from './components/ProfilePanel.jsx';
import { TaskBoard } from './components/TaskBoard.jsx';

function AppShell() {
  const { theme } = useTheme();

  return (
    <div className="app" data-theme={theme}>
      <Header />
      <main className="layout">
        <ProfilePanel />
        <PostExplorer />
        <TaskBoard />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppShell />
      </AuthProvider>
    </ThemeProvider>
  );
}
