import { useEffect, useState } from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Card, CardContent, Typography, Stack, Box } from '@mui/material';
import axios from 'axios';

const COLORS = ['#FF7F50', '#00BFFF', '#32CD32', '#FF69B4', '#FFA500', '#8A2BE2'];

interface PaymentData {
  name: string;
  value: number;
  [key: string]: string | number;
}


interface BillPayload {
  bill: {
    quantity: number;
    totalAmount: number;
  };
  payment: {
    method: string;
    status: string;
  };
}

const PaymentMethodPieChart = () => {
  const [data, setData] = useState<PaymentData[]>([]);

  useEffect(() => {
    axios.get('http://localhost:4000/api/orders') // Replace with your actual endpoint returning an array of BillPayload
      .then((response) => {
        const payload: BillPayload[] = response.data;

        // Aggregate revenue by payment method
        const revenueMap: { [key: string]: number } = {};
        payload.forEach(item => {
          if (item.payment.status === 'completed') {
            const method = item.payment.method;
            const amount = item.bill.totalAmount;
            revenueMap[method] = (revenueMap[method] || 0) + amount;
          }
        });

        const formattedData: PaymentData[] = Object.entries(revenueMap).map(([method, total]) => ({
          name: method,
          value: total,
        }));

        setData(formattedData);
      })
      .catch((error) => {
        console.error('Error fetching payment data:', error);
      });
  }, []);

  return (
<Card
  sx={{
    width: { xs: "100%", sm: 320, md: 360 }, // responsive width
    maxWidth: "100%",
    borderRadius: 3,
    mx: "auto", // center on mobile
  }}
>
  <CardContent>
    {/* Heading */}
    <Stack spacing={0.5} mb={2}> {/* slightly reduced spacing */}
      <Typography variant="subtitle1" fontWeight={600} fontSize={{ xs: 14, sm: 15, md: 16 }}>
        Payment Revenue 
      </Typography>
    </Stack>

    {/* Chart */}
    <Box sx={{ width: "100%", height: { xs: 245, sm: 277, md: 297 } }}> {/* reduced height ~1% */}
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
             // slightly smaller radius
            label={{ fontSize: 10 }} // smaller labels for percentages
          >
            {data.map((_entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(value) => `${value ?? 0}`} />
          <Legend verticalAlign="bottom" height={30} wrapperStyle={{ fontSize: 11 }} />
        </PieChart>
      </ResponsiveContainer>
    </Box>
  </CardContent>
</Card>



  );
};

export default PaymentMethodPieChart;
