import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import TugasPage from './pages/TugasPage';
import TugasDetail from './pages/TugasDetail';
import MataKuliahPage from './pages/MataKuliahPage';

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tugas" element={<TugasPage />} />
          <Route path="/tugas/:id" element={<TugasDetail />} />
          <Route path="/mata-kuliah" element={<MataKuliahPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
