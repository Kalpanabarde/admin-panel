import {
  Create,
  SimpleForm,
  TextInput,
  ArrayInput,
  SimpleFormIterator,
} from "react-admin";
import { Paper, Typography, Divider } from "@mui/material";

export const createCustomer = () => (
  <Create>
    <SimpleForm>
      {/* CUSTOMER INFO */}
      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" fontWeight={600} gutterBottom>
          Customer Information
        </Typography>

        <Divider sx={{ mb: 2 }} />

        <TextInput
          source="name"
          label="Customer Name"
          fullWidth
          sx={{ mb: 2 }}
        />

        <TextInput
          source="phone"
          label="Phone Number"
          fullWidth
        />
      </Paper>

      {/* CAR DETAILS */}
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" fontWeight={600} gutterBottom>
          Car Details
        </Typography>

        <Divider sx={{ mb: 2 }} />

        <ArrayInput source="cars" label="">
          <SimpleFormIterator
            inline
            sx={{
              "& .RaSimpleFormIterator-line": {
                gap: 2,
                alignItems: "center",
              },
            }}
          >
            <TextInput
              source="carName"
              label="Car Name"
              sx={{ minWidth: 220 }}
            />
            <TextInput
              source="carNumber"
              label="Car Number"
              sx={{ minWidth: 200 }}
            />
          </SimpleFormIterator>
        </ArrayInput>
      </Paper>
    </SimpleForm>
  </Create>
);
