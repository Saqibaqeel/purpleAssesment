import Card from "../../../sharedComponents/atoms/Card";
import Typography from "../../../sharedComponents/atoms/Typography";
import { WEBSITE_COLORS, WEBSITE_FONTS } from "./websiteOptions";

const WebsiteCustomizer = ({
  selectedColor,
  onColorChange,
  selectedFont,
  onFontChange,
}) => (
  <Card className="website-customizer" padding="18px">
    <h2 className="website-customizer__title">Make it yours</h2>
    <Typography
      className="website-customizer__description"
      variant="caption"
      color="secondary"
      responsive={false}
    >
      Pick a look for your site. You can change this anytime.
    </Typography>

    <fieldset className="website-customizer__fieldset">
      <legend>Color</legend>
      <div className="website-customizer__colors">
        {WEBSITE_COLORS.map((color) => (
          <button
            className="website-color"
            type="button"
            key={color.value}
            aria-label={`${color.name} theme`}
            aria-pressed={selectedColor === color.value}
            onClick={() => onColorChange(color.value)}
          >
            <span
              className="website-color__swatch"
              style={{ backgroundColor: color.value }}
            />
            <span className="website-color__label">{color.name}</span>
          </button>
        ))}
      </div>
    </fieldset>

    <fieldset className="website-customizer__fieldset website-customizer__fonts">
      <legend>Font</legend>
      <div className="website-fonts">
        {WEBSITE_FONTS.map((font) => (
          <button
            className={`website-font${selectedFont === font.name ? " website-font--active" : ""}`}
            type="button"
            key={font.name}
            aria-pressed={selectedFont === font.name}
            onClick={() => onFontChange(font.name)}
          >
            <span className="website-font__sample" style={{ fontFamily: font.stack }}>
              Aa
            </span>
            <span>{font.name}</span>
          </button>
        ))}
      </div>
    </fieldset>
  </Card>
);

export default WebsiteCustomizer;
