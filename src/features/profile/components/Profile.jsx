import { useState } from "react";
import Input from "../../../sharedComponents/molecules/Input";
import MButton from "../../../sharedComponents/molecules/MButton";
import AvatarPicker from "./AvatarPicker";
import "./Profile.css";

const Profile = ({ onComplete }) => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [username, setUsername] = useState("");
  const [avatar, setAvatar] = useState(null);

  const handleSubmit = (event) => {
    event.preventDefault();
    onComplete?.({ firstName, lastName, username, avatar });
  };

  const isComplete = Boolean(
    firstName.trim() && lastName.trim() && username.trim(),
  );

  return (
    <section className="profile-setup">
      <h2 className="profile-setup__title" id="registration-title">
        Complete your profile
      </h2>
      <p className="profile-setup__description">
        This is how fans will see you.
      </p>

      <AvatarPicker onChange={setAvatar} />

      <form className="profile-setup__form" onSubmit={handleSubmit}>
        <div className="profile-setup__name-fields">
          <div className="profile-setup__field">
            <label htmlFor="profile-first-name">First Name</label>
            <Input
              id="profile-first-name"
              name="firstName"
              type="text"
              autoComplete="given-name"
              placeholder="First name"
              value={firstName}
              onChange={(event) => setFirstName(event.target.value)}
              required
              inputContainerStyle={{ height: "38px", borderRadius: "6px" }}
              inputStyle={{ padding: "0 10px", fontSize: "10px" }}
            />
          </div>

          <div className="profile-setup__field">
            <label htmlFor="profile-last-name">Last Name</label>
            <Input
              id="profile-last-name"
              name="lastName"
              type="text"
              autoComplete="family-name"
              placeholder="Last name"
              value={lastName}
              onChange={(event) => setLastName(event.target.value)}
              required
              inputContainerStyle={{ height: "38px", borderRadius: "6px" }}
              inputStyle={{ padding: "0 10px", fontSize: "10px" }}
            />
          </div>
        </div>

        <div className="profile-setup__field profile-setup__username">
          <label htmlFor="profile-username">Username</label>
          <Input
            id="profile-username"
            name="username"
            type="text"
            autoComplete="username"
            placeholder="Choose a username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            required
            inputContainerStyle={{ height: "38px", borderRadius: "6px" }}
            inputStyle={{ padding: "0 10px", fontSize: "10px" }}
          />
        </div>

        <p className="profile-setup__username-preview">
          creators.app/{username.trim() || "username"}
        </p>

        <MButton
          className="profile-setup__continue"
          title="Continue"
          type="submit"
          size="small"
          fullWidth
          disabled={!isComplete}
          textColor={isComplete ? "#FFFFFF" : "#A5A4AA"}
          textStyle={{ fontSize: "11px", fontWeight: 600 }}
          style={{
            height: "36px",
            padding: "0 12px",
            borderRadius: "7px",
            backgroundColor: isComplete ? "#17161B" : "#E5E5E7",
          }}
        />
      </form>
    </section>
  );
};

export default Profile;
