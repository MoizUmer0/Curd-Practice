import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {createBrowserRouter,createRoutesFromElements, Route, RouterProvider} from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import { User } from '../pages/User'
import { CreateUser } from '../pages/CreateUser'
import { UpdateUser } from '../pages/UpdateUser'

const router =createBrowserRouter(
  createRoutesFromElements(
    <Route>
    <Route path="/" element={<User/>}/>
      <Route path="create" element={<CreateUser/>}/>
      <Route path="updateUser/:id" element={<UpdateUser/>}/>
    </Route>
  )
)
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
