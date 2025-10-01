/** @format */
import './Profile.css';
import img from '../../assets/images/prof.png';
import {useLocation} from 'react-router-dom';

function Profile () {
  const location = useLocation ();

  if (!location.state)
    return <div className="login-txt">Please login first</div>;
  return (
    <div className="Profile">
      <img src={img} alt="" />
      <div>
        <p>
          <span className="title">Username/E-mail:</span>
          {location.state.loginUsername}
        </p>
        <p><span className="title">E-mail:</span> {location.state.email}</p>
        <p><span className="title">Age:</span> {location.state.age}</p>
        <p><span className="title">Address:</span> {location.state.address}</p>
      </div>
    </div>
  );
}

export default Profile;
