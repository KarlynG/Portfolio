import React, { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import ButtonBase from '@mui/material/ButtonBase';
import Chip from '@mui/material/Chip';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import CloseIcon from '@mui/icons-material/Close';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import LaunchIcon from '@mui/icons-material/Launch';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import { AnimatePresence, motion } from 'framer-motion';
import type { Project } from '../config';

interface Props {
  project: Project | null;
  open: boolean;
  onClose: () => void;
}

const ProjectDialog: React.FC<Props> = ({ project, open, onClose }) => {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('sm'));
  const [index, setIndex] = useState(0);

  useEffect(() => {
    setIndex(0);
  }, [project]);

  const shots = project?.gallery ?? [];
  const shot = shots[index];
  const step = (delta: number) => setIndex((i) => (i + delta + shots.length) % shots.length);

  return (
    <Dialog
      open={open && Boolean(project)}
      onClose={onClose}
      fullScreen={fullScreen}
      maxWidth="lg"
      fullWidth
      aria-labelledby="project-dialog-title"
      onKeyDown={(e) => {
        if (shots.length < 2) return;
        if (e.key === 'ArrowRight') step(1);
        if (e.key === 'ArrowLeft') step(-1);
      }}
      slotProps={{ paper: { sx: { bgcolor: 'background.paper', backgroundImage: 'none' } } }}
    >
      {project && (
        <>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, px: { xs: 2, sm: 3 }, pt: 2, pb: 1 }}>
            <Box sx={{ flexGrow: 1, minWidth: 0 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
                <Typography id="project-dialog-title" variant="h5" component="h2" sx={{ fontWeight: 700 }}>
                  {project.title}
                </Typography>
                {project.draft && <Chip label="Draft" size="small" color="warning" variant="outlined" />}
              </Box>
              {project.tagline && (
                <Typography variant="body2" color="text.secondary">
                  {project.tagline}
                </Typography>
              )}
            </Box>
            <IconButton onClick={onClose} aria-label="Close">
              <CloseIcon />
            </IconButton>
          </Box>

          <DialogContent sx={{ px: { xs: 2, sm: 3 }, pb: 4 }}>
            {project.draft && (
              <Box
                sx={{
                  display: 'flex',
                  gap: 1,
                  alignItems: 'flex-start',
                  p: 1.5,
                  mb: 2,
                  borderRadius: 2,
                  border: 1,
                  borderColor: 'warning.dark',
                  bgcolor: 'rgba(255, 167, 38, 0.06)',
                }}
              >
                <InfoOutlinedIcon fontSize="small" color="warning" sx={{ mt: '2px' }} />
                <Typography variant="body2" color="text.secondary">
                  These screenshots are from an early version. The design is being reworked, so they'll change soon.
                </Typography>
              </Box>
            )}

            {shot && (
              <Box>
                <Box
                  sx={{
                    position: 'relative',
                    height: { xs: 360, sm: 440, md: 520 },
                    borderRadius: 2,
                    overflow: 'hidden',
                    bgcolor: '#0b0e12',
                    border: 1,
                    borderColor: 'divider',
                  }}
                >
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={shot.src}
                      src={shot.src}
                      alt={shot.caption}
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.25 }}
                      style={{
                        position: 'absolute',
                        inset: 0,
                        margin: 'auto',
                        maxWidth: shot.device === 'mobile' ? '60%' : '100%',
                        maxHeight: '100%',
                        objectFit: 'contain',
                        borderRadius: shot.device === 'mobile' ? 20 : 0,
                      }}
                    />
                  </AnimatePresence>
                  {shots.length > 1 && (
                    <>
                      <IconButton
                        onClick={() => step(-1)}
                        aria-label="Previous screenshot"
                        sx={{ position: 'absolute', left: 8, top: '50%', transform: 'translateY(-50%)', bgcolor: 'rgba(0,0,0,0.5)', '&:hover': { bgcolor: 'rgba(0,0,0,0.7)' } }}
                      >
                        <ChevronLeftIcon />
                      </IconButton>
                      <IconButton
                        onClick={() => step(1)}
                        aria-label="Next screenshot"
                        sx={{ position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)', bgcolor: 'rgba(0,0,0,0.5)', '&:hover': { bgcolor: 'rgba(0,0,0,0.7)' } }}
                      >
                        <ChevronRightIcon />
                      </IconButton>
                    </>
                  )}
                </Box>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1, textAlign: 'center' }}>
                  {shot.caption}
                </Typography>

                <Box sx={{ display: 'flex', gap: 1, mt: 1.5, overflowX: 'auto', pb: 1, justifyContent: { md: 'center' } }}>
                  {shots.map((s, i) => (
                    <ButtonBase
                      key={s.src + i}
                      onClick={() => setIndex(i)}
                      aria-label={`Show screenshot: ${s.caption}`}
                      sx={{
                        flex: '0 0 auto',
                        width: s.device === 'mobile' ? 40 : 96,
                        height: 62,
                        borderRadius: 1,
                        overflow: 'hidden',
                        border: 2,
                        borderColor: i === index ? 'primary.main' : 'transparent',
                        opacity: i === index ? 1 : 0.6,
                        transition: 'opacity 0.2s, border-color 0.2s',
                        '&:hover': { opacity: 1 },
                      }}
                    >
                      <Box component="img" src={s.src} alt="" sx={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} />
                    </ButtonBase>
                  ))}
                </Box>
              </Box>
            )}

            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '3fr 2fr' }, gap: { xs: 3, md: 5 }, mt: 3 }}>
              <Box>
                <Typography variant="body1" sx={{ mb: 3, lineHeight: 1.7 }}>
                  {project.description}
                </Typography>

                {project.highlights && (
                  <>
                    <Typography variant="overline" color="primary" sx={{ letterSpacing: '0.12em' }}>
                      What it does
                    </Typography>
                    <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, mb: 3 }}>
                      {project.highlights.map((h) => (
                        <Box component="li" key={h} sx={{ display: 'flex', gap: 1.25, mb: 1.25 }}>
                          <CheckCircleOutlineIcon fontSize="small" color="primary" sx={{ mt: '2px' }} />
                          <Typography variant="body2" color="text.secondary">
                            {h}
                          </Typography>
                        </Box>
                      ))}
                    </Box>
                  </>
                )}

                {project.architecture && (
                  <>
                    <Typography variant="overline" color="primary" sx={{ letterSpacing: '0.12em' }}>
                      How it's built
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                      {project.architecture}
                    </Typography>
                  </>
                )}
              </Box>

              <Box>
                {project.specs?.map((group) => (
                  <Box key={group.label} sx={{ mb: 2.5 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                      {group.label}
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
                      {group.items.map((item) => (
                        <Chip key={item} label={item} size="small" />
                      ))}
                    </Box>
                  </Box>
                ))}

                {project.liveLinks && project.liveLinks.length > 0 && (
                  <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mt: 1 }}>
                    {project.liveLinks.map((link) => (
                      <Button
                        key={link.href}
                        variant="outlined"
                        size="small"
                        startIcon={<LaunchIcon />}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {link.label}
                      </Button>
                    ))}
                  </Box>
                )}
                {project.codeNote && (
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1.5 }}>
                    {project.codeNote}
                  </Typography>
                )}
              </Box>
            </Box>
          </DialogContent>
        </>
      )}
    </Dialog>
  );
};

export default ProjectDialog;
