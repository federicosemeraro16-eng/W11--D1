import preferredReducer from './preferredSlice'
import { configureStore } from '@reduxjs/toolkit'


export const store = configureStore({
    reducer: { preferred: preferredReducer }
})