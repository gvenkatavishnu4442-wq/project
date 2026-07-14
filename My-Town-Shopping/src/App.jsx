import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Home from './pages/Home'
import Login from "./pages/Login";
import Register from './pages/Register'
import Products from './pages/Products'
import Orders from './pages/Orders'
import ShopDashboard from "./pages/ShopDashboard";
// import AdminDashboard from "./pages/AdminDashboard";


function App() {

  return (
    <BrowserRouter>
      <div className="app">

        <Navbar />

        <Routes>

          <Route path="/" element={<Home />} />

          <Route path="/products" element={<Products />} />

          <Route path="/login" element={<Login />} />

          <Route path="/register" element={<Register />} />

          <Route path="/orders" element={<Orders />} />

          <Route path="/shop-dashboard" element={<ShopDashboard />} />

          {/* <Route path="/admin-dashboard" element={<AdminDashboard />} /> */}

        </Routes>

        <Footer />

      </div>
    </BrowserRouter>
  );

}

export default App;