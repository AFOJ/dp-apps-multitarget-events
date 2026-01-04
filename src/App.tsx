import { Routes, Route } from "react-router-dom";
import { LoginPage, ViewPage } from "./pages";
import {
  LoginEventListener,
  LogoutEventListener,
} from "./components/EventListeners";

const App = () => {
  return (
    <Routes>
      <Route element={<LogoutEventListener />}>
        <Route index element={<ViewPage />} />
      </Route>

      <Route element={<LoginEventListener />}>
        <Route path="/login" element={<LoginPage />} />
      </Route>
    </Routes>
  );
};

export { App };
