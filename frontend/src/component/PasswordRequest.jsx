import React, { useState } from 'react'
import Box from '@mui/material/Box';
import BasicTextFields from './TextField';
import PasswordField from './PassField';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { Link, useNavigate } from 'react-router';
import AxiosInstance from './AxiosInstance';
import { useForm } from "react-hook-form"
import MessageBox from './MessageBox';
function ResetRequest() {

    const [show, setShow] = useState(false)
    const {control, handleSubmit} = useForm()
    const submission = (data) => {
        console.log(data)
        AxiosInstance.post('api/password_reset/', {
            email: data.email,
        })
        .then(()=>{
            setShow(true)
        })
    }
  return (
    
    <form onSubmit={handleSubmit(submission)}>
        {show? <MessageBox label="Successfully submitted, CHECK YOUR EMAIL!"/>: null}
        <Box className="WhitePaper">
            <Box className="MyLogin">
                <Box className="MyTitle" marginTop='20px'marginBottom='20px'>
                    <Box className="title">Are you sure you want to reset password?</Box>
                </Box>
                <Box className="MyQuestion">
                    <BasicTextFields
                        label="Email"
                        control={control}
                        name="email"
                    />
                </Box>

                <Box className="MyQuestion">
                    <Button type="submit" variant="contained" fullWidth color='error'>I AM 100% SURE</Button>
                </Box>
                

                <Box className="MyQuestion" marginTop='30px'>
                    <Link to="register/"> Create account? click here! </Link>
                </Box>
                <Box className="MyQuestion" marginTop='10px'>
                    <Link to="/"> Login page </Link>
                </Box>
                    
            </Box>
        </Box>
    </form>
   
  )
}

export default ResetRequest