import KpiCard from './components/KpiCard';
import { Box, Typography } from '@mui/material';
import OrdersTrendChart from './components/OrdersChart';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import CurrencyRupeeIcon from '@mui/icons-material/CurrencyRupee';
import HourglassBottomIcon from '@mui/icons-material/HourglassBottom';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import RevenueAnalyticsChart from './components/analytics/RevenueAnalyticsChart';
import BarChartIcon from '@mui/icons-material/BarChart';
import OrdersBarChart from './components/analytics/BarChart';
import ServiceRevenuePieChart from './components/analytics/ServiceRevenuePieChart';
import MonthlyRevenueLineChart from './components/analytics/MontlyRevenueLineChart';
import PaymentMethodPieChart from './components/analytics/PaymentMethodPieChart';
import CustomerTrendChart from './components/analytics/CustomerLineChart';
import CustomerKpiCard from './components/CustomerKpiCard';
import LiveOrdersCustomersChart from './components/LiveOrdersCustomersChart';


// Responsive Chart Wrapper
const ChartWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <Box
    sx={{
      width: "100%",
      minHeight: { xs: 250, sm: 280, md: 320 },
      display: "flex",
      flexDirection: "column",
      flex: 1,           // stretch to fill grid cell
    }}
  >
    {children}
  </Box>
);


const Dashboard = () => {
  return (
    <Box p={3} bgcolor="#ffffff" minHeight="100vh">

      {/* ================= KPI CARDS ================= */}
      <Box
        sx={{
          display: "grid",
          gap: 3,
          gridTemplateColumns: {
            xs: "1fr",
            sm: "1fr 1fr",
            md: "repeat(5, 1fr)",
          },
          mb: 4,
        }}
      >
<KpiCard
  title="Total Orders"
  type="totalOrders"
  icon={<ShoppingCartIcon />}
  gradient="linear-gradient(135deg,#2563eb,#60a5fa)"
/>

<KpiCard
  title="Revenue Today"
  type="todayRevenue"
  prefix="₹"
  icon={<CurrencyRupeeIcon />}
  gradient="linear-gradient(135deg,#16a34a,#4ade80)"
/>

<KpiCard
  title="Monthly Revenue"
  type="monthlyRevenue"
  prefix="₹"
  icon={<BarChartIcon />}
  gradient="linear-gradient(135deg,#7c3aed,#c4b5fd)"
/>

<KpiCard
  title="Pending Payment"
  type="pendingPayments"
  icon={<HourglassBottomIcon />}
  gradient="linear-gradient(135deg,#ea580c,#fdba74)"
/>

<KpiCard
  title="Completed Orders"
  type="completedOrders"
  icon={<CheckCircleIcon />}
  gradient="linear-gradient(135deg,#10b981,#6ee7b7)"
/>

      </Box>

      {/* ================= ORDERS ANALYTICS ================= */}
      <Typography fontWeight={600} fontSize={18} mb={2}>
        Orders Analytics
      </Typography>
<Box
  sx={{
    display: "grid",
    gap: 3,
    gridTemplateColumns: { xs: "1fr", md: "2fr 1fr" },
    mb: 4,
  }}
>
  {/* LEFT: ORDERS BAR CHART */}
  <ChartWrapper>
    <OrdersBarChart />
  </ChartWrapper>

  {/* RIGHT: STACKED COLUMN */}
  <Box
    sx={{
      display: "flex",
      flexDirection: "column",
      gap: 3,
      justifyContent:'flex-start'
    }}
  >
    <ChartWrapper>
      <CustomerKpiCard />
    </ChartWrapper>

    <ChartWrapper>
        <Box sx={{ mt: -5 }}>
    <MonthlyRevenueLineChart />
  </Box>
    </ChartWrapper>
  </Box>
</Box>

      {/* ================= SERVICE & LIVE ACTIVITY ================= */}
      <Typography fontWeight={600} fontSize={18} mb={2}>
        Service & Live Activity
      </Typography>

      <Box
        sx={{
          display: "grid",
          gap: 3,
          gridTemplateColumns: {
            xs: "1fr",
            sm: "1fr 1fr",
            md: "repeat(3, 1fr)",
          },
          mb: 4,
        }}
      >
        <ChartWrapper>
          <OrdersTrendChart />
        </ChartWrapper>

        <ChartWrapper>
               <Box sx={{ width: "100%", height: "100%" }}>
    <RevenueAnalyticsChart />
  </Box>
         
        </ChartWrapper>
               <ChartWrapper>
          <CustomerTrendChart />
        </ChartWrapper>


      </Box>

      {/* ================= REVENUE & CUSTOMER INSIGHTS ================= */}
      <Typography fontWeight={600} fontSize={18} mb={2}>
        Revenue & Customer Insights
      </Typography>

      <Box
        sx={{
          display: "grid",
          gap: 3,
          gridTemplateColumns: {
            xs: "1fr",
            sm: "1fr 1fr",
            md: "repeat(3, 1fr)",
          },
          mb: 4,
        }}
      >
        <ChartWrapper>
        <LiveOrdersCustomersChart />
        </ChartWrapper>

             <ChartWrapper>
          <ServiceRevenuePieChart />
        </ChartWrapper>

        <ChartWrapper>
          <PaymentMethodPieChart />
        </ChartWrapper>
      </Box>

      {/* ================= MONTHLY TREND ================= */}


    </Box>
  );
};


export default Dashboard;
