import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./component/home";
import { ContextFuntion } from "./context/context";
import Chating from "./component/chating";

function App() {
  return (
    <BrowserRouter>
      <ContextFuntion>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/chating" element={<Chating />} />
        </Routes>
      </ContextFuntion>
    </BrowserRouter>
  );
}

export default App;
