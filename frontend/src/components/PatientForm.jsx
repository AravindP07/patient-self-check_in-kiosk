import { useState } from "react";
import api from "../services/api";

function PatientForm({ setScreen, setPatientData }) {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    mobile: "",
    address: "",
    department: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const validate = () => {
    let tempErrors = {};

    if (formData.name.trim() === "") {
      tempErrors.name = "Name is required";
    }

    if (
      formData.age === "" ||
      formData.age < 1 ||
      formData.age > 120
    ) {
      tempErrors.age = "Age must be between 1 and 120";
    }

    if (formData.gender === "") {
      tempErrors.gender = "Please select gender";
    }

    if (!/^\d{10}$/.test(formData.mobile)) {
      tempErrors.mobile = "Mobile number must contain 10 digits";
    }

    if (formData.department === "") {
      tempErrors.department = "Please select department";
    }

    setErrors(tempErrors);

    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validate()) {
      return;
    }

    setLoading(true);

    try {
      const response = await api.post("/patients", formData);

      setPatientData(response.data);

      setScreen("confirmation");
    } catch (error) {
      setErrors({
        api: "Registration failed. Please try again.",
      });
    }

    setLoading(false);
  };

  return (
    <div className="container">
      <div className="form-card">

        <h1>Patient Registration</h1>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
          />
          <span>{errors.name}</span>

          <input
            type="number"
            name="age"
            placeholder="Age"
            onChange={handleChange}
          />
          <span>{errors.age}</span>

          <select
            name="gender"
            onChange={handleChange}
          >
            <option value="">Select Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>
          <span>{errors.gender}</span>

          <input
            type="text"
            name="mobile"
            placeholder="Mobile Number"
            onChange={handleChange}
          />
          <span>{errors.mobile}</span>

          <input
            type="text"
            name="address"
            placeholder="Address (Optional)"
            onChange={handleChange}
          />

          <select
            name="department"
            onChange={handleChange}
          >
            <option value="">Select Department</option>
            <option>General Medicine</option>
            <option>Cardiology</option>
            <option>Orthopedics</option>
            <option>Dermatology</option>
            <option>Pediatrics</option>
          </select>

          <span>{errors.department}</span>

          {errors.api && (
            <span className="api-error">
              {errors.api}
            </span>
          )}

          <button
            className="start-btn"
            disabled={loading}
          >
            {loading ? "Registering..." : "Register"}
          </button>

        </form>
      </div>
    </div>
  );
}

export default PatientForm;