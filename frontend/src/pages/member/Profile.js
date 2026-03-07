import React from 'react';
import { useAuth } from '../../context/AuthContext';

const Profile = () => {
  const { user } = useAuth();

  return (
    <div style={{ maxWidth: '800px', margin: '2rem auto', padding: '0 2rem' }}>
      <div style={{ background: 'white', padding: '2rem', borderRadius: '15px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}>
        <h1>Hồ sơ cá nhân</h1>
        <div style={{ marginTop: '2rem' }}>
          <p><strong>Họ tên:</strong> {user?.fullName}</p>
          <p><strong>Tên đăng nhập:</strong> {user?.username}</p>
          <p><strong>User ID:</strong> {user?.userId}</p>
          <p><strong>Vai trò:</strong> {user?.message}</p>
        </div>
      </div>
    </div>
  );
};

export default Profile;
