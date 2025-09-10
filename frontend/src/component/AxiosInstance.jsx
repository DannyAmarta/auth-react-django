import axios from 'axios'
const AxiosInstance = axios.create({
  baseURL: 'http://127.0.0.1:8000/',
  timeout: 15000,
  headers: {'Content-type': 'application/json',
            accept : 'application/json'
  }
});

AxiosInstance.interceptors.request.use((config)=>{
  const token = localStorage.getItem('Token')
  if(token){
    config.headers.Authorization = `Token ${token}`
  }
  else{
    config.headers.Authorization = ``
  }
  return config
})

AxiosInstance.interceptors.response.use(
  (response)=>{
    return response
  },
  (error)=>{
    if(error.response && error.response.status === 401){
      localStorage.removeItem('Token')
      // window.location.href('/')
    }
  }

)
export default AxiosInstance