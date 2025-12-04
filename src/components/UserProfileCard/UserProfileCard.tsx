// import React from 'react';
import { UserProfileCardProps } from '../../types';

export  function User(props: UserProfileCardProps) {
  const { user, showEmail = true, showRole = true, onEdit, children } = props;

  // Avatar
  const avatar = user.avatarUrl ? (
    <img
      src={user.avatarUrl}
      alt={user.name}
      className="user-card-avatar"
    />
  ) : null;

  // Email
  const email = showEmail ? (
    <p className="user-card-email">{user.email}</p>
  ) : null;

  // Role
  const role = showRole ? (
    <p className="user-card-role">{user.role}</p>
  ) : null;

  // Edit Button
  const editButton = onEdit ? (
    <button
      className="user-card-edit-btn"
      onClick={() => onEdit(user.id)}
    >
      Edit Profile
    </button>
  ) : null;

  return (
    <div className="user-card">
     <div className="User-Avatar-Text-wrapper"> 
      {avatar}
      <div className="user-text-content"> 
      <h2 className="user-card-name">{user.name}</h2>
      {email}
      {role}
     </div>
     </div>
      {editButton}
      {children}
    </div>
  );
}

