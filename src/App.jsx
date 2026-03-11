import { useEffect, useState } from "react";
import { getStudents } from "./services/api";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";
import { ToastContainer } from "react-toastify";

const App = () => {
  const [students, setStudents] = useState([]);
  const [editStudent, setEditStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchStudents = async () => {
    setLoading(true);

    const res = await getStudents();

    setStudents(res.data);

    setLoading(false);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <div className="p-4 bg-gray-300 min-h-screen">
      <ToastContainer position="top-right" autoClose={2000} />
      <h1 className="text-3xl font-bold text-center mb-6">
        Students Management Table
      </h1>

      <StudentForm
        fetchStudents={fetchStudents}
        editStudent={editStudent}
        setEditStudent={setEditStudent}
      />

      {loading ? (
        <p className="text-center">Loading...</p>
      ) : (
        <StudentTable
          students={students}
          fetchStudents={fetchStudents}
          setEditStudent={setEditStudent}
        />
      )}
    </div>
  );
};

export default App;
