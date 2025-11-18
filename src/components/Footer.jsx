import React from 'react';
import { Box, IconButton, Typography } from '@mui/material';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth', // Makes the scroll animation smooth
    });
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '50px 20px', // Adds the "space in the end" you wanted
        marginTop: 'auto',
      }}
    >
      <IconButton
        onClick={scrollToTop}
        sx={{
          backgroundColor: 'rgba(255, 255, 255, 0.1)', // Glass effect
          color: 'white',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          width: '50px',
          height: '50px',
          marginBottom: 1,
          transition: 'all 0.3s ease',
          '&:hover': {
            backgroundColor: 'rgba(255, 255, 255, 0.3)',
            transform: 'translateY(-5px)', // Moves up slightly on hover
            boxShadow: '0 0 15px rgba(255, 255, 255, 0.3)',
          },
        }}
      >
        <ArrowUpwardIcon />
      </IconButton>
      
      <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', letterSpacing: 1 }}>
        BACK TO TOP
      </Typography>
    </Box>
  );
};

export default Footer;