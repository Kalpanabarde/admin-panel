import {
  Edit,
  SimpleForm,
  TextInput,
  useNotify,
  useRedirect,
} from "react-admin";
import { Paper, Typography, Divider } from "@mui/material";

export const serviceEdit = () => {
  const notify = useNotify();
  const redirect = useRedirect();

  return (
    <Edit
      successMessage={false} // ❗ disable RA default toast
      mutationOptions={{
        onSuccess: () => {
          notify("Service updated successfully ✅", {
            type: "success",
          });

          setTimeout(() => {
            redirect("list", "service");
          }, 300);
        },
      }}
    >
      <SimpleForm>
        <Paper sx={{ p: 3, mb: 3 }}>
          <Typography variant="h6" fontWeight={600} gutterBottom>
            Service Information
          </Typography>
          <Divider sx={{ mb: 2 }} />

          <TextInput source="label" label="Service Name" fullWidth />
        </Paper>
      </SimpleForm>
    </Edit>
  );
};


/**import { Edit, SimpleForm, TextInput, NumberInput } from 'react-admin';



// Service Edit
export const serviceEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput disabled source="_id" label="ID" />
      <TextInput source="label" label="Service Name" />
      <NumberInput source="price" label="Price" />
      <TextInput source="icon" label="Icon" />
    </SimpleForm>
  </Edit>
);**/
