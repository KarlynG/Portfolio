import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Section from './Section';
import { config } from '../config';

const Skills: React.FC = () => (
  <Section id="skills" kicker="Skills" title="What I work with" alt>
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 4 }}>
      {config.skills.map((group) => (
        <Box key={group.label}>
          <Typography variant="subtitle2" component="h3" sx={{ fontWeight: 700, mb: 1.5 }}>
            {group.label}
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            {group.items.map((item) => (
              <Chip key={item} label={item} size="small" />
            ))}
          </Box>
        </Box>
      ))}
    </Box>
  </Section>
);

export default Skills;
