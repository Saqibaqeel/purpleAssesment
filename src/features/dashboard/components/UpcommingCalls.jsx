import { useEffect, useState } from "react";
import "./UpcommingCalls.css";

const metrics = [
  { title: "Total live streams", icon: "fa-solid fa-tower-broadcast" },
  { title: "Total video calls", icon: "fa-solid fa-video" },
  { title: "Total audio calls", icon: "fa-solid fa-phone" },
  { title: "Total bookings", icon: "fa-regular fa-calendar-check" },
];

const requests = [
  {
    name: "Priya Sharma",
    email: "@priya.wellness",
    initials: "P",
    callType: "Video",
    duration: "30 min",
    price: "₹1,500",
    bookingNote: "First-time booking",
    date: "Thu, Oct 8 · 4:00–4:30 PM",
    responseDue: "Respond in 22h",
  },
  {
    name: "Rohan Mehta",
    email: "@rohan.lifts",
    initials: "R",
    callType: "Voice",
    duration: "15 min",
    price: "₹800",
    bookingNote: "Booked 2 calls before",
    date: "Fri, Oct 9 · 11:00–11:15 AM",
    responseDue: "Respond in 40h",
  },
];

const calls = [
  {
    weekday: "TODAY",
    date: "5",
    name: "Kabir Singh",
    initials: "K",
    time: "4:00 – 4:30 PM",
    callType: "Video",
    duration: "30 min",
    price: "₹500",
    status: "Live",
    action: "Join now",
    live: true,
  },
  {
    weekday: "WED",
    date: "7",
    name: "Ananya Rao",
    initials: "A",
    time: "6:00 – 6:15 PM",
    callType: "Voice",
    duration: "15 min",
    price: "₹800",
    action: "Details",
  },
  {
    weekday: "SAT",
    date: "10",
    name: "Meera Iyer",
    initials: "M",
    time: "12:00 – 12:30 PM",
    callType: "Video",
    duration: "30 min",
    price: "₹1,500",
    action: "Details",
  },
];

const MetricCard = ({ title, icon }) => (
  <article className="upcoming-metric">
    <div className="upcoming-metric__total">
      <span className="upcoming-metric__title">
        <i className={icon} aria-hidden="true" />
        {title}
      </span>
      <strong>1,000</strong>
    </div>
    <p className="upcoming-metric__change">
      <i className="fa-solid fa-arrow-trend-up" aria-hidden="true" />
      <strong>+12</strong> from last week
    </p>
  </article>
);

const SectionHeading = ({ id, title, count, children }) => (
  <header className="upcoming-section-heading">
    <h2 id={id}>
      {title} <span>{count}</span>
    </h2>
    {children}
  </header>
);

const StaticButton = ({ children, variant = "outline", onClick }) => (
  <button
    className={`upcoming-button upcoming-button--${variant}`}
    type="button"
    onClick={onClick}
  >
    {children}
  </button>
);

const PendingRequestCard = ({ request, onDecline }) => (
  <article className="upcoming-request-card">
    <div className="upcoming-request-card__main">
      <span className="upcoming-avatar">{request.initials}</span>
      <div className="upcoming-request-card__person">
        <div className="upcoming-request-card__name-row">
          <strong>{request.name}</strong>
          <span>
            <i
              className={`fa-solid ${
                request.callType === "Video" ? "fa-video" : "fa-phone"
              }`}
              aria-hidden="true"
            />
            {request.callType} · {request.duration}
          </span>
        </div>
        <span className="upcoming-request-card__meta">
          {request.email} · {request.bookingNote}
        </span>
      </div>
      <div className="upcoming-request-card__price">
        <strong>{request.price}</strong>
        <span>{request.responseDue}</span>
      </div>
    </div>
    <span className="upcoming-request-card__date">
      <i className="fa-regular fa-calendar" aria-hidden="true" />
      {request.date}
    </span>
    <div className="upcoming-request-card__footer">
      <span className="upcoming-request-card__details">View details ›</span>
      <div className="upcoming-request-card__actions">
        <StaticButton onClick={onDecline}>Decline</StaticButton>
        <StaticButton variant="dark">Accept</StaticButton>
      </div>
    </div>
  </article>
);

const UpcomingCallRow = ({ call }) => (
  <article className="upcoming-call">
    <div className="upcoming-call__date">
      <span>{call.weekday}</span>
      <strong>{call.date}</strong>
    </div>
    <span className="upcoming-avatar upcoming-avatar--small">
      {call.initials}
    </span>
    <div className="upcoming-call__details">
      <strong>{call.name}</strong>
      <span>
        <i
          className={`fa-solid ${
            call.callType === "Video" ? "fa-video" : "fa-phone"
          }`}
          aria-hidden="true"
        />
        {call.time} · {call.callType} · {call.duration} · {call.price}
      </span>
    </div>
    <div className="upcoming-call__actions">
      {call.status && (
        <span
          className={`upcoming-call__status${
            call.live ? " upcoming-call__status--live" : ""
          }`}
        >
          <i
            className={
              call.live ? "fa-solid fa-circle" : "fa-regular fa-clock"
            }
            aria-hidden="true"
          />
          {call.status}
        </span>
      )}
      <StaticButton variant={call.live ? "red" : "outline"}>
        {call.live && (
          <i className="fa-solid fa-video" aria-hidden="true" />
        )}
        {call.action}
      </StaticButton>
      <span className="upcoming-call__more" aria-hidden="true">
        ···
      </span>
    </div>
  </article>
);

