import NavBar from "../sharedComponents/organisms/NavBar";
import MButton from "../sharedComponents/molecules/MButton";
import Typography from "../sharedComponents/atoms/Typography";
import "./HomePage.css";

const HomePage = () => {
  return (
    <>
      <NavBar />
      <main className="home-page" id="home">
        <section className="home-hero" aria-labelledby="home-hero-title">
          <div className="home-hero__eyebrow">
            <Typography variant="caption" color="gray">
              Placeholder eyebrow text
            </Typography>
          </div>

          <Typography
            className="home-hero__title"
            variant="h3"
            color="black"
            align="center"
            id="home-hero-title"
          >
            Lo-Fi Dummy Headline Goes Here
          </Typography>

          <Typography
            className="home-hero__description"
            variant="body2"
            color="gray"
            align="center"
          >
            Placeholder supporting copy for the dummy landing page. This text
            stands in for real messaging until content is finalized.
          </Typography>

          <div className="home-hero__actions">
            <MButton
              title="Get Started"
              size="small"
              color="secondary"
              style={{
                height: "32px",
                padding: "0 16px",
                borderRadius: "4px",
              }}
              textStyle={{ fontSize: "12px", fontWeight: 400 }}
            />
            <MButton
              title="Learn More"
              size="small"
              variant="outlined"
              color="white"
              textColor="#4D4D4D"
              style={{
                height: "32px",
                padding: "0 16px",
                border: "1px solid #D0D0D0",
                borderRadius: "4px",
                backgroundColor: "#FFFFFF",
              }}
              textStyle={{ fontSize: "12px", fontWeight: 400 }}
            />
          </div>

          <div className="home-hero__image-placeholder" role="img" aria-label="Image placeholder">
            <Typography variant="caption" color="gray" align="center">
              Image placeholder
            </Typography>
          </div>
        </section>
      </main>
    </>
  );
};

export default HomePage;