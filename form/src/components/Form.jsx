import { useState } from "react";

const Form = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const createUser = (e) => {
    e.preventDefault();

    const newUser = {
      firstName,
      lastName,
      email,
      password,
      confirm,
    };
    console.log("Welcome", newUser);
    setFirstName("");
    setLastName("");
    setEmail("");
    setPassword("");
    setConfirm("");
  };

  return (
    <>
      <form onSubmit={createUser}>
        <label htmlFor="firstName">First Name:</label>
        <input
          type="text"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
        />

        {firstName.length > 0 && firstName.length < 2 ? (
          <p style={{ color: "red" }}>
            First Name must be at least 2 characters.
          </p>
        ) : null}

        <label htmlFor="lastName">Last Name:</label>
        <input
          type="text"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
        />

        {lastName.length > 0 && lastName.length < 2 ? (
          <p style={{ color: "red" }}>
            Last Name must be at least 2 characters.
          </p>
        ) : null}

        <label htmlFor="email">Email:</label>
        <input
          type="text"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        {email.length > 0 && email.length < 2 ? (
          <p style={{ color: "red" }}>Email must be at least 2 characters.</p>
        ) : null}
        <label htmlFor="password">Password:</label>
        <input
          type="text"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {password.length > 0 && password.length < 8 ? (
          <p style={{ color: "red" }}>
            Password must be at least 8 characters.
          </p>
        ) : null}
        <label htmlFor="confirm">Confirm Password:</label>
        <input
          type="text"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
        />
        {confirm.length > 0 && confirm !== password ? (
          <p style={{ color: "red" }}>Passwords do not match.</p>
        ) : null}
        <input type="submit" value="Submit" />
      </form>

      <p>First Name: {firstName}</p>
      <p>Last Name: {lastName}</p>
      <p>Email: {email}</p>
      <p>Password: {password}</p>
      <p>Confirm Password: {confirm}</p>
    </>
  );
};

export default Form;
