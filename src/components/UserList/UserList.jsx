import {
  Divider,
  List,
  ListItemButton,
  ListItemText,
  Typography,
} from '@mui/material';

import { Link } from 'react-router';
import { useState, useEffect } from 'react';

import axios from 'axios';
import './UserList.css';

/**
 * ICSI301 Төсөл 5-ын UserList компонент.
 */
function UserList() {
  // Модель өгөгдөл: системд бүртгэлтэй бүх хэрэглэгчийн массив.
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect (()=>{
    let active = true;

    axios.get('/user/list')
      .then((response) => {
        if (active) {
          setUsers(response.data);
          setLoading(false);
        }
      })
      .catch((error) => {
        if (active) {
          setError(error.statusText || 'Хэрэглэгчдийн жагсаалтыг авахад алдаа гарлаа.');
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <Typography sx={{ p: 2}}>
        Мэдээлэл ачаалж байна...
      </Typography>
    ); 
  }

  if (error) {
    return (
      <Typography sx={{ p: 2}}>
        {error}
      </Typography>
    );
  }

  return (
    <div>
      <Typography variant="h6">
        Хэрэглэгчдийн жагсаалт
      </Typography>
      <Divider />

      <List component="nav" disablePadding>
        {users.map((user) => (
        <div key = {user._id}>
          <ListItemButton
            component={Link}
            to={`/users/${user._id}`}
            >
            <ListItemText 
              primary={`${user.first_name} ${user.last_name}`}
              secondary = {user.location}
            />
          </ListItemButton>

            <Divider />
        </div>
        ))}
      </List>
    </div>
  );
}

export default UserList;
