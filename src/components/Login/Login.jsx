/** @format */
import {useNavigate} from 'react-router-dom';
import './Login.css';
import {useState} from 'react';

function Login({newObj1, setLoggedInUser}) {
  const [error, setError] = useState ('');
  const navigateFromLogin = useNavigate ();

  const handleLoginSubmit = e => {
    e.preventDefault ();
    const formLogin = e.target.elements;

    const newObj2 = {
      id: new Date ().getTime ().toString (),
      loginUsername: formLogin.loginusername.value.trim (),
      loginPass: formLogin.loginpass.value.trim (),
    };

    if (!newObj2.loginUsername || !newObj2.loginPass) {
      setError ('Please fill in all fields');
      return;
    }

    if (
      !newObj1 ||
      (newObj2.loginUsername !== newObj1.userName &&
        newObj2.loginUsername !== newObj1.email) ||
      newObj2.loginPass !== newObj1.password
    ) {
      setError ('Invalid username/email or password');
      return;
    }

    setLoggedInUser (newObj2);
    setError ('');
    e.target.reset ();
    navigateFromLogin ('/profile');
  };

  return (
    <form
      onSubmit={handleLoginSubmit}
      className={error ? 'login-form error' : 'login-form'}
    >
      <h2>Login</h2>

      <div className="input-group">
        <span className="icon">📧</span>
        <input
          type="text"
          name="loginusername"
          placeholder="Username or Email"
        />
      </div>

      <div className="input-group">
        <span className="icon">🔒</span>
        <input type="password" name="loginpass" placeholder="Password" />
      </div>
      {error && <div className="error-message">{error}</div>}

      <button type="submit">
        Login
      </button>
    </form>
  );
}

export default Login;
