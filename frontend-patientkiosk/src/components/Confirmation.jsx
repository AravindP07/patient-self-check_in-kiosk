import { useEffect, useState } from "react";

import {
  CircleCheckBig,
  User,
  Building2,
  Clock,
  Printer,
  Stethoscope
} from "lucide-react";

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

        <CircleCheckBig
          size={90}
          className="success-icon"
        />

        <h1>

          Registration Successful

        </h1>

        <p className="confirmation-subtitle">

          Your registration has been completed.

        </p>

        <div className="token-section">

          <p className="token-title">

            Your Token Number

          </p>

          <h1 className="token-number">

            {patientData.token}

          </h1>

        </div>

        <div className="patient-info">

          <div className="info-row">

            <User size={18} />

            <span>

              {patientData.name}

            </span>

          </div>

          <div className="info-row">

            <Building2 size={18} />

            <span>

              {patientData.department}

            </span>

          </div>

          <div className="info-row">

            <Stethoscope size={18} />

            <span>

              {patientData.doctor}

            </span>

          </div>

          <div className="info-row">

            <Clock size={18} />

            <span>

              {

                new Date(
                  patientData.created_at
                ).toLocaleString()

              }

            </span>

          </div>

        </div>

        <p className="wait-message">

          Please wait for your turn.

        </p>

        <button
          className="start-btn"
          onClick={handlePrint}
        >

          <Printer size={18} />

          Print Token

        </button>

        <p className="return-text">

          Returning to home in {countdown}
          second{countdown !== 1 ? "s" : ""}...

        </p>

      </div>

    </div>

  );

}

export default Confirmation;



