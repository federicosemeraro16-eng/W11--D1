import preferredReducer from './preferredSlice'
import jobsReducer from './jobsSlice'
import { configureStore } from '@reduxjs/toolkit'


export const store = configureStore({
    reducer: { 
        preferred: preferredReducer,
        jobs: jobsReducer,
    }
    
})