import { useState } from 'react'
import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import '../style/RegisterCantinue.css';
import * as DBAPI from '../DBAPI.JS';

function Register() {
  const usernameRef = useRef();
  const passwordRef = useRef();
  const passwordConfrimRef = useRef();
  const navigate = useNavigate();
  const [isRegisterOk, setIsRegisterOk] = useState(true);

  const registerConfrim = (event) => {
    event.preventDefault();
    const username = usernameRef.current.value;
    const password = passwordRef.current.value;
    const passwordConfrim = passwordConfrimRef.current.value;
  
    let isOk = true;
  
    DBAPI.getObjects('users', 'username', username, (json) => {
      if (json.length > 0) {
        console.log(json);
        isOk = false;
      }
  
      if (password !== passwordConfrim) {
        isOk = false;
      }
  
      if (isOk) {
        navigate("/registerCantinue", { state: { username, password } });
      } else {
        navigate('/logIn');
      }
    });
  };
  
  return (
    <form className="register-form" onSubmit={registerConfrim}>
      <h1>Register</h1>
      <input
        className="register-input"
        type="text"
        placeholder="userName"
        ref={usernameRef}
        required
      />
      <input
        className="register-input"
        type="password"
        placeholder="Password"
        ref={passwordRef}
        required
      />
      <input
        className="register-input"
        type="password"
        placeholder="PasswordConfirm"
        ref={passwordConfrimRef}
        required
      />
      <button type="submit" className="register-button">OK</button>
      <button
        type="button"
        className="signup-button"
        onClick={() => navigate('/logIn')}
      >
        log in
      </button>
    </form>
  )
}

export default Register;
