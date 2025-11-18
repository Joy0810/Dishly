import React from 'react';
import { Container, Typography, Box, Grid, Button } from '@mui/material';
import { useFavorites } from '../context/FavoritesContext'; // Import context
import MuiRecipeCard from '../components/MuiRecipeCard'; // Reuse your card
import { Link as RouterLink } from 'react-router-dom';
import FavoriteIcon from '@mui/icons-material/Favorite';

const Favorites = () => {
  const { favorites } = useFavorites(); // Get the saved list

  // 1. Empty State (If no favorites yet)
  if (favorites.length === 0) {
    return (
      <Container maxWidth="xl" sx={{ textAlign: 'center', mt: 10, color: 'white' }}>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(10px)',
            borderRadius: 4,
            p: 5,
            maxWidth: '600px',
            margin: '0 auto',
          }}
        >
          <FavoriteIcon sx={{ fontSize: 60, color: 'rgba(255,255,255,0.5)', mb: 2 }} />
          <Typography variant="h4" gutterBottom fontWeight="bold">
            No Favorites Yet
          </Typography>
          <Typography variant="body1" sx={{ mb: 4, opacity: 0.8 }}>
            Start exploring and heart the recipes you love to see them here!
          </Typography>
          <Button
            variant="contained"
            component={RouterLink}
            to="/"
            sx={{
              background: 'linear-gradient(to right, #6c5b7b, #c06c84)',
              padding: '10px 30px',
              fontWeight: 'bold',
            }}
          >
            Go to Home
          </Button>
        </Box>
      </Container>
    );
  }

  // 2. List State (Show the favorites)
  return (
    <Container maxWidth="xl" sx={{ mt: 5 }}>
      <Typography
        variant="h3"
        component="h1"
        align="center"
        gutterBottom
        sx={{
          fontWeight: 700,
          color: 'white',
          mb: 4,
          textShadow: '0px 2px 4px rgba(0,0,0,0.3)',
        }}
      >
        Your Favorite Recipes
      </Typography>

      <Grid container spacing={4} justifyContent="center" sx={{ px: { xs: 1, md: 4 } }}>
        {favorites.map((recipe) => (
          // Reuse the exact same card component
          <MuiRecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </Grid>
    </Container>
  );
};

export default Favorites;