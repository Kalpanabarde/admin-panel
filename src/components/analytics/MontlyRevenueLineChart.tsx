import { useEffect, useState } from "react";
import { Card, CardContent, Typography, Box, Stack } from "@mui/material";
import { LineChart, Line, ResponsiveContainer } from "recharts";
import axios from "axios";
import dayjs from "dayjs";

const barColor = "#2563eb"; // Primary color
const bgBarColor = "#e0e0e0"; // Background for bar

const MonthlyRevenueLineChart = () => {
  const [months, setMonths] = useState<any[]>([]);
  const [current, setCurrent] = useState(0);
  const [growth, setGrowth] = useState(0);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get("http://localhost:4000/api/orders");
        const orders = res.data.data || res.data;

        const grouped: any = {};

        orders.forEach((order: any) => {
          const monthKey = dayjs(order.createdAt).format("MMM");
          grouped[monthKey] =
            (grouped[monthKey] || 0) + (order.bill?.totalAmount || 0);
        });

        const orderedMonths = ["Oct", "Nov", "Dec"]
          .filter(m => grouped[m])
          .map(m => ({
            month: m,
            revenue: grouped[m],
          }));

        setMonths(orderedMonths);

        const last = orderedMonths.at(-1)?.revenue || 0;
        const prev = orderedMonths.at(-2)?.revenue || 0;

        setCurrent(last);
        setGrowth(prev ? Math.round(((last - prev) / prev) * 100) : 0);
      } catch (err) {
        console.error("Failed to fetch orders", err);
      }
    };

    fetchOrders();
  }, []);

  const maxRevenue = Math.max(...months.map(m => m.revenue), 1);

  return (
    <Card
      sx={{
        borderRadius: 3,
        boxShadow: "0px 4px 12px rgba(0,0,0,0.08)",
        p: 2,
        maxWidth: 350, // Compact width
        width: "100%", 
      }}
    >
      <CardContent>
        {/* HEADER */}
        <Typography
          variant="subtitle2"
          color="text.secondary"
          sx={{ textTransform: "uppercase", letterSpacing: 0.5 }}
        >
          Monthly Revenue
        </Typography>

        <Stack direction="row" alignItems="center" spacing={1} mt={0.5}>
          <Typography variant="h5" fontWeight={700}>
            AED {current.toLocaleString()}
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: growth >= 0 ? "green" : "red",
              display: "flex",
              alignItems: "center",
            }}
          >
            {growth >= 0 ? "▲" : "▼"} {Math.abs(growth)}%
          </Typography>
        </Stack>
        <Typography variant="caption" color="text.secondary">
          from last month
        </Typography>

        {/* MINI SPARKLINE */}
        <Box height={60} mt={2}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={months}>
              <Line
                type="monotone"
                dataKey="revenue"
                stroke={barColor}
                strokeWidth={2}
                dot={{ r: 3, stroke: barColor, strokeWidth: 2, fill: "#fff" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Box>

        {/* LAST MONTH BAR */}
        {months.length > 0 && (
          <Box mt={2}>
            <Stack direction="row" alignItems="center" spacing={1}>
              <Typography variant="body2" width={30}>
                {months.at(-1)?.month}
              </Typography>

              <Box
                sx={{
                  flexGrow: 1,
                  height: 10,
                  borderRadius: 5,
                  backgroundColor: bgBarColor,
                  position: "relative",
                  maxWidth: 200, // Restrict bar width
                }}
              >
                <Box
                  sx={{
                    width: `${(months.at(-1)!.revenue / maxRevenue) * 100}%`,
                    height: "100%",
                    backgroundColor: barColor,
                    borderRadius: 5,
                  }}
                />
              </Box>

              <Typography variant="body2" color="text.secondary" minWidth={60}>
                AED{months.at(-1)?.revenue.toLocaleString()}
              </Typography>
            </Stack>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

export default MonthlyRevenueLineChart;
