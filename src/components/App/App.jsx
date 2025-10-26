import { Routes, Route } from 'react-router-dom';
import { lazy, Suspense } from 'react';
// import { useState } from 'react';
// import reactLogo from './assets/react.svg';
// import viteLogo from '/vite.svg';

import Layout from '../Layout/Layout.jsx';
import css from './App.module.css';

const HomePage = lazy(() => import('../../pages/homePage/HomePage.jsx'));
const TeachersPage = lazy(() =>
  import('../../pages/teachersPage/TeachersPage.jsx')
);
const FavoritesPage = lazy(() =>
  import('../../pages/favoritesPage/FavoritesPage.jsx')
);

function App() {
  // const [count, setCount] = useState(0);

  return (
    <Layout className={css.wrapper}>
      <h1>Unlock your potential with the best language tutors</h1>
      <Suspense fallback={<div>Loading...</div>}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/teachers" element={<TeachersPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
        </Routes>
      </Suspense>
    </Layout>
  );
}

export default App;
