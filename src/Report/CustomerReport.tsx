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
  TextField,
  Stack,
  Button,
  CircularProgress,
  Divider, MenuItem
} from "@mui/material";


import dayjs from "dayjs";

const CustomerReport = () => {
  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [sortBy, setSortBy] = useState("orders_desc");

  useEffect(() => {
    axios.get("http://localhost:4000/api/orders").then((res) => {
      setRows(res.data);
      setLoading(false);
    });
  }, []);

  // Aggregate customer data
  const customerData = useMemo(() => {
    const map: Record<string, any> = {};
    rows.forEach((r) => {
      const id = r.customerId._id;
      if (!map[id]) {
        map[id] = {
          name: r.customerId.name,
          phone: r.customerId.phone,
          totalOrders: 0,
          totalAmount: 0,
          lastOrder: r.createdAt,
        };
      }
      map[id].totalOrders += 1;
      map[id].totalAmount += r.bill.totalAmount;
      if (new Date(r.createdAt) > new Date(map[id].lastOrder)) {
        map[id].lastOrder = r.createdAt;
      }
    });

    let data = Object.values(map);

    // Filter by search
    data = data.filter((c) => {
      const matchesSearch =
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.phone.toLowerCase().includes(search.toLowerCase());

      const lastOrderDate = dayjs(c.lastOrder);
      const fromOk = fromDate ? lastOrderDate.isAfter(dayjs(fromDate)) : true;
      const toOk = toDate ? lastOrderDate.isBefore(dayjs(toDate)) : true;

      return matchesSearch && fromOk && toOk;
    });

    // Sorting
    if (sortBy === "orders_desc") data.sort((a, b) => b.totalOrders - a.totalOrders);
    if (sortBy === "orders_asc") data.sort((a, b) => a.totalOrders - b.totalOrders);
    if (sortBy === "amount_desc") data.sort((a, b) => b.totalAmount - a.totalAmount);
    if (sortBy === "amount_asc") data.sort((a, b) => a.totalAmount - b.totalAmount);
    if (sortBy === "lastOrder_desc") data.sort((a, b) => new Date(b.lastOrder).getTime() - new Date(a.lastOrder).getTime());
    if (sortBy === "lastOrder_asc") data.sort((a, b) => new Date(a.lastOrder).getTime() - new Date(b.lastOrder).getTime());

    return data;
  }, [rows, search, fromDate, toDate, sortBy]);

  const exportCSV = () => {
    const headers = ["Name", "Phone", "Total Orders", "Total Amount", "Last Order"];
    const data = customerData.map((c) =>
      [c.name, c.phone, c.totalOrders, c.totalAmount, dayjs(c.lastOrder).format("DD-MM-YYYY")].join(",")
    );

    const blob = new Blob([headers.join(",") + "\n" + data.join("\n")], {
      type: "text/csv",
    });

    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "customer-report.csv";
    link.click();
  };

  if (loading)
    return <CircularProgress sx={{ display: "block", mx: "auto", mt: 6 }} />;

  return (
    <Box>
      <Stack spacing={3}>
        <Typography variant="h6" fontWeight={700}>
          Customer Report
        </Typography>

        {/* FILTERS */}
        <Paper sx={{ p: 2 }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems="center">
            <TextField
              size="small"
              label="Search Name / Phone"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              sx={{ minWidth: 200 }}
            />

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

            <TextField
              select
              size="small"
              label="Sort By"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              sx={{ minWidth: 180 }}
            >
              <MenuItem value="orders_desc">Total Orders (High → Low)</MenuItem>
              <MenuItem value="orders_asc">Total Orders (Low → High)</MenuItem>
              <MenuItem value="amount_desc">Total Amount (High → Low)</MenuItem>
              <MenuItem value="amount_asc">Total Amount (Low → High)</MenuItem>
              <MenuItem value="lastOrder_desc">Last Order (Newest)</MenuItem>
              <MenuItem value="lastOrder_asc">Last Order (Oldest)</MenuItem>
            </TextField>

            <Button variant="contained" onClick={exportCSV}>
              Export CSV
            </Button>
          </Stack>
        </Paper>

        {/* TABLE */}
        <Paper sx={{ overflow: "hidden" }}>
          <Table stickyHeader>
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Phone</TableCell>
                <TableCell align="center">Total Orders</TableCell>
                <TableCell align="center">Total Amount (AED)</TableCell>
                <TableCell>Last Order</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {customerData
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((c, index) => (
                  <TableRow
                    key={c.phone}
                    hover
                    sx={{ backgroundColor: index % 2 === 0 ? "#fafafa" : "white" }}
                  >
                    <TableCell>{c.name}</TableCell>
                    <TableCell>{c.phone}</TableCell>
                    <TableCell align="center">{c.totalOrders}</TableCell>
                    <TableCell align="center">AED {c.totalAmount}</TableCell>
                    <TableCell>{dayjs(c.lastOrder).format("DD MMM YYYY")}</TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>

          <Divider />

          <TablePagination
            component="div"
            count={customerData.length}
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

export default CustomerReport;
