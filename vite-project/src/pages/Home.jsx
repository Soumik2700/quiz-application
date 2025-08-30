import React, { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';

function Home() {
  const { user } = useOutletContext();
  // Removed unused navigate as startQuiz function is removed
  const [subjects, setSubjects] = useState([]);

  useEffect(() => {
    // Fetch subjects
    fetchSubjects();
  }, []);

  const fetchSubjects = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/subjects');
      const data = await response.json();
      setSubjects(data);
    } catch (error) {
      console.error('Error fetching subjects:', error);
    }
  };

  // Removed unused startQuiz function as quiz start is disabled on Home page

  const viewResults = () => {
    if (!user) {
      alert('Please login to view results');
      return;
    }
    // Navigate to results page
    console.log('View results');
  };

  return (
    <div style={{ 
      flex: 1,
      padding: '40px 40px 0 40px'
    }}>
      {/* Hero Section */}
      <div style={{
        textAlign: 'center',
        color: 'white',
        margin: '60px 0'
      }}>
        <h2 style={{ fontSize: '3rem', margin: '20px 0' }}>
          Test Your Knowledge
        </h2>
        <p style={{ fontSize: '1.3rem', opacity: 0.9, maxWidth: '600px', margin: '0 auto' }}>
          Challenge yourself with our comprehensive quiz platform. Choose from multiple subjects and track your progress.
        </p>
      </div>

      {/* Features Section */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '30px',
        margin: '60px 0'
      }}>
        <div style={{
          background: 'rgba(255,255,255,0.1)',
          backdropFilter: 'blur(10px)',
          padding: '30px',
          borderRadius: '15px',
          textAlign: 'center',
          color: 'white'
        }}>
          <div style={{ fontSize: '3rem', marginBottom: '15px' }}>📚</div>
          <h3>Multiple Subjects</h3>
          <p>Quiz yourself on various topics and subjects</p>
        </div>
        
        <div style={{
          background: 'rgba(255,255,255,0.1)',
          backdropFilter: 'blur(10px)',
          padding: '30px',
          borderRadius: '15px',
          textAlign: 'center',
          color: 'white'
        }}>
          <div style={{ fontSize: '3rem', marginBottom: '15px' }}>📊</div>
          <h3>Track Progress</h3>
          <p>Monitor your performance and improvement over time</p>
        </div>

        <div style={{
          background: 'rgba(255,255,255,0.1)',
          backdropFilter: 'blur(10px)',
          padding: '30px',
          borderRadius: '15px',
          textAlign: 'center',
          color: 'white'
        }}>
          <div style={{ fontSize: '3rem', marginBottom: '15px' }}>🏆</div>
          <h3>Instant Results</h3>
          <p>Get immediate feedback and detailed explanations</p>
        </div>
      </div>

      {/* Subjects Section */}
      <div style={{ margin: '60px 0' }}>
        <h2 style={{ 
          textAlign: 'center', 
          color: 'white', 
          fontSize: '2.5rem',
          marginBottom: '40px' 
        }}>
          Available Subjects
        </h2>
        
        {subjects.length > 0 ? (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '20px'
          }}>
            {subjects.map((subject) => (
              <div 
                key={subject._id}
                style={{
                  background: 'rgba(255,255,255,0.15)',
                  backdropFilter: 'blur(10px)',
                  padding: '25px',
                  borderRadius: '15px',
                  textAlign: 'center',
                  color: 'white',
                  cursor: 'default',
                  transition: 'transform 0.3s, background 0.3s',
                  border: '1px solid rgba(255,255,255,0.2)'
                }}
                // Removed onClick and hover effects to disable quiz start
              >
                <h3 style={{ margin: '0 0 15px 0', fontSize: '1.5rem' }}>
                  {subject.name}
                </h3>
                {/* Removed Start Quiz button */}
              </div>
            ))}
          </div>
        ) : (
          <div style={{
            textAlign: 'center',
            color: 'white',
            background: 'rgba(255,255,255,0.1)',
            padding: '40px',
            borderRadius: '15px'
          }}>
            <p style={{ fontSize: '1.2rem' }}>Loading subjects...</p>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      {user && (
        <div style={{
          textAlign: 'center',
          margin: '60px 0'
        }}>
          <button 
            onClick={viewResults}
            style={{
              background: 'linear-gradient(45deg, #2ecc71, #27ae60)',
              color: 'white',
              border: 'none',
              padding: '15px 30px',
              borderRadius: '30px',
              cursor: 'pointer',
              fontSize: '1.1rem',
              fontWeight: 'bold',
              boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
            }}
          >
            📈 View My Results
          </button>
        </div>
      )}

    </div>
  );
}

export default Home;
