import { Routes, Route } from 'react-router';
import AppLayout from '@/components/AppLayout.tsx';
import AppsInventory from '@/pages/AppsInventory.tsx';
import Settings from '@/pages/Settings.tsx';
import AppsDiscovery from '@/pages/AppsDiscovery.tsx';

function App() {
  return (
    <Routes>
      <Route path="/" element={<AppLayout />}>
        <Route index element={<AppsDiscovery />}></Route>
        <Route path="invenotry" element={<AppsInventory />}></Route>
        <Route path="settings" element={<Settings />}></Route>
      </Route>
    </Routes>
  );
}

export default App;
