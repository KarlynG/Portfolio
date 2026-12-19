import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { config } from '../config';

const Footer: React.FC = () => (
  <Box component="footer" sx={{ py: 4, textAlign: 'center', borderTop: 1, borderColor: 'divider' }}>
    <Typography variant="caption" color="text.secondary">
      © {new Date().getFullYear()} {config.fullName}
    </Typography>
  </Box>
);

export default Footer;
