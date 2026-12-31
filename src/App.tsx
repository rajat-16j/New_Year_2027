import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Nav } from './components/Nav';
import { LandingPage } from './pages/LandingPage';
import { MemoryListPage } from './pages/MemoryListPage';
import { LetterPage } from './pages/LetterPage';
import { PAGES } from './lib/memories';

function App() {
  return (
    <BrowserRouter>
      <Nav />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/letter" element={<LetterPage />} />
        {PAGES.map((p) => (
          <Route key={p.id} path={`/${p.id}`} element={<MemoryListPage page={p} />} />
        ))}
        <Route path="*" element={<LandingPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
