import React from 'react';
import Typography from '@mui/material/Typography';
import Section from './Section';
import { config } from '../config';

const AboutMe: React.FC = () => (
  <Section id="about" kicker="About" title="A bit about me">
    {config.about.map((paragraph) => (
      <Typography key={paragraph} variant="body1" color="text.secondary" sx={{ mb: 2.5, fontSize: '1.05rem', lineHeight: 1.75, maxWidth: 680 }}>
        {paragraph}
      </Typography>
    ))}
  </Section>
);

export default AboutMe;
