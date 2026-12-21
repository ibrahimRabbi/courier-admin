import { Staff } from '../types'

export const dummyStaff: Staff[] = [
  { id: 's1', name: 'Admin User', email: 'admin@mycourier.com', role: 'admin', status: 'active', joined: '2023-01-15', assignedHub: 'Main Hub' },
  { id: 's2', name: 'Moderator User', email: 'moderator@mycourier.com', role: 'moderator', status: 'active', joined: '2024-02-10', assignedHub: 'North Hub' },
  { id: 's3', name: 'Amit Singh', email: 'amit@mycourier.com', role: 'moderator', status: 'active', joined: '2024-05-20', assignedHub: 'South Hub' },
  { id: 's4', name: 'Sonia Das', email: 'sonia@mycourier.com', role: 'moderator', status: 'inactive', joined: '2023-11-05', assignedHub: 'East Hub' },
  { id: 's5', name: 'Rahul Verma', email: 'rahul@mycourier.com', role: 'admin', status: 'active', joined: '2023-06-01', assignedHub: 'West Hub' },
]
