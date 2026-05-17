import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {createBrowserRouter,RouterProvider} from "react-router-dom"
import {Provider} from "react-redux"
import Classes from './pages/Classes.jsx'
import School from './pages/School.jsx'
import store from './app/store.js'
import AddStudent from './pages/AddStudent.jsx'
import StudentDetails from './pages/StudentDetails.jsx'
import EditStudentForm from './pages/EditStudentForm.jsx'

const router = createBrowserRouter([
  {
    path:"/",
    element:<App />
  },
  {
    path:"/classes",
    element:<Classes />
  },
  {
    path:"/school",
    element:<School />
  },
  {
    path:"/addStudent",
    element: <AddStudent />
  },
  {
    path:"details/:studentid",
    element:<StudentDetails/>
  },{
    path:"edit/:studentid",
    element:<EditStudentForm/>
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>,
)
