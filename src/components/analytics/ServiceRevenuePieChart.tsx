import React, { useEffect, useState } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  CircularProgress,
  Stack,
} from '@mui/material';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import axios from 'axios';

type Service = {
  _id: string;
  label: string;
  price: number;
  status?: string;
};

const COLORS = [
  '#2563eb',
  '#10b981',
  '#f59e0b',
  '#ef4444',
  '#8b5cf6',
  '#0ea5e9',
];

const ServiceRevenuePieChart: React.FC = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await axios.get('http://localhost:4000/api/service');

        // works for both: { data: [...] } or [...]
        const apiData = res.data.data || res.data;
        setServices(apiData);
      } catch (error) {
        console.error('Service API error:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  // 🎯 Pie chart data
  const chartData = services
    .filter(service => service.price > 0)
    .map(service => ({
      name: service.label,
      value: service.price,
    }));

  const totalRevenue = chartData.reduce(
    (sum, item) => sum + item.value,
    0
  );

  return (
<Card
  sx={{
    borderRadius: 3,
    boxShadow: '0 12px 24px rgba(0,0,0,0.15)',
    minWidth: 240,
    maxWidth: 340,           // slightly wider
    width: '100%',            // responsive
  }}
>
  <CardContent sx={{ p: 2 }}>
    {/* HEADER */}
    <Stack spacing={0.3} mb={1.5}>
      <Typography variant="subtitle1" fontWeight={600}>
        Service Revenue Distribution
      </Typography>
      <Typography variant="caption" color="text.secondary">
        Revenue share by service price
      </Typography>
    </Stack>

    {/* LOADING */}
    {loading && (
      <Box
        sx={{
          height: { xs: 170, sm: 190, md: 210 }, // slightly taller
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <CircularProgress size={26} /> {/* slightly bigger spinner */}
      </Box>
    )}

    {/* EMPTY */}
    {!loading && chartData.length === 0 && (
      <Box
        sx={{
          height: { xs: 170, sm: 190, md: 210 },
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Typography variant="caption" color="text.secondary">
          No service data available
        </Typography>
      </Box>
    )}

    {/* PIE CHART */}
    {!loading && chartData.length > 0 && (
      <Box
        sx={{
          height: { xs: 170, sm: 190, md: 220 }, // increased height
          width: '100%',
        }}
      >
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
          
              paddingAngle={3}
              label={{ fontSize: 10 }} // keep labels readable
            >
              {chartData.map((_, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => `AED ${Number(value ?? 0)}`} />
          </PieChart>
        </ResponsiveContainer>
      </Box>
    )}

    {/* TOTAL */}
    {!loading && chartData.length > 0 && (
      <Box textAlign="center" mt={1}>
        <Typography variant="caption" color="text.secondary">
          Total Service Value
        </Typography>
        <Typography variant="subtitle1" fontWeight={600}>
          AED {totalRevenue}
        </Typography>
      </Box>
    )}
  </CardContent>
</Card>


  );
};

export default ServiceRevenuePieChart;
