import React, { useState } from 'react';
import { Box, Button, TextField, Typography } from '@mui/material';
import api from '../services/api';

export default function BatchNotes() {
  const [form, setForm] = useState({ batchNumber: '', text: '' });

  const change = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  const save = async (event) => {
    event.preventDefault();
    await api.post('/manufacturing/notes', form);
  };

  return (
    <Box component="form" onSubmit={save} sx={{ mt: 2 }}>
      <Typography variant="h5">Batch notes</Typography>
      <TextField name="batchNumber" label="Batch" value={form.batchNumber} onChange={change} sx={{ mr: 2 }} />
      <TextField name="text" label="Note" value={form.text} onChange={change} />
      <Button type="submit">Save</Button>
    </Box>
  );
}
