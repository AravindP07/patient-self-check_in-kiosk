function Welcome({ startCheckIn }) {
  return (
    <div className="container">

      <div className="welcome-card">

        <h1>ABC Hospital</h1>

        <h2>Patient Self Check-in Kiosk</h2>

        <p>
          Welcome to our Hospital
        </p>

        <button
          className="start-btn"
          onClick={startCheckIn}
        >
          Start Check-in
        </button>

      </div>

    </div>
  );
}

export default Welcome;