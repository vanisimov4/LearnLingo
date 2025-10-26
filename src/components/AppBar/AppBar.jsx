import { NavLink } from 'react-router-dom';

import Logo from '../Logo/Logo';
import { Navigation } from '../Navigation/Navigation';
import { AuthNav } from '../AuthNav/AuthNav';

import css from './AppBar.module.css';

export default function AppBar() {
  return (
    <header className={css.header}>
      <div className={css.wrapper}>
        <Logo className={css.logo} />
        <Navigation />
      </div>
      <AuthNav />
    </header>
  );
}
