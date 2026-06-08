import { useState } from "react";

function Login({ setLoggedIn }) {

    const [username, setUsername] = useState("");

    const [password, setPassword] = useState("");

    const [error, setError] = useState("");

    const handleLogin = () => {

        if (

            username === "admin"

            &&

            password === "admin123"

        ) {

            setLoggedIn(true);

        }

        else {

            setError("Invalid username or password.");

        }

    };

    return (

        <div className="container">

            <div className="login-card">

                <h1>Administrator Login</h1>

                <p>

                    Authorized Staff Only

                </p>

                <input

                    type="text"

                    placeholder="Username"

                    value={username}

                    onChange={(e) => setUsername(e.target.value)}

                />

                <input

                    type="password"

                    placeholder="Password"

                    value={password}

                    onChange={(e) => setPassword(e.target.value)}

                />

                {

                    error &&

                    <span className="api-error">

                        {error}

                    </span>

                }

                <button

                    className="start-btn"

                    onClick={handleLogin}

                >

                    Login

                </button>

            </div>

        </div>

    );

}

export default Login;