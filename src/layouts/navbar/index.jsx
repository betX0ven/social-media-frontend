import css from "./style.module.css";

import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className={css.root}>
      <div className={css.nav_items}>
        <NavLink className={css.nav_item} to="/">
          Домой
        </NavLink>
        <NavLink className={css.nav_item} to="/chats">
          Чаты
        </NavLink>
        <NavLink className={css.nav_item} to="/profile">
          Профиль
        </NavLink>
        <NavLink className={css.nav_item} to="/friends">
          Друзья
        </NavLink>
        <NavLink className={css.nav_item} to="/settings">
          Настройки
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
