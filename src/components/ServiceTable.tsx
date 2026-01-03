import React, { useEffect, useState } from 'react';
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
  Typography,
  TablePagination,
  CircularProgress,
  Avatar,
  Select,
  MenuItem,
  FormControl,
  Box,
  TextField,
} from '@mui/material';

/* ================= STATUS STYLES ================= */

const statusStyles: any = {
  active: {
    backgroundColor: '#e8f5e9',
    color: '#2e7d32',
  },
  inactive: {
    backgroundColor: '#ffebee',
    color: '#c62828',
  },
};

/* ================= COMPONENT ================= */

const ServiceTable = () => {
  const [services, setServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // sorting
  const [order, setOrder] = useState<'asc' | 'desc'>('asc');
  const [orderBy, setOrderBy] = useState<'label' | 'price'>('label');

  // pagination
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  // edit price
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editedPrice, setEditedPrice] = useState<number>(0);

  // search & filter
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');

  /* ================= FETCH SERVICES ================= */

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await axios.get('http://localhost:4000/api/service');
        setServices(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchServices();
  }, []);

  /* ================= HANDLERS ================= */

  const handleSort = (property: 'label' | 'price') => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };

  const handleStatusChange = async (id: string, status: string) => {
    setServices((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status } : s))
    );

    try {
      await axios.patch(`http://localhost:4000/api/services/${id}`, { status });
    } catch (err) {
      console.error('Status update failed');
    }
  };

  const savePrice = async (id: string) => {
    setEditingId(null);

    setServices((prev) =>
      prev.map((s) => (s.id === id ? { ...s, price: editedPrice } : s))
    );

    try {
      await axios.patch(`http://localhost:4000/api/services/${id}`, {
        price: editedPrice,
      });
    } catch (err) {
      console.error('Price update failed');
    }
  };

  /* ================= FILTER + SORT ================= */

  const filteredServices = services.filter((s) => {
    const matchSearch = s.label.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || s.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const sortedServices = [...filteredServices].sort((a, b) => {
    if (orderBy === 'label') {
      return order === 'asc'
        ? a.label.localeCompare(b.label)
        : b.label.localeCompare(a.label);
    }
    return order === 'asc' ? a.price - b.price : b.price - a.price;
  });

  const displayedServices = sortedServices.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  if (loading)
    return <CircularProgress sx={{ display: 'block', mx: 'auto', mt: 4 }} />;

  /* ================= UI ================= */

  return (
    <Paper sx={{ boxShadow: 3, borderRadius: 2, p: 2 }}>
      <Typography variant="h6" sx={{ mb: 2 }}>
        Services
      </Typography>

      {/* Search + Filter */}
      <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
        <TextField
          size="small"
          placeholder="Search service..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <FormControl size="small">
          <Select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
          >
            <MenuItem value="all">All</MenuItem>
            <MenuItem value="active">Active</MenuItem>
            <MenuItem value="inactive">Inactive</MenuItem>
          </Select>
        </FormControl>
      </Box>

      <TableContainer>
        <Table>
          <TableHead sx={{ backgroundColor: '#f0f3f7' }}>
            <TableRow>
              <TableCell align="center">Icon</TableCell>
              <TableCell align="center" sortDirection={orderBy === 'label' ? order : false}>
                <TableSortLabel
                  active={orderBy === 'label'}
                  direction={orderBy === 'label' ? order : 'asc'}
                  onClick={() => handleSort('label')}
                >
                  Service Name
                </TableSortLabel>
              </TableCell>
              <TableCell align="center" sortDirection={orderBy === 'price' ? order : false}>
                <TableSortLabel
                  active={orderBy === 'price'}
                  direction={orderBy === 'price' ? order : 'asc'}
                  onClick={() => handleSort('price')}
                >
                  Price (AED)
                </TableSortLabel>
              </TableCell>
              <TableCell align="center">Status</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {displayedServices.map((s) => (
              <TableRow
                key={s.id}
                sx={{
                  '&:nth-of-type(odd)': { backgroundColor: '#fafafa' },
                  '&:hover': { backgroundColor: '#e6f7ff' },
                }}
              >
                <TableCell align="center">
                  <Avatar src={s.icon} variant="rounded" />
                </TableCell>

                <TableCell align="center">{s.label}</TableCell>

                {/* Inline Price Edit */}
                <TableCell align="center">
                  {editingId === s.id ? (
                    <TextField
                      size="small"
                      type="number"
                      value={editedPrice}
                      autoFocus
                      onChange={(e) => setEditedPrice(Number(e.target.value))}
                      onBlur={() => savePrice(s.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') savePrice(s.id);
                        if (e.key === 'Escape') setEditingId(null);
                      }}
                      sx={{ width: 90 }}
                    />
                  ) : (
                    <Typography
                      sx={{ cursor: 'pointer', fontWeight: 500 }}
                      onClick={() => {
                        setEditingId(s.id);
                        setEditedPrice(s.price);
                      }}
                    >
                      AED {s.price}
                    </Typography>
                  )}
                </TableCell>

                {/* Status Dropdown */}
                <TableCell align="center">
                  <FormControl size="small">
                    <Select
                      value={s.status}
                      onChange={(e) =>
                        handleStatusChange(s.id, e.target.value)
                      }
                      sx={{
                        minWidth: 120,
                        borderRadius: 2,
                        ...statusStyles[s.status],
                      }}
                    >
                      <MenuItem value="active">Active</MenuItem>
                      <MenuItem value="inactive">Inactive</MenuItem>
                    </Select>
                  </FormControl>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={filteredServices.length}
        page={page}
        onPageChange={(_, p) => setPage(p)}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={(e) => {
          setRowsPerPage(parseInt(e.target.value, 10));
          setPage(0);
        }}
        rowsPerPageOptions={[5, 10, 15]}
      />
    </Paper>
  );
};

export default ServiceTable;
