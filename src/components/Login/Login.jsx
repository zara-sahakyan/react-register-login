/** @format */
import {useLocation, useNavigate} from 'react-router-dom';
import './Login.css';
import {useState} from 'react';

function Login () {
  const [error, setError] = useState ('');
  const navigateFromLogin = useNavigate ();

  const location = useLocation ();
  const handleLoginSubmit = e => {
    e.preventDefault ();
    const formLogin = e.target.elements;

    const loginObj = {
      id: new Date ().getTime ().toString (),
      loginUsername: formLogin.loginusername.value,
      loginPass: formLogin.loginpass.value,
    };

    if (!loginObj.loginUsername || !loginObj.loginPass) {
      setError ('Please fill in all fields');
      return;
    }

    if (
      !location.state ||
      (loginObj.loginUsername !== location.state.userName &&
        loginObj.loginUsername !== location.state.email) ||
      loginObj.loginPass !== location.state.password
    ) {
      setError ('Invalid username/email or password');
      return;
    }

    setError ('');
    e.target.reset ();
    navigateFromLogin ('/profile', {state: location.state});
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
