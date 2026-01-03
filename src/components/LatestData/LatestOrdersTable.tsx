import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  Paper,
  Chip,
  Typography,
  TablePagination,
  CircularProgress,
} from '@mui/material';

const getStatusColor = (status: string) => {
  switch (status) {
    case 'pending':
      return 'warning';
    case 'completed':
      return 'success';
    case 'Failed':
      return 'error';
    default:
      return 'default';
  }
};

const getPaymentColor = (method: string) => {
  switch (method) {
    case 'Cash':
      return 'secondary';
    case 'Card':
      return 'primary';
    case 'Banking':
      return 'info';
    case 'Credit':
      return 'error';
    default:
      return 'default';
  }
};

const LatestOrdersTable = () => {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [order, setOrder] = useState<'asc' | 'desc'>('asc');
  const [orderBy, setOrderBy] = useState<'date' | 'total'>('date');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get('http://localhost:4000/api/orders');
        setOrders(res.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const handleSort = (property: 'date' | 'total') => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };

  const handleChangePage = (_: any, newPage: number) => setPage(newPage);
  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const sortedOrders = [...orders].sort((a, b) => {
    if (orderBy === 'date') {
      return order === 'asc'
        ? new Date(a.date).getTime() - new Date(b.date).getTime()
        : new Date(b.date).getTime() - new Date(a.date).getTime();
    } else {
      return order === 'asc'
        ? a.bill.totalAmount - b.bill.totalAmount
        : b.bill.totalAmount - a.bill.totalAmount;
    }
  });

  const displayedOrders = sortedOrders.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  if (loading) return <CircularProgress sx={{ display: 'block', mx: 'auto', mt: 4 }} />;

  return (
    <Paper sx={{ boxShadow: 3, borderRadius: 2, overflowX: 'auto', p: 2 }}>
      <Typography variant="h6" sx={{ mb: 2 }}>
        Latest Orders
      </Typography>
      <TableContainer>
        <Table sx={{ minWidth: 900 }}>
          <TableHead sx={{ backgroundColor: '#f3f6f9' }}>
            <TableRow>
              <TableCell align="center" sortDirection={orderBy === 'date' ? order : false}>
                <TableSortLabel
                  active={orderBy === 'date'}
                  direction={orderBy === 'date' ? order : 'asc'}
                  onClick={() => handleSort('date')}
                >
                  Date
                </TableSortLabel>
              </TableCell>
              <TableCell align="center"><b>Invoice No.</b></TableCell>
              <TableCell align="center">Service</TableCell>
              <TableCell align="center">Quantity</TableCell>
              <TableCell sortDirection={orderBy === 'total' ? order : false} align="center">
                <TableSortLabel
                  active={orderBy === 'total'}
                  direction={orderBy === 'total' ? order : 'asc'}
                  onClick={() => handleSort('total')}
                >
                  Total (AED)
                </TableSortLabel>
              </TableCell>
              <TableCell align="center">Payment Method</TableCell>
              <TableCell align="center">Payment Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {displayedOrders.map((o) => (
              <TableRow
                key={o.id}
                sx={{
                  '&:nth-of-type(odd)': { backgroundColor: '#fafafa' },
                  '&:hover': { backgroundColor: '#d0f0fd', transform: 'scale(1.01)', transition: 'all 0.2s', cursor: 'pointer' },
                  '& > *': { borderBottom: 'none' },
                }}
              >
                <TableCell align="center">
                  {new Date(o.createdAt).toLocaleDateString()}
                </TableCell>

                <TableCell align="center" sx={{ fontWeight: 500 }}>{o.invoiceNo}</TableCell>
                <TableCell align="center">{o.service}</TableCell>
                <TableCell align="center">{o.bill.quantity}</TableCell>
                <TableCell align="center">AED {o.bill.totalAmount}</TableCell>
                <TableCell align="center">
                  <Chip label={o.payment.method} color={getPaymentColor(o.payment.method)} size="small" />
                </TableCell>
                <TableCell align="center">
                  <Chip label={o.payment.status} color={getStatusColor(o.payment.status)} size="small" />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        component="div"
        count={orders.length}
        page={page}
        onPageChange={handleChangePage}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        rowsPerPageOptions={[5, 10, 15]}
      />
    </Paper>
  );
};

export default LatestOrdersTable;
