import React from 'react';
import { TextField, TextFieldProps } from '@mui/material';
import { DatePicker as MuiDatePicker } from '@mui/lab';
import AdapterDateFns from '@mui/lab/AdapterDateFns';
import LocalizationProvider from '@mui/lab/LocalizationProvider';

export interface DatePickerProps extends Omit<TextFieldProps, 'onChange' | 'value'> {
  value: Date | null;
  onChange: (date: Date | null) => void;
}

export const DatePicker: React.FC<DatePickerProps> = ({
  value,
  onChange,
  ...props
}) => {
  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <MuiDatePicker
        value={value}
        onChange={onChange}
        renderInput={(params) => <TextField {...params} {...props} />}
      />
    </LocalizationProvider>
  );
};
