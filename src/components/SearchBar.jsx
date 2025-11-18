import React from 'react';
import { Box, TextField, IconButton } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

const SearchBar = ({ value, onChange, onSearch }) => {
  
  // NEW: A handler for the form submission
  const handleFormSubmit = (e) => {
    e.preventDefault(); // This stops the page from reloading
    onSearch(); // This calls your handleSearch function from Home.jsx
  };

  return (
    <Box
      component="form" // CHANGED: This Box is now a <form>
      onSubmit={handleFormSubmit} // NEW: Call our handler on submit
      sx={{
        width: '100%',
        maxWidth: '600px', // Max width for the search bar
        margin: '20px auto', // Center it and add space
        display: 'flex',
        alignItems: 'center',
        background: 'rgba(255, 255, 255, 0.1)', // Frosty glass effect
        backdropFilter: 'blur(10px)',
        borderRadius: '50px', // Make it rounded
      }}
    >
      <TextField
        fullWidth
        variant="outlined"
        placeholder="Search by ingredient (e.g., chicken, pasta)..."
        value={value}
        onChange={onChange}
        sx={{
          '& .MuiOutlinedInput-root': {
            '& fieldset': {
              borderColor: 'transparent', // Hide the border
            },
            '&:hover fieldset': {
              borderColor: 'transparent', // Hide border on hover
            },
            '&.Mui-focused fieldset': {
              borderColor: 'transparent', // Hide border when focused
            },
            '& input': {
              color: 'white', // Text color
              paddingLeft: '20px',
            },
            '& input::placeholder': {
              color: 'rgba(255, 255, 255, 0.7)', // Placeholder color
            },
          },
        }}
      />
      <IconButton
        type="submit" // This tells the form this button is the "submit" trigger
        aria-label="search"
        // onClick={onSearch} // REMOVED: The form's onSubmit handles this now
        sx={{
          color: 'white',
          background: 'linear-gradient(to right, #6c5b7b, #c06c84)', // Gradient
          margin: '5px',
          '&:hover': {
            opacity: 0.9,
          },
        }}
      >
        <SearchIcon />
      </IconButton>
    </Box>
  );
};

export default SearchBar;