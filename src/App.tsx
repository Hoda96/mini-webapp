import { Route, Routes } from "react-router-dom";
import { MainPage } from "./pages/MainPage";
import { DetailsPage } from "./pages/DetailsPage";

export const App: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<MainPage />}>
        Home
      </Route>
      <Route path="/details" element={<DetailsPage />}>
        Deatils
      </Route>
    </Routes>
  );
};
