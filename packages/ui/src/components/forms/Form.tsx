import React from 'react';
import { Box, BoxProps } from '@mui/material';

export interface FormProps extends BoxProps {
  onSubmit?: (event: React.FormEvent<HTMLFormElement>) => void;
}

export const Form: React.FC<FormProps> = ({
  onSubmit,
  children,
  ...props
}) => {
  return (
    <Box
      component="form"
      onSubmit={onSubmit}
      {...props}
    >
      {children}
    </Box>
  );
};
