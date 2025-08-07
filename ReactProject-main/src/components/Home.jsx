import { useState, useEffect, useContext } from "react";
import { userContext } from "../App";
import { Outlet } from "react-router-dom";
import '../style/Home.css';
import Sidebar from "./sidebar";

function Home() {
  const [username, setUsername] = useState("");
  const { currentUser } = useContext(userContext);

  useEffect(() => {
    if (currentUser) {
      setUsername(currentUser.name);
    }
  }, [currentUser]);

  
  return (
    <div className="home-container">
      <Sidebar />
      <div className="home-content">
        <div className="header">
          {username && <h3>WELCOME TO {username}</h3>}
        </div>
        <Outlet />
      </div>
    </div>
  );
}

export default Home;
