import "./Auth.css";

const Login = () => {
  return (
    <div className="auth-container">
      <div className="auth-left">
        <h2>Patient Login</h2>

        <form className="auth-form">
          <input type="email" placeholder="Email Address" />
          <input type="password" placeholder="Password" />

          <button type="submit">Login</button>
        </form>
      </div>

      <div className="auth-right">
        <img src="/images/doctor.png" alt="Doctor" />
      </div>
    </div>
  );
};

export default Login;
