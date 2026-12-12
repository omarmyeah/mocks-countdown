import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import App from "./App";
import PageNotFound from "./pages/PageNotFound";
import Layout from "./layouts/Layout";
import { Navigate } from "react-router";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<App />} />
        <Route 
          path=":SubjectId/:PaperNumber" 
          element={<App />}
        />
        <Route 
          path="404"
          element={<PageNotFound />}
        />
        <Route 
          path="*" 
          element={<Navigate to="/404" replace />}
        />
      </Route>
    </Routes>
  </BrowserRouter>,
);
