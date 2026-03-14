import axios from 'axios';

const api = axios.create({ baseURL: '/api' });

api.interceptors.request.use(config => {
  const token = localStorage.getItem('ep_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401) {
      localStorage.removeItem('ep_token');
      localStorage.removeItem('ep_user');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

export const eventService = {
  getAll:       (params) => api.get('/events', { params }),
  getFeatured:  ()       => api.get('/events/featured'),
  getById:      (id)     => api.get(`/events/${id}`),
  create:       (data)   => api.post('/events', data),
  update:       (id, d)  => api.put(`/events/${id}`, d),
  delete:       (id)     => api.delete(`/events/${id}`),
  myEvents:     ()       => api.get('/events/my-events'),
  getStats:     ()       => api.get('/events/dashboard/stats'),
  register:     (data)   => api.post('/events/register', data),
  myRegs:       ()       => api.get('/events/my-registrations'),
  participants: (id)     => api.get(`/events/participants/${id}`),
  cancelReg:    (id)     => api.delete(`/events/registrations/${id}`),
};

export default api;
