import React from 'react';
import { Grid, Card, CardContent, CardMedia, Typography, IconButton } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import { useFavorites } from '../context/FavoritesContext';

const MuiRecipeCard = ({ recipe }) => {
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const isFav = isFavorite(recipe.id);

  const handleToggleFavorite = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isFav) {
      removeFavorite(recipe.id);
    } else {
      addFavorite(recipe);
    }
  };

  return (
    <Grid item xs={12} sm={6} md={3} sx={{ display: 'flex', justifyContent: 'center' }}>
      <Card
        sx={{
          width: '100%',
          height: '320px',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          textDecoration: 'none',
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(10px)',
          color: 'white',
          borderRadius: 4,
          overflow: 'hidden',
          transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
          '&:hover': {
            transform: 'translateY(-5px)',
            boxShadow: '0 12px 30px rgba(0,0,0,0.4)',
          },
        }}
      >
        <IconButton
          onClick={handleToggleFavorite}
          sx={{
            position: 'absolute',
            top: 10,
            right: 10,
            zIndex: 10,
            backgroundColor: 'rgba(0, 0, 0, 0.3)',
            backdropFilter: 'blur(4px)',
            color: isFav ? '#ff4081' : 'white',
            transition: 'all 0.2s ease',
            '&:hover': {
              backgroundColor: 'rgba(0, 0, 0, 0.5)',
              transform: 'scale(1.1)',
            },
          }}
        >
          {isFav ? <FavoriteIcon fontSize="small" /> : <FavoriteBorderIcon fontSize="small" />}
        </IconButton>

        <RouterLink
          to={`/recipe/${recipe.id}`}
          style={{ textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column', height: '100%', width: '100%' }}
        >
          <CardMedia
            component="img"
            image={recipe.image}
            alt={recipe.title}
            sx={{
              height: '190px',
              width: '100%',
              objectFit: 'contain',
              objectPosition: 'center',
              backgroundColor: 'rgba(0,0,0,0.05)',
              padding: '10px',
              boxSizing: 'border-box',
              borderRadius: '30px',
              flexShrink: 0,
            }}
          />

          <CardContent
            sx={{
              flexGrow: 1,
              padding: '0 16px',
              display: 'flex',
              alignItems: 'center', // Vertically center the text block
              justifyContent: 'center',
              width: '100%',
              boxSizing: 'border-box',
              overflow: 'hidden',
            }}
          >
            <Typography
              gutterBottom
              variant="h6"
              component="div"
              title={recipe.title} // Shows full title on hover
              sx={{
                fontWeight: 700,
                fontSize: '1rem',
                lineHeight: 1.35,
                color: 'white',
                textAlign: 'center',
                
                // --- TRUNCATION MAGIC ---
                display: '-webkit-box',
                overflow: 'hidden',
                WebkitBoxOrient: 'vertical',
                WebkitLineClamp: 2, // Force cutoff after 2 lines
                textOverflow: 'ellipsis',
                // ------------------------
              }}
            >
              {recipe.title}
            </Typography>
          </CardContent>
        </RouterLink>
      </Card>
    </Grid>
  );
};

export default MuiRecipeCard;