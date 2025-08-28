import React from "react";
import Login from "./screen/customer/Login";
import Signup from "./screen/customer/Signup";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProductListing from "./screen/customer/ProductListing";

const App = () => {
  return (





<BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/productlisting" element={<ProductListing />} />
      </Routes>
    </BrowserRouter>
















  );
};



export default App;
