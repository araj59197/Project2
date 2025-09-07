import React, { useState } from 'react';
import { 
  ThemeProvider, 
  createTheme, 
  CssBaseline, 
  AppBar, 
  Toolbar, 
  Typography, 
  Button, 
  Box, 
  Container,
  Stack,
  Paper,
  Chip
} from '@mui/material';
import TodoManager from './components/TodoManager';
import CourseManager from './components/CourseManager';
import FeedbackManager from './components/FeedbackManager';
import ChecklistIcon from '@mui/icons-material/Checklist';
import SchoolIcon from '@mui/icons-material/School';
import FeedbackIcon from '@mui/icons-material/Feedback';

// Create a modern theme
const theme = createTheme({
  palette: {
    primary: {
      main: '#6366f1',
      light: '#818cf8',
      dark: '#4f46e5',
    },
    secondary: {
      main: '#f59e0b',
      light: '#fbbf24',
      dark: '#d97706',
    },
    background: {
      default: '#f8fafc',
      paper: '#ffffff',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h4: {
      fontWeight: 700,
      letterSpacing: '-0.025em',
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
          borderRadius: '8px',
        },
      },
    },
  },
});

function App() {
  const [activeApp, setActiveApp] = useState('todo');

  const apps = [
    {
      id: 'todo',
      name: 'Todo Manager',
      icon: <ChecklistIcon />,
      description: 'Manage tasks with AI assistance',
      component: <TodoManager />
    },
    {
      id: 'courses',
      name: 'Course Manager',
      icon: <SchoolIcon />,
      description: 'CRUD operations for course management',
      component: <CourseManager />
    },
    {
      id: 'feedback',
      name: 'Feedback System',
      icon: <FeedbackIcon />,
      description: 'Collect and analyze student feedback',
      component: <FeedbackManager />
    }
  ];

  const currentApp = apps.find(app => app.id === activeApp);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ 
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'background.default'
      }}>
        <Box sx={{ 
          width: '100%',
          maxWidth: 'lg',
          mx: 'auto',
          display: 'flex',
          flexDirection: 'column',
          minHeight: '100vh'
        }}>
          <AppBar position="static" elevation={0} sx={{ bgcolor: 'white', borderBottom: '1px solid', borderColor: 'divider' }}>
            <Toolbar sx={{ py: 1 }}>
              <Typography variant="h6" sx={{ flexGrow: 1, color: 'primary.main', fontWeight: 700 }}>
                🚀 CRUD Applications Suite
              </Typography>
              <Chip label="3 Apps Available" color="primary" variant="outlined" />
            </Toolbar>
          </AppBar>

          <Container 
            maxWidth="lg" 
            sx={{ 
              py: { xs: 2, sm: 3 },
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              flex: 1,
              minHeight: 'calc(100vh - 140px)'
            }}
          >
            {/* App Navigation */}
            <Paper elevation={2} sx={{ p: { xs: 2, sm: 3 }, mb: 3, borderRadius: 2 }}>
              <Typography 
                variant="h5" 
                sx={{ 
                  mb: 3, 
                  fontWeight: 600,
                  fontSize: { xs: '1.25rem', sm: '1.5rem' },
                  textAlign: { xs: 'center', sm: 'left' }
                }}
              >
                Choose an Application
              </Typography>
              <Stack 
                direction={{ xs: 'column', sm: 'row' }} 
                spacing={2}
                sx={{ alignItems: 'stretch' }}
              >
                {apps.map((app) => (
                  <Button
                    key={app.id}
                    variant={activeApp === app.id ? 'contained' : 'outlined'}
                    startIcon={app.icon}
                    onClick={() => setActiveApp(app.id)}
                    size={window.innerWidth < 600 ? "medium" : "large"}
                    sx={{ 
                      p: { xs: 1.5, sm: 2 },
                      flexDirection: 'column',
                      height: 'auto',
                      minHeight: { xs: 70, sm: 80 },
                      flex: 1,
                      textAlign: 'center'
                    }}
                  >
                    <Typography 
                      variant="button" 
                      sx={{ 
                        fontWeight: 600,
                        fontSize: { xs: '0.8rem', sm: '0.875rem' }
                      }}
                    >
                      {app.name}
                    </Typography>
                    <Typography 
                      variant="caption" 
                      sx={{ 
                        mt: 0.5, 
                        opacity: 0.8,
                        fontSize: { xs: '0.65rem', sm: '0.75rem' },
                        display: { xs: 'none', sm: 'block' }
                      }}
                    >
                      {app.description}
                    </Typography>
                  </Button>
                ))}
              </Stack>
            </Paper>

            {/* Current App */}
            <Box>
              {currentApp?.component}
            </Box>
          </Container>

          {/* Footer */}
          <Box sx={{ mt: 4, py: { xs: 2, sm: 3 }, bgcolor: 'grey.100', textAlign: 'center' }}>
            <Typography 
              variant="body2" 
              color="text.secondary"
              sx={{ 
                fontSize: { xs: '0.75rem', sm: '0.875rem' },
                px: { xs: 1, sm: 0 }
              }}
            >
              🎯 Full CRUD Applications with AI Features • Built with React & Material-UI
            </Typography>
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App;
