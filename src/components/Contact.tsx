import React from 'react';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import EmailIcon from '@mui/icons-material/Email';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import Section from './Section';
import { config, mailto } from '../config';

const Contact: React.FC = () => (
  <Section id="contact" kicker="Contact">
    <Typography variant="h4" component="h2" sx={{ fontWeight: 700, mb: 2 }}>
      {config.contact.title}
    </Typography>
    <Typography variant="body1" color="text.secondary" sx={{ mb: 4, fontSize: '1.05rem' }}>
      {config.contact.text}
    </Typography>
    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
      <Button variant="contained" size="large" startIcon={<EmailIcon />} href={mailto}>
        {config.links.email}
      </Button>
      <Button
        variant="outlined"
        size="large"
        startIcon={<LinkedInIcon />}
        href={config.links.linkedIn}
        target="_blank"
        rel="noopener noreferrer"
      >
        LinkedIn
      </Button>
    </Stack>
  </Section>
);

export default Contact;
