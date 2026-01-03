// src/components/ProfileCard.tsx
import React from 'react';
import { Card, Avatar, Typography, Box, Button, Stack } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';

type Stat = {
  label: string;
  value: string | number;
  color?: string; // color of the badge / value
  icon?: React.ReactNode; // optional icon
};

type ProfileCardProps = {
  name: string;
  email: string;
  role?: string;
  avatarUrl?: string;
  stats?: Stat[];
};

const ProfileCard: React.FC<ProfileCardProps> = ({ name, email, role, avatarUrl, stats }) => {
  return (
    <Card
      sx={{
        maxWidth: 400,
        borderRadius: 3,
        boxShadow: 4,
        transition: '0.3s',
        '&:hover': { boxShadow: 8 },
        overflow: 'visible',
      }}
    >
      {/* Gradient Top Section */}
      <Box
        sx={{
          height: 100,
          bgcolor: 'linear-gradient(135deg, #4f46e5, #6366f1)',
          position: 'relative',
        }}
      >
        <Avatar
          src={avatarUrl}
          alt={name}
          sx={{
            width: 80,
            height: 80,
            border: '3px solid white',
            position: 'absolute',
            bottom: -40,
            left: '50%',
            transform: 'translateX(-50%)',
          }}
        />
      </Box>

      {/* Profile Info */}
      <Box sx={{ mt: 5, textAlign: 'center', px: 3, pb: 3 }}>
        <Typography variant="h6" fontWeight={700}>
          {name}
        </Typography>
        {role && (
          <Typography variant="body2" color="text.secondary" mb={0.5}>
            {role}
          </Typography>
        )}
        <Typography variant="body2" color="text.secondary">
          {email}
        </Typography>

        {/* Stats */}
        {stats && stats.length > 0 && (
          <Stack direction="row" spacing={2} justifyContent="space-around" mt={3} mb={2}>
            {stats.map((item, index) => (
              <Box
                key={index}
                sx={{
                  bgcolor: item.color ? item.color + '33' : '#eee', // light transparent bg
                  px: 2,
                  py: 1.2,
                  borderRadius: 2,
                  minWidth: 80,
                  textAlign: 'center',
                  boxShadow: 1,
                }}
              >
                {item.icon && <Box mb={0.5}>{item.icon}</Box>}
                <Typography variant="subtitle2" color="text.secondary">
                  {item.label}
                </Typography>
                <Typography variant="h6" fontWeight={700} color={item.color || 'text.primary'}>
                  {item.value}
                </Typography>
              </Box>
            ))}
          </Stack>
        )}

        {/* Edit Button */}
        <Button
          variant="contained"
          color="primary"
          startIcon={<EditIcon />}
          size="small"
          sx={{ textTransform: 'none', fontWeight: 600 }}
        >
          Edit Profile
        </Button>
      </Box>
    </Card>
  );
};

export default ProfileCard;
