import React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface SectionProps {
  id: string;
  title?: string;
  kicker?: string;
  alt?: boolean;
  wide?: boolean;
  children: React.ReactNode;
}

const Section: React.FC<SectionProps> = ({ id, title, kicker, alt, wide, children }) => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <Box
      id={id}
      component="section"
      ref={ref}
      sx={{
        py: { xs: 8, md: 11 },
        bgcolor: alt ? 'background.paper' : 'background.default',
        scrollMarginTop: '64px',
      }}
    >
      <Container maxWidth={wide ? 'lg' : 'md'}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          {kicker && (
            <Typography variant="overline" color="primary" sx={{ letterSpacing: '0.12em' }}>
              {kicker}
            </Typography>
          )}
          {title && (
            <Typography variant="h4" component="h2" sx={{ fontWeight: 700, mb: 5 }}>
              {title}
            </Typography>
          )}
          {children}
        </motion.div>
      </Container>
    </Box>
  );
};

export default Section;
