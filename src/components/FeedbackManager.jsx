import React, { useState } from 'react';
import {
  Box,
  Button,
  TextField,
  Card,
  CardContent,
  Typography,
  Stack,
  Paper,
  Rating,
  Chip,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Divider,
  Avatar
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import FeedbackIcon from '@mui/icons-material/Feedback';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import PersonIcon from '@mui/icons-material/Person';

function generateAIFeedback() {
  const feedbacks = [
    {
      studentName: 'Alex Johnson',
      course: 'React Development',
      rating: 4,
      feedback: 'Great course! The hands-on projects really helped me understand the concepts better.',
      category: 'Course Content'
    },
    {
      studentName: 'Sarah Chen',
      course: 'Data Science Fundamentals',
      rating: 5,
      feedback: 'Excellent instructor and well-structured curriculum. Highly recommend!',
      category: 'Teaching Quality'
    },
    {
      studentName: 'Mike Rodriguez',
      course: 'Web Design Basics',
      rating: 3,
      feedback: 'Good course overall, but could use more interactive elements.',
      category: 'Course Structure'
    },
    {
      studentName: 'Emma Wilson',
      course: 'Python Programming',
      rating: 5,
      feedback: 'Amazing course! The pace was perfect and examples were very clear.',
      category: 'Pace & Clarity'
    },
    {
      studentName: 'David Kim',
      course: 'Machine Learning',
      rating: 4,
      feedback: 'Challenging but rewarding. Would like more real-world applications.',
      category: 'Course Content'
    }
  ];
  return feedbacks[Math.floor(Math.random() * feedbacks.length)];
}

function summarizeFeedback(feedbacks) {
  if (feedbacks.length === 0) return "No feedback to analyze yet.";
  
  const avgRating = (feedbacks.reduce((sum, f) => sum + f.rating, 0) / feedbacks.length).toFixed(1);
  const categories = [...new Set(feedbacks.map(f => f.category))];
  const positiveCount = feedbacks.filter(f => f.rating >= 4).length;
  const positivePct = Math.round((positiveCount / feedbacks.length) * 100);
  
  return `📊 Summary: Average rating is ${avgRating}/5 with ${positivePct}% positive feedback. Main categories: ${categories.join(', ')}. Recent trends show ${feedbacks.length < 3 ? 'growing' : 'consistent'} engagement.`;
}

const FeedbackManager = () => {
  const [feedbacks, setFeedbacks] = useState([
    {
      id: 1,
      studentName: 'Demo Student',
      course: 'Sample Course',
      rating: 4,
      feedback: 'This is a sample feedback to demonstrate the system.',
      category: 'Course Content',
      date: new Date().toLocaleDateString()
    }
  ]);
  
  const [open, setOpen] = useState(false);
  const [aiDialogOpen, setAIDialogOpen] = useState(false);
  const [aiFeedback, setAIFeedback] = useState(null);
  const [formData, setFormData] = useState({
    studentName: '',
    course: '',
    rating: 5,
    feedback: '',
    category: 'Course Content'
  });

  const categories = [
    'Course Content',
    'Teaching Quality', 
    'Course Structure',
    'Pace & Clarity',
    'Resources',
    'Support'
  ];

  const handleSubmit = () => {
    if (formData.studentName.trim() && formData.course.trim() && formData.feedback.trim()) {
      const newFeedback = {
        ...formData,
        id: Date.now(),
        date: new Date().toLocaleDateString()
      };
      setFeedbacks([newFeedback, ...feedbacks]);
      handleClose();
    }
  };

  const handleClose = () => {
    setOpen(false);
    setFormData({
      studentName: '',
      course: '',
      rating: 5,
      feedback: '',
      category: 'Course Content'
    });
  };

  const handleDelete = (id) => {
    setFeedbacks(feedbacks.filter(feedback => feedback.id !== id));
  };

  const handleAIGenerate = () => {
    setAIFeedback(generateAIFeedback());
    setAIDialogOpen(true);
  };

  const handleAIAccept = () => {
    const newFeedback = {
      ...aiFeedback,
      id: Date.now(),
      date: new Date().toLocaleDateString()
    };
    setFeedbacks([newFeedback, ...feedbacks]);
    setAIDialogOpen(false);
    setAIFeedback(null);
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Course Content': 'primary',
      'Teaching Quality': 'success',
      'Course Structure': 'info',
      'Pace & Clarity': 'warning',
      'Resources': 'secondary',
      'Support': 'error'
    };
    return colors[category] || 'default';
  };

  const averageRating = feedbacks.length > 0 
    ? (feedbacks.reduce((sum, f) => sum + f.rating, 0) / feedbacks.length).toFixed(1)
    : 0;

  return (
    <>
      <Box sx={{ 
        p: { xs: 1, sm: 2, md: 3 },
        minHeight: '70vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
      }}>
      <Box sx={{ width: '100%', maxWidth: 1000 }}>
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
                📝 Student Feedback System
              </Typography>
              <Typography 
                variant="subtitle1" 
                color="text.secondary"
                sx={{ fontSize: { xs: '0.9rem', sm: '1rem' } }}
              >
                Collect and analyze student feedback with AI insights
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
                AI Generate
              </Button>
              <Button
                variant="contained"
                startIcon={<FeedbackIcon />}
                onClick={() => setOpen(true)}
                size={window.innerWidth < 600 ? "small" : "large"}
                fullWidth={window.innerWidth < 600}
              >
                Add Feedback
              </Button>
            </Stack>
          </Stack>
        </Paper>

        {/* Statistics */}
        <Paper elevation={1} sx={{ p: { xs: 2, sm: 3 }, mb: 3, borderRadius: 2, bgcolor: 'primary.50' }}>
          <Typography 
            variant="h6" 
            sx={{ 
              mb: 2, 
              fontWeight: 600,
              fontSize: { xs: '1.1rem', sm: '1.25rem' }
            }}
          >
            📊 Feedback Analytics
          </Typography>
          <Stack 
            direction={{ xs: 'column', sm: 'row' }} 
            spacing={{ xs: 2, sm: 4 }} 
            alignItems={{ xs: 'flex-start', sm: 'center' }} 
            mb={2}
          >
            <Box sx={{ textAlign: { xs: 'center', sm: 'left' }, width: { xs: '100%', sm: 'auto' } }}>
              <Typography variant="h4" color="primary" sx={{ fontWeight: 700 }}>
                {averageRating}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Average Rating
              </Typography>
            </Box>
            <Box sx={{ textAlign: { xs: 'center', sm: 'left' }, width: { xs: '100%', sm: 'auto' } }}>
              <Typography variant="h4" color="success.main" sx={{ fontWeight: 700 }}>
                {feedbacks.length}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Total Responses
              </Typography>
            </Box>
            <Box sx={{ flexGrow: 1, display: 'flex', justifyContent: { xs: 'center', sm: 'flex-start' } }}>
              <Rating value={parseFloat(averageRating)} readOnly precision={0.1} size="small" />
            </Box>
          </Stack>
          <Divider sx={{ my: 2 }} />
          <Typography 
            variant="body2" 
            sx={{ 
              fontStyle: 'italic',
              fontSize: { xs: '0.8rem', sm: '0.875rem' },
              lineHeight: 1.4
            }}
          >
            🤖 AI Summary: {summarizeFeedback(feedbacks)}
          </Typography>
        </Paper>

        {/* Feedback List */}
        <Paper elevation={2} sx={{ borderRadius: 2 }}>
          <Box sx={{ p: { xs: 2, sm: 3 }, borderBottom: '1px solid', borderColor: 'divider' }}>
            <Typography 
              variant="h6" 
              sx={{ 
                fontWeight: 600,
                fontSize: { xs: '1.1rem', sm: '1.25rem' }
              }}
            >
              Recent Feedback ({feedbacks.length})
            </Typography>
          </Box>
          
          {feedbacks.length > 0 ? (
            <List sx={{ p: 0 }}>
              {feedbacks.map((feedback, index) => (
                <Box key={feedback.id}>
                  <ListItem sx={{ p: { xs: 2, sm: 3 }, alignItems: 'flex-start' }}>
                    <Avatar sx={{ mr: { xs: 1.5, sm: 2 }, mt: 0.5, bgcolor: 'primary.main' }}>
                      <PersonIcon />
                    </Avatar>
                    <Box sx={{ flexGrow: 1 }}>
                      <Stack 
                        direction={{ xs: 'column', sm: 'row' }} 
                        justifyContent="space-between" 
                        alignItems={{ xs: 'flex-start', sm: 'flex-start' }} 
                        mb={1}
                        spacing={{ xs: 1, sm: 0 }}
                      >
                        <Box>
                          <Typography 
                            variant="subtitle1" 
                            sx={{ 
                              fontWeight: 600,
                              fontSize: { xs: '1rem', sm: '1.1rem' }
                            }}
                          >
                            {feedback.studentName}
                          </Typography>
                          <Typography 
                            variant="caption" 
                            color="text.secondary"
                            sx={{ fontSize: { xs: '0.7rem', sm: '0.75rem' } }}
                          >
                            {feedback.course} • {feedback.date}
                          </Typography>
                        </Box>
                        <IconButton 
                          size="small" 
                          onClick={() => handleDelete(feedback.id)}
                          color="error"
                          sx={{ alignSelf: { xs: 'flex-end', sm: 'flex-start' } }}
                        >
                          <DeleteIcon />
                        </IconButton>
                      </Stack>
                      
                      <Stack 
                        direction={{ xs: 'column', sm: 'row' }} 
                        spacing={1} 
                        alignItems={{ xs: 'flex-start', sm: 'center' }} 
                        mb={1}
                      >
                        <Rating value={feedback.rating} readOnly size="small" />
                        <Chip 
                          label={feedback.category} 
                          color={getCategoryColor(feedback.category)}
                          size="small"
                          variant="outlined"
                        />
                      </Stack>
                      
                      <Typography 
                        variant="body2" 
                        sx={{ 
                          mt: 1,
                          fontSize: { xs: '0.8rem', sm: '0.875rem' },
                          lineHeight: 1.4
                        }}
                      >
                        "{feedback.feedback}"
                      </Typography>
                    </Box>
                  </ListItem>
                  {index < feedbacks.length - 1 && <Divider />}
                </Box>
              ))}
            </List>
          ) : (
            <Box sx={{ p: { xs: 4, sm: 6 }, textAlign: 'center' }}>
              <Typography 
                variant="h6" 
                color="text.secondary" 
                mb={1}
                sx={{ fontSize: { xs: '1.1rem', sm: '1.25rem' } }}
              >
                📭 No feedback yet
              </Typography>
              <Typography 
                color="text.secondary"
                sx={{ fontSize: { xs: '0.9rem', sm: '1rem' } }}
              >
                Start collecting student feedback to see insights here
              </Typography>
            </Box>
          )}
        </Paper>
      </Box>
    </Box>

      {/* Add Feedback Dialog */}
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
            <FeedbackIcon color="primary" />
            <Typography 
              variant="h6"
              sx={{ fontSize: { xs: '1.1rem', sm: '1.25rem' } }}
            >
              Submit Feedback
            </Typography>
          </Stack>
        </DialogTitle>
        <DialogContent sx={{ px: { xs: 2, sm: 3 } }}>
          <Stack spacing={{ xs: 2, sm: 3 }} sx={{ mt: 1 }}>
            <TextField
              label="Student Name"
              value={formData.studentName}
              onChange={(e) => setFormData({...formData, studentName: e.target.value})}
              fullWidth
              required
              size={window.innerWidth < 600 ? "small" : "medium"}
            />
            <TextField
              label="Course Name"
              value={formData.course}
              onChange={(e) => setFormData({...formData, course: e.target.value})}
              fullWidth
              required
              size={window.innerWidth < 600 ? "small" : "medium"}
            />
            <TextField
              select
              label="Feedback Category"
              value={formData.category}
              onChange={(e) => setFormData({...formData, category: e.target.value})}
              fullWidth
              SelectProps={{ native: true }}
              size={window.innerWidth < 600 ? "small" : "medium"}
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </TextField>
            <Box>
              <Typography component="legend" sx={{ mb: 1 }}>Rating</Typography>
              <Rating
                value={formData.rating}
                onChange={(event, newValue) => {
                  setFormData({...formData, rating: newValue});
                }}
                size={window.innerWidth < 600 ? "small" : "large"}
              />
            </Box>
            <TextField
              label="Feedback"
              value={formData.feedback}
              onChange={(e) => setFormData({...formData, feedback: e.target.value})}
              fullWidth
              multiline
              rows={4}
              placeholder="Share your thoughts about the course..."
              required
              size={window.innerWidth < 600 ? "small" : "medium"}
            />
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
            Submit Feedback
          </Button>
        </DialogActions>
      </Dialog>

      {/* AI Feedback Dialog */}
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
              AI Generated Feedback
            </Typography>
          </Stack>
        </DialogTitle>
        <DialogContent sx={{ px: { xs: 2, sm: 3 } }}>
          {aiFeedback && (
            <Box sx={{ p: { xs: 1.5, sm: 2 }, bgcolor: 'grey.50', borderRadius: 2 }}>
              <Stack spacing={2}>
                <Box>
                  <Typography 
                    variant="subtitle1" 
                    sx={{ 
                      fontWeight: 600,
                      fontSize: { xs: '1rem', sm: '1.1rem' }
                    }}
                  >
                    {aiFeedback.studentName}
                  </Typography>
                  <Typography 
                    variant="caption" 
                    color="text.secondary"
                    sx={{ fontSize: { xs: '0.7rem', sm: '0.75rem' } }}
                  >
                    {aiFeedback.course}
                  </Typography>
                </Box>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Rating value={aiFeedback.rating} readOnly size="small" />
                  <Chip 
                    label={aiFeedback.category} 
                    color={getCategoryColor(aiFeedback.category)}
                    size="small"
                    variant="outlined"
                  />
                </Stack>
                <Typography 
                  variant="body2"
                  sx={{ fontSize: { xs: '0.8rem', sm: '0.875rem' } }}
                >
                  "{aiFeedback.feedback}"
                </Typography>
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
            Add This Feedback
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default FeedbackManager;
