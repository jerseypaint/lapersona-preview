import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
// import * as serviceWorkerRegistration from "./lib/serviceWorkerRegistration";

createRoot(document.getElementById("root")!).render(<App />);

// Register service worker for PWA functionality
// serviceWorkerRegistration.register({
//   onSuccess: (registration) => {
//     console.log('PWA: Service Worker registered successfully', registration);
//   },
//   onUpdate: (registration) => {
//     console.log('PWA: New content available, please refresh!', registration);
//   },
//   onError: (error) => {
//     console.error('PWA: Service Worker registration failed', error);
//   }
// });
