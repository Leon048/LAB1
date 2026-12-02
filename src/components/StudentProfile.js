import { useState } from 'react';
import student from '../data/student';
import friends from '../data/friends';

const StudentProfile = () => {

  const [setFriends] = useState();

  const handleToggleFollow = (id) => {
    setFriends(prevFriends =>
      prevFriends.map(friends =>
        friends.id === id ? { ...friends, isFollowing: !friends.isFollowing } : friends
      )
    );
  };

  const totalFollowing = friends.filter(f => f.isFollowing).length;

  return (
    <div className="card-container">
      <div className="profile-header">
        <img className="avatar" src='src\data\smile.png'/>
        <div className="profile-info">
          <h2>{student.fullName}</h2>
          <p>Student ID: {student.studentId}</p>
        </div>
      </div>

      <div className="info-section">
        <h3>Information</h3>
        <div className="info-item">
          <label>Class:</label> <span>{student.className}</span>
        </div>
        <div className="info-item">
          <label>Subject:</label> <span>{student.subject}</span>
        </div>
        <div className="info-item">
          <label>Hobbies:</label>
          <div className="hobbies-tags">
            {student.hobbies.map((hobby, index) => (
              <span key={index} className="tag">{hobby}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="friends-section">
        <h3>My Friends ({totalFollowing} following)</h3>
        <ul className="friends-list">
          {friends.map((friends) => (
            <li key={friends.id} className="friend-item">
              <div className="friend-details">
                <div className="friend-name">{friends.name}</div>
                <div className="friend-meta">{friends.age} tuổi • {friends.address}</div>
              </div>
              <button
                className={`btn-follow ${friends.isFollowing ? 'unfollow' : 'follow'}`}
                onClick={() => handleToggleFollow(friends.id)}
              >
                {friends.isFollowing ? 'Unfollow' : 'Follow'}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default StudentProfile;