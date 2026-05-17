import { Link } from 'react-router-dom'
import { useDispatch,useSelector } from 'react-redux'
import { fetchStudents } from '../features/students/studentsSlice'
import { useEffect } from 'react'
import { useParams } from 'react-router-dom'


function StudentDetails() {

    const studentid = useParams()
    console.log(studentid)

    const dispatch = useDispatch()
    const {students,status,error} = useSelector((state)=>{
        console.log(state.students)
        return state
    })

    let student = {}

    useEffect(()=>{
        dispatch(fetchStudents())     
    },[])

    if(students.students.length>0){
            student = students.students.find(st=>st._id==studentid.studentid)
    }


    console.log(student)
  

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
           <h1>Student Detail</h1>
           <p><strong>Name:</strong>  {student.name}</p>
           <p><strong>Age:</strong>  {student.age}</p>
           <p><strong>Gender:</strong>  {student.gender}</p>
           <p><strong>Marks:</strong>  {student.marks}</p>
           <p><strong>Attendance:</strong> {student.attendance}</p>
           <p><strong>Grade:</strong>  {student.grade}</p>
           <Link className='btn btn-info' to={`/edit/${student._id}`} >Edit Details</Link>
       </div>
    </>
  )
}

export default StudentDetails



