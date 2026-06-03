import { BrowserRouter, Routes, Route } from "react-router-dom";
import NestedBoxes from "./pages/NestedBoxes";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<NestedBoxes />} />
        <Route path="/:number" element={<NestedBoxes />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;