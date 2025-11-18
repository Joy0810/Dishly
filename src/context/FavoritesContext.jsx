import React, { createContext, useState, useEffect, useContext } from 'react';

const FavoritesContext = createContext();

export const useFavorites = () => useContext(FavoritesContext);

export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState(() => {
    // 1. Check localStorage when the app starts
    const localData = localStorage.getItem('dishly-favorites');
    return localData ? JSON.parse(localData) : [];
  });

  // 2. Update localStorage whenever 'favorites' state changes
  useEffect(() => {
    localStorage.setItem('dishly-favorites', JSON.stringify(favorites));
  }, [favorites]);

  // 3. Function to add a recipe
  const addFavorite = (recipe) => {
    setFavorites((prev) => {
      // Avoid duplicates
      if (prev.find((item) => item.id === recipe.id)) return prev;
      return [...prev, recipe];
    });
  };

  // 4. Function to remove a recipe
  const removeFavorite = (recipeId) => {
    setFavorites((prev) => prev.filter((item) => item.id !== recipeId));
  };

  // 5. Check if an item is already favorited
  const isFavorite = (recipeId) => {
    return favorites.some((item) => item.id === recipeId);
  };

  return (
    <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
};