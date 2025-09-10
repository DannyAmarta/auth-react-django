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

import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"

function RegisterPage() {

    const schema = yup
    .object({
        email: yup.string().email('Field expects an email adress').required('Email is a required field'),
        password: yup.string()
                    .required('Password is a required field')
                    .min(8,'Password must be at least 8 characters')
                    .matches(/[A-Z]/,'Password must contain at least one uppercase letter')
                    .matches(/[a-z]/,'Password must contain at least one lower case letter')
                    .matches(/[0-9]/,'Password must contain at least one number')
                    .matches(/[!@#$%^&*(),.?":;{}|<>+]/, 'Password must contain at least one special character'),
        password2: yup.string().required('Password confirmation is a required field')
                     .oneOf([yup.ref('password'),null], 'Passwords must match')

    }) 

    const navigate = useNavigate()
    const {control, handleSubmit} = useForm({resolver: yupResolver(schema)})
    const [show, setShow] = useState(false)
    const submission = (data) => {
        console.log(data)
        AxiosInstance.post('register/', {
            email: data.email,
            password: data.password
        }).then(()=>{
            setShow(true)
            setTimeout(()=>{
                navigate('/')
            },5000)
        })
    }
 
  return (
    
    <form onSubmit={handleSubmit(submission)}>
        {show? <MessageBox label="Account registered!"/>: null}
        <Box className="WhitePaper">
            <Box className="MyRegis">
                <Box className="MyTitle" marginTop='20px'marginBottom='60px'>
                    <Box className="title"> User registration </Box>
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
                    <PasswordField
                        label="Password2"
                        control={control}
                        name="password2"
                    />
                </Box>
                <Box className="MyQuestion">
                    <Button type="submit" variant="contained" fullWidth>Register Account NOW</Button>
                </Box>
                

                <Box className="MyQuestion" marginTop='30px'>
                    <Link to="/"> Already registered? Please login! </Link>
                </Box>
            </Box>
        </Box>
    </form>
   
  )
}

export default RegisterPage