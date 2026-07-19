import { HashRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import AdminRoute from './components/AdminRoute';
import './firebaseConfig';

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/myadmin" element={<AdminRoute />} />
      </Routes>
    </HashRouter>
  )
}

export default App;
