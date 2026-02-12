import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { ErrorBoundary, RootErrorFallback } from "@/components/ErrorBoundary";
import "./index.css";

const root = document.getElementById("root")!;
createRoot(root).render(
  <ErrorBoundary fallback={<RootErrorFallback />}>
    <App />
  </ErrorBoundary>
);
