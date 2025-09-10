import React from 'react'
import Box from '@mui/material/Box'
function MessageBox({label}) {
  return (
    <div>
    <Box sx={{
        backgroundColor:'GREEN', 
        width: '100%', 
        height: '40px',
        position:'absolute',
        top:'20px', 
        display:'flex', 
        justifyContent:'center', 
        alignItems:'center'
    }}>{label}</Box>
    </div>
  )
}

export default MessageBox