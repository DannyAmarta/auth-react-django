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
function LoginPage() {

    const navigate = useNavigate()
    const {control, handleSubmit} = useForm()
    const [show, setShow] = useState(false)
    const submission = (data) => {
        console.log(data)
        AxiosInstance.post('login/', {
            email: data.email,
            password: data.password
        })
        .then((res) => {
            console.log(res.data)
            localStorage.setItem("Token", res.data.token) 
            setShow(true)
        })
        .then(()=>{
            setTimeout(()=>{
                navigate('home/')
            },5000)
        })
    }
  return (
    
    <form onSubmit={handleSubmit(submission)}>
        {show? <MessageBox label="Login verified! wait..."/>:null}
        <Box className="WhitePaper">
            <Box className="MyLogin">
                <Box className="MyTitle" marginTop='20px'marginBottom='60px'>
                    <Box className="title"> Login now!</Box>
                </Box>
                <Box className="MyQuestion">
                    <BasicTextFields
                        label="Email"
                        control={control}
                        name="email"
                    />
                </Box>
                <Box className="MyQuestion">
                    <PasswordField
                        label="Password"
                        control={control}
                        name="password"
                    />
                </Box>

                <Box className="MyQuestion">
                    <Button type="submit" variant="contained" fullWidth>Login</Button>
                </Box>
                

                <Box className="MyQuestion" marginTop='30px'>
                    <Link to="register/"> Create account? click here! </Link>
                </Box>
                <Box className="MyQuestion" marginTop='10px'>
                    <Link to="reset-request/"> Forgot password, reset now? </Link>
                </Box>
                    
            </Box>
        </Box>
    </form>
   
  )
}

export default LoginPage