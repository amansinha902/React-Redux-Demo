import { FETCH_USERS_REQUEST, FETCH_USERS_SUCCESS, FETCH_USERS_FAILURE } from "./userTyes"
import axios from "axios"
export const fetchUsersRequest =() =>{
    return {
        type: FETCH_USERS_REQUEST
    }
}
export const fetchUsersSuccess =(users) =>{    
    return {
        type: FETCH_USERS_SUCCESS,
        payload: users
    }
}
export const fetchUsersFailure =(error) =>{
    return {
        type: FETCH_USERS_FAILURE,      
        payload: error
    }   
}   

export const fetchUsers = () => {
    return (dispatch) => {
        dispatch(fetchUsersRequest())
        axios.get('https://jsonplaceholder.typicode.com/users')
            .then(response => {
                const users = response.data
                dispatch(fetchUsersSuccess(users))
            })
            .catch(error => {
                const errorMsg = error.message
                dispatch(fetchUsersFailure(errorMsg))
            })
    }
}

export const fetchUsers1 = () => {
    return function (dispatch) {
        dispatch(fetchUsersRequest())
        fetch('https://jsonplaceholder.typicode.com/users')
        .then(response => response.json())
        .then(data => { 
            const users = data.map(user => user.id)
            dispatch(fetchUsersSuccess(users))
        })
        .catch(error => {
            dispatch(fetchUsersFailure(error.message))
        })
    }   
}