const NextCallCard = () => (
  <article className="upcoming-next">
    <div className="upcoming-next__heading">
      <span className="upcoming-next__live">Live now</span>
      <span>Started 2 min ago</span>
    </div>
    <div className="upcoming-next__person">
      <span className="upcoming-next__avatar">K</span>
      <span>
        <strong>Kabir Singh</strong>
        <small>Today · 4:00 PM · Video · 30 min</small>
      </span>
    </div>
    <StaticButton variant="red">Join now</StaticButton>
    <p>Kabir is waiting for you.</p>
  </article>
);

const AgentSummaryCard = () => (
  <article className="upcoming-agent">
    <i className="fa-solid fa-wand-magic-sparkles" aria-hidden="true" />
    <p>
      Your AI agent spoke with <strong>2 brands</strong> — Zomato and Lenskart
    </p>
    <span>
      View all <i className="fa-solid fa-chevron-right" aria-hidden="true" />
    </span>
  </article>
);

const RequestDetailsModal = ({ request, onClose, onDecline }) => (
  <div
    className="upcoming-request-modal__backdrop"
    onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}
  >
    <section
      className="upcoming-request-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="upcoming-request-modal-title"
    >
      <header className="upcoming-request-modal__header">
        <span className="upcoming-request-modal__avatar">{request.initials}</span>
        <div className="upcoming-request-modal__identity">
          <h2 id="upcoming-request-modal-title">{request.name}</h2>
          <p>{request.email} · Fan since Aug 2026</p>
          <div className="upcoming-request-modal__badges">
            <span>First-time booking</span>
            <span>
              <i className="fa-regular fa-clock" aria-hidden="true" />
              {request.responseDue}
            </span>
          </div>
        </div>
        <button
          className="upcoming-request-modal__close"
          type="button"
          aria-label="Close booking details"
          onClick={onClose}
        >
          <i className="fa-solid fa-xmark" aria-hidden="true" />
        </button>
      </header>

      <div className="upcoming-request-modal__body">
        <div className="upcoming-request-modal__detail">
          <span className="upcoming-request-modal__icon">
            <i className="fa-solid fa-video" aria-hidden="true" />
          </span>
          <div>
            <span className="upcoming-request-modal__label">Call</span>
            <strong>{request.callType} call · {request.duration}</strong>
          </div>
        </div>
        <div className="upcoming-request-modal__detail">
          <span className="upcoming-request-modal__icon">
            <i className="fa-regular fa-calendar-days" aria-hidden="true" />
          </span>
          <div>
            <span className="upcoming-request-modal__label">When</span>
            <strong>Thu, Oct 8 · 4:00 – 4:30 PM IST</strong>
            <small>
              1 other request for this time — the first one you accept gets the
              slot.
            </small>
          </div>
        </div>
        <div className="upcoming-request-modal__detail">
          <span className="upcoming-request-modal__icon">
            <i className="fa-regular fa-credit-card" aria-hidden="true" />
          </span>
          <div>
            <span className="upcoming-request-modal__label">Payment</span>
            <strong>{request.price} paid</strong>
            <small>
              Held safely until you accept. Refunded to {request.name} if you
              decline.
            </small>
          </div>
        </div>
        <div className="upcoming-request-modal__message">
          <span>Message from {request.name}</span>
          <p>
            “Excited to chat about my wellness routine — first time booking!
            I’d love tips on building a morning habit.”
          </p>
        </div>
      </div>

      <footer className="upcoming-request-modal__footer">
        <button
          className="upcoming-request-modal__decline"
          type="button"
          onClick={onDecline}
        >
          Decline
        </button>
        <button
          className="upcoming-request-modal__accept"
          type="button"
        >
          Accept
        </button>
      </footer>
    </section>
  </div>
);

const declineReasons = [
  "I’m not available then",
  "Not something I offer",
  "Fully booked this week",
  "Other",
];

