import React, { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  ListItemAvatar,
  Avatar,
  Chip,
  Button,
  IconButton,
  Tooltip,
  Badge,
} from '@mui/material';
import {
  Notifications as NotificationsIcon,
  Assignment as AssignmentIcon,
  Work as WorkIcon,
  Star as StarIcon,
  CheckCircle as CheckCircleIcon,
  Cancel as CancelIcon,
  Delete as DeleteIcon,
} from '@mui/icons-material';

interface Notification {
  id: number;
  type: 'application' | 'job' | 'rating' | 'system';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  priority: 'low' | 'medium' | 'high';
}

const Notifications: React.FC = () => {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 1,
      type: 'application',
      title: 'New Application Received',
      message: 'John Smith has submitted an application for the Landscaper position.',
      timestamp: '2024-01-15 10:30 AM',
      read: false,
      priority: 'high',
    },
    {
      id: 2,
      type: 'job',
      title: 'Job Completed',
      message: 'Garden maintenance job for ABC Corp has been completed successfully.',
      timestamp: '2024-01-15 09:15 AM',
      read: false,
      priority: 'medium',
    },
    {
      id: 3,
      type: 'rating',
      title: 'New Rating Received',
      message: 'Sarah Johnson received a 5-star rating from customer Alice Brown.',
      timestamp: '2024-01-14 04:45 PM',
      read: true,
      priority: 'low',
    },
    {
      id: 4,
      type: 'system',
      title: 'System Maintenance',
      message: 'Scheduled system maintenance will occur tonight at 2:00 AM.',
      timestamp: '2024-01-14 02:00 PM',
      read: true,
      priority: 'medium',
    },
    {
      id: 5,
      type: 'application',
      title: 'Application Approved',
      message: 'Mike Wilson\'s application has been approved and moved to active status.',
      timestamp: '2024-01-14 11:20 AM',
      read: true,
      priority: 'high',
    },
  ]);

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'application':
        return <AssignmentIcon />;
      case 'job':
        return <WorkIcon />;
      case 'rating':
        return <StarIcon />;
      case 'system':
        return <NotificationsIcon />;
      default:
        return <NotificationsIcon />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'error';
      case 'medium':
        return 'warning';
      case 'low':
        return 'success';
      default:
        return 'default';
    }
  };

  const markAsRead = (id: number) => {
    setNotifications(prev =>
      prev.map(notification =>
        notification.id === id ? { ...notification, read: true } : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev =>
      prev.map(notification => ({ ...notification, read: true }))
    );
  };

  const deleteNotification = (id: number) => {
    setNotifications(prev => prev.filter(notification => notification.id !== id));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4">
          Notifications
        </Typography>
        <Box>
          <Badge badgeContent={unreadCount} color="error" sx={{ mr: 2 }}>
            <NotificationsIcon />
          </Badge>
          <Button
            variant="outlined"
            onClick={markAllAsRead}
            disabled={unreadCount === 0}
          >
            Mark All as Read
          </Button>
        </Box>
      </Box>

      <Paper>
        <List>
          {notifications.map((notification) => (
            <ListItem
              key={notification.id}
              sx={{
                backgroundColor: notification.read ? 'transparent' : 'action.hover',
                borderBottom: '1px solid',
                borderColor: 'divider',
              }}
            >
              <ListItemAvatar>
                <Avatar sx={{ bgcolor: notification.read ? 'grey.300' : 'primary.main' }}>
                  {getNotificationIcon(notification.type)}
                </Avatar>
              </ListItemAvatar>
              <ListItemText
                primary={
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Typography
                      variant="subtitle1"
                      sx={{ fontWeight: notification.read ? 'normal' : 'bold' }}
                    >
                      {notification.title}
                    </Typography>
                    <Chip
                      label={notification.priority}
                      color={getPriorityColor(notification.priority) as any}
                      size="small"
                    />
                  </Box>
                }
                secondary={
                  <Box>
                    <Typography variant="body2" color="textSecondary">
                      {notification.message}
                    </Typography>
                    <Typography variant="caption" color="textSecondary">
                      {notification.timestamp}
                    </Typography>
                  </Box>
                }
              />
              <Box>
                {!notification.read && (
                  <Tooltip title="Mark as Read">
                    <IconButton
                      size="small"
                      onClick={() => markAsRead(notification.id)}
                    >
                      <CheckCircleIcon />
                    </IconButton>
                  </Tooltip>
                )}
                <Tooltip title="Delete">
                  <IconButton
                    size="small"
                    color="error"
                    onClick={() => deleteNotification(notification.id)}
                  >
                    <DeleteIcon />
                  </IconButton>
                </Tooltip>
              </Box>
            </ListItem>
          ))}
        </List>
      </Paper>

      {notifications.length === 0 && (
        <Paper sx={{ p: 4, textAlign: 'center' }}>
          <NotificationsIcon sx={{ fontSize: 64, color: 'grey.400', mb: 2 }} />
          <Typography variant="h6" color="textSecondary">
            No notifications
          </Typography>
          <Typography variant="body2" color="textSecondary">
            You're all caught up! New notifications will appear here.
          </Typography>
        </Paper>
      )}
    </Box>
  );
};

export default Notifications;