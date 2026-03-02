import {React, useEffect, useState} from 'react'
import {Box, Button, Typography} from '@mui/material'
import MyDatePickerFields from './forms/MyDatePickerFields'
import MyTextField from './forms/MyTextField'
import MySelectField from './forms/MySelectField'
import MyMultilineField from './forms/MyMultilineField'
import { useForm } from 'react-hook-form'
import AxiosInstance from './Axios'
import  Dayjs  from 'dayjs'
import { useNavigate } from 'react-router-dom'
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"
import MyMultiSelectField from './forms/MyMultiSelectField'


const Create = () => {

    const [projectmanager,setProjectmanager] = useState([])
     const [employees,setEmployees] = useState([])
    const [loading,setLoading] = useState(true)

    const hardcoded_options = [ 
        {id:'',name:'None'},
        {id:'Open',name:'Open'},
        {id:'Progress',name:'Progress'},
        {id:'Completed',name:'Completed'}
    ]
  
    const GetData = () => {
        AxiosInstance.get(`projectmanager/`).then((res) =>{
        setProjectmanager(res.data)
        console.log(res.data)
      })

      AxiosInstance.get(`employees/`).then((res) =>{
        setEmployees(res.data)
        console.log(res.data)
        setLoading(false)
      })
    }
  
    useEffect(() => {
      GetData();
    },[] )


  const navigate = useNavigate()
  const defaultValues = {
    name: '',
    comment: '',
    status: '',
    projectmanager: '',
    employees: [],
    start_date: null,
    end_date: null,
  }
 
const schema = yup
  .object({
    name: yup.string().required('Name is required'),
    projectmanager: yup.string().required('Project manager is required'),
    status: yup.string().required('Status is required'),
    employees: yup.array().min(1, 'At least one employee must be selected'),
    comment: yup.string(),
    start_date: yup.date().required('Start date is required'),
    end_date: yup.date().required('End date is required').min(yup.ref('start_date'), 'End date must be after start date'),
  })

  const { handleSubmit, control } = useForm({
  defaultValues: defaultValues, resolver: yupResolver(schema)})

  const submission =(data)=> {
    const StartDate= Dayjs(data.start_date["$d"]).format('YYYY-MM-DD')
    const EndDate= Dayjs(data.end_date["$d"]).format('YYYY-MM-DD')
    
              AxiosInstance.post('project/',{
                name:data.name,
                projectmanager:data.projectmanager,
                status:data.status,
                employees:data.employees,
                comment:data.comment,
                start_date:StartDate,
                end_date:EndDate,
              })

              .then((res) =>{
                  navigate(`/`)
                })

            }
  

  return (
    <div>
      { loading ? <p>Loading data...</p> :
      <form onSubmit={handleSubmit(submission)}>
      <Box sx={{ display: 'flex',justifyContent:'space-between', width: '100%',  background:'#00003f', marginBottom:'10px' }}>
        <Typography sx={{marginLeft:'20px', color:'#fff', justifyContent:'space-around'}}>
          Create records
        </Typography>
      </Box>

      <Box sx={{display:'flex',justifyContent:'space-around',width:'100%',boxShadow:3,padding:4,flexDirection:'column'}}>


        <Box sx={{display:'flex',justifyContent:'space-around', marginBottom:'40px'}}>
          
          <MyTextField 
            label='Name'
            name='name'
            control={control} 
            placeholder='Enter name' 
            width={'30%'}
            />

          <MyDatePickerFields
            label='Start date' 
            name='start_date' 
            control={control} 
            width={'30%'}
          />

          <MyDatePickerFields 
            label='End date' 
            name='end_date' 
            control={control} 
            width={'30%'}
          />

        </Box> 

        <Box sx={{display:'flex',justifyContent:'space-around'}}>  

          <MyMultilineField 
            label='Comments' 
            name='comment' 
            control={control} 
            placeholder='Provide Projects Comments' 
            width={'30%'}
          />

          <MySelectField 
           label='Status' 
           name='status' 
           control={control} 
           width={'30%'} 
           options={hardcoded_options}
         />

          <MySelectField 
           label='Project Manager' 
           name='projectmanager' 
           control={control} 
           width={'30%'} 
           options={projectmanager} 
          />
        </Box>
          
          <Box sx={{display:'flex',justifyContent:'space-around', marginTop:'40px' }}> 

            <MyMultiSelectField 
              label='Employees'
              name='employees' 
              control={control} 
              width={'30%'} 
              options={employees}
           />
          </Box>

        

        <Box sx={{display:'flex',justifyContent:'center', marginTop:'40px'}}> 
           <Button variant="contained" type="submit"  sx={{width:'30%'}}>
                   Submit
           </Button>
        </Box>

        
      </Box>
      </form>}

    </div>

  )
}

export default Create