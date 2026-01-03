import {
  Create,
  SimpleForm,
  TextInput,
  NumberInput,
} from 'react-admin';
import { Box, Typography } from '@mui/material';

export const ServiceCreate = () => (
  <Create title="Create New Service" redirect="list">
    <SimpleForm 
      sx={{
        bgcolor: '#f5f5f5',      // form background
        padding: 3,               // form padding
        borderRadius: 2,          // rounded corners
        '& .RaInput-root': {
          marginBottom: 2,        // spacing between inputs
        },
        '& .RaToolbar-root': {
          bgcolor: '#1976d2',     // Save button background
          '& button': {
            color: '#fff',        // Save button text color
            fontSize: '1rem',     // standard font size
          },
        },
      }}
    >
      <Box mb={2}>
        <Typography variant="h6" sx={{ fontWeight: 600, color: '#1976d2' }}>
          Create New Service
        </Typography>
      </Box>

      {/* Service Name */}
      <TextInput
        source="label"
        fullWidth
        required
        sx={{
          '& input': { bgcolor: '#fff', borderRadius: 1, fontSize: '1rem' }, // standard font size
        }}
      />

      {/* Icon URL */}
      <TextInput
        source="icon"
        label="Icon URL"
        fullWidth
        sx={{
          '& input': { bgcolor: '#fff', borderRadius: 1, fontSize: '1rem' },
        }}
      />

      {/* Price */}
      <NumberInput
        source="price"
        label="Price (AED)"
        min={0}
        sx={{
          '& input': { bgcolor: '#fff', borderRadius: 1, fontSize: '1rem' },
        }}
      />

      {/* Status (always active, disabled) */}
      <TextInput
        source="status"
        label="Status"
        defaultValue="active"
        disabled
        sx={{
          '& input': {
            bgcolor: '#e8f5e9',
            borderRadius: 1,
            fontWeight: 600,
            color: '#2e7d32',
            fontSize: '1rem',
          },
        }}
      />
    </SimpleForm>
  </Create>
);
