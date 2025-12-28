import { Routes, Route } from "react-router-dom";
import RootLayouts from "./Components/layouts/RootLayouts";
import "./App.css";
import Home from "./Components/pages/Home";


function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<RootLayouts />}>
          <Route index element={<Home />} />
          {/* <Route path="about" element={<About />} />
          <Route path="*" element={<Error />} /> */}
        </Route>
      </Routes>
    </>
  );
}

export default App;
