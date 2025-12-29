import React from 'react';
import { Navigate } from 'react-router-dom';


const ProtectedRoute = ({children}) => {
    const jwtToken = localStorage.getItem("jwtToken");
    if (!jwtToken){
        return <Navigate to="/" replace/>
    }
    return children
}

export default ProtectedRoute
