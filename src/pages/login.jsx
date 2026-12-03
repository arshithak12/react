
import {Link} from "react-router-dom"


function Login() {
  return (
    <div className="login">
      <h1>Login</h1>
      <p>Welcome Back!</p>

      <form>
        <input type="email" placeholder="Email Address" />

        <input type="password" placeholder="Password" />

        <button type="submit">Login</button>

        <p>Don't have an account? <a href="/register">Register</a></p>
      </form>
    </div>
  );
}

export default Login