import { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import useLocalStorage from "./hooks/useLocalStorage";
import Navbar from "./components/Navbar";
import EmptyState from "./components/EmptyState";
import Home from "./pages/Home";
import Details from "./pages/Details";
import Datasets from "./pages/Datasets";
import Favourites from "./pages/Favourites";
import About from "./pages/About";

function App() {
  const [theme, setTheme] = useLocalStorage("theme", "light");
  const [favourites, setFavourites] = useLocalStorage("favourites", []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");

  const toggleFavourite = (entry) => {
    const exists = favourites.some((f) => f.key === entry.key);
    setFavourites(
      exists
        ? favourites.filter((f) => f.key !== entry.key)
        : [...favourites, entry]
    );
  };

  const clearFavourites = () => setFavourites([]);

  return (
    <>
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        favouriteCount={favourites.length}
      />
      <main className="container">
        <Routes>
          <Route
            path="/"
            element={<Home favourites={favourites} onToggleFavourite={toggleFavourite} />}
          />
          <Route
            path="/item/:id"
            element={<Details favourites={favourites} onToggleFavourite={toggleFavourite} />}
          />
          <Route
            path="/datasets"
            element={<Datasets favourites={favourites} onToggleFavourite={toggleFavourite} />}
          />
          <Route
            path="/favourites"
            element={
              <Favourites
                favourites={favourites}
                onToggleFavourite={toggleFavourite}
                onClear={clearFavourites}
              />
            }
          />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<EmptyState text="Page not found." />} />
        </Routes>
      </main>
    </>
  );
}

export default App;