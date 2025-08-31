import React, { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Grid,
  Card,
  CardContent,
  Button,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  IconButton,
  Tooltip,
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Assignment as AssignmentIcon,
} from '@mui/icons-material';
import { DataGrid, GridColDef } from '@mui/x-data-grid';

interface Job {
  id: number;
  title: string;
  client: string;
  description: string;
  status: 'Scheduled' | 'In Progress' | 'Completed' | 'Cancelled';
  priority: 'Low' | 'Medium' | 'High';
  assignedTo: string;
  startDate: string;
  endDate: string;
  category: string;
}

const JobManagement: React.FC = () => {
  const [jobs, setJobs] = useState<Job[]>([
    {
      id: 1,
      title: 'Garden Maintenance',
      client: 'ABC Corp',
      description: 'Regular garden maintenance and lawn care',
      status: 'In Progress',
      priority: 'High',
      assignedTo: 'John Smith',
      startDate: '2024-01-15',
      endDate: '2024-01-20',
      category: 'Maintenance',
    },
    {
      id: 2,
      title: 'Lawn Installation',
      client: 'XYZ Ltd',
      description: 'Complete lawn installation for new property',
      status: 'Completed',
      priority: 'Medium',
      assignedTo: 'Sarah Johnson',
      startDate: '2024-01-10',
      endDate: '2024-01-12',
      category: 'Installation',
    },
    {
      id: 3,
      title: 'Tree Trimming',
      client: 'DEF Inc',
      description: 'Tree trimming and pruning services',
      status: 'Scheduled',
      priority: 'Low',
      assignedTo: 'Mike Wilson',
      startDate: '2024-01-25',
      endDate: '2024-01-26',
      category: 'Tree Care',
    },
  ]);

  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [newJob, setNewJob] = useState({
    title: '',
    client: '',
    description: '',
    status: 'Scheduled' as const,
    priority: 'Medium' as const,
    assignedTo: '',
    startDate: '',
    endDate: '',
    category: '',
  });

  const handleCreateJob = () => {
    const job: Job = {
      id: Math.max(...jobs.map(j => j.id)) + 1,
      ...newJob,
    };
    setJobs([...jobs, job]);
    setCreateDialogOpen(false);
    setNewJob({
      title: '',
      client: '',
      description: '',
      status: 'Scheduled',
      priority: 'Medium',
      assignedTo: '',
      startDate: '',
      endDate: '',
      category: '',
    });
  };

  const handleEditJob = (job: Job) => {
    setSelectedJob(job);
    setEditDialogOpen(true);
  };

  const handleDeleteJob = (id: number) => {
    setJobs(jobs.filter(job => job.id !== id));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'success';
      case 'In Progress':
        return 'primary';
      case 'Scheduled':
        return 'warning';
      case 'Cancelled':
        return 'error';
      default:
        return 'default';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High':
        return 'error';
      case 'Medium':
        return 'warning';
      case 'Low':
        return 'success';
      default:
        return 'default';
    }
  };

  const columns: GridColDef[] = [
    { field: 'id', headerName: 'ID', width: 70 },
    { field: 'title', headerName: 'Job Title', width: 200 },
    { field: 'client', headerName: 'Client', width: 150 },
    { field: 'category', headerName: 'Category', width: 120 },
    { 
      field: 'status', 
      headerName: 'Status', 
      width: 120,
      renderCell: (params) => (
        <Chip
          label={params.value}
          color={getStatusColor(params.value) as any}
          size="small"
        />
      ),
    },
    { 
      field: 'priority', 
      headerName: 'Priority', 
      width: 100,
      renderCell: (params) => (
        <Chip
          label={params.value}
          color={getPriorityColor(params.value) as any}
          size="small"
          variant="outlined"
        />
      ),
    },
    { field: 'assignedTo', headerName: 'Assigned To', width: 150 },
    { field: 'startDate', headerName: 'Start Date', width: 120 },
    { field: 'endDate', headerName: 'End Date', width: 120 },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 120,
      renderCell: (params) => (
        <Box>
          <Tooltip title="Edit Job">
            <IconButton
              size="small"
              onClick={() => handleEditJob(params.row)}
            >
              <EditIcon />
            </IconButton>
          </Tooltip>
          <Tooltip title="Delete Job">
            <IconButton
              size="small"
              color="error"
              onClick={() => handleDeleteJob(params.row.id)}
            >
              <DeleteIcon />
            </IconButton>
          </Tooltip>
        </Box>
      ),
    },
  ];

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4">
          Job Management
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setCreateDialogOpen(true)}
        >
          Create Job
        </Button>
      </Box>

      {/* Statistics Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Total Jobs
              </Typography>
              <Typography variant="h4">
                {jobs.length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                In Progress
              </Typography>
              <Typography variant="h4">
                {jobs.filter(job => job.status === 'In Progress').length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Completed
              </Typography>
              <Typography variant="h4">
                {jobs.filter(job => job.status === 'Completed').length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Scheduled
              </Typography>
              <Typography variant="h4">
                {jobs.filter(job => job.status === 'Scheduled').length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Jobs Table */}
      <Paper sx={{ width: '100%', overflow: 'hidden' }}>
        <DataGrid
          rows={jobs}
          columns={columns}
          pageSize={10}
          rowsPerPageOptions={[10]}
          disableSelectionOnClick
          autoHeight
        />
      </Paper>

      {/* Create Job Dialog */}
      <Dialog
        open={createDialogOpen}
        onClose={() => setCreateDialogOpen(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>Create New Job</DialogTitle>
        <DialogContent>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Job Title"
                value={newJob.title}
                onChange={(e) => setNewJob(prev => ({ ...prev, title: e.target.value }))}
                margin="normal"
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Client"
                value={newJob.client}
                onChange={(e) => setNewJob(prev => ({ ...prev, client: e.target.value }))}
                margin="normal"
                required
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Description"
                value={newJob.description}
                onChange={(e) => setNewJob(prev => ({ ...prev, description: e.target.value }))}
                margin="normal"
                multiline
                rows={3}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth margin="normal">
                <InputLabel>Category</InputLabel>
                <Select
                  value={newJob.category}
                  label="Category"
                  onChange={(e) => setNewJob(prev => ({ ...prev, category: e.target.value }))}
                >
                  <MenuItem value="Maintenance">Maintenance</MenuItem>
                  <MenuItem value="Installation">Installation</MenuItem>
                  <MenuItem value="Tree Care">Tree Care</MenuItem>
                  <MenuItem value="Design">Design</MenuItem>
                  <MenuItem value="Irrigation">Irrigation</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth margin="normal">
                <InputLabel>Priority</InputLabel>
                <Select
                  value={newJob.priority}
                  label="Priority"
                  onChange={(e) => setNewJob(prev => ({ ...prev, priority: e.target.value as any }))}
                >
                  <MenuItem value="Low">Low</MenuItem>
                  <MenuItem value="Medium">Medium</MenuItem>
                  <MenuItem value="High">High</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Assigned To"
                value={newJob.assignedTo}
                onChange={(e) => setNewJob(prev => ({ ...prev, assignedTo: e.target.value }))}
                margin="normal"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Start Date"
                type="date"
                value={newJob.startDate}
                onChange={(e) => setNewJob(prev => ({ ...prev, startDate: e.target.value }))}
                margin="normal"
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="End Date"
                type="date"
                value={newJob.endDate}
                onChange={(e) => setNewJob(prev => ({ ...prev, endDate: e.target.value }))}
                margin="normal"
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setCreateDialogOpen(false)}>Cancel</Button>
          <Button 
            variant="contained" 
            onClick={handleCreateJob}
            disabled={!newJob.title || !newJob.client}
          >
            Create Job
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default JobManagement;