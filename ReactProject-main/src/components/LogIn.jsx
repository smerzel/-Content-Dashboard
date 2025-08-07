import { useState, useContext, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { userContext } from '../App';
import '../style/LogIn.css';
import * as DBAPI from '../DBAPI.JS';

function LogIn() {
  const { currentUser, setCurrentUser } = useContext(userContext);
  const [message, setMessage] = useState('');

  const usernameRef = useRef();
  const passwordRef = useRef();
  const navigate = useNavigate();


  const logInConfirm = (event) => {
    event.preventDefault();
    const username = usernameRef.current.value;
    const password = passwordRef.current.value;

    //בדיקה אם המשתמש קיים
    DBAPI.getFilter('users', (json) => {
      if (json.length > 0) {
        setMessage('המשתמש קיים:');
        delete json[0].website
        localStorage.setItem('currentUser', JSON.stringify(json[0]));
        setCurrentUser(json[0]); 
        navigate(`/user/${json[0].id}/home`); 
      } else {
        setMessage('לא נמצא משתמש עם הנתונים שסיפקת');
        navigate('/register');
      }
    } ,'username', username,'website', password)

  };

  return (
    <form className="login-form" onSubmit={logInConfirm}>
      <h1>LogIn</h1>
      <input
        className="login-input"
        type="text"
        placeholder="userName"
        ref={usernameRef}
        required
      />

      <input
        className="login-input"
        type="password"
        placeholder="Password"
        ref={passwordRef}
        required
      />
      <button type="submit" className="login-button">OK</button>
      <h1>{message}</h1>
      <button
        type="button"
        className="signup-button"
        onClick={() => navigate('/register')}
      >
        sign up
      </button>
    </form>
  );
}

export default LogIn;

