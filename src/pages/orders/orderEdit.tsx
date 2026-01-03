import { Edit, SimpleForm, TextInput, NumberInput, SelectInput } from "react-admin";
import { Box, Typography } from "@mui/material";

export const orderEdit = () => (
  <Edit resource="orders">
    <SimpleForm sx={{ "& .RaSimpleForm-input": { fontSize: "0.9rem" } }}>
      <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
        Edit Order
      </Typography>

      <Box
        sx={{
          display: "grid",
          gap: 2,
          gridTemplateColumns: {
            xs: "1fr",       // 1 column on mobile
            md: "1fr 1fr",   // 2 columns on desktop
          },
        }}
      >
        {/* Left Column */}
        <Box>
          <TextInput
            source="invoiceNo"
            label="Invoice No"
            disabled
            fullWidth
            sx={{ mb: 2 }}
          />
          <TextInput
            source="service"
            label="Service"
            fullWidth
            sx={{ mb: 2 }}
          />
          <NumberInput
            source="bill.quantity"
            label="Quantity"
            min={1}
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
            fullWidth
            sx={{ mb: 2 }}
          />
          <SelectInput
            source="payment.status"
            label="Payment Status"
            choices={[
              { id: "pending", name: "Pending" },
              { id: "completed", name: "Completed" },
              { id: "failed", name: "Failed" },
            ]}
            fullWidth
            sx={{ mb: 2 }}
          />
          <SelectInput
            source="payment.method"
            label="Payment Method"
            choices={[
              { id: "card", name: "Card" },
              { id: "cash", name: "Cash" },
              { id: "banking", name: "Banking" },
              { id: "credit", name: "Credit" },
            ]}
            fullWidth
          />
        </Box>
      </Box>
    </SimpleForm>
  </Edit>
);
