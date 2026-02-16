// Courses Component
const { useState } = React;

function CoursesPage({ user }) {
    const [courses] = useState([
        {
            id: 'CS101',
            code: 'CS101',
            title: 'Data Structures',
            credits: 4,
            instructor: 'Dr. David Wilson',
            description: 'Comprehensive study of data structures including arrays, linked lists, stacks, queues, and trees.',
            semester: 4,
            prerequisites: 'Programming Basics',
            status: 'Active',
            enrolledStudents: 45,
            capacity: 60
        },
        {
            id: 'CS102',
            code: 'CS102',
            title: 'Database Management',
            credits: 4,
            instructor: 'Prof. Emily Taylor',
            description: 'Introduction to database design, SQL programming, and database administration.',
            semester: 4,
            prerequisites: 'Data Structures',
            status: 'Active',
            enrolledStudents: 52,
            capacity: 60
        },
        {
            id: 'CS103',
            code: 'CS103',
            title: 'Operating Systems',
            credits: 3,
            instructor: 'Prof. Mark Anderson',
            description: 'Study of operating system concepts including processes, memory management, and file systems.',
            semester: 4,
            prerequisites: 'Computer Architecture',
            status: 'Active',
            enrolledStudents: 48,
            capacity: 60
        },
        {
            id: 'CS104',
            code: 'CS104',
            title: 'Web Development',
            credits: 3,
            instructor: 'Prof. Jennifer Lee',
            description: 'Full-stack web development using HTML, CSS, JavaScript, and modern frameworks.',
            semester: 4,
            prerequisites: 'Programming Basics',
            status: 'Active',
            enrolledStudents: 55,
            capacity: 60
        },
        {
            id: 'CS105',
            code: 'CS105',
            title: 'Computer Networks',
            credits: 4,
            instructor: 'Dr. Robert Garcia',
            description: 'Fundamentals of computer networking, protocols, and network security.',
            semester: 4,
            prerequisites: 'Data Structures',
            status: 'Active',
            enrolledStudents: 50,
            capacity: 60
        },
        {
            id: 'IT101',
            code: 'IT101',
            title: 'Software Engineering',
            credits: 4,
            instructor: 'Prof. Sarah Martinez',
            description: 'Software development lifecycle, design patterns, and project management.',
            semester: 4,
            prerequisites: 'Programming Fundamentals',
            status: 'Active',
            enrolledStudents: 42,
            capacity: 50
        }
    ]);

    const [searchQuery, setSearchQuery] = useState('');
    const [selectedSemester, setSelectedSemester] = useState('');

    const filteredCourses = courses.filter(course =>
        (course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
         course.code.toLowerCase().includes(searchQuery.toLowerCase())) &&
        (!selectedSemester || course.semester.toString() === selectedSemester)
    );

    const getStatusColor = (status) => {
        switch (status) {
            case 'Active':
                return 'active';
            case 'Inactive':
                return 'inactive';
            case 'Upcoming':
                return 'upcoming';
            default:
                return 'active';
        }
    };

    const getFirstLetter = (name) => name.charAt(0).toUpperCase();

    return (
        <div className="container">
            <div className="courses-container">
                <div className="courses-header">
                    <h2>All Courses</h2>
                    <div className="courses-filter">
                        <input
                            type="text"
                            placeholder="Search courses..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        <select
                            value={selectedSemester}
                            onChange={(e) => setSelectedSemester(e.target.value)}
                        >
                            <option value="">All Semesters</option>
                            <option value="4">Semester 4</option>
                            <option value="3">Semester 3</option>
                        </select>
                    </div>
                </div>

                {filteredCourses.length > 0 ? (
                    <div className="courses-grid">
                        {filteredCourses.map(course => (
                            <div key={course.id} className="course-card">
                                <div className="course-header">
                                    <div>
                                        <div className="course-code">{course.code}</div>
                                        <div className="course-title">{course.title}</div>
                                    </div>
                                    <div className="course-credits">{course.credits} Credits</div>
                                </div>
                                <div className="course-body">
                                    <p style={{ fontSize: '13px', color: '#7f8c8d', marginBottom: '15px' }}>
                                        {course.description}
                                    </p>
                                    <div className="course-detail">
                                        <label>Instructor</label>
                                        <div className="course-instructor">
                                            <div className="instructor-avatar">
                                                {getFirstLetter(course.instructor)}
                                            </div>
                                            <div className="course-detail-value">
                                                {course.instructor}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="course-detail">
                                        <label>Prerequisite</label>
                                        <div className="course-detail-value">{course.prerequisites}</div>
                                    </div>
                                    <div className="course-detail">
                                        <label>Enrollment</label>
                                        <div className="course-detail-value">
                                            {course.enrolledStudents} / {course.capacity} students
                                        </div>
                                    </div>
                                    <span className={`course-status ${getStatusColor(course.status)}`}>
                                        {course.status}
                                    </span>
                                    <div className="course-actions">
                                        <button className="btn-primary">Enroll</button>
                                        <button className="btn-primary">Details</button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="no-results">
                        <div className="no-results-icon">📚</div>
                        <h3>No Courses Found</h3>
                        <p>Try searching with different keywords</p>
                    </div>
                )}
            </div>
        </div>
    );
}

window.CoursesPage = CoursesPage;
