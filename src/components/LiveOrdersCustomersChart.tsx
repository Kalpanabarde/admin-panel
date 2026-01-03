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
import {
  Card,
  CardHeader,
  CardContent,
  Typography,
  Box,
} from '@mui/material';

type Order = {
  createdAt: string;
  customerId?: string;
};

type ChartPoint = {
  time: string;
  orders: number;
  customers: number;
};

const LiveOrdersCustomersChart = () => {
  const [chartData, setChartData] = useState<ChartPoint[]>([]);
  const [loading, setLoading] = useState(true);

  // ================= TRANSFORM DATA =================
  const transformData = (orders: Order[]) => {
    const map: Record<string, { orders: number; customersSet: Set<string> }> = {};

    orders.forEach(o => {
      if (!o.createdAt) return;

      const time = new Date(o.createdAt).toLocaleTimeString('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
      });

      if (!map[time]) {
        map[time] = { orders: 0, customersSet: new Set() };
      }

      map[time].orders += 1;
      if (o.customerId) {
        map[time].customersSet.add(o.customerId);
      }
    });

    return Object.keys(map).map(time => ({
      time,
      orders: map[time].orders,
      customers: map[time].customersSet.size,
    }));
  };

  // ================= FETCH LIVE =================
  const fetchLiveData = async () => {
    try {
      const res = await axios.get('http://localhost:4000/api/orders');

      let ordersArray: Order[] = [];
      if (Array.isArray(res.data)) ordersArray = res.data;
      else if (Array.isArray(res.data.data)) ordersArray = res.data.data;
      else if (Array.isArray(res.data.orders)) ordersArray = res.data.orders;

      const formatted = transformData(ordersArray);
      setChartData(formatted);
      setLoading(false);
    } catch (err) {
      console.error('Live chart error:', err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLiveData();
    const interval = setInterval(fetchLiveData, 5000); // ⏱ LIVE
    return () => clearInterval(interval);
  }, []);

  // ================= UI =================
  return (
    <Card sx={{ height: 380, borderRadius: 3 }}>
      <CardHeader
        title={
          <Typography fontSize={16} fontWeight={600}>
            Live Orders & Customers
          </Typography>
        }
        subheader={
          <Typography fontSize={12} color="text.secondary">
            Auto updates every 5 seconds
          </Typography>
        }
      />

      <CardContent sx={{ height: 280 }}>
        {loading ? (
          <Typography fontSize={13}>Loading live data...</Typography>
        ) : chartData.length === 0 ? (
          <Box textAlign="center" mt={8}>
            <Typography fontSize={14} fontWeight={600}>
              No Live Data
            </Typography>
            <Typography fontSize={12} color="text.secondary">
              Orders will appear once placed
            </Typography>
          </Box>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="ordersFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2563eb" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#2563eb" stopOpacity={0.05} />
                </linearGradient>

                <linearGradient id="customersFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#16a34a" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#16a34a" stopOpacity={0.05} />
                </linearGradient>
              </defs>

              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />

              <XAxis dataKey="time" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} allowDecimals={false} />
              <Tooltip />

              <Area
                type="monotone"
                dataKey="orders"
                stroke="#2563eb"
                strokeWidth={3}
                fill="url(#ordersFill)"
                animationDuration={600}
              />

              <Area
                type="monotone"
                dataKey="customers"
                stroke="#16a34a"
                strokeWidth={3}
                fill="url(#customersFill)"
                animationDuration={600}
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
};

export default LiveOrdersCustomersChart;
