import React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';
import DownloadIcon from '@mui/icons-material/Download';
import EmailIcon from '@mui/icons-material/Email';
import { motion } from 'framer-motion';
import { config, mailto } from '../config';

const HomePage: React.FC = () => (
  <Box
    id="top"
    component="header"
    sx={{
      minHeight: { xs: 'auto', md: 'calc(100vh - 64px)' },
      display: 'flex',
      alignItems: 'center',
      py: { xs: 10, md: 0 },
    }}
  >
    <Container maxWidth="md">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: 'easeOut' }}>
        <Chip
          label={config.hero.status}
          color="success"
          variant="outlined"
          size="small"
          sx={{ mb: 3, fontWeight: 500 }}
        />
        <Typography variant="body1" color="text.secondary" sx={{ mb: 1 }}>
          Hi, I'm {config.fullName}.
        </Typography>
        <Typography
          variant="h2"
          component="h1"
          sx={{ fontWeight: 700, fontSize: { xs: '2.25rem', sm: '3rem', md: '3.5rem' }, lineHeight: 1.15, mb: 3 }}
        >
          {config.hero.title}
        </Typography>
        <Typography variant="h6" component="p" color="text.secondary" sx={{ fontWeight: 400, maxWidth: 640, mb: 5 }}>
          {config.hero.subtitle}
        </Typography>

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <Button variant="contained" size="large" startIcon={<EmailIcon />} href={mailto}>
            Email me
          </Button>
          <Button
            variant="outlined"
            size="large"
            startIcon={<DownloadIcon />}
            href={config.cvPath}
            target="_blank"
            rel="noopener noreferrer"
          >
            Download CV
          </Button>
        </Stack>
      </motion.div>
    </Container>
  </Box>
);

export default HomePage;
