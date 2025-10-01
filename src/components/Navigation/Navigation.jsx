/** @format */

import {NavLink} from 'react-router-dom';
import './Navigation.css';

function Navigation () {
  return (
    <ul className="menu">
      <li><NavLink to="/">Register</NavLink></li>
      <li className="last-btn">
        <NavLink to="/login">Login</NavLink>
      </li>

      <li className="prof-btn">
        <NavLink to="/profile">Profile</NavLink>
      </li>
    </ul>
  );
}

export default Navigation;
