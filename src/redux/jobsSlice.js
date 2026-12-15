import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { baseUrl } from "../config/config"

export const fetchJobs = createAsyncThunk('jobs/fetch', async (query) =>{
  const response = await fetch (`${baseUrl}${query}&limit=20`)
  if(!response.ok){
    throw new Error(`HTTP ${response.status}`)
  }
  const data = await response.json()
  return data.data
})

const jobsSlice = createSlice({
    name : 'jobs',
    initialState : {items: [],isLoading:false,error:null},
    reducers: {},
    extraReducers : (builder) => builder
    .addCase(fetchJobs.pending, (state) =>{state.isLoading = true;state.error = null})
    .addCase(fetchJobs.fulfilled, (state,action) => {
        state.isLoading = false; state.items = action.payload
    })
    .addCase(fetchJobs.rejected, (state,action) =>{
        state.isLoading = false; state.error = action.error.message
    }),
})


export default jobsSlice.reducer