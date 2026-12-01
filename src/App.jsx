
import Navbar from "./components/layout/Navbar.jsx";
import Hero from "./sections/Hero.jsx";
import Videos from "./sections/Videos.jsx";
import Categories from "./sections/Categories.jsx";
import About from "./sections/About.jsx";
import Connect from "./sections/Connect.jsx";
import { useEffect } from "react";
import { getLatestVideos } from "./services/youtube";


function App() {
  return (
    <>
      <Navbar />

      <main className="bg-zinc-950 text-white">
        <Hero />
        <Videos />
        <Categories />
        <About />
        <Connect />
      </main>
    </>
  );
}

export default App;
