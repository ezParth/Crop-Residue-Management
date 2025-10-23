import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { Home } from "./components/Home";
import { Dashboard } from "./components/Dashboard";
import { Machines } from "./components/Machines";
import { Centres } from "./components/Centres";
import { Analytics } from "./components/Analytics";
import { Reports } from "./components/Reports";
import { Contact } from "./components/Contact";
import { LoginDialog } from "./components/LoginDialog";
import { Toaster } from "./components/ui/sonner";

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Header
          darkMode={darkMode}
          toggleDarkMode={toggleDarkMode}
          onLoginClick={() => setLoginOpen(true)}
        />
        
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/machines" element={<Machines />} />
            <Route path="/centres" element={<Centres />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        <Footer />
        
        <LoginDialog open={loginOpen} onOpenChange={setLoginOpen} />
        <Toaster />
      </div>
    </Router>
  );
}
