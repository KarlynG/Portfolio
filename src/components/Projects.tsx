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
import ProjectPreviewCard from './ProjectPreviewCard';
import ProjectDialog from './ProjectDialog';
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
  const [selected, setSelected] = useState<Project | null>(null);
  const [open, setOpen] = useState(false);

  const openProject = (project: Project) => {
    setSelected(project);
    setOpen(true);
  };

  return (
    <Section id="projects" kicker="Projects" title="Things I've built" alt wide>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 4, alignItems: 'stretch' }}>
        {config.projects.map((project) =>
          project.preview ? (
            <ProjectPreviewCard key={project.title} project={project} onOpen={() => openProject(project)} />
          ) : (
            <Card key={project.title} variant="outlined" sx={{ display: 'flex', flexDirection: 'column', bgcolor: 'background.default' }}>
              <ProjectImage project={project} />
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography variant="h6" component="h3" sx={{ fontWeight: 700, mb: 1 }}>
                  {project.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  {project.description}
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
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
          ),
        )}
      </Box>
      <ProjectDialog project={selected} open={open} onClose={() => setOpen(false)} />
    </Section>
  );
};

export default Projects;
