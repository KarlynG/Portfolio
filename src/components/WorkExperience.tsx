import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Section from './Section';
import { config } from '../config';

const WorkExperience: React.FC = () => (
  <Section id="experience" kicker="Experience" title="Where I've worked">
    <Stack spacing={6}>
      {config.workExperience.map((job) => (
        <Box
          key={job.company}
          sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '170px 1fr' }, gap: { xs: 1, sm: 4 } }}
        >
          <Typography variant="body2" color="text.secondary" sx={{ pt: 0.5 }}>
            {job.date}
          </Typography>
          <Box>
            <Typography variant="h6" component="h3" sx={{ fontWeight: 700, lineHeight: 1.3 }}>
              {job.position}
            </Typography>
            <Typography variant="subtitle1" color="primary" sx={{ mb: 2 }}>
              {job.company}
            </Typography>
            <Box component="ul" sx={{ pl: 2.5, m: 0, mb: 2 }}>
              {job.description.map((item) => (
                <Typography component="li" variant="body1" color="text.secondary" key={item} sx={{ mb: 1 }}>
                  {item}
                </Typography>
              ))}
            </Box>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {job.tech.map((t) => (
                <Chip key={t} label={t} size="small" variant="outlined" />
              ))}
            </Box>
          </Box>
        </Box>
      ))}
    </Stack>
  </Section>
);

export default WorkExperience;
