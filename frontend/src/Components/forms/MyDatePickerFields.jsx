import { DemoContainer } from '@mui/x-date-pickers/internals/demo';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { Controller } from 'react-hook-form';
import * as React from 'react';

export default function MyDatePickerFields(props) {
  const {label,name,width,control}=props
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
         <Controller
                name={name}
                control={control}
                render={({
                field: { onChange, value },
                fieldState: { error },
                formState,
                
              }) => (
                 <DatePicker 
                   label={label}
                   sx={{width:{width}}}
                   onChange={onChange}
                   value={value}
                   slotProps={{
                    textField:{
                      error:!!error,
                      helperText:error?.message,
                    }
                   }}
                   />
              )
            }
              />


       
    </LocalizationProvider>
  );
}    
