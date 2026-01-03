import {
  Edit,
  SimpleForm,
  TextInput,
  ArrayInput,
  SimpleFormIterator,
  useNotify,
  useRedirect,
  useDataProvider,
} from "react-admin";
import { Paper, Typography, Divider } from "@mui/material";







export const customerEdit = () => {
  const notify = useNotify();
  const redirect = useRedirect();
  const dataProvider = useDataProvider();

  return (
    <Edit
      mutationOptions={{
        onSuccess: (data) => {
          // ✅ Update the cache so the list shows new values immediately
          dataProvider.update("customers", {
            id: data.id,
            data,
            previousData: data,
          });

          // ✅ Show success notification
          notify("Customer updated successfully", { type: "success" });

          // ✅ Redirect back to customer list
          redirect("list", "customers");
        },
      }}
    >
      <SimpleForm>
        <Paper sx={{ p: 3, mb: 3 }}>
          <Typography variant="h6" fontWeight={600} gutterBottom>
            Customer Information
          </Typography>
          <Divider sx={{ mb: 2 }} />
          <TextInput source="name" label="Customer Name" fullWidth sx={{ mb: 2 }} />
          <TextInput source="phone" label="Phone Number" fullWidth />
        </Paper>

        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" fontWeight={600} gutterBottom>
            Car Details
          </Typography>
          <Divider sx={{ mb: 2 }} />
          <ArrayInput source="cars">
            <SimpleFormIterator inline>
              <TextInput source="carName" label="Car Name" />
              <TextInput source="carNumber" label="Car Number" />
            </SimpleFormIterator>
          </ArrayInput>
        </Paper>
      </SimpleForm>
    </Edit>
  );
};

















/**import {
  Edit,
  SimpleForm,
  TextInput,
  ArrayInput,
  SimpleFormIterator,
} from "react-admin";
import { Paper, Typography, Divider } from "@mui/material";

export const customerEdit = () => (
  <Edit>
    <SimpleForm>
   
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
  </Edit>
);**/
