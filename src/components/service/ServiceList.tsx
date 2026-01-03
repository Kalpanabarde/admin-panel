import {
  List,
  Datagrid,
  TextField,
  EditButton,
  DeleteButton,
  FunctionField,
  useRecordContext,
} from 'react-admin';
import { Chip, Box } from '@mui/material';

const StatusChip = () => {
  const record = useRecordContext();
  if (!record) return null;

  return (
    <Chip
      label="Active"
      size="small"
      sx={{
        bgcolor: '#e8f5e9',
        color: '#2e7d32',
        fontWeight: 600,
      }}
    />
  );
};

export const ServiceList = () => (
  <List title="Service Management" perPage={10} sort={{ field: 'price', order: 'ASC' }}>
    <Datagrid bulkActionButtons={false}>
      <TextField source="label" label="Service Name" />

      {/* PRICE with proper alignment */}
      <FunctionField
        label="Price (AED)"
        render={(record: any) => record.price}
        sx={{ textAlign: 'center', fontWeight: 500 }}
      />

      {/* STATUS with proper alignment */}
      <FunctionField
        label="Status"
        render={() => <StatusChip />}
        sx={{ textAlign: 'center' }}
      />

      <EditButton />
      <DeleteButton />
    </Datagrid>
  </List>
);
