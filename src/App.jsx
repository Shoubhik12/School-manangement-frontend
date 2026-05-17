import { useState } from 'react'
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap/dist/js/bootstrap.bundle.min.js"
import { Link } from 'react-router-dom'
import StudentList from './features/students/StudentList'


function App() {
  

  return (
    <>
       <nav className="px-2 container navbar navbar-expand-lg bg-body-tertiary">
        <div className="container-fluid">
          <a className="navbar-brand" href="/">Student Management System</a>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
              <span className="navbar-toggler-icon"></span>
            </button>
        <div className="collapse navbar-collapse" id="navbarNav">
        <ul className="navbar-nav">
         <li className="nav-item">
          <a className="nav-link active" aria-current="page" href="/">Students</a>
         </li>
         <li className="nav-item">
          <a className="nav-link" href="/classes">Classes</a>
         </li>
         <li className="nav-item">
          <a className="nav-link" href="/school">School</a>
         </li>
       </ul>
       </div>
       </div>
      </nav>
       <div className='container'>
          <h1>Student View</h1>
          <Link className='btn btn-warning' to={"/addStudent"}  >Add student</Link>
           <StudentList />
       </div>
    </>
  )
}

export default App
