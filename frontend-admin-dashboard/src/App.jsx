import { useState } from "react";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import "./styles/global.css";

function App() {

    const [loggedIn, setLoggedIn] = useState(false);

    return (

        <>

            {

                loggedIn ?

                    <Dashboard setLoggedIn={setLoggedIn} />

                    :

                    <Login setLoggedIn={setLoggedIn} />

            }

        </>

    );

}

export default App;
