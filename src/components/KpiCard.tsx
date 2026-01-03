import { Card, Typography, Avatar, Stack, Box, Skeleton } from '@mui/material';
import { useEffect, useState } from 'react';
import axios from 'axios';

export type KpiType =
  | 'totalOrders'
  | 'completedOrders'
  | 'pendingPayments'
  | 'todayRevenue'
  | 'monthlyRevenue';

type Props = {
  title: string;
  type: KpiType;
  icon: React.ReactNode;
  gradient: string;
  prefix?: string;
};

const KpiCard = ({ title, type, icon, gradient, prefix }: Props) => {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch data inside KpiCard
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await axios.get('http://localhost:4000/api/orders');
        setData(res.data || []);
      } catch (err) {
        console.error('Error fetching KPI data:', err);
        setData([]);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // ✅ Calculate KPI value robustly
const getValue = () => {
  if (!Array.isArray(data)) return 0;

  const today = new Date();
  const todayStr = today.toDateString();
  const currentMonth = today.getMonth();
  const currentYear = today.getFullYear();

  let todayRevenue = 0;
  let monthlyRevenue = 0;
  let completedOrders = 0;
  let pendingPayments = 0;

  data.forEach((o: any) => {
    const amount = Number(o.bill?.totalAmount ?? 0); // ✅ correct field

    const date = o.createdAt ? new Date(o.createdAt) : new Date();

    const status = String(o.payment?.status ?? '').toLowerCase();
    const isCompleted = ['completed', 'complete', 'done'].includes(status);
    if (isCompleted) completedOrders += 1;

    const isPendingPayment = ['pending', 'false', 'unpaid'].includes(status);
    if (isPendingPayment) pendingPayments += 1;

    // Revenue
    if (date.toDateString() === todayStr) todayRevenue += amount;
    if (date.getMonth() === currentMonth && date.getFullYear() === currentYear) {
      monthlyRevenue += amount;
    }
  });

  switch (type) {
    case 'totalOrders': return data.length;
    case 'completedOrders': return completedOrders;
    case 'pendingPayments': return pendingPayments;
    case 'todayRevenue': return todayRevenue;
    case 'monthlyRevenue': return monthlyRevenue;
    default: return 0;
  }
};

  return (
    <Card
      sx={{
        p: 2,
        borderRadius: 3,
        height: '100%',
        boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
        transition: '0.3s',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 16px 40px rgba(0,0,0,0.12)',
        },
      }}
    >
      <Stack direction="row" spacing={2} alignItems="center">
        <Avatar sx={{ width: 46, height: 46, background: gradient }}>
          {icon}
        </Avatar>

        <Box>
          <Typography fontSize={12} color="text.secondary">
            {title}
          </Typography>

          {loading ? (
            <Skeleton width={70} height={28} />
          ) : (
            <Typography fontSize={20} fontWeight={700}>
              {prefix}{getValue()}
            </Typography>
          )}
        </Box>
      </Stack>
    </Card>
  );
};

export default KpiCard;
