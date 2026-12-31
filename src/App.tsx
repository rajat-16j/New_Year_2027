
import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

import { Nav } from './components/Nav';
import { LandingPage } from './pages/LandingPage';
import { MemoryListPage } from './pages/MemoryListPage';
import { LetterPage } from './pages/LetterPage';
import { PAGES } from './lib/memories';

// =============================================
// MANUAL DATE & TIME CONFIGURATION
// =============================================

// CHANGE DATE AND TIME ONLY HERE
// Timezone: Indian Standard Time (IST)

const TARGET_DATE = '2026-12-31';
const TARGET_TIME = '24:00:00';

// =============================================

const TARGET_TIMESTAMP = new Date(
  `${TARGET_DATE}T${TARGET_TIME}+05:30`
).getTime();

function App() {

  // Single shared clock for the entire application
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {

    const timer = setInterval(() => {
      setNow(Date.now());
    }, 250);

    return () => clearInterval(timer);

  }, []);

  // Shared countdown status
  const celebrated = now >= TARGET_TIMESTAMP;

  return (
    <BrowserRouter>

      {/* Navbar appears only after countdown */}
      {celebrated && <Nav />}

      <Routes>

        <Route
          path="/"
          element={
            <LandingPage
              now={now}
              target={TARGET_TIMESTAMP}
            />
          }
        />

        <Route
          path="/letter"
          element={<LetterPage />}
        />

        {PAGES.map((p) => (
          <Route
            key={p.id}
            path={`/${p.id}`}
            element={<MemoryListPage page={p} />}
          />
        ))}

        <Route
          path="*"
          element={
            <LandingPage
              now={now}
              target={TARGET_TIMESTAMP}
            />
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;
