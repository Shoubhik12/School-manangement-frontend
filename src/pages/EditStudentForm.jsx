import { Link } from 'react-router-dom'
import { useDispatch,useSelector } from 'react-redux'
import { fetchStudents } from '../features/students/studentsSlice'
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'


function EditStudentForm() {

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

    const [data, setData] = useState({
    name: "",
    age: "",
    gender: "",
    attendance: "",
    marks: "",
    grade: "",
  });

   useEffect(() => {
    if (student) {
      setData({
        name: student.name || "",
        age: student.age || "",
        gender: student.gender || "",
        attendance: student.attendance || "",
        marks: student.marks || "",
        grade: student.grade || "",
      });
    }
  }, [student]);


    const handleChange = (event)=>{
        const {name,value} = event.target
        setData((prev)=>({
            ...prev,
            [name]:value
        }))
    }

    const handleSubmit = async (event) => {
        event.preventDefault()

       try {
           const response = await fetch(`https://school-management-backend-weld.vercel.app/students/${student._id}`,{
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify(data)
           })

           if(!response.ok){
              throw "Data not updated."
           }
       } catch (error) {
          console.log(error)
       }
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
           <h1>Edit Student</h1>
            <form onSubmit={handleSubmit} >
                 <input type="text" placeholder='Name' name='name' onChange={handleChange} value={data.name} />
                 <br /><br />
                 <input type="number" placeholder='Age' name='age' onChange={handleChange} value={data.age} />
                 <br /><br />
                 <label htmlFor="gender" >Gender:</label> {" "}
                 <input type="radio" name='gender' value={"Male"} onChange={handleChange} checked={data.gender=="Male"}  /> Male {" "}
                 <input type="radio" name='gender' value={"Female"} onChange={handleChange} checked={data.gender=="Female"} /> Female
                 <br /><br />
                 <input type="text" placeholder='Attendance' onChange={handleChange} name='attendance' value={data.attendance} />
                 <br /><br />
                 <input type="text" placeholder='Marks' name='marks' value={data.marks} onChange={handleChange} />
                 <br /><br />
                 <button className='btn btn-primary' >Update</button>
            </form>
       </div>
    </>
  )
}

export default EditStudentForm



