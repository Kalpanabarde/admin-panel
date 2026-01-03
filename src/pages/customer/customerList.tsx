import {
  List,
  Datagrid,
  TextField,
  FunctionField,
  EditButton,
  TextInput,
  
} from "react-admin";
import { Chip, Stack, Typography } from "@mui/material";
import CustomerDeleteButton from "./customerDelete";


const customerFilters = [
  <TextInput source="q" label="Search Customer" alwaysOn />,
];





export const customerList = () => {

  type car = {
  carName: string;
  carNumber: string;
};
return(
  <List
    filters={customerFilters}
    sx={{
      "& .RaList-content": {
        paddingTop: 1,
      },
    }}
  >
    <Datagrid
      rowClick="edit"
      bulkActionButtons={false}
      sx={{
        "& .RaDatagrid-headerCell": {
          fontWeight: 600,
          fontSize: "0.85rem",
          backgroundColor: "#f5f7fa",
        },
        "& .RaDatagrid-row": {
          "&:nth-of-type(odd)": {
            backgroundColor: "#fafafa",
          },
        },
      }}
    >
      {/* Customer ID */}
      <TextField source="_id" label="Customer ID" />

      {/* Name */}
      <FunctionField
        label="Customer Name"
        render={(record) => (
          <Typography fontWeight={600}>
            {record.name || "Unknown"}
          </Typography>
        )}
      />

      {/* Phone */}
      <FunctionField
        label="Phone"
        render={(record) => (
          <Typography color="text.secondary">
            {record.phone || "-"}
          </Typography>
        )}
      />

      {/* Cars */}
      <FunctionField
        label="Car Details"
        render={(record) =>
          record.cars?.length ? (
            <Stack direction="row" spacing={0.5} flexWrap="wrap">
               {record.cars.map((car: car, index: number) => (
  <Chip
    key={index}
    size="small"
    variant="outlined"
    label={`${car.carName} • ${car.carNumber}`}
    sx={{ mb: 0.5 }}
  />
))}

            </Stack>
          ) : (
            <Typography color="text.secondary">No Cars</Typography>
          )
        }
      />

      {/* Created At */}
      <FunctionField
        label="Created At"
        render={(record) =>
          new Date(record.createdAt).toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })
        }
      />

      {/* Updated At */}
      <FunctionField
        label="Updated At"
        render={(record) =>
          new Date(record.updatedAt).toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })
        }
      />

      {/* Edit */}
      <EditButton />
      <CustomerDeleteButton/>
  
    </Datagrid>
  </List>
);
}