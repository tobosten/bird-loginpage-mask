import Giga from "../assets/giga.jpg";

export default function LoginImage() {
  return (
    <div className="login-image-container">
      <div className="login-image">
        <img src={Giga} className="login-background-image" />
      </div>
    </div>
  );
}
