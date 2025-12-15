import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import CompanyList from "./components/CompanyList";
import CompanyDetails from "./components/CompanyDetails";
import Gallery from "./components/Gallery";
import LocationGallery from "./components/LocationGallery";
import Journal from "./components/Journal";
import Certificates from "./components/Certificates";
import About from "./components/About";

function App() {
  return (
    <Router>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/companies" element={<CompanyList />} />
          <Route path="/companies/:id" element={<CompanyDetails />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/gallery/:location" element={<LocationGallery />} />
          <Route path="/journal" element={<Journal />} />
          <Route path="/certificates" element={<Certificates />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
