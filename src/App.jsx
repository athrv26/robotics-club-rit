import { useCallback, useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Preloader from "./components/Preloader";
import Hero from "./components/Hero";
import Sponsors from "./components/Sponsors";
import About from "./components/About";
import Achievements from "./components/Achievements";
import Events from "./components/Events";
import Team from "./components/Team";
import Footer from "./components/Footer";
import { getClubData } from "./services/clubApi";
import { useScrollReveal } from "./hooks/useScrollReveal";
const emptyData = {
  events: [],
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
      <Navbar />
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
      <Achievements achievements={data.achievements} loading={loading} />
      <Events events={data.events} loading={loading} />
      <Team team={data.team} loading={loading} />
      <Footer />
    </>
  );
}