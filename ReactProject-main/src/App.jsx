import { useState, useContext, useEffect, createContext } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LogIn from "./components/LogIn";
import Register from "./components/Register";
import RegisterCantinue from "./components/RegisterCantinue";
import Home from "./components/Home";
import Todos from "./components/Todos";
import Posts from "./components/Posts";
import Albums from "./components/Albums";
import Photos from "./components/Photos";
import Layout from "./components/Layout";
import Info from "./components/Info"
import "./App.css";
import * as DBAPI from "./DBAPI.js";

export const userContext = createContext(null);

function ProtectedRoute({ children }) {
  const { currentUser } = useContext(userContext);
  if (currentUser)
    return children
  else
    return <Navigate to="/logIn" replace />;
}
function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true); // מצב טעינה

  useEffect(() => {
    const user = DBAPI.getUser();
    if (user) {
      setCurrentUser(user);  // עדכון המשתמש ב-state
    }
    setIsLoading(false); // לאחר סיום הטעינה
  }, []);  // רק בהתחלה

  return (
    <BrowserRouter>
      <userContext.Provider value={{ currentUser, setCurrentUser }}>
        {/* לא מציג את ה-Routes לפני ש-`currentUser` נטען */}
        {isLoading ? (
          <div>Loading...</div>
        ) : (
          <Routes>
            {/* מסלולי התחברות */}
            <Route path="/" element={<Navigate to="/logIn" replace />} />
            <Route path="/logIn" element={<LogIn />} />
            <Route path="/register" element={<Register />} />
            <Route path="/registerCantinue" element={<RegisterCantinue />} />

            {/* Layout */}
            <Route element={<Layout />}>
              {/* Protected routes */}
              <Route
                path="/user/:userID/home"
                element={
                  <ProtectedRoute>
                    <Home />
                  </ProtectedRoute>
                }
              >
                <Route path="info" element={<Info />}></Route>
                <Route path="posts" element={<Posts />}>
                  <Route path="new" element={<Posts />} />
                  <Route path=":postId/update" element={<Posts />} />
                  <Route path=":postId" element={<Posts />} />
                  <Route path=":postId/comments" element={<Posts />} />
                  <Route path=":postId/comments/new" element={<Posts />} />
                  <Route path=":postId/comments/:commentId/update" element={<Posts />} />
                </Route>
                <Route path="todos" element={<Todos />} >
                  <Route path="new" element={<Todos />} />
                  <Route path=":todoId/update" element={<Todos />} />
                </Route>
                <Route path="albums" element={<Albums />} >

                  <Route path="new" element={<Albums />} />

                </Route>
                <Route path="albums/:albumId/photos" element={<Photos />} />
                <Route path="albums/:albumId/photos/:photoId/update" element={<Photos />} />
                <Route path="albums/:albumId/photos/new" element={<Photos />} />
                {/* </Route> */}
              </Route>
            </Route>
          </Routes>
        )}
      </userContext.Provider>
    </BrowserRouter>
  );
}
export default App;