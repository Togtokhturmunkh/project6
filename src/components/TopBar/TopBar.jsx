
import { useState, useEffect } from 'react';
import { AppBar, Toolbar, Typography, Box } from '@mui/material';
import { useLocation } from 'react-router';

import axios from 'axios';
import './TopBar.css';


/**
 * ICSI301 Төсөл 5-ын TopBar компонент.
 *
 * TopBar нь <Routes>-ээс гадна (PhotoShareLayout дотор) рендерлэгддэг тул
 * useParams() hook-оор замын параметрийг шууд авч чадахгүй. Үндсэн хэсэгт
 * юу харагдаж байгааг мэдэхийн тулд React Router-ийн useLocation() эсвэл
 * useMatch('/users/:userId') зэрэг hook-ийг ашиглаж болно.
 */

function TopBar() {
  const location = useLocation();

  const pathParts = location.pathname.split('/');
  const page = pathParts[1];
  const userId = pathParts[2];

  const [version, setVersion] = useState(null);
  const [user, setUser] = useState(null);

  // Серверээс хувилбарын дугаар авах
  useEffect(() => {
    axios.get('/test/info')
      .then((response) => {
        setVersion(response.data.__v);
      })
      .catch((error) => {
        console.error('Version авахад алдаа гарлаа:', error);
      });
  }, []);

  // Серверээс хэрэглэгчийн мэдээлэл авах
  useEffect(() => {
    if ((page === 'users' || page === 'photos') && userId) {
      let isMounted = true;

      axios.get(`/user/${userId}`)
        .then((response) => {
          if (isMounted) {
            setUser(response.data);
          }
        })
        .catch((error) => {
          console.error('Хэрэглэгчийн мэдээллийг авахад алдаа гарлаа:', error);
        });

      return () => {
        isMounted = false;
      };
    }
  }, [page, userId]);

  let pageTitle = 'PhotoShare апп';

  if (page === 'users' && user) {
    pageTitle = `${user.first_name} ${user.last_name}-ийн мэдээлэл`;
  } else if (page === 'photos' && user) {
    pageTitle = `${user.first_name} ${user.last_name}-ийн зургууд`;
  } else if (page === 'users') {
    pageTitle = 'Хэрэглэгчдийн жагсаалт';
  }

  return (
    <AppBar className="icsi301-topbar-appBar" position="absolute">
      <Toolbar>
        <Typography variant="h6" color="inherit">
          Togtokhturmunkh PhotoShare апп
        </Typography>

        <Box sx={{ flexGrow: 1 }} />

        <Typography variant="body1" color="inherit" sx={{ mr: 2 }}>
          Version: {version !== null ? version : '...'}
        </Typography>

        <Typography variant="h6" color="inherit">
          {pageTitle}
        </Typography>
      </Toolbar>
    </AppBar>
  );
}

export default TopBar;