import { useEffect, useState } from 'react';
import axios from 'axios';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  ResponsiveContainer,  Tooltip as ReTooltip
} from 'recharts';
import { Card, CardContent, Typography, Stack, Box } from '@mui/material';

const CustomerLineChart = () => {
  const [customers, setCustomers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:4000/api/customers')
      .then(res => {
        let customerArray: any[] = [];
        if (Array.isArray(res.data)) customerArray = res.data;
        else if (Array.isArray(res.data.data)) customerArray = res.data.data;
        else if (Array.isArray(res.data.customers)) customerArray = res.data.customers;

        setCustomers(customerArray);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div>Loading charts...</div>;

  // -------------------
  // Customers with >1 car
  const carsData = customers
    .filter(c => Array.isArray(c.cars) && c.cars.length > 1)
    .map(c => ({
      name: c.name,
      carsCount: c.cars.length
    }));

  // -------------------
  // Customer Additions Over Time
  const lineDataMap: Record<string, number> = {};
  customers.forEach(c => {
    if (c.createdAt) {
      const date = new Date(c.createdAt).toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
      });
      lineDataMap[date] = (lineDataMap[date] || 0) + 1;
    }
  });

  const lineData = Object.keys(lineDataMap).map(date => ({
    date,
    count: lineDataMap[date],
  }));

  return (
    <Stack direction="row" spacing={2} flexWrap="wrap">

      {/* ================= BAR CHART ================= */}
    {/* ================= BAR CHART ================= */}
{/* ================= BAR CHART ================= */}
<Card
  sx={{
    width: { xs: "100%", sm: 400, md: 420 }, // responsive width
    borderRadius: 3,
    minHeight: { xs: 400, sm: 450, md: 500 }, // responsive height
    display: "flex",
    flexDirection: "column",
  }}
>
  <CardContent sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
    
    {/* Heading */}
    <Typography fontSize={14} fontWeight={700} sx={{ color: '#2b1049ff' }}>
      Customers with Multiple Cars
    </Typography>

    {/* Details Above Graph */}
    <Stack direction="row" spacing={4} mt={1.5} mb={2}>
      <Stack>
        <Typography fontSize={11} color="#64748b">
          Total Customers
        </Typography>
        <Typography fontSize={16} fontWeight={700} sx={{ color: '#a43607ff' }}>
          {carsData.length}
        </Typography>
      </Stack>

      <Stack>
        <Typography fontSize={11} color="#5d6696ff">
          Max Cars Owned
        </Typography>
        <Typography fontSize={16} fontWeight={700} sx={{ color: '#138523ff' }}>
          {carsData.length ? Math.max(...carsData.map(c => c.carsCount)) : 0}
        </Typography>
      </Stack>
    </Stack>

    {/* Chart */}
    <Box sx={{ flex: 1 }}> {/* Chart fills remaining space */}
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={carsData}>
          <defs>
            <linearGradient id="carsBarGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#c76bdeff" />
              <stop offset="100%" stopColor="#903ea7ff" />
            </linearGradient>
          </defs>

          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />

          <XAxis
            dataKey="name"
            tick={{ fontSize: 11, fill: '#64748b' }}
            axisLine={{ stroke: '#e5e8f1ff' }}
          />

          <YAxis
            tick={{ fontSize: 11, fill: '#64748b' }}
            axisLine={{ stroke: '#d4d8e6ff' }}
          />

          <ReTooltip />

          <Bar dataKey="carsCount" fill="url(#carsBarGradient)" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </Box>

  </CardContent>
</Card>



      {/* ================= LINE CHART ================= */}


    </Stack>
  );
};

export default CustomerLineChart;
