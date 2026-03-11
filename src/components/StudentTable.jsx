import { deleteStudent } from "../services/api";
import { useState } from "react";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import {toast} from "react-toastify"

const StudentTable = ({ students, fetchStudents, setEditStudent }) => {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [sortField, setSortField] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");

  const studentsPerPage = 3;

  const handleDelete = async (id) => {
    await deleteStudent(id);
    toast.success("Student deleted");
    fetchStudents();
  };

  // FILTER STUDENTS
  const filteredStudents = students.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase()),
  );

  const sortedStudents = [...filteredStudents].sort((a, b) => {
    if (!sortField) return 0;

    if (sortOrder === "asc") {
      return a[sortField] > b[sortField] ? 1 : -1;
    } else {
      return a[sortField] < b[sortField] ? 1 : -1;
    }
  });

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  };
  const indexOfLast = currentPage * studentsPerPage;
  const indexOfFirst = indexOfLast - studentsPerPage;

  const currentStudents = sortedStudents.slice(indexOfFirst, indexOfLast);

  const totalPages = Math.ceil(sortedStudents.length / studentsPerPage);

  // EXCEL DOWNLOAD FUNCTION
  const downloadExcel = (data, fileName) => {
    const worksheet = XLSX.utils.json_to_sheet(data);

    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook, worksheet, "Students");

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });

    const blob = new Blob([excelBuffer], {
      type: "application/octet-stream",
    });

    saveAs(blob, fileName);
  };

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded-xl shadow">
      {/* SEARCH BAR */}

      <div className="flex justify-between mb-4">
        <input
          type="text"
          placeholder="Search student..."
          className="border p-2 rounded w-60"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="space-x-2">
          <button
            onClick={() => downloadExcel(students, "all_students.xlsx")}
            className="bg-green-600 text-white px-3 py-2 rounded"
          >
            Download All
          </button>

          <button
            onClick={() =>
              downloadExcel(filteredStudents, "filtered_students.xlsx")
            }
            className="bg-blue-600 text-white px-3 py-2 rounded"
          >
            Download Filtered
          </button>
        </div>
      </div>

      {/* TABLE */}

      <table className="w-full border text-center">
        <thead className="bg-gray-200">
          <tr>
            <th
              onClick={() => handleSort("name")}
              className="p-2 border cursor-pointer"
            >
              Name
            </th>

            <th
              onClick={() => handleSort("email")}
              className="p-2 border cursor-pointer"
            >
              Email
            </th>

            <th
              onClick={() => handleSort("age")}
              className="p-2 border cursor-pointer"
            >
              Age
            </th>

            <th className="p-2 border">Actions</th>
          </tr>
        </thead>

        <tbody>
          {currentStudents.map((student) => (
            <tr key={student.id}>
              <td className="border p-2">{student.name}</td>
              <td className="border p-2">{student.email}</td>
              <td className="border p-2">{student.age}</td>

              <td className="border p-2 space-x-2 flex justify-center">
                <button
                  onClick={() => setEditStudent(student)}
                  className="bg-yellow-400 px-3 py-1 rounded"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(student.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="flex justify-center mt-4 space-x-2">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
          className="px-3 py-1 bg-gray-300 rounded"
        >
          Prev
        </button>

        <span className="px-3 py-1">
          Page {currentPage} of {totalPages}
        </span>

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
          className="px-3 py-1 bg-gray-300 rounded"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default StudentTable;
