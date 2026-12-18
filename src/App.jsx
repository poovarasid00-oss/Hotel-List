
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import AddHotel from "./pages/AddHotel";
import EditHotel from "./pages/EditHotel";
import HotelDetails from "./pages/HotelDetails";

export default function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add" element={<AddHotel />} />
        <Route path="/edit/:id" element={<EditHotel />} />
        <Route path="/hotels/:id" element={<HotelDetails />} />
        <Route
          path="*"
          element={
            <main className="page-container">
              <h1>Page not found</h1>
              <a href="/">Go home</a>
            </main>
          }
        />
      </Routes>
    </>
  );
}