const DeclineRequestDialog = ({ request, onCancel }) => {
  const [reason, setReason] = useState(declineReasons[0]);
  const [message, setMessage] = useState("");
  const [sendBookingLink, setSendBookingLink] = useState(true);

  return (
    <div
      className="upcoming-decline__backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onCancel();
      }}
    >
      <section
        className="upcoming-decline"
        role="dialog"
        aria-modal="true"
        aria-labelledby="upcoming-decline-title"
      >
        <header className="upcoming-decline__header">
          <div>
            <h2 id="upcoming-decline-title">
              Decline {request.name}’s request?
            </h2>
            <p>
              Thu, Oct 8 · 4:00 PM · {request.callType} · {request.duration} ·{" "}
              {request.price}
            </p>
          </div>
          <button
            className="upcoming-decline__close"
            type="button"
            aria-label="Close decline request"
            onClick={onCancel}
          >
            <i className="fa-solid fa-xmark" aria-hidden="true" />
          </button>
        </header>

        <div className="upcoming-decline__reason">
          <span className="upcoming-decline__label">Reason</span>
          <div className="upcoming-decline__reasons">
            {declineReasons.map((option) => (
              <button
                className={`upcoming-decline__reason-option${
                  reason === option ? " is-selected" : ""
                }`}
                type="button"
                aria-pressed={reason === option}
                key={option}
                onClick={() => setReason(option)}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <label className="upcoming-decline__message" htmlFor="decline-message">
          <span className="upcoming-decline__label">
            Message for {request.name} <span>(optional)</span>
          </span>
          <small>
            {request.name.split(" ")[0]} will see this. A short note on why
            helps.
          </small>
          <textarea
            id="decline-message"
            maxLength={300}
            placeholder="e.g. “So sorry Priya, I'm travelling that day — would love to chat another time!”"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
          />
          <span className="upcoming-decline__counter">
            {message.length} / 300
          </span>
        </label>

        <label className="upcoming-decline__booking-link">
          <input
            type="checkbox"
            checked={sendBookingLink}
            onChange={(event) => setSendBookingLink(event.target.checked)}
          />
          <span>
            <strong>Send my booking link so {request.name.split(" ")[0]} can pick another time</strong>
            <small>They’ll see your open times for the next 30 days.</small>
          </span>
        </label>

        <p className="upcoming-decline__refund">
          <i className="fa-solid fa-circle-info" aria-hidden="true" />
          {request.name.split(" ")[0]} gets their {request.price} back
          automatically. That slot opens up for others.
        </p>

        <footer className="upcoming-decline__footer">
          <button type="button" onClick={onCancel}>
            Cancel
          </button>
          <button className="upcoming-decline__submit" type="button">
            Decline request
          </button>
        </footer>
      </section>
    </div>
  );
};

const UpcommingCalls = () => {
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [declineRequest, setDeclineRequest] = useState(null);

  useEffect(() => {
    const overlayOpen = detailsOpen || Boolean(declineRequest);
    if (!overlayOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setDetailsOpen(false);
        setDeclineRequest(null);
      }
    };
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [detailsOpen, declineRequest]);

  return (
    <>
      <section
        className="upcoming-dashboard"
        aria-labelledby="upcoming-dashboard-title"
      >
        <header className="upcoming-dashboard__header">
          <div>
            <h1 id="upcoming-dashboard-title">Bookings</h1>
            <p>
              Manage 1:1 call requests from fans and brands, and your upcoming
              calls.
            </p>
          </div>
          <button
            className="upcoming-manage"
            type="button"
            onClick={() => setDetailsOpen(true)}
          >
            <i className="fa-regular fa-calendar" aria-hidden="true" />
            Manage availability &amp; Pricing
          </button>
        </header>

        <section className="upcoming-metrics" aria-label="Booking totals">
          {metrics.map((metric) => (
            <MetricCard key={metric.title} {...metric} />
          ))}
        </section>

        <div className="upcoming-dashboard__columns">
          <div className="upcoming-dashboard__main">
            <section aria-labelledby="upcoming-requests-title">
              <SectionHeading
                id="upcoming-requests-title"
                title="Needs your response"
                count="2"
              >
                <p>Unanswered requests expire after 48h, or 21 before the call</p>
              </SectionHeading>
              <div className="upcoming-request-list">
                {requests.map((request) => (
                  <PendingRequestCard
                    key={request.name}
                    request={request}
                    onDecline={() => setDeclineRequest(request)}
                  />
                ))}
              </div>
            </section>

            <section
              className="upcoming-schedule"
              aria-labelledby="upcoming-calls-title"
            >
              <SectionHeading
                id="upcoming-calls-title"
                title="Upcoming"
                count="3"
              />
              <div className="upcoming-call-list">
                {calls.map((call) => (
                  <UpcomingCallRow key={call.name} call={call} />
                ))}
              </div>
            </section>
          </div>

          <aside className="upcoming-dashboard__aside" aria-label="Call overview">
            <div className="upcoming-past-calls">
              Past calls{" "}
              <i className="fa-solid fa-chevron-right" aria-hidden="true" />
            </div>
            <NextCallCard />
            <AgentSummaryCard />
          </aside>
        </div>
      </section>
      {detailsOpen && (
        <RequestDetailsModal
          request={requests[0]}
          onClose={() => setDetailsOpen(false)}
          onDecline={() => {
            setDetailsOpen(false);
            setDeclineRequest(requests[0]);
          }}
        />
      )}
      {declineRequest && (
        <DeclineRequestDialog
          request={declineRequest}
          onCancel={() => setDeclineRequest(null)}
        />
      )}
    </>
  );
};

export default UpcommingCalls;