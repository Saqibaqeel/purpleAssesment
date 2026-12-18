import { useState } from "react";
import MButton from "../../../sharedComponents/molecules/MButton";
import "./WebNav.css";

const WebNav = ({ accentColor = "#5b30ff" }) => {
  const [activeNav, setActiveNav] = useState("home");

  return (
    <header className="web-nav">
      <nav className="web-nav__inner" aria-label="Creator website navigation">
        <div className="web-nav__links">
          {[
            { label: "Home", target: "#home", id: "home" },
            { label: "Exclusive", target: "#exclusive", id: "exclusive" },
          ].map(({ label, target, id }) => (
            <a
              className={`web-nav__link${activeNav === id ? " web-nav__link--active" : ""}`}
              href={target}
              aria-current={activeNav === id ? "page" : undefined}
              key={id}
              onClick={() => setActiveNav(id)}
            >
              {label}
            </a>
          ))}
        </div>

        <div className="web-nav__actions">
          <MButton
            className="web-nav__login"
            title="Log In"
            variant="text"
            size="small"
            textColor="#35333c"
            textStyle={{ fontSize: "9px", fontWeight: 600 }}
            style={{ height: "40px", padding: "0 2px", borderRadius: "0" }}
          />
          <MButton
            className="web-nav__join"
            title="Join"
            size="small"
            color="info"
            textColor="#fff"
            textStyle={{ fontSize: "10px", fontWeight: 600 }}
            style={{
              height: "28px",
              minWidth: "46px",
              padding: "0 12px",
              borderRadius: "6px",
              backgroundColor: accentColor,
            }}
          />
          <button className="web-nav__message" type="button" aria-label="Send a message">
            <i className="fa-regular fa-paper-plane" aria-hidden="true" />
          </button>
        </div>
      </nav>
    </header>
  );
};

export default WebNav;