import Header from './components/Header';
import ProfileList from './components/ProfileList';
import './styles.css';

export default function App() {
  return (
    <div className="main-app-container">
      <Header />
      <ProfileList />
    </div>
  );
}
