import { StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import '@ant-design/v5-patch-for-react-19';
import { BrowserRouter } from "react-router-dom";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Suspense fallback={"Loding"}>
        <App />
      </Suspense>
    </BrowserRouter>
  </StrictMode>
);
