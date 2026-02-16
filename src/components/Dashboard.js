// Dashboard Component
const { useState } = React;

function Dashboard({ user }) {
    return (
        <div className="dashboard-container">
            <div className="container">
                <div className="dashboard-header">
                    <h1>Welcome, {user.name}! 👋</h1>
                    <p>Your College Management System Dashboard</p>
                </div>

                <div className="stats-grid">
                    <div className="stat-box">
                        <div className="stat-number">85</div>
                        <div className="stat-label">Average Grade</div>
                    </div>
                    <div className="stat-box average">
                        <div className="stat-number">5</div>
                        <div className="stat-label">Enrolled Courses</div>
                    </div>
                    <div className="stat-box high">
                        <div className="stat-number">₹75,000</div>
                        <div className="stat-label">Total Fees Paid</div>
                    </div>
                    <div className="stat-box low">
                        <div className="stat-number">4.0</div>
                        <div className="stat-label">Current Semester</div>
                    </div>
                </div>

                <div className="dashboard-content">
                    <div className="dashboard-card" onClick={() => {
                        window.location.hash = 'marks';
                    }}>
                        <div className="dashboard-card-icon">📊</div>
                        <h3>Student Marks</h3>
                        <p>View your academic performance and marks for all courses</p>
                        <button className="btn-primary">View Marks</button>
                    </div>

                    <div className="dashboard-card" onClick={() => {
                        window.location.hash = 'courses';
                    }}>
                        <div className="dashboard-card-icon">📚</div>
                        <h3>Courses</h3>
                        <p>Explore all available courses and course details</p>
                        <button className="btn-primary">View Courses</button>
                    </div>

                    <div className="dashboard-card" onClick={() => {
                        window.location.hash = 'fees';
                    }}>
                        <div className="dashboard-card-icon">💰</div>
                        <h3>Fee Details</h3>
                        <p>Check your fee payment status and outstanding balance</p>
                        <button className="btn-primary">View Fees</button>
                    </div>

                    <div className="dashboard-card">
                        <div className="dashboard-card-icon">📝</div>
                        <h3>Attendance</h3>
                        <p>Monitor your class attendance and absentee records</p>
                        <button className="btn-primary">View Attendance</button>
                    </div>
                </div>
            </div>
        </div>
    );
}

window.Dashboard = Dashboard;
