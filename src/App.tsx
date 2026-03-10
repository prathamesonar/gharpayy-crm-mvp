import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';

import { Dashboard } from './pages/Dashboard';
import { LeadCapture } from './pages/LeadCapture';
import { Pipeline } from './pages/Pipeline';
import { LeadsList } from './pages/LeadsList';
import { Visits } from './pages/Visits';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          {/* Public Route */}
          <Route path="/capture" element={<LeadCapture />} />

          {/* Protected Routes mapped to Layout */}
          <Route element={<Layout />}>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/pipeline" element={<Pipeline />} />
            <Route path="/leads" element={<LeadsList />} />
            <Route path="/visits" element={<Visits />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
