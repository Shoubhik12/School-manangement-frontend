import { useState } from "react"

const AddStudent = ()=>{
   
    const [studentForm,setStudentForm]= useState({
        name:"",
        age:"",
        gender:"",
        marks:0,
        attendance:0,
        grade:""
    })

    const handleChange = (event)=>{
        const {name,value} = event.target
        setStudentForm((prev)=>({
            ...prev,
            [name]:value
        }))
    }

    const handleSubmit = async (event)=>{
        event.preventDefault()

        try {
            
            const response = await fetch("https://school-management-backend-weld.vercel.app/students",{
                method:"POST",
                headers:{"Content-Type":"application/json"},
                body: JSON.stringify(studentForm)
            })


            if(!response.ok){
                throw "Student not created"
            }
        } catch (error) {
            console.log(error)
        }
    }



    return(
        <div className="container">
              <nav className=" container navbar navbar-expand-lg bg-body-tertiary">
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
             <h1>Add Student</h1>
             <form  onSubmit={handleSubmit}>
                 <input type="text" name="name" placeholder="Name" value={studentForm.name} onChange={handleChange} />
                 <br />
                 <br />
                 <input type="text" name="age" placeholder="Age" value={studentForm.age} onChange={handleChange} />
                 <br />
                 <br />
                 <input type="text" name="grade" placeholder="Grade" value={studentForm.grade} onChange={handleChange} />
                 <br />
                 <br />
                 <label htmlFor="gender">Gender:</label>{" "}
                 <input type="radio" name="gender" onChange={handleChange} value="Male" /> Male {" "}
                 <input type="radio" name="gender" onChange={handleChange} value="Female" /> Female
                 <br />
                 <br />
                 <button type="submit">Add</button>
             </form>
        </div>
    )
}


export default AddStudent