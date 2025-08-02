// Calea fisierului: src/App.tsx
import { Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import HomePage from './pages/HomePage';
import CalendarPage from './pages/CalendarPage';
import RugaciuniPage from './pages/RugaciuniPage';
import ScripturaPage from './pages/ScripturaPage';
import RadioPage from './pages/RadioPage';
import CartiAudioPage from './pages/CartiAudioPage';
import VietileSfintilorPage from './pages/VietileSfintilorPage';
import RanduialaPage from './pages/RanduialaPage';
import HartaPage from './pages/HartaPage';
import ApologeticaPage from './pages/ApologeticaPage';
import AnuarPage from './pages/AnuarPage';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/calendar" element={<CalendarPage />} />
        <Route path="/rugaciuni" element={<RugaciuniPage />} />
        <Route path="/scriptura" element={<ScripturaPage />} />
        <Route path="/radio" element={<RadioPage />} />
        <Route path="/carti-audio" element={<CartiAudioPage />} />
        <Route path="/vietile-sfintilor" element={<VietileSfintilorPage />} />
        <Route path="/randuiala-bisericeasca" element={<RanduialaPage />} />
        <Route path="/harta" element={<HartaPage />} />
        <Route path="/pentru-sectanti" element={<ApologeticaPage />} />
        <Route path="/anuar-2025" element={<AnuarPage />} />
      </Routes>
    </Layout>
  );
}
export default App;
