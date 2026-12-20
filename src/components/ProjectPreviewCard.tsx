import React from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import EditNoteIcon from '@mui/icons-material/EditNote';
import { motion } from 'framer-motion';
import type { Project } from '../config';

interface Props {
  project: Project;
  onOpen: () => void;
}

const MotionBox = motion.create(Box);

const ProjectPreviewCard: React.FC<Props> = ({ project, onOpen }) => {
  if (!project.preview) return null;

  return (
    <motion.div whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 300, damping: 24 }} style={{ height: '100%' }}>
      <Card
        variant="outlined"
        sx={{
          height: '100%',
          bgcolor: 'background.default',
          transition: 'border-color 0.25s ease, box-shadow 0.25s ease',
          '&:hover': { borderColor: 'primary.main', boxShadow: '0 18px 40px -18px rgba(90, 169, 248, 0.45)' },
        }}
      >
        <CardActionArea
          onClick={onOpen}
          aria-label={`Open details for ${project.title}`}
          sx={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}
        >
          <Box
            sx={{
              position: 'relative',
              aspectRatio: '16 / 10',
              overflow: 'hidden',
              background: 'radial-gradient(120% 90% at 20% 0%, rgba(90,169,248,0.22) 0%, rgba(15,18,22,0) 60%), #0b0e12',
            }}
          >
            <MotionBox
              whileHover={{ scale: 1.02 }}
              sx={{
                position: 'absolute',
                left: '6%',
                top: '9%',
                width: '76%',
                borderRadius: 1.5,
                overflow: 'hidden',
                border: '1px solid rgba(255,255,255,0.12)',
                boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
                bgcolor: '#11151a',
              }}
            >
              <Box sx={{ display: 'flex', gap: 0.6, px: 1, py: 0.75, bgcolor: 'rgba(255,255,255,0.04)' }}>
                {[0, 1, 2].map((i) => (
                  <Box key={i} sx={{ width: 7, height: 7, borderRadius: '50%', bgcolor: 'rgba(255,255,255,0.2)' }} />
                ))}
              </Box>
              <Box
                component="img"
                src={project.preview.desktop}
                alt={`${project.title} on a desktop screen`}
                loading="lazy"
                sx={{ display: 'block', width: '100%', aspectRatio: '16 / 10', objectFit: 'cover', objectPosition: 'top' }}
              />
            </MotionBox>
            <Box
              sx={{
                position: 'absolute',
                right: '5%',
                bottom: '-14%',
                width: '24%',
                borderRadius: 3,
                overflow: 'hidden',
                border: '3px solid #2a3038',
                boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
                bgcolor: '#0b0e12',
              }}
            >
              <Box
                component="img"
                src={project.preview.mobile}
                alt={`${project.title} on a phone`}
                loading="lazy"
                sx={{ display: 'block', width: '100%', aspectRatio: '9 / 17.5', objectFit: 'cover', objectPosition: 'top' }}
              />
            </Box>
          </Box>

          <Box sx={{ p: 3, display: 'flex', flexDirection: 'column', gap: 1.5, flexGrow: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
              <Typography variant="h6" component="h3" sx={{ fontWeight: 700 }}>
                {project.title}
              </Typography>
              {project.draft && (
                <Chip
                  icon={<EditNoteIcon />}
                  label="Draft"
                  size="small"
                  color="warning"
                  variant="outlined"
                  sx={{ height: 22, '& .MuiChip-label': { px: 0.75 } }}
                />
              )}
            </Box>
            {project.tagline && (
              <Typography variant="subtitle2" color="primary">
                {project.tagline}
              </Typography>
            )}
            <Typography variant="body2" color="text.secondary">
              {project.description}
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mt: 0.5 }}>
              {project.tags.map((tag) => (
                <Chip key={tag} label={tag} size="small" variant="outlined" />
              ))}
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 'auto', pt: 1, color: 'primary.main' }}>
              <Typography variant="button">Screenshots and details</Typography>
              <ArrowForwardIcon fontSize="small" />
            </Box>
          </Box>
        </CardActionArea>
      </Card>
    </motion.div>
  );
};

export default ProjectPreviewCard;
