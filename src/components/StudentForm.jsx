import { useState, useEffect } from "react";
import { addStudent, updateStudent } from "../services/api";
import { toast } from "react-toastify";

const StudentForm = ({ fetchStudents, editStudent, setEditStudent }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");

  useEffect(() => {
    if (editStudent) {
      setName(editStudent.name);
      setEmail(editStudent.email);
      setAge(editStudent.age);
    }
  }, [editStudent]);

  const validate = () => {
    if (!name || !email || !age) {
      toast.error("All fields required");
      return false;
    }

    const emailRegex = /\S+@\S+\.\S+/;

    if (!emailRegex.test(email)) {
      toast.alert("Invalid Email");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    if (editStudent) {
      try {
        await updateStudent(editStudent.id, { name, email, age });
        toast.success("Student updated successfully");
      } catch (error) {
        toast.error("Something went wrong");
      }
      setEditStudent(null);
    } else {
      try {
        await addStudent({ name, email, age });
        toast.success("Student added");
      } catch (error) {
        toast.error("Something went wrong");
      }
    }

    setName("");
    setEmail("");
    setAge("");

    fetchStudents();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-4 rounded-3xl shadow mb-3 max-w-72 mx-auto"
    >
      <h2 className="text-xl font-semibold mb-4 text-center">
        {editStudent ? "Edit Student" : "Add Student"}
      </h2>

      <input
        className="w-full border p-2 mb-3 rounded"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        className="w-full border p-2 mb-3 rounded"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        className="w-full border p-2 mb-3 rounded"
        type="number"
        placeholder="Age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />

      <button className="bg-blue-500 text-white px-4 py-2 rounded-xl">
        {editStudent ? "Update" : "Add Student"}
      </button>
    </form>
  );
};

export default StudentForm;
