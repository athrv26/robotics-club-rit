import { useCallback, useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Preloader from "./components/Preloader";
import Hero from "./components/Hero";
import Sponsors from "./components/Sponsors";
import About from "./components/About";
import Projects from "./components/Projects";
import PatentsAndPapers from "./components/PatentsAndPapers";
import Achievements from "./components/Achievements";
import Events from "./components/Events";
import Team from "./components/Team";
import Footer from "./components/Footer";
import { getClubData } from "./services/clubApi";
import { useScrollReveal } from "./hooks/useScrollReveal";
const THEME_STORAGE_KEY = "rc-rit-theme";
function getInitialTheme() {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === "light" || saved === "dark") {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted contexts.
  }
  return "dark";
}
const emptyData = {
  events: [],
  projects: [],
  publications: [],
  achievements: [],
  sponsors: [],
  team: []
};
export default function App() {
  const [data, setData] = useState(emptyData);
  const [loading, setLoading] = useState(true);
  const [introVisible, setIntroVisible] = useState(true);
  const [notice, setNotice] = useState("");
  const [dataVersion, setDataVersion] = useState(0);
  const [theme, setTheme] = useState(getInitialTheme);
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    const themeColorMeta = document.querySelector(
      'meta[name="theme-color"]'
    );
    if (themeColorMeta) {
      themeColorMeta.setAttribute(
        "content",
        theme === "light" ? "#f4f4f6" : "#09090b"
      );
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage access errors in restricted contexts.
    }
  }, [theme]);
  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  }, []);
  useEffect(() => {
    let active = true;
    async function loadData() {
      const result = await getClubData();
      if (!active) {
        return;
      }
      setData(result.data);
      setLoading(false);
      setDataVersion((version) => version + 1);
      if (result.source === "preview") {
        setNotice(
          "Preview mode: add your Google Apps Script URL in src/config.js."
        );
      } else if (result.error) {
        setNotice(result.error);
      }
    }
    loadData();
    return () => {
      active = false;
    };
  }, []);
  useScrollReveal(dataVersion);
  const finishIntro = useCallback(() => {
    setIntroVisible(false);
    document.body.classList.add("site-ready");
  }, []);
  return (
    <>
      {introVisible && (
        <Preloader
          loading={loading}
          onComplete={finishIntro}
        />
      )}
      <div className="background-grid" />
      <div className="background-glow glow-one" />
      <div className="background-glow glow-two" />
      <div className="scanlines" />
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      {notice && (
        <div className="api-notice" role="status">
          <span>// DATA_SOURCE</span>
          {notice}
          <button onClick={() => setNotice("")}>&times;</button>
        </div>
      )}
      <Hero />
      <Sponsors sponsors={data.sponsors} />
      <About />
      <Projects projects={data.projects} loading={loading} />
      <PatentsAndPapers
        publications={data.publications}
        loading={loading}
      />
      <Achievements achievements={data.achievements} loading={loading} />
      <Events events={data.events} loading={loading} />
      <Team team={data.team} loading={loading} />
      <Footer />
    </>
  );
}