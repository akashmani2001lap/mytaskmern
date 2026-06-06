import { Route, Routes } from "react-router-dom";
import Home from "../components/Home";
import AssinmentOne from "../components/AssinmentOne";

const AppRoutes = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/assinmentone" element={<AssinmentOne />} />
      </Routes>
    </>
  );
};

export default AppRoutes;
