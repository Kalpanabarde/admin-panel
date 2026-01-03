import { useEffect, useMemo, useState } from "react";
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
  Chip,
  TextField,
  Button,
  Stack,
  CircularProgress,
} from "@mui/material";
import DownloadIcon from "@mui/icons-material/Download";
import dayjs from "dayjs";

const statusColor = (status: string) =>
  status === "completed" ? "success" : status === "pending" ? "warning" : "error";

const paymentColor = (method: string) => {
  switch (method) {
    case "Cash":
      return "secondary";
    case "Card":
      return "primary";
    case "Banking":
      return "info";
    case "Credit":
      return "error"; 
    default:
      return "default";
  }
};

const OrdersReport = () => {
  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  useEffect(() => {
    axios.get("http://localhost:4000/api/orders").then((res) => {
      setRows(res.data);
      setLoading(false);
    });
  }, []);

  // 🔍 FILTER LOGIC
  const filteredRows = useMemo(() => {
    return rows.filter((r) => {
      const matchesSearch =
        r.invoiceNo?.toLowerCase().includes(search.toLowerCase()) ||
        r.service?.toLowerCase().includes(search.toLowerCase());

      const orderDate = dayjs(r.createdAt);
      const fromOk = fromDate ? orderDate.isAfter(dayjs(fromDate)) : true;
      const toOk = toDate ? orderDate.isBefore(dayjs(toDate)) : true;

      return matchesSearch && fromOk && toOk;
    });
  }, [rows, search, fromDate, toDate]);

  // 💰 SUMMARY
  const totalRevenue = filteredRows.reduce(
    (sum, r) => sum + r.bill.totalAmount,
    0
  );

  // 📤 CSV EXPORT
  const exportCSV = () => {
    const headers = [
      "Invoice",
      "Service",
      "Qty",
      "Total",
      "Payment",
      "Status",
      "Date",
    ];

    const data = filteredRows.map((r) =>
      [
        r.invoiceNo,
        r.service,
        r.bill.quantity,
        r.bill.totalAmount,
        r.payment.method,
        r.payment.status,
        dayjs(r.createdAt).format("DD-MM-YYYY"),
      ].join(",")
    );

    const blob = new Blob([headers.join(",") + "\n" + data.join("\n")], {
      type: "text/csv",
    });

    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "orders-report.csv";
    link.click();
  };

  if (loading) return <CircularProgress sx={{ mt: 4 }} />;

  return (
    <Paper sx={{ p: 3, borderRadius: 3 }}>
      {/* HEADER */}
      <Stack direction="row" justifyContent="space-between" mb={2}>
        <Box>
          <Typography variant="h5" fontWeight={600}>
            Orders Report
          </Typography>
          <Typography color="text.secondary">
            Total Revenue: AED {totalRevenue}
          </Typography>
        </Box>

        <Button
          startIcon={<DownloadIcon />}
          variant="contained"
          onClick={exportCSV}
        >
          Export CSV
        </Button>
      </Stack>

      {/* FILTERS */}
      <Stack direction="row" spacing={2} mb={2}>
        <TextField
          label="Search Invoice / Service"
          size="small"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <TextField
          type="date"
          label="From"
          size="small"
          InputLabelProps={{ shrink: true }}
          value={fromDate}
          onChange={(e) => setFromDate(e.target.value)}
        />
        <TextField
          type="date"
          label="To"
          size="small"
          InputLabelProps={{ shrink: true }}
          value={toDate}
          onChange={(e) => setToDate(e.target.value)}
        />
      </Stack>

      {/* TABLE */}
      <Table>
        <TableHead sx={{ background: "#f4f6f8" }}>
          <TableRow>
            <TableCell>Date</TableCell>
            <TableCell>Invoice</TableCell>
            <TableCell>Service</TableCell>
            <TableCell align="center">Qty</TableCell>
            <TableCell align="center">Amount (AED)</TableCell>
            <TableCell align="center">Payment</TableCell>
            <TableCell align="center">Status</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {filteredRows
            .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
            .map((r) => (
              <TableRow key={r._id} hover>
                <TableCell>
                  {dayjs(r.createdAt).format("DD MMM YYYY")}
                </TableCell>
                <TableCell>{r.invoiceNo}</TableCell>
                <TableCell>{r.service}</TableCell>
                <TableCell align="center">{r.bill.quantity}</TableCell>
                <TableCell align="center">
                  AED {r.bill.totalAmount}
                </TableCell>
                <TableCell align="center">
                  <Chip
                    size="small"
                    label={r.payment.method}
                    color={paymentColor(r.payment.method)}
                  />
                </TableCell>
                <TableCell  align="center">
                  <Chip
                    size="small"
                    label={r.payment.status}
                    color={statusColor(r.payment.status)}
                  />
                </TableCell>
              </TableRow>
            ))}
        </TableBody>
      </Table>

      <TablePagination
        component="div"
        count={filteredRows.length}
        page={page}
        onPageChange={(_, p) => setPage(p)}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={(e) =>
          setRowsPerPage(parseInt(e.target.value, 10))
        }
      />
    </Paper>
  );
};

export default OrdersReport;
