import React from 'react'
import { Navigate } from 'react-router'

export default function Protected({children, isAuth}) {
  return (  
    isAuth == true ? children : <Navigate to={"/login"} />
  )
}
