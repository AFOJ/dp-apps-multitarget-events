import { Routes, Route } from "react-router-dom";

const App = () => {
  return (
    <Routes>
      <Route index element={<>Hello World</>} />
    </Routes>
  );
}

export { App };
