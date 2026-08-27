import { useState } from "react";
import axios from 'axios'
import { useNavigate } from "react-router-dom";
export function CreateUser() {
  const [name,setName] =useState()
  const [email,setEmail] =useState()
  const [age,setAge] =useState()
  const [password,setPassword] =useState()

  const navigate = useNavigate();

  const Submit =(e)=>{
    e.preventDefault();

    axios.post('http://localhost:8000/user/createUser',{Name:name,email,age,password})
    .then((result)=>{console.log(result)
    navigate("/")})
    .catch(error => console.log(error))
  }
  return (
    <div className="container mt-5">
      <div className="card shadow-sm">
        <div className="card-header">
          <h3 className="mb-0">Create User</h3>
        </div>

        <div className="card-body">
          <form onSubmit={Submit}>
            
            <div className="mb-3">
              <label htmlFor="name" className="form-label">
                Name
              </label>

              <input
                type="text"
                className="form-control"
                id="name"
                placeholder="Enter name"
                onChange={(e)=>setName(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <label htmlFor="email" className="form-label">
                Email address
              </label>

              <input
                type="email"
                className="form-control"
                id="email"
                placeholder="Enter email"
                onChange={(e)=>setEmail(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <label htmlFor="age" className="form-label">
                Age
              </label>

              <input
                type="number"
                className="form-control"
                id="age"
                placeholder="Enter age"
                onChange={(e)=>setAge(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <label htmlFor="password" className="form-label">
                Password
              </label>

              <input
                type="password"
                className="form-control"
                id="password"
                placeholder="Enter password"
                onChange={(e)=>setPassword(e.target.value)}
              />
            </div>
            <button type="submit" className="btn btn-success">
              Create User
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}