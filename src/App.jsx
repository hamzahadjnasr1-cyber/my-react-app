import { BrowserRouter, Routes, Route } from "react-router-dom";
import { StudentProvider } from "./StudentProvider";
import { Header } from "./Header";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import Home from "./Home";
import Etudiants from "./Etudiants";
import DetailEtudiant from "./DetailEtudiant";
import Contact from "./Contact";
import NotFound from "./NotFound";
import "./App.css";

function App() {
  return (
    <StudentProvider>
      <BrowserRouter>
        <Header />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/etudiants" element={<Etudiants />} />
          <Route path="/etudiants/:id" element={<DetailEtudiant />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </StudentProvider>
  );
}

export default App;