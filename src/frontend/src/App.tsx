import { useEffect } from 'react';
import ProposalPage from './pages/ProposalPage';
import { ThemeProvider } from 'next-themes';
import { Toaster } from '@/components/ui/sonner';

function App() {
  useEffect(() => {
    document.title = 'JustForYouAnandika';
  }, []);

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} forcedTheme="dark">
      <ProposalPage />
      <Toaster />
    </ThemeProvider>
  );
}

export default App;
