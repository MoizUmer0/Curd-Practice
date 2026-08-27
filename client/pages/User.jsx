import { useEffect } from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
import axios from 'axios'
export function User() {
  const [user, setUser] = useState([]);


  useEffect(()=>{
    axios.get('http://localhost:8000/user')
    .then((result)=>{
      console.log(result)
      setUser(result.data)
    })
  },[])
  const hanldeDelete= (id) =>{
    axios.delete(`http://localhost:8000/user/deleteUser/${id}`)
        .then((result) => {
      console.log(result.data);
      setUser((users) =>
        users.filter((user) => user._id !== id)
      );
    })
    .catch((error) => {
      console.log(error);
    });
  }
  return (
    <div className="container mt-5">
      <div className="card shadow-sm border-0">

        {/* Header */}
        <div className="card-header bg-white py-3">
          <div className="d-flex justify-content-between align-items-center">
            <h3 className="mb-0">Users</h3>

            <Link to="/create" className="btn btn-success">
              Add +
            </Link>
          </div>
        </div>

        {/* Table */}
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">

              <thead className="table-light">
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Age</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {user.map((user, index) => (
                  <tr key={user._id}>
                    <th>{index + 1}</th>
                    <td>{user.Name}</td>
                    <td>{user.email}</td>
                    <td>{user.age}</td>

                    <td>
                        <Link to={`/updateUser/${user._id}`} className="btn btn-sm btn-success">
                        Update
                        </Link>

                      <button className="btn btn-sm btn-danger"
                      onClick={()=>hanldeDelete(user._id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        </div>

      </div>
    </div>
  );
}