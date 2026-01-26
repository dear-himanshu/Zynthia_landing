import { Routes, Route } from "react-router-dom";

import LandingContainer from "./container/LandingContainer";
import Login from "./components/Login";
import Signup from "./components/Signup";

function App() {
  return (
    <Routes>
      {/* Landing page */}
      <Route path="/" element={<LandingContainer />} />

      {/* Auth pages */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
    </Routes>
  );
}

export default App;