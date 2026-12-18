import { useState } from "react";
import Typography from "../../../sharedComponents/atoms/Typography";
import WebsiteActions from "./WebsiteActions";
import WebsiteBenefits from "./WebsiteBenefits";
import WebsiteCustomizer from "./WebsiteCustomizer";
import WebsitePreview from "./WebsitePreview";
import { WEBSITE_COLORS, WEBSITE_FONTS } from "./websiteOptions";
import "./Website.css";
import { useNavigate } from "react-router-dom";

const Website = ({ profile, }) => {
  const navigate = useNavigate()
  const [selectedColor, setSelectedColor] = useState(WEBSITE_COLORS[0].value);
  const [selectedFont, setSelectedFont] = useState(WEBSITE_FONTS[0].name);
  const selectedFontOption = WEBSITE_FONTS.find(
    (font) => font.name === selectedFont,
  );
  const onSkipDashboard =()=>{
    navigate('/dashboard')
   
  }
  const onCompleteBuilding =()=>{
    navigate('/dashboard')
   
  }

  return (
    <main className="website-builder">
      <header className="website-builder__heading">
        <h1 className="website-builder__title">
          Here&apos;s your website
        </h1>
        <Typography
          className="website-builder__subtitle"
          variant="caption"
          color="secondary"
          align="center"
          responsive={false}
        >
          Preview and customize the look — you can always change this later.
        </Typography>
      </header>

      <div className="website-builder__layout">
        <WebsitePreview
          profile={profile}
          accentColor={selectedColor}
          fontFamily={selectedFontOption?.stack}
        />

        <aside className="website-builder__sidebar">
          <WebsiteCustomizer
            selectedColor={selectedColor}
            onColorChange={setSelectedColor}
            selectedFont={selectedFont}
            onFontChange={setSelectedFont}
          />
          <WebsiteBenefits />
        </aside>

        <WebsiteActions
          onComplete={onCompleteBuilding}
          onSkip={onSkipDashboard}
        />
      </div>
    </main>
  );
};

export default Website;
