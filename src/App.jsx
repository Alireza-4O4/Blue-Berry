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

// برای رزومه هستش. میخوام بک و عملیات ثبت نام کاربر و اضافه کردن به سبد خرید و و و ... رو توی همون پروژه ری اکتی هندل کنم. صرفا فقط سمت پنل و اضافه کردن و حذف محصول جداست. روی ورسل می تونم تمام اینارو هندل کنم؟ نمیخوام پنل رو انلاین کنم. پنل توی لوکاله. بعدشم یه سوال. چه طوری وقتی با لوکال هاست پیش میرم و مونگو دی بی من به لوکال وصله، کاربرانی که میان روی ورسل دیدن می کنن از سایت محصولات رو ببینن؟ به دلایلی نمی تونم از firebase و supabase استفاده کنم. دلم میخواد بک خودم بزنم و دیتابیس مونگو دی بی باشه. اما کاربران چطوری می خوان محصولات رو ببینن؟ خیلی گنگه واسم. یه توضیح خوب بده.
