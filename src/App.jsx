import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import HomePage from "./pages/HomePage";

import "./App.css";
import { useEffect } from "react";
import { setTheme } from "./redux/Slices/ThemeSlice";

function App() {
  const currentTheme = useSelector((state) => state.theme.theme);
  const dispatch = useDispatch();
  const root = window.document.documentElement;

  useEffect(() => {
    const theme = localStorage.getItem("theme");
    dispatch(setTheme(theme || "light"));
  }, [dispatch]);

  useEffect(() => {
    if (currentTheme === "light") {
      root.classList.remove("dark");
    } else {
      root.classList.add("dark");
    }
  }, [currentTheme]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
