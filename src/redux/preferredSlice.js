import { createSlice } from "@reduxjs/toolkit"




const preferredSlice = createSlice({
    name : 'preferred',
    initialState : { preferred : []},
    reducers: {
        addPreferred: ( state, action) => {
            state.preferred.push(action.payload)
        },
        removePreferred: ( state, action) => {
            state.preferred = state.preferred.filter((item) => item._id !== action.payload
        )
    },
    },
})

export const { addPreferred , removePreferred} = preferredSlice.actions
export default preferredSlice.reducer