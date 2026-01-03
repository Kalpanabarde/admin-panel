import { useEffect, useState } from 'react';
import axios from 'axios';
import { Card, Typography, Avatar, Stack, Box } from '@mui/material';
import TodayIcon from '@mui/icons-material/Today';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import PeopleIcon from '@mui/icons-material/People';

const CustomerKpiCard = () => {
  const [customers, setCustomers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:4000/api/customers')
      .then(res => {
        const data = Array.isArray(res.data) ? res.data : res.data.data || [];
        setCustomers(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div>Loading...</div>;

  const today = new Date();

  const dailyCustomers = customers.filter(c =>
    new Date(c.createdAt).toDateString() === today.toDateString()
  ).length;

  const weeklyCustomers = customers.filter(c => {
    const diffDays =
      (today.getTime() - new Date(c.createdAt).getTime()) /
      (1000 * 60 * 60 * 24);
    return diffDays <= 7;
  }).length;

  const totalCustomers = customers.length;

  const kpiData = [
    {
      title: 'Daily Customers',
      count: dailyCustomers,
      description: 'Added today',
      icon: <TodayIcon fontSize="small" />,
      gradient: 'linear-gradient(135deg, #2563eb, #60a5fa)',
    },
    {
      title: 'Weekly Customers',
      count: weeklyCustomers,
      description: 'Last 7 days',
      icon: <CalendarMonthIcon fontSize="small" />,
      gradient: 'linear-gradient(135deg, #7c3aed, #c4b5fd)',
    },
    {
      title: 'Total Customers',
      count: totalCustomers,
      description: 'All time',
      icon: <PeopleIcon fontSize="small" />,
      gradient: 'linear-gradient(135deg, #f97316, #fdba74)',
    },
  ];

  return (
    <Card
      sx={{
        p: 2,
        borderRadius: 3,
        boxShadow: '0 6px 20px rgba(0,0,0,0.06)',
      }}
    >
  <Stack
  direction="row"
  spacing={3}
  flexWrap="wrap"
  alignItems="stretch"
>

        {kpiData.map((kpi, index) => (
 
          <Stack
  key={index}
  direction="row"
  spacing={2}
  alignItems="center"
  justifyContent="center"
  sx={{
    flex: 1,                 // 🔥 equal width
    minWidth: 220,
    p: 1.5,
    borderRadius: 2,
    transition: '0.3s',
    textAlign: 'left',
    '&:hover': {
      backgroundColor: '#f8fafc',
    },
  }}
>

            <Avatar
              sx={{
                width: 48,
                height: 48,
                background: kpi.gradient,
                boxShadow: '0 6px 12px rgba(0,0,0,0.15)',
              }}
            >
              {kpi.icon}
            </Avatar>

            <Box>
              <Typography fontSize={12} color="text.secondary">
                {kpi.title}
              </Typography>
              <Typography fontSize={20} fontWeight={700}>
                {kpi.count}
              </Typography>
              <Typography fontSize={11} color="text.secondary">
                {kpi.description}
              </Typography>
            </Box>
          </Stack>
        ))}
      </Stack>
    </Card>
  );
};

export default CustomerKpiCard;
