

import {Link} from "react-router-dom"

function Register() {
  return (
    <div className="register">
      <h1>Create Account</h1>
      <p>Register to get started</p>

      <form>
        <input type="text" placeholder="Full Name" />

        <input type="email" placeholder="Email Address" />

        <input type="password" placeholder="Password" />

        <input type="password" placeholder="Confirm Password" />

        <button type="submit">Register</button>

        <p>Already have an account? <a href="/login">Login</a></p>
      </form>
    </div>
  );
}

export default Register