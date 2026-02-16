// Sample Data for College Management System

export const studentsData = [
    {
        id: 'STU001',
        name: 'John Doe',
        email: 'john@example.com',
        rollNumber: 'CS201',
        course: 'Bachelor of Computer Science',
        semester: 4,
        marks: {
            'Data Structures': 85,
            'Database Management': 92,
            'Operating Systems': 78,
            'Web Development': 88,
            'Computer Networks': 80
        },
        totalMarks: 423,
        averageMarks: 84.6,
        status: 'Active',
        enrollmentDate: '2022-08-15'
    },
    {
        id: 'STU002',
        name: 'Jane Smith',
        email: 'jane@example.com',
        rollNumber: 'CS202',
        course: 'Bachelor of Computer Science',
        semester: 4,
        marks: {
            'Data Structures': 78,
            'Database Management': 85,
            'Operating Systems': 82,
            'Web Development': 79,
            'Computer Networks': 77
        },
        totalMarks: 401,
        averageMarks: 80.2,
        status: 'Active',
        enrollmentDate: '2022-08-15'
    },
    {
        id: 'STU003',
        name: 'Michael Johnson',
        email: 'michael@example.com',
        rollNumber: 'CS203',
        course: 'Bachelor of Computer Science',
        semester: 4,
        marks: {
            'Data Structures': 90,
            'Database Management': 88,
            'Operating Systems': 95,
            'Web Development': 91,
            'Computer Networks': 89
        },
        totalMarks: 453,
        averageMarks: 90.6,
        status: 'Active',
        enrollmentDate: '2022-08-15'
    },
    {
        id: 'STU004',
        name: 'Sarah Williams',
        email: 'sarah@example.com',
        rollNumber: 'IT201',
        course: 'Bachelor of Information Technology',
        semester: 4,
        marks: {
            'Software Engineering': 72,
            'System Design': 68,
            'IT Security': 75,
            'Cloud Computing': 70,
            'AI & Machine Learning': 65
        },
        totalMarks: 350,
        averageMarks: 70,
        status: 'Active',
        enrollmentDate: '2022-08-15'
    },
    {
        id: 'STU005',
        name: 'Robert Brown',
        email: 'robert@example.com',
        rollNumber: 'CS204',
        course: 'Bachelor of Computer Science',
        semester: 4,
        marks: {
            'Data Structures': 75,
            'Database Management': 82,
            'Operating Systems': 79,
            'Web Development': 76,
            'Computer Networks': 73
        },
        totalMarks: 385,
        averageMarks: 77,
        status: 'Active',
        enrollmentDate: '2022-08-15'
    }
];

export const coursesData = [
    {
        id: 'CS101',
        code: 'CS101',
        title: 'Data Structures',
        credits: 4,
        instructor: 'Dr. David Wilson',
        instructorEmail: 'david@college.edu',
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
        instructorEmail: 'emily@college.edu',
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
        instructorEmail: 'mark@college.edu',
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
        instructorEmail: 'jennifer@college.edu',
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
        instructorEmail: 'robert@college.edu',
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
        instructorEmail: 'smartinez@college.edu',
        description: 'Software development lifecycle, design patterns, and project management.',
        semester: 4,
        prerequisites: 'Programming Fundamentals',
        status: 'Active',
        enrolledStudents: 42,
        capacity: 50
    }
];

export const feesData = [
    {
        id: 'FEE001',
        studentId: 'STU001',
        studentName: 'John Doe',
        semester: 'Fall 2024',
        totalFees: 75000,
        paid: 75000,
        pending: 0,
        balance: 0,
        status: 'Paid',
        dueDate: '2024-09-15',
        paymentDate: '2024-09-10',
        paymentMode: 'Online Transfer'
    },
    {
        id: 'FEE002',
        studentId: 'STU002',
        studentName: 'Jane Smith',
        semester: 'Fall 2024',
        totalFees: 75000,
        paid: 50000,
        pending: 25000,
        balance: 25000,
        status: 'Pending',
        dueDate: '2024-09-15',
        paymentDate: null,
        paymentMode: null
    },
    {
        id: 'FEE003',
        studentId: 'STU003',
        studentName: 'Michael Johnson',
        semester: 'Fall 2024',
        totalFees: 75000,
        paid: 75000,
        pending: 0,
        balance: 0,
        status: 'Paid',
        dueDate: '2024-09-15',
        paymentDate: '2024-09-08',
        paymentMode: 'Check'
    },
    {
        id: 'FEE004',
        studentId: 'STU004',
        studentName: 'Sarah Williams',
        semester: 'Fall 2024',
        totalFees: 70000,
        paid: 35000,
        pending: 35000,
        balance: 35000,
        status: 'Overdue',
        dueDate: '2024-09-15',
        paymentDate: null,
        paymentMode: null
    },
    {
        id: 'FEE005',
        studentId: 'STU005',
        studentName: 'Robert Brown',
        semester: 'Fall 2024',
        totalFees: 75000,
        paid: 75000,
        pending: 0,
        balance: 0,
        status: 'Paid',
        dueDate: '2024-09-15',
        paymentDate: '2024-09-12',
        paymentMode: 'Credit Card'
    }
];

export const users = [
    {
        email: 'student@college.edu',
        password: 'password123',
        name: 'Student User',
        role: 'student',
        studentId: 'STU001'
    },
    {
        email: 'admin@college.edu',
        password: 'admin123',
        name: 'Administrator',
        role: 'admin',
        staffId: 'ADMIN001'
    },
    {
        email: 'faculty@college.edu',
        password: 'faculty123',
        name: 'Faculty Member',
        role: 'faculty',
        facultyId: 'FAC001'
    }
];

// Helper functions
export const getStudentMarks = (studentId) => {
    const student = studentsData.find(s => s.id === studentId);
    return student ? student.marks : null;
};

export const getStudentCourses = (studentId) => {
    return coursesData.filter(course => Math.random() > 0.3);
};

export const getStudentFees = (studentId) => {
    return feesData.find(f => f.studentId === studentId);
};

export const searchStudents = (query) => {
    const lowerQuery = query.toLowerCase();
    return studentsData.filter(student =>
        student.name.toLowerCase().includes(lowerQuery) ||
        student.rollNumber.toLowerCase().includes(lowerQuery) ||
        student.email.toLowerCase().includes(lowerQuery)
    );
};
