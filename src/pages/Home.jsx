import React, { useState, useEffect } from 'react';
import { Container, Typography, Box, CircularProgress, Alert, Grid, Chip, Stack } from '@mui/material';
import SearchBar from '../components/SearchBar';
import MuiRecipeCard from '../components/MuiRecipeCard';
import axios from 'axios';

const API_KEY = import.meta.env.VITE_API_KEY;

const CATEGORIES = ["Italian", "Mexican", "Vegetarian", "Dessert", "Healthy", "Breakfast", "Asian", "Spicy"];

const Home = () => {
  const [query, setQuery] = useState('');
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchTitle, setSearchTitle] = useState('Trending Now');

  const fetchRecipes = async (searchTerm) => {
    setLoading(true);
    setError(null);

    // If looking for "popular", use empty query but sort by randomness to show variety
    const isTrend = searchTerm === 'popular';
    const apiQuery = isTrend ? '' : searchTerm;

    try {
      const response = await axios.get('https://api.spoonacular.com/recipes/complexSearch', {
        params: {
          apiKey: API_KEY,
          query: apiQuery,
          number: 12,
          sort: isTrend ? 'random' : 'popularity', // Sort logic
          addRecipeInformation: true, // Ensures we get images
        },
      });

      // Spoonacular data structure is straightforward
      setRecipes(response.data.results);

    } catch (err) {
      console.error('Error fetching recipes:', err);
      setError('Failed to fetch recipes. Check your API key quota (Error 402).');
    }
    setLoading(false);
  };

  // Initial Load
  useEffect(() => {
    fetchRecipes('popular');
  }, []);

  const handleSearch = () => {
    if (!query) return;
    setSearchTitle(`Results for "${query}"`);
    fetchRecipes(query);
  };

  const handleCategoryClick = (category) => {
    setQuery(category);
    setSearchTitle(`Top ${category} Recipes`);
    fetchRecipes(category);
  };

  return (
    <Container maxWidth="xl">
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          marginTop: '4rem',
        }}
      >
        <Typography
          variant="h2"
          component="h1"
          gutterBottom
          sx={{
            fontWeight: 700,
            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            background: 'linear-gradient(to right, #f7f7f7, #c06c84)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: '1.5rem',
          }}
        >
          Find Your Next Meal
        </Typography>

        <SearchBar
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onSearch={handleSearch}
        />

        <Stack 
          direction="row" 
          spacing={1} 
          flexWrap="wrap" 
          justifyContent="center" 
          useFlexGap 
          sx={{ mt: 2, mb: 5 }}
        >
          {CATEGORIES.map((cat) => (
            <Chip 
              key={cat} 
              label={cat} 
              onClick={() => handleCategoryClick(cat)}
              clickable
              sx={{
                bgcolor: 'rgba(255, 255, 255, 0.1)',
                color: 'white',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                fontSize: '0.9rem',
                '&:hover': {
                  bgcolor: 'rgba(255, 255, 255, 0.25)',
                  borderColor: 'white',
                }
              }}
            />
          ))}
        </Stack>

        <Box sx={{ width: '100%', textAlign: 'left' }}>
          <Typography variant="h4" sx={{ mb: 3, fontWeight: 600, color: 'white', textAlign: 'center' }}>
            {searchTitle}
          </Typography>

          {loading && (
            <Box sx={{ display: 'flex', justifyContent: 'center', my: 5 }}>
              <CircularProgress sx={{ color: '#c06c84' }} />
            </Box>
          )}
          
          {error && <Alert severity="error">{error}</Alert>}

          <Grid container spacing={4} justifyContent="center" sx={{ px: { xs: 1, md: 4 } }}>
            {recipes.map((recipe) => (
              <MuiRecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </Grid>
        </Box>
      </Box>
    </Container>
  );
};

export default Home;