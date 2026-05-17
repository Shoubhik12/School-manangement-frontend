import {createSlice , createAsyncThunk} from "@reduxjs/toolkit"
import axios from "axios"

export const fetchStudents = createAsyncThunk("students/fetchStudents", async () => {

    const response = await axios.get("https://school-management-backend-weld.vercel.app/students")
    return response.data
})

export const studentsSlice = createSlice({
    name:"students",
    initialState:{
        students:[],
        status:"idle",
        error:null
    },
    reducers:{},
    extraReducers: (builders)=>{
        builders.addCase(fetchStudents.pending,(state)=>{
            state.status="loading"
        })
        builders.addCase(fetchStudents.fulfilled,(state,action)=>{
            state.status="success"
            state.students= action.payload
        })
        builders.addCase(fetchStudents.rejected,(state,action)=>{
            state.status= "error"
            state.status = action.payload.message
        })
    }
})

export default studentsSlice.reducer