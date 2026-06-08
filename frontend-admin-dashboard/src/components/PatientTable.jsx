function PatientTable({ patients }) {
  return (
    <table>
      <thead>
        <tr>
          <th>#</th>
          <th>Token</th>
          <th>Patient Name</th>
          <th>Age</th>
          <th>Gender</th>
          <th>Phone Number</th>
          <th>Department</th>
          <th>Doctor</th>
          <th>Registration Date & Time</th>
        </tr>
      </thead>

      <tbody>
        {patients.length > 0 ? (
          patients.map((patient, index) => (
            <tr key={patient.id}>
              <td>{index + 1}</td>
              <td>{patient.token}</td>
              <td>{patient.name}</td>
              <td>{patient.age}</td>
              <td>{patient.gender}</td>
              <td>{patient.mobile}</td>
              <td>{patient.department}</td>
              <td>{patient.doctor}</td>
              <td>
                {new Date(patient.created_at).toLocaleString([], {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit"
                })}
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="9">
              No patients found.
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
}

export default PatientTable;