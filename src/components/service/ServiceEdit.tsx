import {
  Edit,
  SimpleForm,
  TextInput,
  NumberInput,
} from 'react-admin';
import { Box, Typography } from '@mui/material';

export const ServiceEdit = () => (
  <Edit title="Edit Service" redirect="/service"> {/* redirect to list after save */}
    <SimpleForm
      sx={{
        bgcolor: '#f5f5f5',          // light background for the form
        padding: 3,                   // form padding
        borderRadius: 2,              // rounded corners
        '& .RaInput-root': {
          marginBottom: 2,            // spacing between inputs
        },
        '& .RaToolbar-root': {
          bgcolor: '#1976d2',         // Save button background
          '& button': {
            color: '#fff',            // Save button text color
            fontSize: '1rem',         // standard font size
          },
        },
      }}
    >
      {/* Form Heading */}
      <Box mb={2}>
        <Typography variant="h6" sx={{ fontWeight: 600, color: '#1976d2' }}>
          Edit Service Details
        </Typography>
      </Box>

      {/* Service Name */}
      <TextInput
        source="label"
        fullWidth
        sx={{ '& input': { bgcolor: '#fff', borderRadius: 1, fontSize: '1rem' } }}
      />

      {/* Icon URL */}
      <TextInput
        source="icon"
        label="Icon URL"
        fullWidth
        sx={{ '& input': { bgcolor: '#fff', borderRadius: 1, fontSize: '1rem' } }}
      />

      {/* Price */}
      <NumberInput
        source="price"
        label="Price (AED)"
        min={0}
        sx={{ '& input': { bgcolor: '#fff', borderRadius: 1, fontSize: '1rem' } }}
      />

      {/* Status */}
      <TextInput
        source="status"
        label="Status"
        defaultValue="active"
        disabled
        sx={{
          '& input': {
            bgcolor: '#e8f5e9',      // greenish background for active
            borderRadius: 1,
            fontWeight: 600,
            color: '#2e7d32',
            fontSize: '1rem',
          },
        }}
      />
    </SimpleForm>
  </Edit>
);
