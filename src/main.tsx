import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { applyAppearance, readAppearance } from "./lib/appearance";

applyAppearance(readAppearance());

createRoot(document.getElementById("root")!).render(<App />);
