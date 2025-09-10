import React, { useState } from 'react'
import Box from '@mui/material/Box';
import BasicTextFields from './TextField';
import PasswordField from './PassField';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { Link, useNavigate, useParams } from 'react-router';
import AxiosInstance from './AxiosInstance';
import { useForm } from "react-hook-form"
import MessageBox from './MessageBox';

function PasswordReset() {
    const myParam = useParams()
    const myID = myParam.id

    console.log('myID', myID)
    const navigate = useNavigate()
    const [show, setShow] = useState(false)
    const {control, handleSubmit} = useForm()
    const submission = (data) => {
        console.log(data)
        AxiosInstance.post('api/password_reset/confirm/', {
            password: data.password,
            token: myID
        })
        .then(()=>{
            setShow(true)
            setTimeout(()=>{
                navigate('/')
            },5000)
        })
    }
  return (
    
    <form onSubmit={handleSubmit(submission)}>
        {show? <MessageBox label="Successfully submitted, returning to login page.."/>: null}
        <Box className="WhitePaper">
            <Box className="MyLogin">
                <Box className="MyTitle" marginTop='20px'marginBottom='20px'>
                    <Box className="title">Reset password form</Box>
                </Box>
                <Box className="MyQuestion">
                    <PasswordField
                        label="New Password"
                        control={control}
                        name="password"
                    />
                </Box>
                <Box className="MyQuestion">
                    <PasswordField
                        label="Re-enter password"
                        control={control}
                        name="password2"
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

export default PasswordReset