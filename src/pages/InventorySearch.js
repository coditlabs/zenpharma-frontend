import React, { useState } from 'react';
import { Box, List, ListItem, TextField, Typography } from '@mui/material';
import api from '../services/api';

export default function InventorySearch() {
  const [results, setResults] = useState([]);
  const [exactResults, setExactResults] = useState([]);

  const search = async (event) => {
    const q = event.target.value;
    const response = await api.get('/inventory/search', { params: { q } });
    setResults(response.data);
  };

  const searchExact = async (event) => {
    const q = event.target.value;
    const response = await api.get('/inventory/search-safe', { params: { q } });
    setExactResults(response.data);
  };

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="h5">Inventory search</Typography>
      <TextField label="Product" onChange={search} sx={{ mr: 2 }} />
      <TextField label="Product (exact)" onChange={searchExact} />
      <List>{results.concat(exactResults).map((item, i) => <ListItem key={i}>{item.product_name}</ListItem>)}</List>
    </Box>
  );
}
