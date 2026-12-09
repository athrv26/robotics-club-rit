import { useEffect, useState } from "react";
import { SITE_CONFIG } from "../config";
export default function Preloader({ loading, onComplete }) {
  const [progress, setProgress] = useState(0);
  const [clock, setClock] = useState("00:00:00");
  const [telemetry, setTelemetry] = useState({
    load: "00",
    voltage: "00",
    temperature: "00"
  });
  useEffect(() => {
    const format = (number) => String(number).padStart(2, "0");
    const clockTimer = window.setInterval(() => {
      const now = new Date();
      setClock(
        `${format(now.getHours())}:${format(
          now.getMinutes()
        )}:${format(now.getSeconds())}`
      );
      setTelemetry({
        load: format(Math.floor(Math.random() * 100)),
        voltage: format(Math.floor(Math.random() * 25)),
        temperature: format(Math.floor(Math.random() * 79))
      });
    }, 100);
    return () => window.clearInterval(clockTimer);
  }, []);
  useEffect(() => {
    const progressTimer = window.setInterval(() => {
      setProgress((current) => {
        const limit = loading ? 90 : 100;
        if (current >= limit) {
          return current;
        }
        return Math.min(
          limit,
          current + Math.floor(Math.random() * 5) + 2
        );
      });
    }, 100);
    return () => window.clearInterval(progressTimer);
  }, [loading]);
  useEffect(() => {
    if (!loading && progress >= 100) {
      const exitTimer = window.setTimeout(onComplete, 600);
      return () => window.clearTimeout(exitTimer);
    }
    return undefined;
  }, [loading, progress, onComplete]);
  return (
    <div id="preloader">
      <div className="noise" />
      <div className="preloader-frame">
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="preloader-top">
        <span>
          // SYSTEM_BOOT <b className="status-dot">●</b>
        </span>
        <span>{clock}</span>
      </div>
      <div className="preloader-centre">
        <h1>
          ROBOTICS <span>CLUB RIT</span>
        </h1>
        <p>
          {SITE_CONFIG.instituteName} // {SITE_CONFIG.location},{" "}
          {SITE_CONFIG.department}
        </p>
        <div className="telemetry">
          <div>
            <small>SYS_LOAD</small>
            <strong>{telemetry.load}</strong>
          </div>
          <div>
            <small>VOLTAGE</small>
            <strong>{telemetry.voltage}</strong>
          </div>
          <div>
            <small>TEMP_C</small>
            <strong>{telemetry.temperature}</strong>
          </div>
          <div>
            <small>STATUS</small>
            <strong className="red">
              {loading ? "FETCHING" : "ONLINE"}
            </strong>
          </div>
        </div>
      </div>
      <div className="preloader-bottom">
        <div className="progress-row">
          <div className="progress-number">{progress}%</div>
          <div className="progress-description">
            INITIALISING
            <br />
            ROBOTICS_CLUB_RIT MODULES
          </div>
        </div>
        <div className="progress-track">
          <span style={{ width: `${progress}%` }} />
        </div>
      </div>
    </div>
  );
}