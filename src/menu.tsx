// src/MyMenu.tsx

import { Menu, MenuItemLink, useSidebarState } from 'react-admin';
import { styled, alpha } from '@mui/material/styles';
import { Box, Typography } from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleIcon from '@mui/icons-material/People';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import BuildIcon from '@mui/icons-material/Build';
import UpdateIcon from '@mui/icons-material/Update';
import AssignmentIcon from '@mui/icons-material/Assignment';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
import ReceiptIcon from '@mui/icons-material/Receipt';
import PaymentIcon from '@mui/icons-material/Payment';

// Gradient active background
const gradientBg = 'linear-gradient(90deg, #4f46e5 0%, #6366f1 100%)';

// Styled Menu Item
const StyledMenuItem = styled(MenuItemLink)(({ theme }) => ({
    borderRadius: theme.shape.borderRadius,
    margin: '5px 8px',
    transition: 'all 0.3s ease',
    '& .MuiListItemIcon-root': {
        minWidth: 36,
        color: theme.palette.primary.main,
        transition: 'color 0.3s',
    },
    '& .MuiTypography-root': {
        fontWeight: 500,
        fontSize: '0.95rem',
        color: '#374151',
        transition: 'color 0.3s',
    },
    '&:hover': {
        backgroundColor: alpha(theme.palette.primary.main, 0.1),
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        transform: 'translateX(3px)',
        '& .MuiTypography-root': {
            color: theme.palette.primary.main,
        },
        '& .MuiListItemIcon-root': {
            color: theme.palette.primary.main,
        },
    },
    '&.ra-menu-item-active': {
        background: gradientBg,
        color: '#fff',
        '& .MuiTypography-root': {
            color: '#fff',
        },
        '& .MuiListItemIcon-root': {
            color: '#fff',
        },
    },
}));

export const MyMenu = () => {
    const [] = useSidebarState();

    return (
        <Box sx={{ mt: 2 }}>
            <Menu>
                <StyledMenuItem to="/" primaryText="Dashboard" leftIcon={<DashboardIcon />} />
                <StyledMenuItem to="/customers" primaryText="Customers" leftIcon={<PeopleIcon />} />
                <StyledMenuItem to="/orders" primaryText="Orders" leftIcon={<ShoppingCartIcon />} />
                <StyledMenuItem to="/service" primaryText="Services" leftIcon={<BuildIcon />} />
                <StyledMenuItem to="/latest" primaryText="Latest Table" leftIcon={<UpdateIcon />} />

                {/* Reports Section */}
                <Box sx={{ mt: 2, mb: 1, px: 2 }}>
                    <Typography
                        variant="caption"
                        sx={{ color: '#6B7280', fontWeight: 600, letterSpacing: 0.5 }}
                    >
                        Reports
                    </Typography>
                </Box>
                <StyledMenuItem to="/customerReport" primaryText="Customer Report" leftIcon={<AssignmentIcon />} />
                <StyledMenuItem to="/carReport" primaryText="Car Report" leftIcon={<DirectionsCarIcon />} />
                <StyledMenuItem to="/orderReport" primaryText="Order Report" leftIcon={<ReceiptIcon />} />
                <StyledMenuItem to="/paymentReport" primaryText="Payment Report" leftIcon={<PaymentIcon />} />
            </Menu>
        </Box>
    );
};
