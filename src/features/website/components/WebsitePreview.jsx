import { useEffect, useRef } from "react";
import Card from "../../../sharedComponents/atoms/Card";
import WebNav from "./WebNav";
import "./WebsitePreview.css";

const WebsitePreview = ({ profile, accentColor, fontFamily }) => {
  const avatarRef = useRef(null);
  const creatorName =
    [profile?.firstName, profile?.lastName].filter(Boolean).join(" ") ||
    "Maya Chen";
  const username = profile?.username?.trim() || "anya";

  useEffect(() => {
    if (!(profile?.avatar instanceof Blob) || !avatarRef.current) return undefined;

    const avatarUrl = URL.createObjectURL(profile.avatar);
    avatarRef.current.src = avatarUrl;
    return () => URL.revokeObjectURL(avatarUrl);
  }, [profile?.avatar]);

  return (
    <Card
      className="website-preview"
      padding="0"
      style={{ overflow: "hidden", borderRadius: "12px" }}
    >
      <div className="website-preview__browser-bar" aria-hidden="true">
        <div className="website-preview__browser-dots">
          <span />
          <span />
          <span />
        </div>
        <span className="website-preview__address">creators.app/{username}</span>
      </div>

      <div
        className="website-preview__site"
        style={{
          "--preview-accent": accentColor,
          "--preview-font": fontFamily,
        }}
      >
        <WebNav accentColor={accentColor} />

        <div className="website-preview__content">
          <section className="website-preview__profile" aria-label="Creator profile preview">
            <div className="website-preview__cover" />
            <div className="website-preview__avatar-wrap">
              {profile?.avatar instanceof Blob ? (
                <img
                  ref={avatarRef}
                  className="website-preview__avatar"
                  alt={creatorName}
                />
              ) : (
                <img
                  className="website-preview__avatar"
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80"
                  alt={creatorName}
                />
              )}
            </div>
            <div className="website-preview__profile-copy">
              <h2>{creatorName}</h2>
              <p className="website-preview__bio">
                Yoga teacher &amp; wellness coach sharing a little more slow
                living, one mindful step at a time.
              </p>
              <div className="website-preview__profile-actions">
                <span>Send Enquiry</span>
                <span>Connect⌄</span>
              </div>
            </div>
            <div className="website-preview__highlights">
              <strong>Highlights</strong>
              <div>
                {["Yoga", "Recipes", "Studio", "Q&A", "Travel"].map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
          </section>

          <section className="website-preview__feed" aria-label="Recent posts preview">
            <div className="website-preview__filters">
              <span className="is-selected">All</span>
              <span>Members Only</span>
              <span>Public</span>
            </div>
            <h2>Recent</h2>
            <p className="website-preview__pinned">⌖ Pinned · 1h ago</p>
            <PreviewGallery variant="first" />
            <p className="website-preview__post-title">
              Sunday market haul + what&apos;s in my studio bag this week
            </p>
            <div className="website-preview__post">
              <p>2h ago</p>
              <span>
                Three things I wish someone told me before my first year of
                teaching yoga: your body will not look like your students&apos;
                bodies, rest is a practice not a reward, and the work is always
                changing.
              </span>
            </div>
            <PreviewGallery variant="second" />
            <p className="website-preview__post-title">Studio shoot</p>
            <p className="website-preview__pinned">18h ago</p>
          </section>

          <aside className="website-preview__sidebar">
            <div className="website-preview__event">
              <span className="website-preview__event-label">● UPCOMING EVENT</span>
              <strong>Live Q&amp;A: Building a Slow Morning Routine</strong>
              <span className="website-preview__event-button">Set Reminder</span>
            </div>
            <div className="website-preview__plans">
              <strong>Subscriptions</strong>
              <PreviewPlan title="Community" price="₹199" />
              <PreviewPlan title="Inner Circle" price="₹599" />
            </div>
          </aside>
        </div>
      </div>
    </Card>
  );
};

const PreviewGallery = ({ variant }) => (
  <div className={`website-preview__gallery website-preview__gallery--${variant}`}>
    {[0, 1, 2, 3].map((tile) => (
      <span className="website-preview__gallery-tile" key={tile}>
        {variant === "first" && tile === 3 ? "+3" : <i className="fa-regular fa-image" />}
      </span>
    ))}
  </div>
);

const PreviewPlan = ({ title, price }) => (
  <div className="website-preview__plan">
    <span>{title}</span>
    <strong>{price}<small>/mo</small></strong>
    <span className="website-preview__subscribe">Subscribe</span>
  </div>
);

export default WebsitePreview;
