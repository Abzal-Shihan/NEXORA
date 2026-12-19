import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollEffects from "./components/ScrollEffects";

const Home = lazy(() => import("./pages/Home"));
const Courses = lazy(() => import("./pages/Courses"));
const CollegeDetails = lazy(() => import("./pages/CollegeDetails"));
const Contact = lazy(() => import("./pages/Contact"));

function App() {
  return (
    <BrowserRouter>
      <ScrollEffects />
      <Navbar />

      <Suspense fallback={<div className="page-loading" role="status">Loading page...</div>}>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/courses" element={<Courses />} />

          <Route
            path="/courses/:id"
            element={<CollegeDetails />}
          />

          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Suspense>

      <Footer />
    </BrowserRouter>
  );
}

export default App;