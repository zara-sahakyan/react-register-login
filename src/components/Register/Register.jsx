/** @format */
import {useState} from 'react';
import './Register.css';
import {useNavigate} from 'react-router-dom';

function Register({setRegisteredUser}) {
  const [error, setError] = useState (false);
  const navigateFromRegister = useNavigate ();

  const handleSubmit = e => {
    e.preventDefault ();
    const formReg = e.target.elements;

    const newObj1 = {
      id: new Date ().getTime ().toString (),
      userName: formReg.username.value,
      email: formReg.email.value,
      password: formReg.password.value,
      age: formReg.age.value,
      address: formReg.address.value,
    };
    if (
      !newObj1.userName ||
      !newObj1.age ||
      !newObj1.address ||
      !newObj1.email ||
      !newObj1.password
    ) {
      setError ('Please fill in all fields');
      return;
    }

    setRegisteredUser (newObj1);
    navigateFromRegister ('/login');
    e.target.reset ();
  };

  return (
    <form onSubmit={handleSubmit} className={error ? 'error' : ''}>
      <h2>Register</h2>
      <div>
        <label>Username:</label>
        <input type="text" name="username" placeholder="username" />
      </div>
      <div>
        <label>Age:</label>
        <input type="number" name="age" placeholder="age" />
      </div>
      <div>
        <label>Address:</label>
        <input type="text" name="address" placeholder="address" />
      </div>
      <div>
        <label>Email:</label>
        <input type="email" name="email" placeholder="email" />
      </div>
      <div>
        <label>Password:</label>
        <input type="password" name="password" placeholder="password" />
      </div>
      {error && <div className="error-message">{error}</div>}
      <button type="submit">Register</button>
    </form>
  );
}

export default Register;
