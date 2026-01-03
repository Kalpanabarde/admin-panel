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
  Stack,
  TextField,
  Button,
  CircularProgress,
  Divider,
} from "@mui/material";
import dayjs from "dayjs";
import { MenuItem } from "@mui/material";

const paymentColor = (method: string) => {
  switch (method) {
    case "Cash":
      return "secondary";
    case "Card":
      return "primary";
    case "Banking":
      return "info";
    case "Credit":
      return "error"; // red
    default:
      return "default";
  }
};

const statusColor = (status: string) =>
  status === "completed" ? "success" : status === "pending" ? "warning" : "error";

const PaymentReport = () => {
  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [methodFilter, setMethodFilter] = useState("all");
  const [sortBy, setSortBy] = useState("date_desc");

  useEffect(() => {
    axios.get("http://localhost:4000/api/orders").then((res) => {
      setRows(res.data);
      setLoading(false);
    });
  }, []);

  const filteredRows = useMemo(() => {
    let data = rows.filter((r) => {
      const matchesMethod = methodFilter === "all" || r.payment.method === methodFilter;
      const date = dayjs(r.createdAt);
      const fromOk = fromDate ? date.isAfter(dayjs(fromDate)) : true;
      const toOk = toDate ? date.isBefore(dayjs(toDate)) : true;
      return matchesMethod && fromOk && toOk;
    });

    // SORTING
    if (sortBy === "date_desc") data.sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
    if (sortBy === "date_asc") data.sort((a, b) => +new Date(a.createdAt) - +new Date(b.createdAt));
    if (sortBy === "amount_desc") data.sort((a, b) => b.bill.totalAmount - a.bill.totalAmount);
    if (sortBy === "amount_asc") data.sort((a, b) => a.bill.totalAmount - b.bill.totalAmount);

    return data;
  }, [rows, methodFilter, fromDate, toDate, sortBy]);

  const totalAmount = filteredRows.reduce((sum, r) => sum + r.bill.totalAmount, 0);
  const completedCount = filteredRows.filter((r) => r.payment.status === "completed").length;

  const exportCSV = () => {
    const headers = ["Method", "Status", "Amount", "Date"];
    const data = filteredRows.map((r) =>
      [r.payment.method, r.payment.status, r.bill.totalAmount, dayjs(r.createdAt).format("DD-MM-YYYY")].join(",")
    );

    const blob = new Blob([headers.join(",") + "\n" + data.join("\n")], { type: "text/csv" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "payment-report.csv";
    link.click();
  };

  if (loading) return <CircularProgress sx={{ display: "block", mx: "auto", mt: 6 }} />;

  return (
    <Box>
      <Stack spacing={3}>
        <Typography variant="h6" fontWeight={700}>Payment Report</Typography>

        {/* SUMMARY */}
        <Stack direction="row" spacing={2}>
          <Paper sx={{ p: 2, flex: 1 }}>
            <Typography color="text.secondary">Total Revenue</Typography>
            <Typography variant="h6" fontWeight={600}>AED {totalAmount}</Typography>
          </Paper>
          <Paper sx={{ p: 2, flex: 1 }}>
            <Typography color="text.secondary">Transactions</Typography>
            <Typography variant="h6" fontWeight={600}>{filteredRows.length}</Typography>
          </Paper>
          <Paper sx={{ p: 2, flex: 1 }}>
            <Typography color="text.secondary">Completed Payments</Typography>
            <Typography variant="h6" fontWeight={600}>{completedCount}</Typography>
          </Paper>
        </Stack>

        {/* FILTERS */}
        <Paper sx={{ p: 2 }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems="center">
<TextField
  select
  size="small"
  label="Payment Method"
  value={methodFilter}
  onChange={(e) => setMethodFilter(e.target.value)}
  sx={{ minWidth: 180 }}
>
  <MenuItem value="all">All</MenuItem>
  <MenuItem value="Cash">Cash</MenuItem>
  <MenuItem value="Card">Card</MenuItem>
  <MenuItem value="Banking">Banking</MenuItem>
  <MenuItem value="Credit">Credit</MenuItem>
</TextField>
<TextField
  select
  size="small"
  label="Sort By"
  value={sortBy}
  onChange={(e) => setSortBy(e.target.value)}
  sx={{ minWidth: 180 }}
>
  <MenuItem value="date_desc">Date (Newest)</MenuItem>
  <MenuItem value="date_asc">Date (Oldest)</MenuItem>
  <MenuItem value="amount_desc">Amount (High → Low)</MenuItem>
  <MenuItem value="amount_asc">Amount (Low → High)</MenuItem>
</TextField>

            <TextField
              size="small"
              type="date"
              label="From Date"
              InputLabelProps={{ shrink: true }}
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
            />

            <TextField
              size="small"
              type="date"
              label="To Date"
              InputLabelProps={{ shrink: true }}
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
            />

            <Button variant="contained" onClick={exportCSV}>Export CSV</Button>
          </Stack>
        </Paper>

        {/* TABLE */}
        <Paper sx={{ overflow: "hidden" }}>
          <Table stickyHeader>
            <TableHead>
              <TableRow>
                <TableCell align="left">Date</TableCell>
                <TableCell align="center">Payment Method</TableCell>
                <TableCell align="center">Status</TableCell>
                <TableCell align="center">Amount (AED)</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredRows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((r, index) => (
                <TableRow key={r._id} hover sx={{ backgroundColor: index % 2 === 0 ? "#fafafa" : "white" }}>
                  <TableCell>{dayjs(r.createdAt).format("DD MMM YYYY")}</TableCell>
                  <TableCell align="center">
                    <Chip size="small" label={r.payment.method} color={paymentColor(r.payment.method)} />
                  </TableCell>
                  <TableCell align="center">
                    <Chip size="small" label={r.payment.status} color={statusColor(r.payment.status)} />
                  </TableCell>
                  <TableCell align="center">AED {r.bill.totalAmount}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <Divider />
          <TablePagination
            component="div"
            count={filteredRows.length}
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

export default PaymentReport;
