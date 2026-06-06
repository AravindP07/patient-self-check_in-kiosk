import { useEffect, useState } from "react";

function Confirmation({ patientData, setScreen }) {

  const [countdown, setCountdown] = useState(20);

  useEffect(() => {

    const interval = setInterval(() => {

      setCountdown((prev) => {

        if (prev === 1) {

          clearInterval(interval);
          setScreen("welcome");

          return 0;
        }

        return prev - 1;

      });

    }, 1000);

    return () => clearInterval(interval);

  }, [setScreen]);

  if (!patientData) {
    return null;
  }

  const handlePrint = () => {

    window.print();

    setTimeout(() => {

      setScreen("welcome");

    }, 1000);

  };

  return (

    <div className="container">

      <div className="confirmation-card">

        <h1>ABC Hospital</h1>

        <h2>Patient Self Check-in Kiosk</h2>

        <hr />

        <h3>Registration Successful</h3>

        <p className="token-title">
          Token Number
        </p>

        <h1 className="token-number">
          {patientData.token}
        </h1>

        <hr />

        <p>
          <strong>Patient :</strong> {patientData.name}
        </p>

        <p>
          <strong>Department :</strong> {patientData.department}
        </p>

        <p>
          <strong>Time :</strong> {patientData.created_at}
        </p>

        <button
          className="start-btn"
          onClick={handlePrint}
        >
          Print Token
        </button>

        <p className="return-text">
          Returning to home in {countdown} second{countdown !== 1 ? "s" : ""}...
        </p>

      </div>

    </div>

  );

}

export default Confirmation;