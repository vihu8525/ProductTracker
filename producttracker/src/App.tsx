// src/App.tsx
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Form from "./Component/Form";
import Navbar from "./Component/Navbar";
import ProductDetails from "./Component/productDetails";

function AppLayout() {
  const location = useLocation();
  const isProductPage = location.pathname.startsWith("/product/");

  return (
    <>
      {/*  Show Navbar only if not on product details page */}
      {!isProductPage && <Navbar />}
      
      <Routes>
        <Route path="/" element={<Form />} />
        <Route path="/product/:uid" element={<ProductDetails />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <Router>
      <AppLayout />
    </Router>
  );
}

export default App;
