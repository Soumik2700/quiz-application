import React, { useState, useEffect } from 'react';
import axios from 'axios';

function QuizResults() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [selectedSubject, setSelectedSubject] = useState('');
  const [subjects, setSubjects] = useState([]);

  useEffect(() => {
    fetchSubjects();
    fetchResults();
  }, [currentPage, selectedSubject]);

  const fetchSubjects = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await axios.get('http://localhost:5000/api/subjects', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      console.log("fetched subjects: ",response.data);
      setSubjects(response.data);
    } catch (error) {
      console.error('Error fetching subjects:', error);
    }
  };

  const fetchResults = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('adminToken');
      let url = `http://localhost:5000/api/results/admin?page=${currentPage}&limit=10`;
      if (selectedSubject) {
        url += `&subject=${selectedSubject}`;
      }

      const response = await axios.get(url, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setResults(response.data.results);
      setTotalPages(response.data.totalPages);
      setTotalResults(response.data.total);
    } catch (error) {
      setError('Failed to fetch quiz results');
      console.error('Error fetching results:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  const calculatePercentage = (score, total) => {
    return total > 0 ? Math.round((score / total) * 100) : 0;
  };

  const getGrade = (percentage) => {
    if (percentage >= 90) return 'A+';
    if (percentage >= 80) return 'A';
    if (percentage >= 70) return 'B';
    if (percentage >= 60) return 'C';
    if (percentage >= 50) return 'D';
    return 'F';
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Quiz Results</h2>
      <p>Total Results: {totalResults}</p>

      {/* Filter by Subject */}
      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px', alignItems: 'center' }}>
        <label>Filter by Subject:</label>
        <select
          value={selectedSubject}
          onChange={(e) => {
            setSelectedSubject(e.target.value);
            setCurrentPage(1);
          }}
          style={{ padding: '8px', borderRadius: '4px' }}
        >
          <option value="">All Subjects</option>
          {subjects.map(subject => (
            <option key={subject._id} value={subject._id}>
              {subject.name}
            </option>
          ))}
        </select>
      </div>

      {/* Error Message */}
      {error && (
        <div style={{
          padding: '10px',
          backgroundColor: '#f8d7da',
          color: '#721c24',
          border: '1px solid #f5c6cb',
          borderRadius: '4px',
          marginBottom: '20px'
        }}>
          {error}
        </div>
      )}

      {/* Results List */}
      <div>
        <h3>Quiz Attempts</h3>
        
        {/* Pagination */}
        <div style={{ marginBottom: '20px', display: 'flex', gap: '10px', alignItems: 'center' }}>
          <button
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1 || loading}
            style={{
              padding: '5px 10px',
              backgroundColor: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Previous
          </button>
          <span>Page {currentPage} of {totalPages}</span>
          <button
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages || loading}
            style={{
              padding: '5px 10px',
              backgroundColor: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Next
          </button>
        </div>

        {loading ? (
          <p>Loading results...</p>
        ) : results.length === 0 ? (
          <p>No quiz results found.</p>
        ) : (
          <div style={{ display: 'grid', gap: '15px' }}>
            {results.map((result) => {
              const percentage = calculatePercentage(result.score, result.totalQuestions);
              const grade = getGrade(percentage);

              return (
                <div
                  key={result._id}
                  style={{
                    padding: '20px',
                    border: '1px solid #eee',
                    borderRadius: '8px',
                    backgroundColor: '#f8f9fa'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px' }}>
                    <div>
                      <h4 style={{ margin: '0 0 5px 0' }}>{result.student?.name || 'Unknown Student'}</h4>
                      <p style={{ margin: '0 0 5px 0', color: '#666' }}>
                        Subject: {result.subject?.name || 'Unknown Subject'}
                      </p>
                      <p style={{ margin: '0', color: '#666', fontSize: '0.9em' }}>
                        Completed: {formatDate(result.createdAt)}
                      </p>
                    </div>

                    <div style={{ textAlign: 'right' }}>
                      <div style={{ 
                        fontSize: '1.5em', 
                        fontWeight: 'bold', 
                        color: percentage >= 60 ? '#28a745' : '#dc3545' 
                      }}>
                        {percentage}%
                      </div>
                      <div style={{ 
                        fontSize: '1.2em', 
                        fontWeight: 'bold',
                        color: percentage >= 60 ? '#28a745' : '#dc3545' 
                      }}>
                        {grade}
                      </div>
                    </div>
                  </div>

                  <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', 
                    gap: '15px',
                    marginTop: '15px'
                  }}>
                    <div style={{ textAlign: 'center', padding: '10px', backgroundColor: 'white', borderRadius: '4px' }}>
                      <div style={{ fontSize: '1.2em', fontWeight: 'bold' }}>{result.score}</div>
                      <div>Correct Answers</div>
                    </div>
                    
                    <div style={{ textAlign: 'center', padding: '10px', backgroundColor: 'white', borderRadius: '4px' }}>
                      <div style={{ fontSize: '1.2em', fontWeight: 'bold' }}>{result.totalQuestions}</div>
                      <div>Total Questions</div>
                    </div>
                    
                    <div style={{ textAlign: 'center', padding: '10px', backgroundColor: 'white', borderRadius: '4px' }}>
                      <div style={{ fontSize: '1.2em', fontWeight: 'bold' }}>{result.timeTaken}s</div>
                      <div>Time Taken</div>
                    </div>
                  </div>

                  {/* Detailed Results */}
                  <details style={{ marginTop: '15px' }}>
                    <summary style={{ cursor: 'pointer', fontWeight: 'bold' }}>
                      View Detailed Results
                    </summary>
                    <div style={{ marginTop: '10px', padding: '10px', backgroundColor: 'white', borderRadius: '4px' }}>
                      <h5>Question-wise Analysis:</h5>
                      {result.detailedResults && result.detailedResults.length > 0 ? (
                        <ul style={{ paddingLeft: '20px' }}>
                          {result.detailedResults.map((detail, index) => (
                            <li key={index} style={{ marginBottom: '8px' }}>
                              <strong>Q{index + 1}:</strong> {detail.correct ? '✓ Correct' : '✗ Incorrect'}
                              {!detail.correct && detail.selectedAnswer && (
                                <span style={{ color: '#dc3545' }}>
                                  {' '}(Selected: {detail.selectedAnswer})
                                </span>
                              )}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p>No detailed results available.</p>
                      )}
                    </div>
                  </details>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Statistics */}
      <div style={{ marginTop: '30px', padding: '20px', backgroundColor: '#e9ecef', borderRadius: '8px' }}>
        <h3>Overall Statistics</h3>
        {results.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
            <div style={{ textAlign: 'center', padding: '15px', backgroundColor: 'white', borderRadius: '4px' }}>
              <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#007bff' }}>
                {Math.round(results.reduce((sum, result) => sum + calculatePercentage(result.score, result.totalQuestions), 0) / results.length)}%
              </div>
              <div>Average Score</div>
            </div>
            
            <div style={{ textAlign: 'center', padding: '15px', backgroundColor: 'white', borderRadius: '4px' }}>
              <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#28a745' }}>
                {results.filter(result => calculatePercentage(result.score, result.totalQuestions) >= 60).length}
              </div>
              <div>Passing Attempts</div>
            </div>
            
            <div style={{ textAlign: 'center', padding: '15px', backgroundColor: 'white', borderRadius: '4px' }}>
              <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#dc3545' }}>
                {results.filter(result => calculatePercentage(result.score, result.totalQuestions) < 60).length}
              </div>
              <div>Failing Attempts</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default QuizResults;
