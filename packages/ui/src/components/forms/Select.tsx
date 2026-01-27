import React, { useState } from 'react';
import {
  FormControl,
  InputLabel,
  Select as MuiSelect,
  MenuItem,
  SelectProps,
  TextField,
  Box,
  ListSubheader,
} from '@mui/material';
import { Search as SearchIcon } from '@mui/icons-material';

export interface SelectOption {
  value: string | number;
  label: string;
}

export interface CustomSelectProps extends Omit<SelectProps, 'children'> {
  options: SelectOption[];
  searchable?: boolean;
}

export const Select: React.FC<CustomSelectProps> = ({
  options,
  label,
  searchable = false,
  ...props
}) => {
  const [search, setSearch] = useState('');

  const filteredOptions = searchable
    ? options.filter(option =>
        option.label.toLowerCase().includes(search.toLowerCase())
      )
    : options;

  return (
    <FormControl fullWidth>
      {label && <InputLabel>{label}</InputLabel>}
      <MuiSelect label={label} {...props}>
        {searchable && (
          <ListSubheader>
            <TextField
              size="small"
              placeholder="Search..."
              fullWidth
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
              }}
              onChange={(e) => setSearch(e.target.value)}
              onClick={(e) => e.stopPropagation()}
            />
          </ListSubheader>
        )}
        {filteredOptions.map(option => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </MuiSelect>
    </FormControl>
  );
};
