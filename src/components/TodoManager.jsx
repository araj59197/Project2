import React, { useState } from 'react';
import { 
  Box, 
  Button, 
  TextField, 
  List, 
  ListItem, 
  ListItemText, 
  IconButton, 
  Typography, 
  Paper, 
  Stack, 
  Dialog, 
  DialogTitle, 
  DialogContent, 
  DialogActions,
  Chip,
  Divider,
  Container,
  ThemeProvider,
  createTheme,
  CssBaseline,
  Card,
  CardContent,
  Fade,
  Tooltip
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import AddTaskIcon from '@mui/icons-material/AddTask';
import AutoFixHighIcon from '@mui/icons-material/AutoFixHigh';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import TaskAltIcon from '@mui/icons-material/TaskAlt';

function generateAITask() {
  // Placeholder for AI-powered task generation
  const tasks = [
    '🏃‍♂️ Go for a 30-minute morning jog',
    '📚 Read 20 pages of a personal development book',
    '🧹 Declutter and organize your workspace',
    '📝 Plan and schedule your upcoming week',
    '🍳 Try cooking a new healthy recipe',
    '🧘‍♀️ Practice 10 minutes of meditation',
    '📞 Call a friend or family member',
    '💡 Learn something new for 30 minutes',
    '🌱 Water your plants or start a small garden',
    '💪 Do a 15-minute workout routine'
  ];
  return tasks[Math.floor(Math.random() * tasks.length)];
}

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
    text: {
      primary: '#1e293b',
      secondary: '#64748b',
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
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: '8px',
          },
        },
      },
    },
  },
});

