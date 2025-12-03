import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/header/Header.jsx';
import Home from './pages/home/Home.jsx';
import Contact from './pages/contact/Contact.jsx';
import Footer from './components/footer/Footer.jsx';
import WashPrograms from './components/wash/WashPrograms.jsx';
import Climate from './components/climate/Climate.jsx';
import Mental from './components/mental/Mental.jsx';
import Maternal from './components/maternal/Maternal.jsx';
import Updates from './pages/updates/Updates.jsx';
import Nutrition from './components/nutrition/Nutrition.jsx';
import Waste from './components/waste/Waste.jsx';
import Login from './pages/login/Login.jsx';
import EnrollmentForm from './pages/enrol/EnrollmentForm.jsx';
import ThankYouPage from './pages/enrol/ThankYouPage.jsx';

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/wash-programs" element={<WashPrograms />} />
        <Route path="/climate" element={<Climate />} />
        <Route path="/mental" element={<Mental />} />
        <Route path="/maternal" element={<Maternal />} />
        <Route path="/updates" element={<Updates />} />
        <Route path="/nutrition" element={<Nutrition />} />
        <Route path="/waste-management" element={<Waste />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/" element={<Login />} />
        <Route path="/enrol" element={<EnrollmentForm />} />
        <Route path="/thank-you" element={<ThankYouPage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
