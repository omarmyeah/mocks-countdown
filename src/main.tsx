import { Analytics } from '@vercel/analytics/react';
import ReactDOM from "react-dom/client";
import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import App from "./App";
import Layout from "./layouts/Layout";
import PageNotFound from "./pages/PageNotFound";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<App />} />
        <Route path=":SubjectId/:PaperNumber" element={<App />} />
        <Route path="404" element={<PageNotFound />} />
        <Route path="*" element={<Navigate to="/404" replace />} />
      </Route>
    </Routes>
    <Analytics />
  </BrowserRouter>,
);
