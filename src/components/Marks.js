// Student Marks Component
const { useState } = React;

function StudentMarks({ user }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [marksData] = useState({
        'Data Structures': 85,
        'Database Management': 92,
        'Operating Systems': 78,
        'Web Development': 88,
        'Computer Networks': 80
    });

    const getGradeBadge = (marks) => {
        if (marks >= 90) return { class: 'excellent', text: 'Excellent' };
        if (marks >= 80) return { class: 'good', text: 'Good' };
        if (marks >= 70) return { class: 'average', text: 'Average' };
        return { class: 'poor', text: 'Poor' };
    };

    const filteredMarks = Object.entries(marksData).filter(([course]) =>
        course.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const totalMarks = Object.values(marksData).reduce((a, b) => a + b, 0);
    const averageMarks = (totalMarks / Object.values(marksData).length).toFixed(1);

    return (
        <div className="container">
            <div className="marks-container">
                <div className="marks-header">
                    <h2>Student Marks Details</h2>
                    <div className="search-box">
                        <input
                            type="text"
                            placeholder="Search course..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        <button className="btn-primary">Search</button>
                    </div>
                </div>

                <div className="marks-summary">
                    <div className="summary-box average">
                        <div className="summary-label">Average Marks</div>
                        <div className="summary-value">{averageMarks}%</div>
                    </div>
                    <div className="summary-box high">
                        <div className="summary-label">Total Marks</div>
                        <div className="summary-value">{totalMarks}</div>
                    </div>
                    <div className="summary-box">
                        <div className="summary-label">Courses Registered</div>
                        <div className="summary-value">{Object.keys(marksData).length}</div>
                    </div>
                </div>

                {filteredMarks.length > 0 ? (
                    <table className="marks-table">
                        <thead>
                            <tr>
                                <th>Course Name</th>
                                <th>Marks Obtained</th>
                                <th>Grade</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredMarks.map(([course, marks]) => {
                                const grade = getGradeBadge(marks);
                                return (
                                    <tr key={course}>
                                        <td>{course}</td>
                                        <td>
                                            <span className={marks >= 80 ? 'marks-good' : marks >= 70 ? 'marks-average' : 'marks-poor'}>
                                                {marks}/100
                                            </span>
                                        </td>
                                        <td>
                                            <span className={`marks-badge ${grade.class}`}>
                                                {grade.text}
                                            </span>
                                        </td>
                                        <td>✓ Completed</td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                ) : (
                    <div className="no-results">
                        <div className="no-results-icon">📋</div>
                        <h3>No Marks Found</h3>
                        <p>Try searching with a different course name</p>
                    </div>
                )}
            </div>
        </div>
    );
}

window.StudentMarks = StudentMarks;
