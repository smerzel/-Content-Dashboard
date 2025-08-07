import { useState, useContext, useEffect, useRef } from 'react';
import { NavLink, useNavigate } from "react-router-dom";
import { userContext } from "../App";
import "../style/Sidebar.css";
import * as DBAPI from '../DBAPI.JS';

function Sidebar() {
  const navigate = useNavigate();
  const { currentUser, setCurrentUser } = useContext(userContext);
   
  if (!currentUser) {
    return null
  }

  const logOut = (event) => {
    event.preventDefault();
    setCurrentUser(null); // איפוס currentUser
    localStorage.removeItem("currentUser"); // מחיקת המשתמש מ-localStorage
    navigate("/logIn", { replace: true }); // ניתוב ל-login עם מחיקת היסטוריה
  };

 

  return (
    <div className="sidebar">
      <button onClick={logOut}>Log out</button>
      <nav>
        <NavLink
          to={`/user/${currentUser.id}/home`}
          className={({ isActive }) => (isActive ? "active-link" : "")}
        >
          Home
        </NavLink>
        <NavLink
          to={`/user/${currentUser.id}/home/info`}
          className={({ isActive }) => (isActive ? "active-link" : "")}
        >
          Info
        </NavLink>
        <NavLink
          to={`/user/${currentUser.id}/home/todos`}
          className={({ isActive }) => (isActive ? "active-link" : "")}
        >
          To dos
        </NavLink>
        <NavLink
          to={`/user/${currentUser.id}/home/posts`}
          className={({ isActive }) => (isActive ? "active-link" : "")}
        >
          Posts
        </NavLink>
        <NavLink
          to={`/user/${currentUser.id}/home/albums`}
          className={({ isActive }) => (isActive ? "active-link" : "")}
        >
          Albums
        </NavLink>
      </nav>
    </div>
  );
}

export default Sidebar;
