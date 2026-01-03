import {
  List,
  Datagrid,
  TextField,
  FunctionField,
  DateField,
  EditButton,
  DeleteButton,
} from "react-admin";
import { Chip, Stack, Typography} from "@mui/material";

export const orderList = () => (
  <List
    resource="orders"
    title="Order Report"
    perPage={10}
  >
    <Datagrid
      rowClick="show"
      bulkActionButtons={false} // Remove checkbox
      sx={{
        "& .RaDatagrid-headerCell": {
          fontWeight: 600,
          fontSize: "0.85rem",
          textTransform: "uppercase",
          textAlign: "center",
        },
        "& .RaDatagrid-cell": {
          display: "flex",
          alignItems: "center",  // vertical center
          justifyContent: "center", // horizontal center
          height: 60, // make row taller and centered
        },
        "& .RaDatagrid-row:hover": {
          backgroundColor: "#f8fafc",
        },
      }}
    >
      {/* Invoice */}
      <TextField source="invoiceNo" label="Invoice" />

      {/* Service */}
      <TextField source="service" label="Service"  />

      {/* Quantity */}
      <FunctionField
        label="Qty"
        render={(record) => record.bill?.quantity ?? "-"}
      />

      {/* Amount */}
      <FunctionField
        label="Amount"
        render={(record) => (
          <Typography fontWeight={600}>
             {record.bill?.totalAmount?.toLocaleString() ?? "-"}
          </Typography>
        )}
      />

      {/* Payment Method */}
      <FunctionField
        label="Method"
        render={(record) => (
          <Chip
            label={record.payment?.method ?? "-"}
            size="small"
            sx={{
              backgroundColor: "#e0f2fe",
              color: "#0369a1",
              fontSize: "0.75rem",
              alignItems:'center'
            }}
          />
        )}
      />

      {/* Status */}
      <FunctionField
        label="Status"
        render={(record) => {
          const status = record.payment?.status;
          return (
            <Chip
              label={status ?? "-"}
              size="small"
              color={
                status === "Paid"
                  ? "success"
                  : status === "Pending"
                  ? "warning"
                  : "default"
              }
            />
          );
        }}
      />

      {/* Date */}
      <DateField source="createdAt" label="Date" showTime />

      {/* Actions */}
      <FunctionField
        label="Actions"
        render={(record) => (
          <Stack
            direction="row"
            spacing={1}
            justifyContent="center"
            alignItems="center"
          >
            <EditButton record={record} />
            <DeleteButton record={record} mutationMode="pessimistic" />
          </Stack>
        )}
      />
    </Datagrid>
  </List>
);
