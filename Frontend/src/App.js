import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css'; // Import the AOS styles
import './App.css';
import Nav from "./Components/Home/Nav/Nav.js"
import Footer from './Components/Home/Footer/Footer.js';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Acceuil from './Components/Home/Acceuil/Acceuil.js';
import Contact from './Components/Home/Contact/Contact.js';
import Avantages from './Components/Home/Avantages/Avantages.js';
import ContactForm from './Components/ContactForm/ContactForm.js';
import Devis from './Components/ContactForm/Devis.js';
import Services from './Components/Home/Applications/Applications.js';
import Types from './Components/Home/Types/Types.js';
import Typesf from './Components/Home/Typesf/Typesf.js';
import EcrantGeant from './Components/Produit/EcrantGeant.js'
import Borne from './Components/Produit/Borne.js'
import Totem from './Components/Produit/Totem.js'
import DashboardLogin from './Components/Dashboard/DashboardLogin.js'
import DashboardHome from './Components/Dashboard/DashboardHome.js'
import DashboardOrder from './Components/Dashboard/DashboardOrder.js'
import DashboardAddProduct from './Components/Dashboard/DashboardAddProduct.js'
import DashboardProduit from './Components/Dashboard/DashboardProduit.js'
import Detail from './Components/Produit/Detail.js'
import ProtectedRoute from './middleware/ProtectedRoute.js';
import DashboardEditProduct from './Components/Dashboard/DashboardEditProduct.js';


function App() {
  useEffect(() => {
    AOS.init({
      once: true,
      duration: 1200,
    });
  }, []);
  return (
    <div className="App">
      <BrowserRouter>
        <Nav />

        <Routes>
          <Route path="/" element={
            <>
              <Acceuil />
              <Types />
              <Typesf />
              <Services />
              <Avantages />
              <Contact />
            </>
          }
          />
          <Route path="/ContactForm" element={<ContactForm />} />
          <Route path="/Devis" element={<Devis />} />
          <Route path="/EcrantGeant" element={<EcrantGeant />} />
          <Route path="/Borne" element={<Borne />} />
          <Route path="/Totem" element={<Totem />} />
          <Route path="/Detail/:id" element={<Detail />} />
          {/* admin */}

          <Route path="/login" element={<DashboardLogin />} />
          <Route
            path="/dashboardHome"
            element={
              <ProtectedRoute>
                <DashboardHome />
              </ProtectedRoute>
            }
          />
          <Route
            path="/DashboardOrder"
            element={
              <ProtectedRoute>
                <DashboardOrder />
              </ProtectedRoute>
            }
          />
          <Route
            path="/DashboardAddProduct"
            element={
              <ProtectedRoute>
                <DashboardAddProduct />
              </ProtectedRoute>
            }
          />

          <Route
            path="/DashboardProduit"
            element={
              <ProtectedRoute>
                <DashboardProduit />
              </ProtectedRoute>
            }
          />

          <Route
            path="/dashboard/edit/:id"
            element={
              <ProtectedRoute>
                <DashboardEditProduct />
              </ProtectedRoute>
            }
          />

        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;
