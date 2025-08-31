import React from 'react';
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Chip,
} from '@mui/material';
import {
  People as PeopleIcon,
  Work as WorkIcon,
  Assignment as AssignmentIcon,
  Star as StarIcon,
  TrendingUp as TrendingUpIcon,
  Notifications as NotificationsIcon,
} from '@mui/icons-material';

const Dashboard: React.FC = () => {
  const stats = [
    { title: 'Total Applications', value: '24', icon: <AssignmentIcon />, color: '#1976d2' },
    { title: 'Active Jobs', value: '12', icon: <WorkIcon />, color: '#2e7d32' },
    { title: 'Total Users', value: '156', icon: <PeopleIcon />, color: '#ed6c02' },
    { title: 'Average Rating', value: '4.2', icon: <StarIcon />, color: '#9c27b0' },
  ];

  const recentApplications = [
    { id: 1, name: 'John Smith', position: 'Landscaper', status: 'Pending', date: '2024-01-15' },
    { id: 2, name: 'Sarah Johnson', position: 'Employee', status: 'Approved', date: '2024-01-14' },
    { id: 3, name: 'Mike Wilson', position: 'Landscaper', status: 'Rejected', date: '2024-01-13' },
  ];

  const recentJobs = [
    { id: 1, title: 'Garden Maintenance', client: 'ABC Corp', status: 'In Progress', priority: 'High' },
    { id: 2, title: 'Lawn Installation', client: 'XYZ Ltd', status: 'Completed', priority: 'Medium' },
    { id: 3, title: 'Tree Trimming', client: 'DEF Inc', status: 'Scheduled', priority: 'Low' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Approved':
      case 'Completed':
        return 'success';
      case 'Pending':
      case 'Scheduled':
        return 'warning';
      case 'Rejected':
      case 'Cancelled':
        return 'error';
      default:
        return 'default';
    }
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Dashboard
      </Typography>
      
      {/* Statistics Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {stats.map((stat) => (
          <Grid item xs={12} sm={6} md={3} key={stat.title}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Box>
                    <Typography color="textSecondary" gutterBottom>
                      {stat.title}
                    </Typography>
                    <Typography variant="h4" component="div">
                      {stat.value}
                    </Typography>
                  </Box>
                  <Box sx={{ color: stat.color }}>
                    {stat.icon}
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Recent Activity */}
      <Grid container spacing={3}>
        {/* Recent Applications */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Recent Applications
            </Typography>
            <List>
              {recentApplications.map((app) => (
                <ListItem key={app.id} divider>
                  <ListItemIcon>
                    <AssignmentIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary={app.name}
                    secondary={`${app.position} • ${app.date}`}
                  />
                  <Chip
                    label={app.status}
                    color={getStatusColor(app.status) as any}
                    size="small"
                  />
                </ListItem>
              ))}
            </List>
          </Paper>
        </Grid>

        {/* Recent Jobs */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Recent Jobs
            </Typography>
            <List>
              {recentJobs.map((job) => (
                <ListItem key={job.id} divider>
                  <ListItemIcon>
                    <WorkIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary={job.title}
                    secondary={`${job.client} • ${job.date}`}
                  />
                  <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                    <Chip
                      label={job.status}
                      color={getStatusColor(job.status) as any}
                      size="small"
                      sx={{ mb: 1 }}
                    />
                    <Chip
                      label={job.priority}
                      variant="outlined"
                      size="small"
                    />
                  </Box>
                </ListItem>
              ))}
            </List>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;