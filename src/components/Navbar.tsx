import React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import IconButton from '@mui/material/IconButton';
import Link from '@mui/material/Link';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import EmailIcon from '@mui/icons-material/Email';
import { config, mailto } from '../config';

const sections = [
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

const Navbar: React.FC = () => (
  <AppBar
    position="sticky"
    elevation={0}
    sx={{
      bgcolor: 'rgba(18, 18, 18, 0.8)',
      backdropFilter: 'blur(8px)',
      borderBottom: 1,
      borderColor: 'divider',
    }}
  >
    <Container maxWidth="md">
      <Toolbar disableGutters sx={{ justifyContent: 'space-between', gap: 2 }}>
        <Link href="#top" color="inherit" underline="none">
          <Typography variant="subtitle1" component="span" sx={{ fontWeight: 700 }}>
            {config.fullName}
          </Typography>
        </Link>

        <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 3 }}>
          {sections.map((s) => (
            <Link key={s.id} href={`#${s.id}`} color="text.secondary" underline="hover" variant="body2">
              {s.label}
            </Link>
          ))}
        </Box>

        <Box sx={{ display: 'flex', gap: 0.5 }}>
          <IconButton href={config.links.linkedIn} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" size="small">
            <LinkedInIcon fontSize="small" />
          </IconButton>
          <IconButton href={config.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" size="small">
            <GitHubIcon fontSize="small" />
          </IconButton>
          <IconButton href={mailto} aria-label="Email" size="small">
            <EmailIcon fontSize="small" />
          </IconButton>
        </Box>
      </Toolbar>
    </Container>
  </AppBar>
);

export default Navbar;
