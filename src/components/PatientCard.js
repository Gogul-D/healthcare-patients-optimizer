import React from "react";

const PatientCard = React.memo(({ patient, handleSelect }) => {
  console.log("Child Rendered");

  return (
    <div className="patient-card">
      <h4>{patient.name}</h4>
      <p><b>Email:</b> {patient.email}</p>
      <p><b>Phone:</b> {patient.phone}</p>
      <p><b>Hospital:</b> {patient.company.name}</p>

      <button onClick={() => handleSelect(patient)}>
        Select Patient
      </button>
    </div>
  );
});

export default PatientCard;