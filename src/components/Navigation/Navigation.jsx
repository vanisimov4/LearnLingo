import { NavLink } from 'react-router-dom';
import css from './Navigation.module.css';

export const Navigation = () => {
  return (
    <nav className={css.wrapper}>
      <NavLink className={css.link} to="/">
        Home
      </NavLink>
      <NavLink className={css.link} to="/teachers">
        Teachers
      </NavLink>
      {/* isLoggedIn &&  */}
      <NavLink className={css.link} to="/favorites">
        Favorites
      </NavLink>
    </nav>
  );
};
