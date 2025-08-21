import axios from "axios";
import { useState } from "react";
import "./RegisterForm.css";

function RegisterForm() {
  const [name, SetName] = useState("");
  const [email, SetEmail] = useState("");
  const [password, SetPassword] = useState("");

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    SetName(e.target.value);
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    SetEmail(e.target.value);
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    SetPassword(e.target.value);
  };

  console.log(name, email, password);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const finalData = {
      name,
      email,
      password,
    };

    axios
      .post("http://localhost:3000/users/create", finalData)
      .then((response) => {
        alert("users registered successfully!");
      })
      .catch((error) => {
        const errors = error.response?.data?.message || "An error occurred";
        alert(errors);
      });
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="auth-title">Register Form</h1>
        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Name:</label>
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={handleNameChange}
            />
            <p className="preview-text">Your Name is: {name}</p>
          </div>

          <div className="form-group">
            <label htmlFor="email">Email:</label>
            <input
              type="text"
              placeholder="Email"
              value={email}
              onChange={handleEmailChange}
            />
            <p className="preview-text">Your Email is: {email}</p>
          </div>

          <div className="form-group">
            <label htmlFor="password">Password:</label>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={handlePasswordChange}
            />
            <p className="preview-text">Your Password is: {password}</p>
          </div>

          <button className="auth-button" type="submit">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}
export default RegisterForm;
