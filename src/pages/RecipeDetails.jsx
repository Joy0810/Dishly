import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import {
  Container, Box, Typography, CircularProgress, Alert,
  List, ListItem, ListItemIcon, ListItemText, IconButton
} from '@mui/material';
import FoodBankIcon from '@mui/icons-material/FoodBank';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import { useFavorites } from '../context/FavoritesContext';

const API_KEY = import.meta.env.VITE_API_KEY;

const RecipeDetails = () => {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  // Spoonacular uses numeric IDs
  const isFav = recipe ? isFavorite(recipe.id) : false;

  useEffect(() => {
    const fetchRecipe = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get(
          `https://api.spoonacular.com/recipes/${id}/information`,
          {
            params: {
              apiKey: API_KEY,
              includeNutrition: false,
            },
          }
        );
        setRecipe(response.data);
      } catch (err) {
        console.error('Error fetching recipe details:', err);
        setError('Failed to fetch recipe details.');
      }
      setLoading(false);
    };

    fetchRecipe();
  }, [id]);

  const handleToggleFavorite = () => {
    if (isFav) {
      removeFavorite(recipe.id);
    } else {
      addFavorite(recipe);
    }
  };

  if (loading) {
    return (
      <Container sx={{ textAlign: 'center', mt: 10 }}>
        <CircularProgress sx={{ color: '#c06c84' }} />
      </Container>
    );
  }

  if (error) {
    return (
      <Container sx={{ mt: 10 }}><Alert severity="error">{error}</Alert></Container>
    );
  }

  if (!recipe) return null;

  return (
    <Container maxWidth="lg" sx={{ mt: 5, mb: 5, color: 'white' }}>
      <Box
        sx={{
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(10px)',
          borderRadius: 4,
          padding: { xs: 3, md: 5 },
        }}
      >
        <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 700, textAlign: 'center', mb: 4 }}>
          {recipe.title}
        </Typography>

        <Box sx={{ position: 'relative', width: 'fit-content', margin: '0 auto', mb: 2 }}>
          <Box
            component="img"
            src={recipe.image}
            alt={recipe.title}
            sx={{
              display: 'block',
              width: '100%',
              maxWidth: '450px',
              height: 'auto',
              borderRadius: 3,
              boxShadow: '0 8px 25px rgba(0,0,0,0.3)',
            }}
          />
          <IconButton
            onClick={handleToggleFavorite}
            sx={{
              position: 'absolute', top: 15, right: 15, zIndex: 10,
              backgroundColor: 'rgba(0, 0, 0, 0.4)',
              backdropFilter: 'blur(4px)',
              color: isFav ? '#ff4081' : 'white',
              '&:hover': { backgroundColor: 'rgba(0, 0, 0, 0.6)', transform: 'scale(1.1)' },
            }}
          >
            {isFav ? <FavoriteIcon fontSize="large" /> : <FavoriteBorderIcon fontSize="large" />}
          </IconButton>
        </Box>

        <Typography variant="body1" sx={{ color: 'rgba(255, 255, 255, 0.8)', textAlign: 'center', fontWeight: 500, mb: 4 }}>
          Ready in: **{recipe.readyInMinutes} minutes**
        </Typography>

        {/* Summary Section (HTML) */}
        <Typography variant="h4" component="h2" sx={{ mb: 2, fontWeight: 500 }}>
          Summary
        </Typography>
        <Typography
          variant="body1"
          component="div"
          dangerouslySetInnerHTML={{ __html: recipe.summary }}
          sx={{
            mb: 4,
            lineHeight: 1.7,
            '& a': { color: '#a3b2f0', fontWeight: 'bold' },
          }}
        />

        <Typography variant="h4" component="h2" sx={{ mb: 2, fontWeight: 500 }}>
          Ingredients
        </Typography>
        <List dense>
          {recipe.extendedIngredients.map((ing) => (
            <ListItem key={ing.id || ing.original} sx={{ paddingLeft: 0 }}>
              <ListItemIcon><FoodBankIcon sx={{ color: '#c06c84' }} /></ListItemIcon>
              <ListItemText primary={ing.original} sx={{ lineHeight: 1.5, fontSize: '1.1rem' }} />
            </ListItem>
          ))}
        </List>

        {/* Instructions Section (HTML) */}
        <Typography variant="h4" component="h2" sx={{ mt: 4, mb: 2, fontWeight: 500 }}>
          Instructions
        </Typography>
        <Box
          component="div"
          dangerouslySetInnerHTML={{ __html: recipe.instructions }}
          sx={{
            lineHeight: 1.7,
            '& ol': { paddingLeft: '20px' },
            '& li': { marginBottom: '15px' },
            '& a': { color: '#a3b2f0', fontWeight: 'bold' },
          }}
        />
      </Box>
    </Container>
  );
};

export default RecipeDetails;