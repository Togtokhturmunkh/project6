import { 
  useParams,
  Link
 } from 'react-router';
import { 
  Typography,
  Box,
  Divider,
  Button,
  Paper,
} from '@mui/material';
import { useState, useEffect } from 'react';

import axios from 'axios';
import './UserDetail.css';

/**
 * ICSI301 Төсөл 5-ын UserDetail компонент.
 */
function UserDetail() {
  // React Router нь URL-ийн /users/:userId хэсгээс userId параметрийг
  // ялгаж өгнө. Үүнийг useParams() hook-оор уншина.
  const { userId } = useParams();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    axios.get(`/user/${userId}`)
      .then((response) => {
        if (isMounted) {
          setUser(response.data);
          setError(null);
          setLoading(false);
        }
      })
      .catch((error) => {
        if (isMounted) {
          setError(error.statusText || 'Хэрэглэгчийн мэдээллийг авахад алдаа гарлаа.');
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [userId]);

  if (loading) {
    return (
      <Typography sx={{ p: 3}}>
        Мэдээлэл ачаалж байна...
      </Typography>
    );
  }

  if (error) {
    return (
      <Typography sx={{ p: 3}} color="error">
        {error}
      </Typography>
    );
  }

  if (!user) {
    return (
      <Typography sx={{ p: 3}} color="error">
        Хэрэглэгч олдсонгүй.
      </Typography>
    );
  }

  return (
    <Paper elevation = {0} sx={{ p :3 }}>
      <Typography variant="h4" gutterBottom>
        {user.first_name} {user.last_name}
      </Typography>

      <Divider sx={{ mb: 3 }} />

      <Box sx={{ mb: 2 }}>
        <Typography variant="subtitle1" color="text.secondary">
          Байршил: 
        </Typography>

        <Typography variant="body1">
          {user.location}
        </Typography>
      </Box>

      <Box sx={{ mb: 2 }}>
        <Typography variant="subtitle1" color="text.secondary">
          Ажил мэргэжил: 
        </Typography>

        <Typography variant="body1">
          {user.occupation}
        </Typography>
      </Box>
      
      <Box sx={{ mb: 2 }}>
        <Typography variant="subtitle1" color="text.secondary">
          Тухай: 
        </Typography>

        <Typography variant="body1">
          {user.description}
        </Typography>
      </Box>

      <Button
        component={Link}
        to={`/photos/${user._id}`}
        variant="contained"
        color="primary"
      >
        {user.first_name} {user.last_name} -ийн зурагнуудыг үзэх
      </Button>
  </Paper>

  );
}

export default UserDetail;
