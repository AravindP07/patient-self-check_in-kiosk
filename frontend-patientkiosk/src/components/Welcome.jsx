import { HeartPulse } from "lucide-react";
function Welcome({ onStart }) {

    return (
        <div className="container">
            <div className="welcome-card">
                <HeartPulse
                    size={90}
                    className="welcome-icon"
                />
                <h1>
                    Patient Self Check-in
                </h1>
                <p>
                    Welcome! Please complete your registration.
                </p>
                <button
                    className="start-btn"
                    onClick={onStart}
                >
                    Start Registration

                </button>
            </div>
        </div>
    );
}
export default Welcome;

