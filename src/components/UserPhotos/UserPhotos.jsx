import { 
  useParams,
  Link
 } from 'react-router';

 import { useState, useEffect } from 'react';
 
 import { 
  Typography,
  Box,
  Card,
  CardMedia,
  CardContent,
  Divider,
} from '@mui/material';


import axios from 'axios';
import './UserPhotos.css';

/**
 * ICSI301 Төсөл 5-ын UserPhotos компонент.
 */
function UserPhotos() {
  // URL-ийн /photos/:userId хэсгээс userId параметрийг уншина.
  const { userId } = useParams();

  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;

    axios.get(`/photosOfUser/${userId}`)
      .then((response) => {
        if (active) {
          setPhotos(response.data);
          setLoading(false);
        }
      })
      .catch((error) => {
        if (active) {
          setError(error.statusText || 'Зургуудыг авахад алдаа гарлаа.');
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [userId]);

  const formatDate = (date) => {
    if (!date) {
    return '';
    }

    return date;
  };

  if (loading) {
    return (
      <Typography variant="h6" sx={{ p: 3 }}>
        Зургуудыг ачаалж байна...
      </Typography>
    );
  }

  if (error) {
    return (
      <Typography color="error" sx={{ p: 3 }}>
        {error}
      </Typography>
    );
  }

  if (photos.length === 0) {
    return (
      <Typography variant="h6" sx={{ p: 3 }}>
        Энэ хэрэглэгчийн зураг олдсонгүй.
      </Typography>
    );
  }
  
  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h5" sx={{ mb: 3 }}>
        Хэрэглэгчийн зургууд
      </Typography>

      {photos.map((photo) => (
        <Card
          key={photo._id}
          sx={{ mb: 4, maxWidth: 700 }}
        >
          {/* Зураг */}
          <CardMedia
            component="img"
            image={`/images/${photo.file_name}`}
            alt={photo.file_name}
            sx={{
              maxHeight: 450,
              objectFit: 'contain',
              backgroundColor: '#eeeeee',
            }}
          />

          <CardContent>
            {/* Зургийн огноо */}
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mb: 2 }}
            >
              Оруулсан огноо: {formatDate(photo.date_time)}
            </Typography>

            <Divider sx={{ mb: 2 }} />

            {/* Сэтгэгдлүүд */}
            <Typography variant="h6" sx={{ mb: 2 }}>
              Сэтгэгдлүүд ({photo.comments?.length || 0})
            </Typography>

            {photo.comments && photo.comments.length > 0 ? (
              photo.comments.map((comment) => (
                <Box key={comment._id} sx={{ mb: 2 }}>
                  <Typography variant="subtitle2">
                    <Link
                      to={`/users/${comment.user._id}`}
                      style={{
                        textDecoration: 'none',
                        color: '#1976d2',
                      }}
                    >
                      {comment.user.first_name}{' '}
                      {comment.user.last_name}
                    </Link>
                  </Typography>

                  <Typography
                    variant="caption"
                    color="text.secondary"
                  >
                    {formatDate(comment.date_time)}
                  </Typography>

                  <Typography variant="body1" sx={{ mt: 0.5 }}>
                    {comment.comment}
                  </Typography>
                </Box>
              ))
            ) : (
              <Typography variant="body2" color="text.secondary">
                Одоогоор сэтгэгдэл байхгүй байна.
              </Typography>
            )}
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}

export default UserPhotos;
