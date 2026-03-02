import TextField from '@mui/material/TextField';
import { Controller } from 'react-hook-form';
import * as React from 'react';

export default function MyTextFieldsp(props) {
    const {label,placeholder,width,name,control}=props
  return (
      <Controller
        name={name}
        control={control}
      render={({
        field: { onChange, value },
        fieldState: { error },
        formState,        
      }) => (
         <TextField 
         sx={{width:{width}}}
         onChange={onChange}
         value={value}
         id="standard-basic" 
         label={label}
         variant="standard"
         placeholder={placeholder}
          error={!!error}
          helperText={error?.message }
      />
      )
    }
      />
  );
}
