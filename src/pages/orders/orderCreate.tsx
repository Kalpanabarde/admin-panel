import { Create, SimpleForm, TextInput, NumberInput, SelectInput } from 'react-admin';
import { Box, Typography } from '@mui/material';

export const orderCreate = () => (
  <Create resource="orders">
    <SimpleForm sx={{ "& .RaSimpleForm-input": { fontSize: "0.9rem" } }}>
      <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
        Create New Order
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gap: 2,
          gridTemplateColumns: {
            xs: '1fr',      // 1 column on mobile
            md: '1fr 1fr',  // 2 columns on medium and above
          },
        }}
      >
        {/* Left Column */}
        <Box>
          <TextInput
            source="customerId"
            label="Customer ID"
            required
            fullWidth
            sx={{ mb: 2 }}
          />
          <TextInput
            source="service"
            label="Service"
            required
            fullWidth
            sx={{ mb: 2 }}
          />
          <NumberInput
            source="bill.quantity"
            label="Quantity"
            min={1}
            required
            fullWidth
            sx={{ mb: 2 }}
          />
        </Box>

        {/* Right Column */}
        <Box>
          <NumberInput
            source="bill.totalAmount"
            label="Total Amount"
            min={0}
            required
            fullWidth
            sx={{ mb: 2 }}
          />
          <SelectInput
            source="payment.method"
            label="Payment Method"
            choices={[
              { id: 'cash', name: 'Cash' },
              { id: 'card', name: 'Card' },
              { id: 'banking', name: 'Banking' },
            ]}
            required
            fullWidth
            sx={{ mb: 2 }}
          />
          <SelectInput
            source="payment.status"
            label="Payment Status"
            choices={[
              { id: 'pending', name: 'Pending' },
              { id: 'completed', name: 'Completed' },
              { id: 'failed', name: 'Failed' },
            ]}
            required
            fullWidth
          />
        </Box>
      </Box>
    </SimpleForm>
  </Create>
);
