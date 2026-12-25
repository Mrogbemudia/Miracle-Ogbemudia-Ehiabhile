import { Link, Navigate, Route, Routes } from "react-router-dom";
import MessageBar from "./components/MessageBar";
import SiteNav from "./components/SiteNav";
import ContactPage from "./pages/ContactPage";
import HomePage from "./pages/HomePage";

function App() {
  return (
    <>
      <SiteNav />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <footer className="site-footer">
        <p>© 2026 Miracle Ogbemudia</p>
        <Link to="/contact">Let&apos;s work together</Link>
      </footer>
      <MessageBar />
    </>
  );
}

export default App;
