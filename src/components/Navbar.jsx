import React from "react";
import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

// Accept the prop here
const Navbar = ({ onLogoClick }) => {
  return (
    <AppBar
      position="static"
      color="transparent"
      sx={{ boxShadow: 'none' }}
    >
      <Toolbar>
        {/* === CLICKABLE LOGO BOX === */}
        <Box
          component={RouterLink}
          to="/"
          onClick={onLogoClick} // <--- ADD THIS LINE
          sx={{
            display: 'flex',
            alignItems: 'center',
            textDecoration: 'none',
            flexGrow: 1,
            cursor: 'pointer' // Ensure it shows a pointer
          }}
        >
          {/* SVG Icon */}
          <svg
            viewBox="0 -14.06 78.815 78.815"
            xmlns="http://www.w3.org/2000/svg"
            style={{
              width: '32px',
              height: '32px',
              marginRight: '10px',
              fill: 'none',
              stroke: 'white',
              transform: 'translateY(-4px)',
            }}
          >
            <g id="dish_food_line" data-name="dish food line" transform="translate(-643.963 -375.865)">
              <path id="Path_22" data-name="Path 22" d="M672.356,404.757s-.957-5.212,7.126-5.212,7.127,5.212,7.127,5.212Z" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.039" fill="none"/>
              <path id="Path_23" data-name="Path 23" d="M715.754,388.014l-9.421,15.129s3.41,5.272-1.3,12.836-10.357,5.886-12.437,4.59-5.606-5.327-.9-12.892,9.906-7.478,9.906-7.478l9.42-15.129a5.644,5.644,0,0,1,.617-5c1.649-2.647,4.469-3.384,6.739-1.971s3.762,4.705,2.232,7.163C718.494,388.67,715.754,388.014,715.754,388.014Z" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.039" fill="none"/>
              <path id="Path_24" data-name="Path 24" d="M653.636,424.541c-3.021,0-7.02-14.466-7.552-17.125s1.6-2.659,2.978-2.659h62.33c1.914,0,3.3,1.064,2.765,3.3s-5.042,16.487-7.7,16.487Z" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4.051" fill="none"/>
            </g>
          </svg>

          {/* Dishly Text */}
          <Typography
            variant="h6"
            component="div"
            sx={{
              display: 'inline-block',
              fontWeight: 900,
              fontSize: '1.35rem',
              background: 'white',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              lineHeight: 1.2,
              pt: '2px',
              pb: '2px',
              mt: '-1px',
              color: 'white', 
            }}
          >
            Dishly
          </Typography>
        </Box>

        <Button 
          color="inherit" 
          component={RouterLink} 
          to="/favorites"
          sx={{
            fontWeight: 700,
            fontSize: '1.1rem',
          }}
        >
          Favorites
        </Button>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;