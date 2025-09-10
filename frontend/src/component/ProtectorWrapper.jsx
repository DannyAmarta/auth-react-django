import React, { useEffect, useState } from 'react'
import { Navigate, Outlet, useNavigate } from 'react-router'

function ProtectorWrapper() {
  const login = localStorage.getItem('Token')
  return (
    <div>
        {login? <Outlet/> : <Navigate to='/'/>}
    </div>
  )
}

export default ProtectorWrapper