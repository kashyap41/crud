import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Home = () => {
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:7000/students")
      .then((res) => setData(res.data))
      .catch((err) => console.log(err));
  }, []);

  const handleRemove = (id) => {
    axios.delete(`http://localhost:7000/students/${id}`)
      .then(() => {
        alert("Data Deleted Successfully!");
        setData(data.filter(record => record.id !== id)); 
      })
      .catch((err) => console.log(err));
  };

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-blue-200 to-gray-100 p-6">
        <div className="mx-auto max-w-6xl bg-white p-8 shadow-2xl rounded-2xl">
          <div className="flex justify-center items-center mb-20">
            <h1 className="text-4xl font-bold text-blue-700 underline">
              Student Information
            </h1>

            <Link to="/insert">
              <button className="bg-green-600 text-white font-medium py-2 rounded-xl px-2 cursor-pointer ml-60">
                + Add New Record
              </button>
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-200 rounded-lg shadow-md">
              <thead className="bg-blue-600 text-white">
                <tr>
                  <th className="px-6 py-3 text-left font-semibold">Id</th>
                  <th className="px-6 py-3 text-left font-semibold">Name</th>
                  <th className="px-6 py-3 text-left font-semibold">Age</th>
                  <th className="px-6 py-3 text-left font-semibold">Email</th>
                  <th className="px-6 py-3 text-left font-semibold">Phone</th>
                  <th className="px-6 py-3 text-left font-semibold">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-200">
                {data.map((record) => (
                  <tr
                    key={record.id}
                    className="hover:bg-blue-50 transition duration-200"
                  >
                    <td className="px-6 py-3">{record.id}</td>
                    <td className="px-6 py-3">{record.name}</td>
                    <td className="px-6 py-3">{record.age}</td>
                    <td className="px-6 py-3">{record.email}</td>
                    <td className="px-6 py-3">{record.phone}</td>
                    <td className="px-6 py-3 space-x-2">
                      <Link to={`/update/${record.id}`}>
                        <button className="bg-blue-400 px-4 py-2 rounded-2xl cursor-pointer text-white hover:bg-blue-800">
                          Update
                        </button>
                      </Link>

                      <button
                        onClick={() => handleRemove(record.id)}
                        className="bg-red-400 px-4 py-2 rounded-2xl cursor-pointer text-white hover:bg-red-800"
                      >
                        Delete
                      </button>

                      <Link to={`/read/${record.id}`}>
                        <button className="bg-yellow-400 px-4 py-2 rounded-2xl cursor-pointer text-white hover:bg-yellow-800">
                          Read
                        </button>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
