import React, { useEffect, useState } from 'react'
import AxiosInstance from './AxiosInstance'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

function Home() {
  const [data, setData] = useState([])
  useEffect(()=>{
    AxiosInstance.get('user/').then((res)=>{
      setData(res.data)
      console.log(res.data)
      console.log('data',data)
    })
  },[])
  return (
    <div>
      
      {data?.map((data, index)=>(
        <Box key={index} className="dataBox" sx={{p:2, m:2, boxShadow:3}}>
          <div>Id: {data.id}</div>
          <div>Email: {data.email}</div>
        </Box>
      ))}
    </div>
  )
}

export default Home