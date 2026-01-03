import { List, Datagrid, TextField, NumberField, EditButton, DeleteButton} from 'react-admin';

export const serviceList = () => (
  <List>
    <Datagrid rowClick="edit">
      {/* Service ID */}
      <TextField source="_id" label="ID" />

      {/* Service Name */}
      <TextField source="label" label="Service Name" />

      {/* Price */}
      <NumberField source="price" label="Price" />

      {/* Optional Icon */}
      <TextField source="icon" label="Icon" />
 


      <EditButton />
      <DeleteButton />
    </Datagrid>
  </List>
);
