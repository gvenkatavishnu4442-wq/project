import './register.css'

function Register() {
  return (
    <div className="register-container">

      <div className="register-box">

        <h2>
          Customer Registration
        </h2>

        <input 
          placeholder="Name"
        />

        <input
          placeholder="Email"
        />

        <input
          type="password"
          placeholder="Password"
        />

        <button>
          Register
        </button>

      </div>

    </div>
  );
}

export default Register;