import './App.css';
import { useState } from 'react';
import Navbar from './Components/Navbar/Navbar';
import LoginPopUp from './Components/login/Login';
import Home from './Components/Home';
import {Routes , Route} from 'react-router-dom'

function App() {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <div>
      <Navbar setShowLogin={setShowLogin} />
      <Routes>
        <Route path='' element={<Home/>} />
      </Routes>
      {showLogin && <LoginPopUp setShowLogin={setShowLogin} />}
    </div>
  );
}

export default App;
