import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "next-themes";
import Footer from "@/components/Footer";

// Get saved theme from local storage or use default
const savedTheme = localStorage.getItem('theme') || 'floral';

// Apply theme to body
document.body.setAttribute('data-theme', savedTheme);

// Add global styles for footer
const globalStyles = document.createElement('style');
globalStyles.innerHTML = `
  body {
    margin: 0;
    padding: 0;
    min-height: 100vh;
    padding-bottom: 70px; /* Make room for the footer */
  }
  
  #global-footer {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    z-index: 9999;
    width: 100%;
  }
`;
document.head.appendChild(globalStyles);

// Create AppWithFooter component to ensure footer is always visible
const AppWithFooter = () => (
  <>
    <App />
    <div id="global-footer">
      <Footer />
    </div>
    <Toaster />
  </>
);

createRoot(document.getElementById("root")!).render(
  <ThemeProvider 
    attribute="data-theme" 
    defaultTheme={savedTheme} 
    enableSystem={false} 
    storageKey="theme"
  >
    <AppWithFooter />
  </ThemeProvider>
);
