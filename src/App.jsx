import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Reserve from "./pages/Reserve";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/reserve"
          element={<Reserve />}
        />

      </Routes>
    </BrowserRouter>
  );
}