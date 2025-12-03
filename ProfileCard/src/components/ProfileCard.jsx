import '../styles.css'; 

const ProfileCard = ({ nombre, profesion, descripcion }) => {
  return (
    <div className="profile-card">
      <h2 className="card-title">{nombre}</h2>
      <p className="card-subtitle">{profesion}</p>
      <p className="card-description">{descripcion}</p>
    </div>
  );
};

export default ProfileCard;