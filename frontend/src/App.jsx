import { useState } from "react";
import Welcome from "./components/Welcome";
import PatientForm from "./components/PatientForm";
import Confirmation from "./components/Confirmation";

function App() {

  const [screen, setScreen] = useState("welcome");
  const [patientData, setPatientData] = useState(null);

  return (
    <>
      {screen === "welcome" && (
        <Welcome startCheckIn={() => setScreen("form")} />
      )}

      {screen === "form" && (
        <PatientForm
          setScreen={setScreen}
          setPatientData={setPatientData}
        />
      )}

      {screen === "confirmation" && (
        <Confirmation
          patientData={patientData}
          setScreen={setScreen}
        />
      )}
    </>
  );
}

export default App;
