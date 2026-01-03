import  { useEffect, useState } from "react";
import axios from "axios";
import {
  Box,
  Paper,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TablePagination,
  Stack,
  Button,
  CircularProgress,
  Divider,
} from "@mui/material";
import dayjs from "dayjs";

const CarReport = () => {
  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  useEffect(() => {
    axios.get("http://localhost:4000/api/customers").then((res) => {
      setRows(res.data);
      setLoading(false);
    });
  }, []);

  const exportCSV = () => {
    const headers = ["Customer Name", "Phone", "Car Names", "Car Numbers", "Registered On"];
    const data = rows.map((customer) => {
      const carNames = customer.cars?.map((c: any) => c.carName).join(" | ") || "";
      const carNumbers = customer.cars?.map((c: any) => c.carNumber).join(" | ") || "";
      return [
        customer.name,
        customer.phone,
        carNames,
        carNumbers,
        dayjs(customer.createdAt).format("DD-MM-YYYY"),
      ].join(",");
    });

    const blob = new Blob([headers.join(",") + "\n" + data.join("\n")], { type: "text/csv" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "car-report.csv";
    link.click();
  };

  if (loading) return <CircularProgress sx={{ display: "block", mx: "auto", mt: 6 }} />;

  return (
    <Box>
      <Stack spacing={3}>
        <Typography variant="h6" fontWeight={700}>
          Car Report
        </Typography>

        <Paper sx={{ p: 2 }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems="center">
            <Button variant="contained" onClick={exportCSV}>Export CSV</Button>
          </Stack>
        </Paper>

        <Paper sx={{ overflow: "auto" }}>
          <Table stickyHeader>
            <TableHead>
              <TableRow>
                <TableCell>Customer Name</TableCell>
                <TableCell>Phone</TableCell>
                <TableCell>Car Names</TableCell>
                <TableCell>Car Numbers</TableCell>
                <TableCell>Registered On</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {rows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((customer, index) => (
                <TableRow
                  key={customer._id}
                  hover
                  sx={{ backgroundColor: index % 2 === 0 ? "#fafafa" : "white" }}
                >
                  <TableCell>{customer.name}</TableCell>
                  <TableCell>{customer.phone}</TableCell>
                  <TableCell>
                    {customer.cars?.map((c: any) => c.carName).join(", ") || "-"}
                  </TableCell>
                  <TableCell>
                    {customer.cars?.map((c: any) => c.carNumber).join(", ") || "-"}
                  </TableCell>
                  <TableCell>{dayjs(customer.createdAt).format("DD MMM YYYY")}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          <Divider />

          <TablePagination
            component="div"
            count={rows.length}
            page={page}
            onPageChange={(_, p) => setPage(p)}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={(e) => setRowsPerPage(parseInt(e.target.value, 10))}
          />
        </Paper>
      </Stack>
    </Box>
  );
};

export default CarReport;
