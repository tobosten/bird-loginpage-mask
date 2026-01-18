import { useEffect, useRef, useState } from "react";
import EyeClosed from "../assets/eye-close.svg";
import EyeOpen from "../assets/eye-open.svg";

type UserAccount = {
  username: string;
  password: string;
  id: number;
  email: string;
};

export default function LoginField() {
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [email, setEmail] = useState<string>("");

  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState<boolean>(false);
  const [registerActive, setRegisterActive] = useState<boolean>(false);

  const passwordInputRef = useRef<HTMLInputElement>(null);
  const confirmPasswordInputRef = useRef<HTMLInputElement>(null);

  const handleOnSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    const newUser: UserAccount = {
      username,
      password,
      email,
      id: new Date().getTime(),
    };

    if (registerActive) {
      if (password === confirmPassword) {
        console.log("Registered user:", newUser);
        // Here you would typically send the new user data to your backend or state management
      } else {
        alert("Passwords do not match!");
      }
    }
    e.preventDefault();
  };

  const handlePasswordRefocus = () => {
    passwordInputRef.current?.focus();
  };
  const handleConfirmPasswordRefocus = () => {
    confirmPasswordInputRef.current?.focus();
  };

  const handleShowPasswordToggle = () => {
    setShowPassword(!showPassword);
    const inputLength = Number(passwordInputRef.current?.value.length);

    requestAnimationFrame(() => {
      passwordInputRef.current?.focus();
      passwordInputRef.current?.setSelectionRange(inputLength, inputLength);
    });
  };

  const handleRegisterToggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setRegisterActive(!registerActive);
    setUsername("");
    setPassword("");
    setEmail("");
    setConfirmPassword("");
  };

  return (
    <div className="login-section">
      <h1 className="login-title">Welcome to Birding</h1>
      <form className="login-form" onSubmit={handleOnSubmit}>
        <div className="form-input-fields">
          <input
            className="username-form-input form-input-field"
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          {/* Additional email field for register */}
          {registerActive && (
            <input
              className="username-form-input form-input-field"
              type="text"
              placeholder="E-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          )}

          <div
            className="password-input-container form-input-field"
            onClick={handlePasswordRefocus}
          >
            <input
              ref={passwordInputRef}
              className="password-form-input"
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <img
              src={showPassword ? EyeOpen : EyeClosed}
              className="password-form-eye"
              onClick={handleShowPasswordToggle}
              alt="Toggle ps"
            />
          </div>

          {/* Additional password field for register */}
          {registerActive && (
            <div
              className={`password-input-container form-input-field register-password-field`}
              onClick={handleConfirmPasswordRefocus}
            >
              <input
                ref={confirmPasswordInputRef}
                className="password-form-input"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
              <img
                src={showConfirmPassword ? EyeOpen : EyeClosed}
                className="password-form-eye"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                alt="Toggle ps"
              />
            </div>
          )}
        </div>
        <div className="form-input-buttons">
          <button className="login-button login-button-hover">
            {" "}
            {registerActive ? "Register" : "Login"}
          </button>
          <button
            className="register-button register-button-hover"
            onClick={handleRegisterToggle}
          >
            {registerActive ? "I have an account" : "I don't have an account"}
          </button>
        </div>
      </form>
    </div>
  );
}
