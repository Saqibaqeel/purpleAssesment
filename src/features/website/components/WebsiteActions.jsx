import MButton from "../../../sharedComponents/molecules/MButton";

const WebsiteActions = ({ onComplete, onSkip }) => (
  <div className="website-actions">
    <MButton
      className="website-actions__complete"
      title="Complete Building the Website"
      size="small"
      color="info"
      textColor="#ffffff"
      textStyle={{ fontSize: "11px", fontWeight: 600 }}
      style={{
        height: "42px",
        padding: "0 16px",
        borderRadius: "7px",
        backgroundColor: "#592EFF",
      }}
      onClick={onComplete}
    />
    <MButton
      className="website-actions__skip"
      title="Skip to Dashboard"
      size="small"
      variant="outlined"
      color="white"
      textColor="#4a4850"
      textStyle={{ fontSize: "11px", fontWeight: 500 }}
      style={{
        height: "42px",
        padding: "0 16px",
        border: "1px solid #e6e4e9",
        borderRadius: "7px",
        backgroundColor: "#fafafa",
      }}
      onClick={onSkip}
    />
  </div>
);

export default WebsiteActions;
