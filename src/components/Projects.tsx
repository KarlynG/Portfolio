import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import CardActions from '@mui/material/CardActions';
import Chip from '@mui/material/Chip';
import Button from '@mui/material/Button';
import GitHubIcon from '@mui/icons-material/GitHub';
import LaunchIcon from '@mui/icons-material/Launch';
import Section from './Section';
import { config, type Project } from '../config';

const ProjectImage: React.FC<{ project: Project }> = ({ project }) => {
  const [failed, setFailed] = useState(false);

  if (!project.image || failed) {
    return (
      <Box
        sx={{
          height: 220,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          bgcolor: 'grey.900',
        }}
      >
        <Typography variant="h5" color="text.secondary" sx={{ fontWeight: 700 }}>
          {project.title}
        </Typography>
      </Box>
    );
  }

  return (
    <CardMedia
      component="img"
      image={project.image}
      alt={`Screenshot of ${project.title}`}
      onError={() => setFailed(true)}
      sx={{ height: 220, objectFit: 'cover', objectPosition: 'top' }}
    />
  );
};

const Projects: React.FC = () => {
  const single = config.projects.length === 1;

  return (
    <Section id="projects" kicker="Projects" title="Things I've built" alt>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: single ? '1fr' : '1fr 1fr' }, gap: 4 }}>
        {config.projects.map((project) => (
          <Card key={project.title} variant="outlined" sx={{ display: 'flex', flexDirection: 'column', bgcolor: 'background.default' }}>
            <ProjectImage project={project} />
            <CardContent sx={{ flexGrow: 1 }}>
              <Typography variant="h6" component="h3" sx={{ fontWeight: 700, mb: 1 }}>
                {project.title}
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
                {project.description}
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {project.tags.map((tag) => (
                  <Chip key={tag} label={tag} size="small" variant="outlined" />
                ))}
              </Box>
            </CardContent>
            {(project.demoLink || project.sourceLink) && (
              <CardActions sx={{ px: 2, pb: 2 }}>
                {project.demoLink && (
                  <Button size="small" startIcon={<LaunchIcon />} href={project.demoLink} target="_blank" rel="noopener noreferrer">
                    Live demo
                  </Button>
                )}
                {project.sourceLink && (
                  <Button size="small" startIcon={<GitHubIcon />} href={project.sourceLink} target="_blank" rel="noopener noreferrer">
                    Source code
                  </Button>
                )}
              </CardActions>
            )}
          </Card>
        ))}
      </Box>
    </Section>
  );
};

export default Projects;
