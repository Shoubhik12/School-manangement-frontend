import { Link } from 'react-router-dom'
import { useDispatch,useSelector } from 'react-redux'
import { fetchStudents } from '../features/students/studentsSlice'
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'


function Classes() {

    
    const dispatch = useDispatch()
    const {students,status,error} = useSelector((state)=>{
        console.log(state.students)
        return state.students
    })

    

    useEffect(()=>{
        dispatch(fetchStudents())     
    },[dispatch])

    console.log(students)

    const [filter,setFilter] = useState("All")
    const [sort,setSort] = useState("name")
    const filteredStudents = filter === "All"? [...students] : students.filter((st) => st.gender === filter);
    
    filteredStudents.sort(sort=="name"?(a, b) => a.name.localeCompare(b.name):(a,b)=>a[sort]-b[sort]);

    
   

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
           <h1>Class View</h1>
           <label htmlFor="filter">Filter by Gender:</label> {" "}
           <select name="filter" onChange={()=>setFilter(event.target.value)} >
                <option value="All"   >All</option>
                <option value="Male"  >Male</option>
                <option value="Female"  >Female</option>
           </select>
           <br />
           <br />
           <label htmlFor="sort">Sort by:</label>
           <select name="sort" onChange={()=>setSort(event.target.value)} >
               <option value="name">Name</option>
               <option value="marks">Marks</option>
               <option value="attendance">Attendance</option>
           </select>
           <br />
           <br />
           {status=="loading" && <h3>Loading...</h3>}
           <ul>{filteredStudents.map(st=><li>{st.name}-{st.gender}-Marks: {st.marks}-Attendance: {st.attendance}</li>)}</ul>
           
       </div>
    </>
  )
}

export default Classes



