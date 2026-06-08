import { useEffect, useState } from "react";
import api from "../services/api";
import StatsCards from "./StatsCards";
import SearchBar from "./SearchBar";
import PatientTable from "./PatientTable";
import LoadingSpinner from "./LoadingSpinner";

function Dashboard({ setLoggedIn }) {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [lastUpdated, setLastUpdated] = useState("");

  useEffect(() => {
    loadPatients();
  }, []);

  const loadPatients = async () => {
    setLoading(true);

    try {
      const response = await api.get("/patients");
      setPatients(response.data);
      setLastUpdated(new Date().toLocaleString());
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const filteredPatients = patients.filter((patient) => {
    const nameMatch = patient.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const departmentMatch =
      department === "All" ||
      patient.department === department;

    return nameMatch && departmentMatch;
  });

  const today = new Date().toLocaleDateString();

  const todaysRegistrations = patients.filter((patient) =>
    new Date(patient.created_at).toLocaleDateString() === today
  ).length;

  const totalDepartments = new Set(
    patients.map((patient) => patient.department)
  ).size;

  const activeDoctors = new Set(
    patients.map((patient) => patient.doctor)
  ).size;

  return (
    <div className="container">
      <div className="dashboard-card">
        <div className="dashboard-header">
          <h1>Administrator Dashboard</h1>
          <p>Last Updated: {lastUpdated}</p>
        </div>

        {loading ? (
          <LoadingSpinner />
        ) : (
          <>
            <StatsCards
              totalPatients={patients.length}
              todaysRegistrations={todaysRegistrations}
              totalDepartments={totalDepartments}
              activeDoctors={activeDoctors}
            />

            <SearchBar
              patients={patients}
              search={search}
              setSearch={setSearch}
              department={department}
              setDepartment={setDepartment}
              onRefresh={loadPatients}
            />

            <PatientTable patients={filteredPatients} />

            <div className="button-row">
              <button
                className="start-btn"
                onClick={() => setLoggedIn(false)}
              >
                Logout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Dashboard;