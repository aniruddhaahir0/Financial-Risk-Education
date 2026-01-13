import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import authService from '../../services/authService';
import { User, Mail, Calendar, Briefcase, Award, Save, Edit2 } from 'lucide-react';
import { toast } from 'react-toastify';
import { AGE_RANGES, INCOME_STABILITY, EXPERIENCE_LEVELS } from '../../utils/constants';
import './Profile.css';

const UserProfile = () => {
  const { user, updateUser } = useAuth();
  const [editMode, setEditMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    age: user?.age || '',
    incomeStability: user?.incomeStability || '',
    experienceLevel: user?.experienceLevel || ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const updatedUser = await authService.updateProfile(formData);
      updateUser(updatedUser);
      toast.success('Profile updated successfully!');
      setEditMode(false);
    } catch (error) {
      toast.error('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      name: user?.name || '',
      age: user?.age || '',
      incomeStability: user?.incomeStability || '',
      experienceLevel: user?.experienceLevel || ''
    });
    setEditMode(false);
  };

  return (
    <div className="profile-container fade-in">
      <div className="page-header">
        <div className="header-content">
          <User size={40} className="header-icon" />
          <div>
            <h1 className="page-title">User Profile</h1>
            <p className="page-subtitle">Manage your account information</p>
          </div>
        </div>
        {!editMode && (
          <button 
            className="primary-button"
            onClick={() => setEditMode(true)}
          >
            <Edit2 size={20} />
            Edit Profile
          </button>
        )}
      </div>

      <div className="profile-content">
        <div className="profile-card">
          <div className="profile-avatar">
            <div className="avatar-circle">
              <User size={60} />
            </div>
            <h2>{user?.name}</h2>
            <p className="user-email">{user?.email}</p>
          </div>

          {editMode ? (
            <form onSubmit={handleSubmit} className="profile-form">
              <div className="form-group">
                <label className="form-label">
                  <User size={18} />
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">
                  <Calendar size={18} />
                  Age Range
                </label>
                <select
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  className="form-select"
                  required
                >
                  {AGE_RANGES.map(range => (
                    <option key={range} value={range}>{range}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">
                  <Briefcase size={18} />
                  Income Stability
                </label>
                <select
                  name="incomeStability"
                  value={formData.incomeStability}
                  onChange={handleChange}
                  className="form-select"
                  required
                >
                  {INCOME_STABILITY.map(stability => (
                    <option key={stability} value={stability}>{stability}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">
                  <Award size={18} />
                  Investment Experience
                </label>
                <select
                  name="experienceLevel"
                  value={formData.experienceLevel}
                  onChange={handleChange}
                  className="form-select"
                  required
                >
                  {EXPERIENCE_LEVELS.map(level => (
                    <option key={level} value={level}>{level}</option>
                  ))}
                </select>
              </div>

              <div className="form-actions">
                <button 
                  type="button" 
                  onClick={handleCancel}
                  className="cancel-button"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="save-button"
                  disabled={loading}
                >
                  <Save size={20} />
                  {loading ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          ) : (
            <div className="profile-details">
              <div className="detail-item">
                <div className="detail-icon">
                  <Mail size={24} />
                </div>
                <div className="detail-content">
                  <span className="detail-label">Email Address</span>
                  <span className="detail-value">{user?.email}</span>
                </div>
              </div>

              <div className="detail-item">
                <div className="detail-icon">
                  <Calendar size={24} />
                </div>
                <div className="detail-content">
                  <span className="detail-label">Age Range</span>
                  <span className="detail-value">{user?.age}</span>
                </div>
              </div>

              <div className="detail-item">
                <div className="detail-icon">
                  <Briefcase size={24} />
                </div>
                <div className="detail-content">
                  <span className="detail-label">Income Stability</span>
                  <span className="detail-value">{user?.incomeStability}</span>
                </div>
              </div>

              <div className="detail-item">
                <div className="detail-icon">
                  <Award size={24} />
                </div>
                <div className="detail-content">
                  <span className="detail-label">Experience Level</span>
                  <span className="detail-value">{user?.experienceLevel}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Account Activity */}
        <div className="activity-card">
          <h3 className="activity-title">Account Activity</h3>
          <div className="activity-stats">
            <div className="stat-item">
              <span className="stat-label">Member Since</span>
              <span className="stat-value">
                {user?.createdAt ? new Date(user.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                }) : 'N/A'}
              </span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Last Login</span>
              <span className="stat-value">
                {user?.loginHistory && user.loginHistory.length > 0
                  ? new Date(user.loginHistory[user.loginHistory.length - 1].timestamp).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric'
                    })
                  : 'N/A'}
              </span>
            </div>
          </div>
        </div>

        {/* Security Information */}
        <div className="security-card">
          <h3 className="security-title">Security Information</h3>
          <div className="security-info">
            <p>
              Your account is secured with industry-standard encryption. 
              We never store your password in plain text.
            </p>
            <p className="security-note">
              <strong>Note:</strong> To change your password or email, please contact support.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;