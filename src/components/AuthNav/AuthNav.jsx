import { NavLink } from 'react-router-dom';
import css from './AuthNav.module.css';

export const AuthNav = () => {
  return (
    /// замість лінків, потрібно викликати попап-вікна
    <div>
      <NavLink className={css.link} to="/login">
        Log In
      </NavLink>
      <NavLink className={css.link} to="/register">
        Registration
      </NavLink>
    </div>
  );
};
