import {
  useEffect,
  useState,
  useRef,
  useCallback,
  useMemo,
} from "react";
import PatientCard from "../components/PatientCard";
import "../styles/dashboard.css";

const Dashboard = () => {
  // ---------------- STATE ----------------
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [lastRefreshed, setLastRefreshed] = useState("");

  // ---------------- useRef ----------------
  const searchRef = useRef(null);
  const renderCount = useRef(0);
  renderCount.current += 1;

  // ---------------- API FETCH ----------------
  const fetchPatients = async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await res.json();
    setPatients(data);
    setLastRefreshed(new Date().toLocaleTimeString());
  };

  // Auto focus + initial fetch
  useEffect(() => {
    searchRef.current.focus();
    fetchPatients();
  }, []);

  // ---------------- useCallback ----------------
  const refreshPatients = useCallback(() => {
    fetchPatients();
  }, []);

  const handleSelect = useCallback((patient) => {
    setSelectedPatient(patient);
  }, []);

  // ---------------- useMemo ----------------
  const filteredPatients = useMemo(() => {
    return patients.filter(
      (patient) =>
        patient.name.toLowerCase().includes(search.toLowerCase()) ||
        patient.email.toLowerCase().includes(search.toLowerCase())
    );
  }, [patients, search]);

  const totalPatients = useMemo(() => {
    return filteredPatients.length;
  }, [filteredPatients]);

  // ---------------- UI ----------------
  return (
    <div className="dashboard">
      {/* Header */}
      <div className="dashboard-header">
        <h2>🏥 Patient Records Optimization System</h2>

        <div className="controls">
          <input
            ref={searchRef}
            type="text"
            placeholder="Search patient by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button onClick={refreshPatients}>Refresh Patients</button>
        </div>

        <p>Render Count: {renderCount.current}</p>
        <p>Last Refreshed: {lastRefreshed}</p>
      </div>

      {/* Stats */}
      <div className="stats">
        <div className="stat-card">
          <h3>Total Patients</h3>
          <p>{totalPatients}</p>
        </div>

        <div className="stat-card">
          <h3>Selected Patient</h3>
          <p>{selectedPatient ? selectedPatient.name : "None"}</p>
        </div>
      </div>

      {/* Patient Cards */}
      <div className="patient-grid">
        {filteredPatients.map((patient) => (
          <PatientCard
            key={patient.id}
            patient={patient}
            handleSelect={handleSelect}
          />
        ))}
      </div>

      {/* Scroll Button */}
      <button
        className="scroll-btn"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        Scroll To Top
      </button>
    </div>
  );
};

export default Dashboard;