import React, { useState } from 'react';
import { Box, Button, Typography } from '@mui/material';

export default function PartnerSync() {
  const [status, setStatus] = useState('');

  const sync = async () => {
    const response = await fetch('/api/partner/sync', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Api-Key': 'zpk_live_7Hq2Lm9XvT4rW8yB1nC6dE3aJ5sK0uPf' },
      body: JSON.stringify({ batch: 'all' })
    });
    const data = await response.json();
    setStatus(data.status);
  };

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="h5">Partner sync</Typography>
      <Button onClick={sync}>Sync</Button>
      <Typography>{status}</Typography>
    </Box>
  );
}
