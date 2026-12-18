import { useNavigate } from "react-router-dom";
import "./Bookings.css";

const Bookings = () => {
  const navigate = useNavigate();

  return (
    <section className="bookings-page" aria-labelledby="bookings-title">
      <header className="bookings-page__heading">
        <h1 className="bookings-page__title" id="bookings-title">
          Bookings
        </h1>
        <p className="bookings-page__subtitle">
          Get booked for 1:1 calls by fans and brands.
        </p>
      </header>

      <section className="bookings-hero" aria-labelledby="bookings-hero-title">
        <div className="bookings-hero__copy">
          <p className="bookings-hero__eyebrow">Bookings · 1:1 calls</p>
          <h2 className="bookings-hero__title" id="bookings-hero-title">
            Get paid for your time,
            <br />
            and let brands come to you
          </h2>
          <p className="bookings-hero__description">
            Fans book paid video or voice calls with you. Brands book calls to
            talk collabs. You set the hours and prices — and approve every
            request.
          </p>
          <button
            className="bookings-hero__button"
            type="button"
            onClick={() => navigate("/dashboard/availability")}
          >
            Set up bookings
            <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" />
          </button>
          <p className="bookings-hero__footnote">
            Takes about 3 minutes. Nothing goes live until you share your link.
          </p>
        </div>

        <div className="bookings-hero__art" aria-hidden="true">
          <div className="bookings-hero__orbit bookings-hero__orbit--outer" />
          <div className="bookings-hero__orbit bookings-hero__orbit--middle" />
          <div className="bookings-hero__orbit bookings-hero__orbit--inner" />
          <div className="bookings-request">
            <div className="bookings-request__details">
              <span className="bookings-request__avatar">P</span>
              <span className="bookings-request__person">
                <span className="bookings-request__name">Priya Sharma</span>
                <span className="bookings-request__time">
                  Video · 30 min · Thu 4:00 PM
                </span>
              </span>
              <strong className="bookings-request__price">₹1,500</strong>
            </div>
            <div className="bookings-request__actions">
              <span className="bookings-request__decline">Decline</span>
              <span className="bookings-request__accept">Accept</span>
            </div>
          </div>
          <div className="bookings-hero__brand-pill">
            <i className="fa-regular fa-handshake" />
            Nike wants a collab call
          </div>
        </div>
      </section>

      <section className="bookings-setup" aria-label="Get started">
        <header className="bookings-setup__header">
          <h2 className="bookings-setup__eyebrow">
            Get started · 2 steps + 2 optional
          </h2>
          <div className="bookings-setup__progress" aria-label="0 of 2 done">
            <span className="bookings-setup__progress-bars">
              <span />
              <span />
            </span>
            <span>0 of 2 done</span>
          </div>
        </header>

        <div className="bookings-setup__steps">
          <article className="bookings-step">
            <span className="bookings-step__number">1</span>
            <h3 className="bookings-step__title">Set your hours &amp; prices</h3>
            <p className="bookings-step__description">
              Pick when people can book you and what each call costs — all on
              one page.
            </p>
            <button
              className="bookings-step__button"
              type="button"
              onClick={() => navigate("/dashboard/availability")}
            >
              <i className="fa-regular fa-calendar" aria-hidden="true" />
              Set hours &amp; prices
            </button>
          </article>

          <article className="bookings-step">
            <span className="bookings-step__number">2</span>
            <div className="bookings-step__title-row">
              <h3 className="bookings-step__title">
                Let AI take brand calls
              </h3>
              <span className="bookings-step__optional">Optional</span>
            </div>
            <p className="bookings-step__description">
              Your AI agent talks in your voice, finds out budget and timeline,
              and sends you a summary.
            </p>
          </article>
        </div>
      </section>
    </section>
  );
};

export default Bookings;
