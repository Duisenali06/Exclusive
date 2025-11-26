import { Routes, Route } from "react-router";
import "./index.css";
import Layout from "./components/Layout";
import Contact from "./components/Contact";
import SignUp from "./components/SignUp";
import About from "./components/About";
import Home from "./components/Home";
import Login from "./components/Login";


function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="Contact" element={<Contact />} />
          <Route path="About" element={<About />} />
          <Route path="SignUp" element={<SignUp  />} />
          <Route path="Login" element={<Login />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
