import { Link } from 'react-router-dom'
import { useDispatch,useSelector } from 'react-redux'
import { fetchStudents } from '../features/students/studentsSlice'
import { useEffect } from 'react'
import { useParams } from 'react-router-dom'


function StudentDetails() {


    const dispatch = useDispatch()
    const {students,status,error} = useSelector((state)=>{
        console.log(state.students)
        return state.students
    })


    useEffect(()=>{
        dispatch(fetchStudents())     
    },[])

    const totalAttendance = students.reduce((acc,curr)=>curr.attendance+acc,0)
    const avgAttendance = totalAttendance/students.length

    const totalMarks = students.reduce((acc,curr)=>acc+curr.marks,0)
    const avgMarks = (totalMarks/students.length).toPrecision(3)
    
    let topStudent = {}
    if(status=="success"){
        topStudent = students[0]

        topStudent = students.reduce((top, curr) =>
         curr.marks > top.marks ? curr : top
        );
    }

    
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
           <h1>School View</h1>
           <p>Total Students: {students.length}</p>
           <p>Average Attendance: {avgAttendance}</p>
           <p>Average Marks: {avgMarks}</p>
           <p>Top Student: {topStudent.name}</p>
       </div>
    </>
  )
}

export default StudentDetails



