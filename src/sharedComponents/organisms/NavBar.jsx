import { useState } from "react";
import { useNavigate } from "react-router-dom";
import MButton from "../molecules/MButton";
import AuthModal from "../molecules/AuthModal";
import Typography from "../atoms/Typography";
import Registration from "../../features/auth/components/Registration";
import Profile from "../../features/profile/components/Profile";
import "./NavBar.css";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Explore", href: "#explore" },
  { label: "How it works", href: "#how-it-works" },
  { label: "About us", href: "#about" },
];

const NavBar = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [profileSetup, setProfileSetup] = useState(false);
  const [phoneVerification, setPhoneVerification] = useState(false);

  const closeMenu = () => setMenuOpen(false);
  const openAuthModal = () => {
    setMenuOpen(false);
    setProfileSetup(false);
    setPhoneVerification(false);
    setAuthModalOpen(true);
  };

  const handleAuthContinue = ({ method, password, verificationCode }) => {
    if (
      (method === "email" && password) ||
      (method === "phone" && verificationCode)
    ) {
      setProfileSetup(true);
      setPhoneVerification(false);
    }
  };

  return (
    <>
      <header className="figma-navbar">
        <nav className="navbar navbar-expand-lg" aria-label="Main navigation">
          <div className="container">
            <a
              className="navbar-brand figma-navbar__brand"
              href="#home"
              onClick={closeMenu}
              aria-label="PurpleMeri home"
            >
              <span className="figma-navbar__brand-mark" aria-hidden="true">
                P
              </span>
              <Typography variant="h5" color="primary">
                PurpleMeri
              </Typography>
            </a>

            <button
              className="navbar-toggler figma-navbar__toggle"
              type="button"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-controls="primary-navigation"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((isOpen) => !isOpen)}
            >
              <span className="navbar-toggler-icon" />
            </button>

            <div
              id="primary-navigation"
              className={`collapse navbar-collapse figma-navbar__collapse${menuOpen ? " show" : ""}`}
            >
              <ul className="navbar-nav mx-auto figma-navbar__links">
                {NAV_LINKS.map(({ label, href }) => (
                  <li className="nav-item" key={label}>
                    <a
                      className="nav-link figma-navbar__link"
                      href={href}
                      onClick={closeMenu}
                    >
                      <Typography variant="subtitle2" color="black">
                        {label}
                      </Typography>
                    </a>
                  </li>
                ))}
              </ul>

              <div className="figma-navbar__actions">
                <MButton
                  title="Sign in"
                  color="primary"
                  variant="text"
                  size="small"
                  onClick={openAuthModal}
                  textColor="#000000"
                  style={{ borderRadius: "6px" }}
                />
                <MButton
                  title="Join as a Creator"
                  color="primary"
                  size="small"
                  onClick={openAuthModal}
                  style={{ borderRadius: "6px" }}
                />
              </div>
            </div>
          </div>
        </nav>
      </header>
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        maxWidth={
          profileSetup ? "320px" : phoneVerification ? "628px" : "440px"
        }
      >
        {profileSetup ? (
          <Profile
            onComplete={(profile) => {
              setAuthModalOpen(false);
              navigate("/website", { state: { profile } });
            }}
          />
        ) : (
          <Registration
            onContinue={handleAuthContinue}
            onStepChange={(step) => setPhoneVerification(step === "verification")}
          />
        )}
      </AuthModal>
    </>
  );
};

export default NavBar;