const TodoManager = () => {
  const [tasks, setTasks] = useState([
    { id: 1, text: '🎯 Welcome to your Todo Manager!', completed: false },
    { id: 2, text: '✨ Try the AI task generator', completed: false }
  ]);
  const [input, setInput] = useState('');
  const [editIdx, setEditIdx] = useState(null);
  const [editValue, setEditValue] = useState('');
  const [aiDialogOpen, setAIDialogOpen] = useState(false);
  const [aiTask, setAITask] = useState('');

  const handleAdd = () => {
    if (input.trim()) {
      const newTask = {
        id: Date.now(),
        text: input.trim(),
        completed: false
      };
      setTasks([...tasks, newTask]);
      setInput('');
    }
  };

  const handleDelete = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const handleEdit = (idx) => {
    setEditIdx(idx);
    setEditValue(tasks[idx].text);
  };

  const handleEditSave = () => {
    if (editValue.trim()) {
      setTasks(tasks.map((task, i) => (i === editIdx ? { ...task, text: editValue.trim() } : task)));
      setEditIdx(null);
      setEditValue('');
    }
  };

  const handleToggleComplete = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const handleAIGenerate = () => {
    setAITask(generateAITask());
    setAIDialogOpen(true);
  };

  const handleAIAccept = () => {
    const newTask = {
      id: Date.now(),
      text: aiTask,
      completed: false
    };
    setTasks([...tasks, newTask]);
    setAIDialogOpen(false);
    setAITask('');
  };

  const completedCount = tasks.filter(task => task.completed).length;
  const totalCount = tasks.length;

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box 
        sx={{ 
          minHeight: { xs: 'calc(100vh - 120px)', md: '80vh' },
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          py: { xs: 2, sm: 3, md: 4 },
          px: { xs: 1, sm: 2 },
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <Container maxWidth="md" sx={{ display: 'flex', justifyContent: 'center' }}>
        <Box sx={{ width: '100%', maxWidth: 600 }}>
          <Box sx={{ textAlign: 'center', mb: { xs: 2, sm: 3, md: 4 } }}>
            <Typography 
              variant="h3" 
              sx={{ 
                color: 'white', 
                fontWeight: 800, 
                mb: 1,
                textShadow: '0 2px 4px rgba(0,0,0,0.3)',
                fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' }
              }}
            >
              ✨ Todo Manager
            </Typography>
            <Typography 
              variant="h6" 
              sx={{ 
                color: 'rgba(255,255,255,0.9)',
                fontSize: { xs: '0.9rem', sm: '1rem', md: '1.25rem' },
                px: { xs: 1, sm: 0 }
              }}
            >
              Stay organized and productive with AI assistance
            </Typography>
          </Box>

          <Card 
            elevation={10} 
            sx={{ 
              borderRadius: 3,
              overflow: 'hidden',
              backdropFilter: 'blur(10px)',
              background: 'rgba(255,255,255,0.95)',
              mx: { xs: 1, sm: 0 }
            }}
          >
            <CardContent sx={{ p: { xs: 2, sm: 3, md: 4 } }}>
              {/* Progress Section */}
              <Box sx={{ mb: { xs: 2, sm: 3 } }}>
                <Stack 
                  direction={{ xs: 'column', sm: 'row' }} 
                  justifyContent="space-between" 
                  alignItems={{ xs: 'flex-start', sm: 'center' }} 
                  mb={2}
                  spacing={{ xs: 1, sm: 0 }}
                >
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    Your Progress
                  </Typography>
                  <Chip 
                    icon={<TaskAltIcon />}
                    label={`${completedCount}/${totalCount} completed`}
                    color={completedCount === totalCount && totalCount > 0 ? "success" : "primary"}
                    variant="outlined"
                    size={window.innerWidth < 600 ? "small" : "medium"}
                  />
                </Stack>
                <Box 
                  sx={{ 
                    width: '100%', 
                    height: 8, 
                    bgcolor: 'grey.200', 
                    borderRadius: 4,
                    overflow: 'hidden'
                  }}
                >
                  <Box 
                    sx={{ 
                      width: totalCount > 0 ? `${(completedCount / totalCount) * 100}%` : '0%',
                      height: '100%',
                      bgcolor: 'primary.main',
                      transition: 'width 0.3s ease',
                      borderRadius: 4
                    }} 
                  />
                </Box>
              </Box>

              <Divider sx={{ mb: { xs: 2, sm: 3 } }} />

              {/* Add Task Section */}
              <Stack 
                direction={{ xs: 'column', sm: 'row' }} 
                spacing={{ xs: 2, sm: 1 }} 
                mb={{ xs: 2, sm: 3 }}
              >
                <TextField
                  label="What needs to be done?"
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  fullWidth
                  onKeyDown={e => e.key === 'Enter' && handleAdd()}
                  variant="outlined"
                  size={window.innerWidth < 600 ? "small" : "medium"}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      bgcolor: 'grey.50'
                    }
                  }}
                />
                <Stack direction="row" spacing={1} sx={{ minWidth: { sm: 'auto' } }}>
                  <Button 
                    variant="contained" 
                    onClick={handleAdd} 
                    startIcon={<AddTaskIcon />}
                    size={window.innerWidth < 600 ? "small" : "large"}
                    sx={{ 
                      minWidth: { xs: 80, sm: 120 },
                      background: 'linear-gradient(45deg, #6366f1 30%, #8b5cf6 90%)',
                      '&:hover': {
                        background: 'linear-gradient(45deg, #4f46e5 30%, #7c3aed 90%)',
                      }
                    }}
                  >
                    Add
                  </Button>
                  <Tooltip title="Generate AI Task">
                    <IconButton 
                      color="secondary" 
                      onClick={handleAIGenerate}
                      size={window.innerWidth < 600 ? "small" : "large"}
                      sx={{ 
                        bgcolor: 'secondary.light',
                        color: 'white',
                        '&:hover': {
                          bgcolor: 'secondary.main'
                        }
                      }}
                    >
                      <AutoFixHighIcon />
                    </IconButton>
                  </Tooltip>
                </Stack>
              </Stack>

              {/* Tasks List */}
              {tasks.length > 0 ? (
                <List sx={{ bgcolor: 'transparent' }}>
                  {tasks.map((task, idx) => (
                    <Fade in={true} key={task.id}>
                      <Card 
                        elevation={1} 
                        sx={{ 
                          mb: 2, 
                          borderRadius: 2,
                          border: '1px solid',
                          borderColor: task.completed ? 'success.light' : 'grey.200',
                          bgcolor: task.completed ? 'success.50' : 'white',
                          transition: 'all 0.2s ease'
                        }}
                      >
                        <ListItem
                          sx={{ 
                            py: { xs: 1.5, sm: 2 },
                            px: { xs: 1, sm: 2 },
                            '&:hover': {
                              bgcolor: task.completed ? 'success.100' : 'grey.50'
                            }
                          }}
                        >
                          <IconButton 
                            onClick={() => handleToggleComplete(task.id)}
                            sx={{ mr: { xs: 1, sm: 2 } }}
                            size={window.innerWidth < 600 ? "small" : "medium"}
                          >
                            <CheckCircleOutlineIcon 
                              color={task.completed ? "success" : "disabled"}
                            />
                          </IconButton>
                          
                          {editIdx === idx ? (
                            <Stack 
                              direction={{ xs: 'column', sm: 'row' }} 
                              spacing={1} 
                              alignItems={{ xs: 'stretch', sm: 'center' }} 
                              width="100%"
                            >
                              <TextField
                                value={editValue}
                                onChange={e => setEditValue(e.target.value)}
                                onKeyDown={e => e.key === 'Enter' && handleEditSave()}
                                size="small"
                                fullWidth
                                variant="outlined"
                              />
                              <Button 
                                onClick={handleEditSave} 
                                variant="contained" 
                                size="small"
                                color="success"
                                sx={{ minWidth: { xs: 'auto', sm: 80 } }}
                              >
                                Save
                              </Button>
                            </Stack>
                          ) : (
                            <ListItemText 
                              primary={
                                <Typography 
                                  sx={{ 
                                    textDecoration: task.completed ? 'line-through' : 'none',
                                    color: task.completed ? 'text.secondary' : 'text.primary',
                                    fontWeight: 500,
                                    fontSize: { xs: '0.9rem', sm: '1rem' },
                                    wordBreak: 'break-word'
                                  }}
                                >
                                  {task.text}
                                </Typography>
                              }
                            />
                          )}
                          
                          <Stack direction="row" spacing={0.5}>
                            <IconButton 
                              onClick={() => handleEdit(idx)}
                              size="small"
                              sx={{ 
                                color: 'primary.main',
                                '&:hover': { bgcolor: 'primary.50' }
                              }}
                            >
                              <EditIcon />
                            </IconButton>
                            <IconButton 
                              onClick={() => handleDelete(task.id)}
                              size="small"
                              sx={{ 
                                color: 'error.main',
                                '&:hover': { bgcolor: 'error.50' }
                              }}
                            >
                              <DeleteIcon />
                            </IconButton>
                          </Stack>
                        </ListItem>
                      </Card>
                    </Fade>
                  ))}
                </List>
              ) : (
                <Box sx={{ textAlign: 'center', py: { xs: 3, sm: 4 } }}>
                  <Typography 
                    variant="h6" 
                    color="text.secondary" 
                    mb={2}
                    sx={{ fontSize: { xs: '1.1rem', sm: '1.25rem' } }}
                  >
                    🎉 All caught up!
                  </Typography>
                  <Typography 
                    color="text.secondary"
                    sx={{ 
                      fontSize: { xs: '0.9rem', sm: '1rem' },
                      px: { xs: 2, sm: 0 }
                    }}
                  >
                    Add a new task or try the AI generator to get started
                  </Typography>
                </Box>
              )}
            </CardContent>
          </Card>
        </Box>
        </Container>

        {/* AI Dialog */}
        <Dialog 
          open={aiDialogOpen} 
          onClose={() => setAIDialogOpen(false)}
          fullScreen={window.innerWidth < 600}
          PaperProps={{
            sx: { 
              borderRadius: window.innerWidth < 600 ? 0 : 3, 
              minWidth: { xs: 'auto', sm: 400 },
              m: { xs: 0, sm: 2 }
            }
          }}
        >
          <DialogTitle sx={{ pb: 1 }}>
            <Stack direction="row" alignItems="center" spacing={1}>
              <AutoFixHighIcon color="secondary" />
              <Typography 
                variant="h6" 
                sx={{ 
                  fontWeight: 600,
                  fontSize: { xs: '1.1rem', sm: '1.25rem' }
                }}
              >
                AI Generated Task
              </Typography>
            </Stack>
          </DialogTitle>
          <DialogContent sx={{ px: { xs: 2, sm: 3 } }}>
            <Box 
              sx={{ 
                bgcolor: 'grey.50', 
                p: { xs: 1.5, sm: 2 }, 
                borderRadius: 2, 
                border: '1px solid',
                borderColor: 'grey.200'
              }}
            >
              <Typography 
                variant="body1" 
                sx={{ 
                  fontWeight: 500,
                  fontSize: { xs: '0.9rem', sm: '1rem' },
                  lineHeight: 1.5
                }}
              >
                {aiTask}
              </Typography>
            </Box>
          </DialogContent>
          <DialogActions sx={{ p: { xs: 2, sm: 3 }, pt: 1 }}>
            <Button 
              onClick={() => setAIDialogOpen(false)} 
              color="inherit"
              size={window.innerWidth < 600 ? "small" : "medium"}
            >
              Cancel
            </Button>
            <Button 
              onClick={handleAIAccept} 
              variant="contained"
              startIcon={<AddTaskIcon />}
              size={window.innerWidth < 600 ? "small" : "medium"}
              sx={{
                background: 'linear-gradient(45deg, #6366f1 30%, #8b5cf6 90%)',
              }}
            >
              Add This Task
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </ThemeProvider>
  );
};

export default TodoManager;
