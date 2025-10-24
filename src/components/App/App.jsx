import { Routes, Route } from 'react-router-dom';
// import { useState } from 'react';
// import reactLogo from './assets/react.svg';
// import viteLogo from '/vite.svg';
import HomePage from '../../pages/homePage/HomePage';
import TeachersPage from '../../pages/teachersPage/TeachersPage';
import FavoritesPage from '../../pages/favoritesPage/FavoritesPage';
import './App.css';

function App() {
  // const [count, setCount] = useState(0);

  return (
    <>
      test
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/teachers" element={<TeachersPage />} />
        <Route path="/favorites" element={<FavoritesPage />} />
      </Routes>
    </>
  );
}

export default App;
