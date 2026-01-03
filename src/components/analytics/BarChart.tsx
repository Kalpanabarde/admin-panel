import { useEffect, useState } from 'react';
import {
  Card,
  CardContent,
  Typography,
  CircularProgress,
  Box,
  Divider,
  Stack,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  LabelList,
  ResponsiveContainer,
} from 'recharts';
import axios from 'axios';

type Service = {
  _id: string;
  label: string;
  price: number;
  status: string;
};

// ====== Responsive Chart Wrapper ======
const ChartWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const theme = useTheme();

  // Define breakpoints for height
  const isXs = useMediaQuery(theme.breakpoints.down('sm')); // <600px
  const isSm = useMediaQuery(theme.breakpoints.between('sm', 'md')); // 600px - 900px
  const isMd = useMediaQuery(theme.breakpoints.up('md')); // >900px

  let chartHeight = 320;
  if (isXs) chartHeight = 250;
  else if (isSm) chartHeight = 300;
  else chartHeight = 320;

  return <Box sx={{ width: '100%', height: chartHeight }}>{children}</Box>;
};

const OrderBarChart: React.FC = () => {
  const [data, setData] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await axios.get('http://localhost:4000/api/service');
        setData(res.data.data || res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchServices();
  }, []);

  const activeServices = data.filter(item => item.status === 'active');

  const chartData = activeServices.map(item => ({
    label: item.label,
    price: item.price,
  }));

  const totalServices = activeServices.length;
  const avgPrice =
    totalServices > 0
      ? Math.round(activeServices.reduce((sum, s) => sum + s.price, 0) / totalServices)
      : 0;

  return (
    <Card sx={{ borderRadius: 3, boxShadow: '0 10px 30px rgba(0,0,0,0.08)' }}>
      <CardContent sx={{ p: 3 }}>
        {/* HEADER */}
        <Stack spacing={0.5}>
          <Typography variant="h6" fontWeight={600}>
            Service Price Analytics
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Active services overview
          </Typography>
        </Stack>

        <Divider sx={{ my: 2 }} />

        {/* KPI SECTION */}
        <Stack direction="row" spacing={4} mb={3}>
          <Box>
            <Typography variant="caption" color="text.secondary">
              Total Active Services
            </Typography>
            <Typography variant="h5" fontWeight={600}>
              {totalServices}
            </Typography>
          </Box>

          <Box>
            <Typography variant="caption" color="text.secondary">
              Average Price
            </Typography>
            <Typography variant="h5" fontWeight={600}>
              AED {avgPrice}
            </Typography>
          </Box>
        </Stack>

        {/* LOADING */}
        {loading && (
          <Box display="flex" justifyContent="center" alignItems="center">
            <CircularProgress size={28} />
          </Box>
        )}

        {/* EMPTY */}
        {!loading && chartData.length === 0 && (
          <Box display="flex" justifyContent="center" alignItems="center">
            <Typography color="text.secondary">No active services available</Typography>
          </Box>
        )}

        {/* CHART */}
        {!loading && chartData.length > 0 && (
          <ChartWrapper>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <defs>
                  <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#93c5fd" />
                    <stop offset="100%" stopColor="#2563eb" />
                  </linearGradient>
                </defs>

                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />

                <XAxis dataKey="label" tick={{ fontSize: 12 }} axisLine={false} />
                <YAxis axisLine={false} tick={{ fontSize: 12 }} />

                <Tooltip
                  contentStyle={{
                    borderRadius: 8,
                    border: 'none',
                    boxShadow: '0 8px 20px rgba(0,0,0,0.1)',
                  }}
                  formatter={value => [`AED ${Number(value ?? 0)}`, 'Price']}
                />

                <Bar
                  dataKey="price"
                  fill="url(#barGradient)"
                  barSize={42}
                  radius={[8, 8, 0, 0]}
                >
                  <LabelList
                    dataKey="price"
                    position="top"
                    formatter={value => `AED ${Number(value ?? 0)}`}
                    style={{ fontSize: 12, fill: '#1f2937' }}
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartWrapper>
        )}
      </CardContent>
    </Card>
  );
};

export default OrderBarChart;
