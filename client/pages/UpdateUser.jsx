import axios from 'axios'
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useParams } from "react-router-dom";
export function UpdateUser(){
    const [name,setName] =useState()
    const [email,setEmail] =useState()
    const [age,setAge] =useState()
    const navigate = useNavigate();
    const { id } = useParams();
  const Submit =(e)=>{
    e.preventDefault();

    axios.put(`http://localhost:8000/user/updateUser/${id}`,{Name:name,email,age})
    .then((result)=>{console.log(result)
    navigate("/")})
    .catch(error => console.log(error))
  }
    return(
        <>
            <div className="container mt-5">
      <div className="card shadow-sm">
        <div className="card-header">
          <h3 className="mb-0">Update User</h3>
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

            <button type="submit" className="btn btn-success">
              Update User
            </button>
          </form>
        </div>
      </div>
    </div>
        </>
    )
}