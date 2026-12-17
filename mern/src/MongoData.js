import React,{useState } from 'react';
import Paper from '@mui/material/Paper';



import axios from 'axios'
import {Button} from '@mui/material'
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { lightGreen } from '@mui/material/colors';
import { Checkbox } from '@mui/material';
import {  Radio, RadioGroup, FormControlLabel } from '@mui/material';

const MongoData=()=>{
    // co znst[name,setname]=useState('')
    // const[email,setemail]=useState('')
    // const[password,setpassword]=useState('')
    //or
    const[name,setname]=useState({ID:'',stud_id:'',name:'',email:'',password:'',phone:'',DOB:'',Gender:''})
    const handleChange=(e)=>{
        setname({...name,[e.target.name]:e.target.value})
    }
    // const[form,setform]=useState({name:'',email:'',password:''})
    // const handleChanges=(e)=>{
    //     setname({...form,[e.target.name]:e.target.value})
    // }
    const addItem=()=>{
        axios.post('http://localhost:5000/add',name)
          // axios.post('http://localhost:5000/add',form)
        //  axios.post('http://localhost:5000/addemail',{email})
        //   axios.post('http://localhost:5000/addpassword',{password})
        // console.log(name)

        

    }
    
    return(
        <>
        <Paper elevation={3} style={{ padding: 50,marginLeft:450,marginRight:450,marginTop:50,backgroundColor: 'lightGreen'}}>


        <center>
            <h3>REGISTRATION PAGE</h3><br></br>

         <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Typography sx={{ width: 110 }}>NAME</Typography>
          <TextField style={{backgroundColor: 'aqua'}}onChange={handleChange} name="name" placeholder="Enter your name" variant="outlined" size="small" fullWidth />
        </Box>
        
        
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Typography sx={{ width: 110 }}>ID</Typography>
          <TextField style={{backgroundColor: 'aqua'}}onChange={handleChange} name="ID" placeholder="Enter your ID" variant="outlined" size="small" fullWidth />
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Typography sx={{ width: 110 }}>STATUS</Typography>
          <TextField style={{backgroundColor: 'aqua'}}onChange={handleChange} name="Status" placeholder="Enter your status" variant="outlined" size="small" fullWidth />
        </Box>


        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Typography sx={{ width: 110 }}>EMAIL</Typography>
          <TextField style={{backgroundColor: 'aqua'}}onChange={handleChange} name="email" placeholder="Enter your email" variant="outlined" size="small" fullWidth />
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Typography sx={{ width: 110 }}>PASSWORD</Typography>
          <TextField style={{backgroundColor: 'aqua'}}onChange={handleChange} name="password" placeholder="Enter your password" variant="outlined" size="small" fullWidth />
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Typography sx={{ width: 110 }}>PHONE</Typography>
          <TextField style={{backgroundColor: 'aqua'}}onChange={handleChange} name="Phone" placeholder="Enter your Phone" variant="outlined" size="small" fullWidth />
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Typography sx={{ width: 110 }}>DOB</Typography>
          <TextField style={{backgroundColor: 'aqua'}}onChange={handleChange} name="DOB" placeholder="Enter your DOB" variant="outlined" size="small" fullWidth />
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Typography sx={{ width: 110 }}>GENDER</Typography>
  
  
  
  <RadioGroup row name="gender" onChange={handleChange}>
    <FormControlLabel value="Male" control={<Radio size="small" />} label="Male" />
    <FormControlLabel value="Female" control={<Radio size="small" />} label="Female" />
    </RadioGroup>
        </Box>

        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
          <Button variant="contained" onClick={addItem}>REGISTER</Button>
        </Box>
         </Box>
         </center>
         </Paper>



{/* 
         <Paper elevation={3} style={{ padding: 50,marginLeft:450,marginRight:450,marginTop:50,backgroundColor: 'lightGreen'}}>

         <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Typography sx={{ width: 110 }}>NAME</Typography>
          <TextField style={{backgroundColor: 'aqua'}}onChange={handleChanges} form="name" placeholder="Enter your name" variant="outlined" size="small" fullWidth />
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Typography sx={{ width: 110 }}>EMAIL</Typography>
          <TextField style={{backgroundColor: 'aqua'}}onChange={handleChanges} form="email" placeholder="Enter your email" variant="outlined" size="small" fullWidth />
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Typography sx={{ width: 110 }}>PASSWORD</Typography>
          <TextField style={{backgroundColor: 'aqua'}}onChange={handleChanges} form="password" placeholder="Enter your password" variant="outlined" size="small" fullWidth />
        </Box>
        </Box>
        </Paper> */}


       
       
        
        
       
        </>
    )
    
}

export default MongoData