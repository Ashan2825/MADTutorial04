import React, { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Grid,
  Card,
  CardContent,
  Avatar,
  Rating,
  Chip,
  Tabs,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import {
  Star as StarIcon,
  Person as PersonIcon,
  Landscape as LandscapeIcon,
} from '@mui/icons-material';
import { DataGrid, GridColDef } from '@mui/x-data-grid';

interface Rating {
  id: number;
  employeeId: number;
  employeeName: string;
  customerName: string;
  rating: number;
  comment: string;
  date: string;
  jobType: string;
  grade: 'A' | 'B' | 'C';
}

interface Employee {
  id: number;
  name: string;
  position: 'Employee' | 'Landscaper';
  averageRating: number;
  totalRatings: number;
  grade: 'A' | 'B' | 'C';
  image?: string;
}

const RatingSystem: React.FC = () => {
  const [tabValue, setTabValue] = useState(0);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [ratingDialogOpen, setRatingDialogOpen] = useState(false);
  const [newRating, setNewRating] = useState({
    rating: 0,
    comment: '',
    jobType: '',
  });

  const employees: Employee[] = [
    {
      id: 1,
      name: 'John Smith',
      position: 'Landscaper',
      averageRating: 4.7,
      totalRatings: 15,
      grade: 'A',
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      position: 'Employee',
      averageRating: 4.2,
      totalRatings: 12,
      grade: 'B',
    },
    {
      id: 3,
      name: 'Mike Wilson',
      position: 'Landscaper',
      averageRating: 3.8,
      totalRatings: 8,
      grade: 'C',
    },
    {
      id: 4,
      name: 'Emily Davis',
      position: 'Employee',
      averageRating: 4.9,
      totalRatings: 20,
      grade: 'A',
    },
  ];

  const ratings: Rating[] = [
    {
      id: 1,
      employeeId: 1,
      employeeName: 'John Smith',
      customerName: 'Alice Brown',
      rating: 5,
      comment: 'Excellent work! Very professional and creative design.',
      date: '2024-01-15',
      jobType: 'Garden Design',
      grade: 'A',
    },
    {
      id: 2,
      employeeId: 2,
      employeeName: 'Sarah Johnson',
      customerName: 'Bob Wilson',
      rating: 4,
      comment: 'Good service, completed on time.',
      date: '2024-01-14',
      jobType: 'Lawn Maintenance',
      grade: 'B',
    },
    {
      id: 3,
      employeeId: 3,
      employeeName: 'Mike Wilson',
      customerName: 'Carol Davis',
      rating: 3,
      comment: 'Work was okay but could be better.',
      date: '2024-01-13',
      jobType: 'Tree Trimming',
      grade: 'C',
    },
  ];

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case 'A':
        return 'success';
      case 'B':
        return 'warning';
      case 'C':
        return 'error';
      default:
        return 'default';
    }
  };

  const getGradeDescription = (grade: string) => {
    switch (grade) {
      case 'A':
        return 'Excellent Performance';
      case 'B':
        return 'Good Performance';
      case 'C':
        return 'Needs Improvement';
      default:
        return '';
    }
  };

  const calculateGrade = (rating: number): 'A' | 'B' | 'C' => {
    if (rating >= 4.5) return 'A';
    if (rating >= 3.5) return 'B';
    return 'C';
  };

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const handleAddRating = (employee: Employee) => {
    setSelectedEmployee(employee);
    setRatingDialogOpen(true);
  };

  const handleSubmitRating = () => {
    // Here you would typically send the rating to your backend
    console.log('New rating:', { employee: selectedEmployee, ...newRating });
    setRatingDialogOpen(false);
    setNewRating({ rating: 0, comment: '', jobType: '' });
  };

  const employeeColumns: GridColDef[] = [
    { field: 'id', headerName: 'ID', width: 70 },
    { 
      field: 'name', 
      headerName: 'Name', 
      width: 150,
      renderCell: (params) => (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Avatar sx={{ mr: 2, width: 32, height: 32 }}>
            {params.row.position === 'Landscaper' ? <LandscapeIcon /> : <PersonIcon />}
          </Avatar>
          {params.value}
        </Box>
      ),
    },
    { field: 'position', headerName: 'Position', width: 120 },
    { 
      field: 'averageRating', 
      headerName: 'Average Rating', 
      width: 150,
      renderCell: (params) => (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Rating value={params.value} readOnly size="small" />
          <Typography sx={{ ml: 1 }}>({params.value})</Typography>
        </Box>
      ),
    },
    { field: 'totalRatings', headerName: 'Total Ratings', width: 120 },
    { 
      field: 'grade', 
      headerName: 'Grade', 
      width: 120,
      renderCell: (params) => (
        <Chip
          label={`${params.value} - ${getGradeDescription(params.value)}`}
          color={getGradeColor(params.value) as any}
          size="small"
        />
      ),
    },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 120,
      renderCell: (params) => (
        <Button
          size="small"
          variant="outlined"
          onClick={() => handleAddRating(params.row)}
        >
          Add Rating
        </Button>
      ),
    },
  ];

  const ratingColumns: GridColDef[] = [
    { field: 'id', headerName: 'ID', width: 70 },
    { field: 'employeeName', headerName: 'Employee', width: 150 },
    { field: 'customerName', headerName: 'Customer', width: 150 },
    { 
      field: 'rating', 
      headerName: 'Rating', 
      width: 150,
      renderCell: (params) => (
        <Rating value={params.value} readOnly size="small" />
      ),
    },
    { field: 'comment', headerName: 'Comment', width: 300 },
    { field: 'jobType', headerName: 'Job Type', width: 120 },
    { field: 'date', headerName: 'Date', width: 120 },
    { 
      field: 'grade', 
      headerName: 'Grade', 
      width: 120,
      renderCell: (params) => (
        <Chip
          label={params.value}
          color={getGradeColor(params.value) as any}
          size="small"
        />
      ),
    },
  ];

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Rating & Grading System
      </Typography>

      <Paper sx={{ width: '100%', mb: 3 }}>
        <Tabs value={tabValue} onChange={handleTabChange}>
          <Tab label="Employee Ratings" />
          <Tab label="Rating History" />
          <Tab label="Grade Analysis" />
        </Tabs>
      </Paper>

      {tabValue === 0 && (
        <Box>
          <Typography variant="h6" gutterBottom>
            Employee Performance Overview
          </Typography>
          <Paper sx={{ width: '100%', overflow: 'hidden' }}>
            <DataGrid
              rows={employees}
              columns={employeeColumns}
              pageSize={10}
              rowsPerPageOptions={[10]}
              disableSelectionOnClick
              autoHeight
            />
          </Paper>
        </Box>
      )}

      {tabValue === 1 && (
        <Box>
          <Typography variant="h6" gutterBottom>
            Rating History
          </Typography>
          <Paper sx={{ width: '100%', overflow: 'hidden' }}>
            <DataGrid
              rows={ratings}
              columns={ratingColumns}
              pageSize={10}
              rowsPerPageOptions={[10]}
              disableSelectionOnClick
              autoHeight
            />
          </Paper>
        </Box>
      )}

      {tabValue === 2 && (
        <Box>
          <Typography variant="h6" gutterBottom>
            Grade Distribution
          </Typography>
          <Grid container spacing={3}>
            <Grid item xs={12} md={4}>
              <Card>
                <CardContent>
                  <Typography color="textSecondary" gutterBottom>
                    Grade A (Excellent)
                  </Typography>
                  <Typography variant="h4" color="success.main">
                    {employees.filter(emp => emp.grade === 'A').length}
                  </Typography>
                  <Typography variant="body2">
                    {employees.filter(emp => emp.grade === 'A').length / employees.length * 100}% of employees
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={4}>
              <Card>
                <CardContent>
                  <Typography color="textSecondary" gutterBottom>
                    Grade B (Good)
                  </Typography>
                  <Typography variant="h4" color="warning.main">
                    {employees.filter(emp => emp.grade === 'B').length}
                  </Typography>
                  <Typography variant="body2">
                    {employees.filter(emp => emp.grade === 'B').length / employees.length * 100}% of employees
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={4}>
              <Card>
                <CardContent>
                  <Typography color="textSecondary" gutterBottom>
                    Grade C (Needs Improvement)
                  </Typography>
                  <Typography variant="h4" color="error.main">
                    {employees.filter(emp => emp.grade === 'C').length}
                  </Typography>
                  <Typography variant="body2">
                    {employees.filter(emp => emp.grade === 'C').length / employees.length * 100}% of employees
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Box>
      )}

      {/* Add Rating Dialog */}
      <Dialog
        open={ratingDialogOpen}
        onClose={() => setRatingDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Add Rating for {selectedEmployee?.name}</DialogTitle>
        <DialogContent>
          <Box sx={{ mt: 2 }}>
            <Typography component="legend">Rating</Typography>
            <Rating
              name="rating"
              value={newRating.rating}
              onChange={(event, newValue) => {
                setNewRating(prev => ({ ...prev, rating: newValue || 0 }));
              }}
              size="large"
            />
            <FormControl fullWidth sx={{ mt: 2 }}>
              <InputLabel>Job Type</InputLabel>
              <Select
                value={newRating.jobType}
                label="Job Type"
                onChange={(e) => setNewRating(prev => ({ ...prev, jobType: e.target.value }))}
              >
                <MenuItem value="Garden Design">Garden Design</MenuItem>
                <MenuItem value="Lawn Maintenance">Lawn Maintenance</MenuItem>
                <MenuItem value="Tree Trimming">Tree Trimming</MenuItem>
                <MenuItem value="Landscaping">Landscaping</MenuItem>
                <MenuItem value="Irrigation">Irrigation</MenuItem>
              </Select>
            </FormControl>
            <TextField
              fullWidth
              label="Comment"
              multiline
              rows={4}
              value={newRating.comment}
              onChange={(e) => setNewRating(prev => ({ ...prev, comment: e.target.value }))}
              sx={{ mt: 2 }}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setRatingDialogOpen(false)}>Cancel</Button>
          <Button 
            variant="contained" 
            onClick={handleSubmitRating}
            disabled={newRating.rating === 0}
          >
            Submit Rating
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default RatingSystem;