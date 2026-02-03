import React from "react";
import "./form.css"

export default function SignupForm() {
  const emailRef = React.useRef(null);

  const [password, setPassword] = React.useState("");
  const [message, setMessage] = React.useState("");

  React.useEffect(() => {
    if (password.length === 0) {
      setMessage("");
    } else if (password.length < 6) {
      setMessage("Password must be at least 6 characters");
    } else if (!/\d/.test(password)) {
      setMessage("Password should contain a number");
    } else {
      setMessage("Strong password");
    }
  }, [password]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const email = emailRef.current.value;

    console.log("Email:", email);
    console.log("Password:", password);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <input
          ref={emailRef}
          type="email"
          placeholder="Email"
        />
      </div>

      <div>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
        />
        <p>{message}</p>
      </div>

      <button>Sign In</button>
    </form>
  );
}
