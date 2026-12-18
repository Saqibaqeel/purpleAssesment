import Card from "../../../sharedComponents/atoms/Card";

const BENEFITS = [
  {
    icon: "fa-regular fa-image",
    label: "Post exclusive content for your subscribers",
  },
  {
    icon: "fa-regular fa-credit-card",
    label: "Sell memberships & one-off unlocks",
  },
  {
    icon: "fa-solid fa-link",
    label: "Replace every other bio link with this one",
  },
];

const WebsiteBenefits = () => (
  <Card className="website-benefits" padding="17px">
    {BENEFITS.map(({ icon, label }) => (
      <div className="website-benefit" key={label}>
        <i className={icon} aria-hidden="true" />
        <span>{label}</span>
      </div>
    ))}
  </Card>
);

export default WebsiteBenefits;
