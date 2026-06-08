import {
  Users,
  CalendarDays,
  Building2,
  Stethoscope
} from "lucide-react";

function StatsCards({
  totalPatients,
  todaysRegistrations,
  totalDepartments,
  activeDoctors
}) {
  return (
    <div className="stats-container">
      <div className="stat-card patients-card">
        <Users
          size={34}
          className="card-icon"
        />
        <h3>Total Patients</h3>
        <h1>{totalPatients}</h1>
        <span>Registered</span>
      </div>

      <div className="stat-card today-card">
        <CalendarDays
          size={34}
          className="card-icon"
        />
        <h3>Today's Registrations</h3>
        <h1>{todaysRegistrations}</h1>
        <span>Today</span>
      </div>

      <div className="stat-card department-card">
        <Building2
          size={34}
          className="card-icon"
        />
        <h3>Active Departments</h3>
        <h1>{totalDepartments}</h1>
        <span>Available</span>
      </div>

      <div className="stat-card doctor-card">
        <Stethoscope
          size={34}
          className="card-icon"
        />
        <h3>Active Doctors</h3>
        <h1>{activeDoctors}</h1>
        <span>Available</span>
      </div>
    </div>
  );
}

export default StatsCards;