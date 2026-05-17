import { useSelector,useDispatch } from "react-redux"
import { fetchStudents } from "./studentsSlice"
import { useEffect } from "react"


const StudentList = ()=>{

    const dispatch = useDispatch()
    const {students,status,error} = useSelector((state)=>{
        console.log(state.students)
        return state.students
    })

    useEffect(()=>{
        dispatch(fetchStudents())
    },[])


    return(
        <div>
            <h2>Student List</h2>
            {status=="loading" && <h4>Loading...</h4>}
            {error && <h3>{error}</h3>}
            <ul>
                {students.map(student=><li><a href={`details/${student._id}`}>{student.name} (Age:{student.age})</a></li>)}
            </ul>
        </div>
    )
}

export default StudentList