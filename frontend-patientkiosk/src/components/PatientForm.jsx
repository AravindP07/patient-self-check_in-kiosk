import { useState } from "react";
import api from "../services/api";

import {
  User,
  Cake,
  Users,
  Phone,
  MapPin,
  Building2,
  Stethoscope
} from "lucide-react";

const doctorsByDepartment = {

  "General Medicine": [
    "Dr. Arjun Nair",
    "Dr. Meera Joseph"
  ],

  "Cardiology": [
    "Dr. Rajesh Kumar",
    "Dr. Anjali Menon"
  ],

  "Orthopedics": [
    "Dr. Vivek Nair",
    "Dr. Suresh Menon"
  ],

  "Dermatology": [
    "Dr. Priya Nair",
    "Dr. Anita Thomas"
  ],

  "Pediatrics": [
    "Dr. Rahul Varma",
    "Dr. Deepa Krishnan"
  ],

  "Neurology": [
    "Dr. Sanjay Pillai",
    "Dr. Asha Menon"
  ],

  "ENT": [
    "Dr. Rakesh Nair",
    "Dr. Maya George"
  ],

  "Ophthalmology": [
    "Dr. Thomas Mathew",
    "Dr. Neethu Raj"
  ]

};

function PatientForm({ setScreen, setPatientData }) {

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    mobile: "",
    address: "",
    department: "",
    doctor: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {

    const { name, value } = event.target;

    if (name === "department") {

      setFormData({

        ...formData,

        department: value,

        doctor: ""

      });

    }

    else {

      setFormData({

        ...formData,

        [name]: value

      });

    }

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

      tempErrors.age =
        "Age must be between 1 and 120";

    }

    if (formData.gender === "") {

      tempErrors.gender =
        "Please select gender";

    }

    if (!/^\d{10}$/.test(formData.mobile)) {

      tempErrors.mobile =
        "Mobile number must contain 10 digits";

    }

    if (formData.department === "") {

      tempErrors.department =
        "Please select department";

    }

    if (formData.doctor === "") {

      tempErrors.doctor =
        "Please select doctor";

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

      const response = await api.post(
        "/patients",
        formData
      );

      setPatientData(response.data);

      setScreen("confirmation");

    }

    catch (error) {

      setErrors({
        api:
          "Registration failed. Please try again.",
      });

    }

    finally {

      setLoading(false);

    }

  };

  return (

    <div className="container">

      <div className="form-card">

        <h1>

          Patient Registration

        </h1>

        <p>

          Please enter your details below.

        </p>

        <form onSubmit={handleSubmit}>

          <div className="form-group">

            <label>

              <User size={18} />

              Full Name

            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
            />

            <span>{errors.name}</span>

          </div>

          <div className="form-group">

            <label>

              <Cake size={18} />

              Age

            </label>

            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
            />

            <span>{errors.age}</span>

          </div>

          <div className="form-group">

            <label>

              <Users size={18} />

              Gender

            </label>

            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
            >

              <option value="">

                Select Gender

              </option>

              <option>

                Male

              </option>

              <option>

                Female

              </option>

              <option>

                Other

              </option>

            </select>

            <span>{errors.gender}</span>

          </div>

          <div className="form-group">

            <label>

              <Phone size={18} />

              Mobile Number

            </label>

            <input
              type="text"
              name="mobile"
              value={formData.mobile}
              onChange={handleChange}
            />

            <span>{errors.mobile}</span>

          </div>

          <div className="form-group">

            <label>

              <MapPin size={18} />

              Address (Optional)

            </label>

            <textarea
              name="address"
              rows="3"
              value={formData.address}
              onChange={handleChange}
            />

          </div>

          <div className="form-group">

            <label>

              <Building2 size={18} />

              Department

            </label>

            <select
              name="department"
              value={formData.department}
              onChange={handleChange}
            >

              <option value="">
                Select Department
              </option>

              <option>General Medicine</option>

              <option>Cardiology</option>

              <option>Orthopedics</option>

              <option>Dermatology</option>

              <option>Pediatrics</option>

              <option>Neurology</option>

              <option>ENT</option>

              <option>Ophthalmology</option>

            </select>

            <span>{errors.department}</span>

          </div>

          <div className="form-group">

            <label>

              <Stethoscope size={18} />

              Doctor

            </label>

            <select
              name="doctor"
              value={formData.doctor}
              onChange={handleChange}
              disabled={!formData.department}
            >

              <option value="">

                Select Doctor

              </option>

              {

                formData.department &&

                doctorsByDepartment[
                  formData.department
                ]?.map((doctor) => (

                  <option
                    key={doctor}
                    value={doctor}
                  >

                    {doctor}

                  </option>

                ))

              }

            </select>

            <span>{errors.doctor}</span>

          </div>

          {

            errors.api &&

            <span className="api-error">

              {errors.api}

            </span>

          }

          <button
            className="start-btn"
            disabled={loading}
          >

            {

              loading

                ?

                "Generating Token..."

                :

                "Generate Token"

            }

          </button>

        </form>

      </div>

    </div>

  );

}

export default PatientForm;

