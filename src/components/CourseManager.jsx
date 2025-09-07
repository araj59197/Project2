import React, { useState } from 'react';
import {
  Box,
  Button,
  TextField,
  Card,
  CardContent,
  Typography,
  Grid,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Chip,
  Stack,
  Rating,
  Paper
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import AddIcon from '@mui/icons-material/Add';
import SchoolIcon from '@mui/icons-material/School';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';

function generateAICourse() {
  const courses = [
    {
      title: '🚀 Introduction to Machine Learning',
      description: 'Learn the fundamentals of ML algorithms and data science',
      duration: '8 weeks',
      difficulty: 'Intermediate',
      rating: 4.8
    },
    {
      title: '🎨 Web Design Masterclass',
      description: 'Master modern web design principles and UI/UX',
      duration: '6 weeks',
      difficulty: 'Beginner',
      rating: 4.6
    },
    {
      title: '📱 Mobile App Development',
      description: 'Build native mobile apps with React Native',
      duration: '10 weeks',
      difficulty: 'Advanced',
      rating: 4.9
    },
    {
      title: '☁️ Cloud Computing Essentials',
      description: 'Understand cloud platforms and deployment strategies',
      duration: '5 weeks',
      difficulty: 'Intermediate',
      rating: 4.7
    },
    {
      title: '🔐 Cybersecurity Fundamentals',
      description: 'Learn to protect systems and data from cyber threats',
      duration: '7 weeks',
      difficulty: 'Intermediate',
      rating: 4.5
    }
  ];
  return courses[Math.floor(Math.random() * courses.length)];
}

const CourseManager = () => {
  const [courses, setCourses] = useState([
    {
      id: 1,
      title: '📚 Welcome to Course Manager',
      description: 'This is a sample course to get you started',
      duration: '1 week',
      difficulty: 'Beginner',
      rating: 5.0
    }
  ]);
  
  const [open, setOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [aiDialogOpen, setAIDialogOpen] = useState(false);
  const [aiCourse, setAICourse] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    duration: '',
    difficulty: 'Beginner',
    rating: 5
  });

  const handleSubmit = () => {
    if (formData.title.trim() && formData.description.trim()) {
      if (editingCourse) {
        setCourses(courses.map(course => 
          course.id === editingCourse.id 
            ? { ...formData, id: editingCourse.id }
            : course
        ));
      } else {
        setCourses([...courses, { ...formData, id: Date.now() }]);
      }
      handleClose();
    }
  };

  const handleClose = () => {
    setOpen(false);
    setEditingCourse(null);
    setFormData({
      title: '',
      description: '',
      duration: '',
      difficulty: 'Beginner',
      rating: 5
    });
  };

  const handleEdit = (course) => {
    setEditingCourse(course);
    setFormData(course);
    setOpen(true);
  };

  const handleDelete = (id) => {
    setCourses(courses.filter(course => course.id !== id));
  };

  const handleAIGenerate = () => {
    setAICourse(generateAICourse());
    setAIDialogOpen(true);
  };

  const handleAIAccept = () => {
    setCourses([...courses, { ...aiCourse, id: Date.now() }]);
    setAIDialogOpen(false);
    setAICourse(null);
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Beginner': return 'success';
      case 'Intermediate': return 'warning';
      case 'Advanced': return 'error';
      default: return 'primary';
    }
  };

  return (
    <>
      <Box sx={{ 
        p: { xs: 1, sm: 2, md: 3 },
        minHeight: '70vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
      }}>
      <Box sx={{ width: '100%', maxWidth: 1200 }}>
        <Paper elevation={2} sx={{ p: { xs: 2, sm: 3 }, mb: 3, borderRadius: 2 }}>
          <Stack 
            direction={{ xs: 'column', md: 'row' }} 
            justifyContent="space-between" 
            alignItems={{ xs: 'flex-start', md: 'center' }}
            spacing={{ xs: 2, md: 0 }}
          >
            <Box>
              <Typography 
                variant="h4" 
                sx={{ 
                  fontWeight: 700, 
                  mb: 1,
                  fontSize: { xs: '1.5rem', sm: '2rem', md: '2.125rem' }
                }}
              >
                🎓 Course Management System
              </Typography>
              <Typography 
                variant="subtitle1" 
                color="text.secondary"
                sx={{ fontSize: { xs: '0.9rem', sm: '1rem' } }}
              >
                Manage your courses with full CRUD operations
              </Typography>
            </Box>
            <Stack 
              direction={{ xs: 'column', sm: 'row' }} 
              spacing={2}
              sx={{ width: { xs: '100%', md: 'auto' } }}
            >
              <Button
                variant="outlined"
                startIcon={<AutoAwesomeIcon />}
                onClick={handleAIGenerate}
                color="secondary"
                size={window.innerWidth < 600 ? "small" : "medium"}
                fullWidth={window.innerWidth < 600}
              >
                AI Suggest
              </Button>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={() => setOpen(true)}
                size={window.innerWidth < 600 ? "small" : "large"}
                fullWidth={window.innerWidth < 600}
              >
                Add Course
              </Button>
            </Stack>
          </Stack>
        </Paper>

        <Grid container spacing={{ xs: 2, sm: 3 }}>
          {courses.map((course) => (
            <Grid item xs={12} sm={6} lg={4} key={course.id}>
              <Card 
                elevation={3} 
                sx={{ 
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  borderRadius: 2,
                  transition: 'transform 0.2s, elevation 0.2s',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    elevation: 6
                  }
                }}
              >
                <CardContent sx={{ flexGrow: 1, p: { xs: 2, sm: 3 } }}>
                  <Stack spacing={2}>
                    <Typography 
                      variant="h6" 
                      sx={{ 
                        fontWeight: 600,
                        fontSize: { xs: '1rem', sm: '1.25rem' }
                      }}
                    >
                      {course.title}
                    </Typography>
                    
                    <Typography 
                      variant="body2" 
                      color="text.secondary" 
                      sx={{ 
                        flexGrow: 1,
                        fontSize: { xs: '0.8rem', sm: '0.875rem' },
                        lineHeight: 1.4
                      }}
                    >
                      {course.description}
                    </Typography>
                    
                    <Stack direction="row" spacing={1} flexWrap="wrap" gap={1}>
                      <Chip 
                        label={course.difficulty} 
                        color={getDifficultyColor(course.difficulty)}
                        size="small"
                      />
                      <Chip 
                        label={course.duration} 
                        variant="outlined"
                        size="small"
                      />
                    </Stack>
                    
                    <Stack direction="row" alignItems="center" justifyContent="space-between">
                      <Box>
                        <Rating value={course.rating} readOnly size="small" />
                        <Typography variant="caption" color="text.secondary" sx={{ ml: 1 }}>
                          {course.rating}
                        </Typography>
                      </Box>
                      
                      <Stack direction="row">
                        <IconButton 
                          size="small" 
                          onClick={() => handleEdit(course)}
                          color="primary"
                        >
                          <EditIcon />
                        </IconButton>
                        <IconButton 
                          size="small" 
                          onClick={() => handleDelete(course.id)}
                          color="error"
                        >
                          <DeleteIcon />
                        </IconButton>
                      </Stack>
                    </Stack>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>

      {/* Add/Edit Course Dialog */}
      <Dialog 
        open={open} 
        onClose={handleClose} 
        maxWidth="sm" 
        fullWidth
        fullScreen={window.innerWidth < 600}
        PaperProps={{
          sx: { 
            borderRadius: window.innerWidth < 600 ? 0 : 2,
            m: { xs: 0, sm: 2 }
          }
        }}
      >
        <DialogTitle>
          <Stack direction="row" alignItems="center" spacing={1}>
            <SchoolIcon color="primary" />
            <Typography 
              variant="h6"
              sx={{ fontSize: { xs: '1.1rem', sm: '1.25rem' } }}
            >
              {editingCourse ? 'Edit Course' : 'Add New Course'}
            </Typography>
          </Stack>
        </DialogTitle>
        <DialogContent sx={{ px: { xs: 2, sm: 3 } }}>
          <Stack spacing={{ xs: 2, sm: 3 }} sx={{ mt: 1 }}>
            <TextField
              label="Course Title"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              fullWidth
              required
              size={window.innerWidth < 600 ? "small" : "medium"}
            />
            <TextField
              label="Description"
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              fullWidth
              multiline
              rows={3}
              required
              size={window.innerWidth < 600 ? "small" : "medium"}
            />
            <TextField
              label="Duration"
              value={formData.duration}
              onChange={(e) => setFormData({...formData, duration: e.target.value})}
              fullWidth
              placeholder="e.g., 6 weeks"
              size={window.innerWidth < 600 ? "small" : "medium"}
            />
            <TextField
              select
              label="Difficulty"
              value={formData.difficulty}
              onChange={(e) => setFormData({...formData, difficulty: e.target.value})}
              fullWidth
              SelectProps={{ native: true }}
              size={window.innerWidth < 600 ? "small" : "medium"}
            >
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </TextField>
            <Box>
              <Typography component="legend" sx={{ mb: 1 }}>Rating</Typography>
              <Rating
                value={formData.rating}
                onChange={(event, newValue) => {
                  setFormData({...formData, rating: newValue});
                }}
                size={window.innerWidth < 600 ? "small" : "medium"}
              />
            </Box>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: { xs: 2, sm: 3 } }}>
          <Button 
            onClick={handleClose}
            size={window.innerWidth < 600 ? "small" : "medium"}
          >
            Cancel
          </Button>
          <Button 
            variant="contained" 
            onClick={handleSubmit}
            size={window.innerWidth < 600 ? "small" : "medium"}
          >
            {editingCourse ? 'Update' : 'Add'} Course
          </Button>
        </DialogActions>
      </Dialog>

      {/* AI Course Dialog */}
      <Dialog 
        open={aiDialogOpen} 
        onClose={() => setAIDialogOpen(false)} 
        maxWidth="sm" 
        fullWidth
        fullScreen={window.innerWidth < 600}
        PaperProps={{
          sx: { 
            borderRadius: window.innerWidth < 600 ? 0 : 2,
            m: { xs: 0, sm: 2 }
          }
        }}
      >
        <DialogTitle>
          <Stack direction="row" alignItems="center" spacing={1}>
            <AutoAwesomeIcon color="secondary" />
            <Typography 
              variant="h6"
              sx={{ fontSize: { xs: '1.1rem', sm: '1.25rem' } }}
            >
              AI Suggested Course
            </Typography>
          </Stack>
        </DialogTitle>
        <DialogContent sx={{ px: { xs: 2, sm: 3 } }}>
          {aiCourse && (
            <Box sx={{ p: { xs: 1.5, sm: 2 }, bgcolor: 'grey.50', borderRadius: 2 }}>
              <Typography 
                variant="h6" 
                sx={{ 
                  mb: 1,
                  fontSize: { xs: '1rem', sm: '1.25rem' }
                }}
              >
                {aiCourse.title}
              </Typography>
              <Typography 
                variant="body2" 
                color="text.secondary" 
                sx={{ 
                  mb: 2,
                  fontSize: { xs: '0.8rem', sm: '0.875rem' }
                }}
              >
                {aiCourse.description}
              </Typography>
              <Stack direction="row" spacing={1} mb={1}>
                <Chip label={aiCourse.difficulty} color={getDifficultyColor(aiCourse.difficulty)} size="small" />
                <Chip label={aiCourse.duration} variant="outlined" size="small" />
              </Stack>
              <Stack direction="row" alignItems="center">
                <Rating value={aiCourse.rating} readOnly size="small" />
                <Typography variant="caption" sx={{ ml: 1 }}>{aiCourse.rating}</Typography>
              </Stack>
            </Box>
          )}
        </DialogContent>
        <DialogActions sx={{ p: { xs: 2, sm: 3 } }}>
          <Button 
            onClick={() => setAIDialogOpen(false)}
            size={window.innerWidth < 600 ? "small" : "medium"}
          >
            Cancel
          </Button>
          <Button 
            variant="contained" 
            onClick={handleAIAccept}
            size={window.innerWidth < 600 ? "small" : "medium"}
          >
            Add This Course
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default CourseManager;
