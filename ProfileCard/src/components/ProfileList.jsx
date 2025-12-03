import ProfileCard from './ProfileCard';
import profileData from '../profileData'; // Importa el array de datos

const ProfileList = () => {
  return (
    //Array de perfiles
    <div className="profile-list-container">
      {profileData.map(profile => (
        <ProfileCard 
          key={profile.id}
          nombre={profile.nombre}
          profesion={profile.profesion}
          descripcion={profile.descripcion}
        />
      ))}
    </div>
  );
};

export default ProfileList;