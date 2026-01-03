import  { useState, useEffect } from "react";
import axios from "axios";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import {
  Card,
  Typography,
  ToggleButton,
  ToggleButtonGroup,
  Box,
} from "@mui/material";
import dayjs from "dayjs";
import isoWeek from "dayjs/plugin/isoWeek";

dayjs.extend(isoWeek);

/* ================= TYPES ================= */

interface Order {
  createdAt: string;
  bill?: {
    totalAmount?: number;
  };
}

interface RevenuePoint {
  date: string;
  revenue: number;
  [key: string]: string | number; // Recharts compatibility
}

/* ================= COMPONENT ================= */

const RevenueAnalyticsChart: React.FC = () => {
  const [period, setPeriod] = useState<"daily" | "weekly" | "monthly">("weekly");
  const [data, setData] = useState<RevenuePoint[]>([]);
  const [totalRevenue, setTotalRevenue] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      try {
        const res = await axios.get<Order[]>(
          "http://localhost:4000/api/orders"
        );
        const orders = res.data;

        const grouped: Record<string, number> = {};

        orders.forEach((order) => {
          const amount = order.bill?.totalAmount || 0;

          if (period === "daily") {
            const date = dayjs(order.createdAt).format("DD/MM");
            grouped[date] = (grouped[date] || 0) + amount;
          }

          if (period === "weekly") {
            const week = `Week ${dayjs(order.createdAt).isoWeek()}`;
            grouped[week] = (grouped[week] || 0) + amount;
          }

          if (period === "monthly") {
            const month = dayjs(order.createdAt).format("MMM");
            grouped[month] = (grouped[month] || 0) + amount;
          }
        });

        const chartData: RevenuePoint[] = Object.entries(grouped).map(
          ([key, value]) => ({
            date: key,
            revenue: value,
          })
        );

        setData(chartData);
        setTotalRevenue(
          chartData.reduce((sum, item) => sum + item.revenue, 0)
        );
      } catch (err) {
        console.error("Error fetching orders:", err);
        setData([]);
        setTotalRevenue(0);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [period]);

  return (
<Card
  sx={{
    p: { xs: 1.5, sm: 2 },
    width: "100%",
    minWidth: 250,
    boxSizing: "border-box",
  }}
>
  {/* TITLE */}
  <Typography
    fontWeight="bold"
    gutterBottom
    sx={{
      fontSize: { xs: "1rem", sm: "1.1rem", md: "1.25rem" },
    }}
  >
    Revenue Analytics
  </Typography>

  <Typography
    color="text.secondary"
    gutterBottom
    sx={{
      fontSize: { xs: "0.75rem", sm: "0.85rem" },
    }}
  >
    Live daily, weekly & monthly revenue overview
  </Typography>

  {/* TOGGLE */}
  <ToggleButtonGroup
    value={period}
    exclusive
    onChange={(_, val) => val && setPeriod(val)}
    sx={{
      mb: 2,
      flexWrap: "wrap",
      gap: 0.5,
      "& .MuiToggleButton-root": {
        px: { xs: 1.2, sm: 2 },
        py: { xs: 0.3, sm: 0.5 },
        fontSize: { xs: "0.7rem", sm: "0.8rem" },
      },
    }}
  >
    <ToggleButton value="daily">Daily</ToggleButton>
    <ToggleButton value="weekly">Weekly</ToggleButton>
    <ToggleButton value="monthly">Monthly</ToggleButton>
  </ToggleButtonGroup>

  {/* TOTAL */}
  <Typography
    color="primary"
    fontWeight="bold"
    gutterBottom
    sx={{
      mb: 2,
      fontSize: { xs: "1.1rem", sm: "1.25rem", md: "1.5rem" },
    }}
  >
    AED {totalRevenue.toLocaleString()}
  </Typography>

  {/* CHART */}
  <Box
    sx={{
      width: "100%",
      height: { xs: 220, sm: 280, md: 340 },
    }}
  >
    {loading ? (
      <Box
        sx={{
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: { xs: "0.75rem", sm: "0.85rem" },
          color: "gray",
        }}
      >
        Loading...
      </Box>
    ) : (
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
        >
          <defs>
            <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#1976d2" stopOpacity={0.7} />
              <stop offset="95%" stopColor="#1976d2" stopOpacity={0} />
            </linearGradient>
          </defs>

          <CartesianGrid strokeDasharray="3 3" vertical={false} />

          <XAxis
            dataKey="date"
            tick={{ fill: "#555", fontSize: 10 }}
            tickLine={false}
            axisLine={{ stroke: "#888" }}
          />

          <YAxis
            tick={{ fill: "#555", fontSize: 10 }}
            tickLine={false}
            axisLine={{ stroke: "#888" }}
          />

          <Tooltip
            formatter={(value) =>
              `AED ${Number(value ?? 0).toLocaleString()}`
            }
          />

          <Area
            type="monotone"
            dataKey="revenue"
            stroke="#1976d2"
            strokeWidth={2.5}
            fill="url(#colorRevenue)"
          />
        </AreaChart>
      </ResponsiveContainer>
    )}
  </Box>
</Card>


  );
};

export default RevenueAnalyticsChart;
