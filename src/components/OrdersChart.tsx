import { useEffect, useState } from 'react';
import axios from 'axios';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
import { Card, Box, Typography, Stack } from '@mui/material';
import InboxIcon from '@mui/icons-material/Inbox';

type Order = {
  createdAt: string;
};

const OrdersTrendChart = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get('http://localhost:4000/api/orders')
      .then(res => {
        let orderArray: Order[] = [];

        if (Array.isArray(res.data)) orderArray = res.data;
        else if (Array.isArray(res.data.data)) orderArray = res.data.data;
        else if (Array.isArray(res.data.orders)) orderArray = res.data.orders;

        setOrders(orderArray);
        setLoading(false);
      })
      .catch(err => {
        console.error('Orders API error:', err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <Card sx={{ p: 3, borderRadius: 3 }}>
        <Typography fontSize={14}>Loading orders chart...</Typography>
      </Card>
    );
  }

  const today = new Date();

  const dailyOrders = orders.filter(
    o => new Date(o.createdAt).toDateString() === today.toDateString()
  ).length;

  const weeklyOrders = orders.filter(o => {
    const diff = (today.getTime() - new Date(o.createdAt).getTime()) / (1000 * 60 * 60 * 24);
    return diff <= 7;
  }).length;

  const chartMap: Record<string, number> = {};
  orders.forEach(o => {
    if (o.createdAt) {
      const date = new Date(o.createdAt).toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
      });
      chartMap[date] = (chartMap[date] || 0) + 1;
    }
  });

  const chartData = Object.keys(chartMap).map(date => ({
    date,
    value: chartMap[date],
  }));

  const hasData = chartData.length > 0;

  const exportCSV = () => {
    if (!hasData) return;

    const csvRows = [['Date', 'Orders'], ...chartData.map(item => [item.date, item.value])];
    const csvContent = csvRows.map(e => e.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = 'orders_trend_report.csv';
    link.click();
  };

  return (
    <Card sx={{ p: 3, borderRadius: 3, boxShadow: 3 }}>
      {/* ================= HEADER ================= */}
      <Box mb={3}>
        <Typography fontSize={16} fontWeight={600}>
          Orders Trend
        </Typography>
        <Typography fontSize={12} color="text.secondary">
          Daily & weekly order activity
        </Typography>
      </Box>

      {/* ================= KPI SECTION ================= */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: '1fr 1fr',
          },
          gap: 2,
          mb: 3,
        }}
      >
        {[
          { label: 'Today Orders', value: dailyOrders },
          { label: 'Last 7 Days', value: weeklyOrders },
        ].map((item, i) => (
          <Box
            key={i}
            sx={{
              p: 2,
              bgcolor: '#f5f3ff',
              borderRadius: 2,
              textAlign: 'center',
            }}
          >
            <Typography fontSize={12} color="text.secondary">
              {item.label}
            </Typography>
            <Typography
              fontSize={20}
              fontWeight={700}
              color="#7c3aed"
            >
              {item.value}
            </Typography>
          </Box>
        ))}
      </Box>

      {/* ================= CHART SECTION ================= */}
      <Box sx={{ width: '100%' }}>
        <Box
          sx={{
            width: '100%',
            height: {
              xs: 220,
              sm: 260,
              md: 300,
            },
            position: 'relative',
          }}
        >
          {hasData ? (
            <>
              {/* Export */}
              <Box
                display="flex"
                justifyContent="flex-end"
                mb={1}
              >
                <Typography
                  onClick={exportCSV}
                  sx={{
                    fontSize: 12,
                    cursor: 'pointer',
                    color: '#7c3aed',
                    fontWeight: 600,
                  }}
                >
                  Export CSV
                </Typography>
              </Box>

              {/* Chart */}
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={chartData}
                  margin={{
                    top: 10,
                    right: 10,
                    left: 0,
                    bottom: 0,
                  }}
                >
                  <defs>
                    <linearGradient
                      id="orderGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor="#7c3aed"
                        stopOpacity={0.35}
                      />
                      <stop
                        offset="100%"
                        stopColor="#7c3aed"
                        stopOpacity={0.05}
                      />
                    </linearGradient>
                  </defs>

                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                  />

                  <XAxis
                    dataKey="date"
                    tick={{ fontSize: 10, fill: '#555' }}
                    tickLine={false}
                    axisLine={{ stroke: '#888' }}
                  />

                  <YAxis
                    tick={{ fontSize: 10, fill: '#555' }}
                    tickLine={false}
                    axisLine={{ stroke: '#888' }}
                    width={40}
                  />

                  <Tooltip />

                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#7c3aed"
                    strokeWidth={3}
                    fill="url(#orderGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </>
          ) : (
            <Stack
              height="100%"
              alignItems="center"
              justifyContent="center"
              spacing={1}
            >
              <InboxIcon
                sx={{ fontSize: 44, color: '#c4b5fd' }}
              />
              <Typography fontSize={14} fontWeight={600}>
                No Orders Available
              </Typography>
              <Typography
                fontSize={12}
                color="text.secondary"
              >
                Orders will appear once customers place them
              </Typography>
            </Stack>
          )}
        </Box>
      </Box>
    </Card>
  );
};

export default OrdersTrendChart;
