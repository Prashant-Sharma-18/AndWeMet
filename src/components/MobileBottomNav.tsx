import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { BookOpen, ClipboardList, Heart, Home, User } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const MobileBottomNav: React.FC = () => {
  const { user, openAuthModal } = useApp();
  const navigate = useNavigate();

  return (
    <nav className="awm-bottom-nav" aria-label="Mobile app navigation">
      <NavLink to="/" end className="awm-bottom-tab">
        <Home size={20} />
        <span>Home</span>
      </NavLink>

      <NavLink to="/dashboard" className="awm-bottom-tab">
        <Heart size={20} />
        <span>Matches</span>
      </NavLink>

      <NavLink to="/survey" className="awm-bottom-tab">
        <ClipboardList size={20} />
        <span>Survey</span>
      </NavLink>

      <NavLink to="/blog" className="awm-bottom-tab">
        <BookOpen size={20} />
        <span>Journal</span>
      </NavLink>

      <button
        type="button"
        className="awm-bottom-tab"
        onClick={() => {
          if (user) {
            navigate('/dashboard');
          } else {
            openAuthModal('login');
          }
        }}
      >
        <User size={20} />
        <span>{user ? user.firstName : 'Account'}</span>
      </button>
    </nav>
  );
};
