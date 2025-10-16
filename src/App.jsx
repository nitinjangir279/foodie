import './App.css';
import { useState } from "react";
import { BrackLine } from './Components/BrackLine.jsx';
import Cake from './Components/Cake.jsx';
import Footer from './Components/Footer.jsx';
import Navbar from './Components/Navbar.jsx';
import Slider from './Components/Slider.jsx';
import TopItems from './Components/TopItems.jsx';
import Restaurants from './Components/Restaurants.jsx';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Recipes from './Components/Recipes.jsx';
import Review from './Components/Review.jsx';
import About from './Components/About.jsx';
import Contact from './Components/Contact.jsx';
import SignUp from './Components/SignUp.jsx';
import Login from './Components/Login.jsx'; // ✅ Import Login page
import AdminDashboard from "./Components/AdminDashboard";

function App() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <Router>
      {/* Navbar always visible */}
      <Navbar onSearch={setSearchQuery} />

      <Routes>
        {/* Home Page */}
        <Route
          path="/"
          element={
            <>
              <Slider />
              <TopItems searchQuery={searchQuery} />
              <BrackLine />
              <Cake searchQuery={searchQuery} />
              <Footer />
            </>
          }
        />

        {/* Other Pages */}
        <Route path="/restaurants" element={<Restaurants />} />
        <Route path="/recipes" element={<Recipes searchQuery={searchQuery} />} />
        <Route path="/review" element={<Review searchQuery={searchQuery} />} />
        <Route path="/about" element={<About searchQuery={searchQuery} />} />
        <Route path="/contact" element={<Contact searchQuery={searchQuery} />} />

        {/*Admin Login*/}
        <Route path="/admin" element={<AdminDashboard />} />

        {/* Auth Pages */}

        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<Login />} /> {/* ✅ Added Login Route */}
      </Routes>
    </Router>
  );
}

export default App;
