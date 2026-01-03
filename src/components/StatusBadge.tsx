import { Chip } from '@mui/material';

type Props = {
  status: 'completed' | 'pending' | 'failed';
};

const StatusBadge = ({ status }: Props) => {
  const color =
    status === 'completed'
      ? 'success'
      : status === 'failed'
      ? 'error'
      : 'warning';

  return (
    <Chip
      label={status.toUpperCase()}
      color={color}
      size="small"
      sx={{ fontWeight: 600 }}
    />
  );
};

export default StatusBadge;
