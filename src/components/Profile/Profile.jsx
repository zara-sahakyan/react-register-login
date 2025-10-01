/** @format */
import './Profile.css';
import img from '../../assets/images/prof.png';

function Profile({newObj2, newObj1}) {
  if (!newObj2) return <div className="login-txt">Please login first</div>;
  return (
    <div className="Profile">
      <img src={img} alt="" />
      <div>
        <p>
          <span className="title">Username/E-mail:</span>
          {' '}
          {newObj2.loginUsername}
        </p>
        <p><span className="title">E-mail:</span> {newObj1.email}</p>
        <p><span className="title">Age:</span> {newObj1.age}</p>
        <p><span className="title">Address:</span> {newObj1.address}</p>
      </div>
    </div>
  );
}

export default Profile;
