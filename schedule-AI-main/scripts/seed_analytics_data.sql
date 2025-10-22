-- Seed database with sample data for analytics
INSERT INTO students (name, email, student_id, department, year) VALUES
('Alice Johnson', 'alice.johnson@university.edu', 'STU001', 'Computer Science', 3),
('Bob Smith', 'bob.smith@university.edu', 'STU002', 'Mathematics', 2),
('Carol Davis', 'carol.davis@university.edu', 'STU003', 'Physics', 4),
('David Wilson', 'david.wilson@university.edu', 'STU004', 'Computer Science', 1),
('Emma Brown', 'emma.brown@university.edu', 'STU005', 'Mathematics', 3);

INSERT INTO subjects (name, code, department, credits) VALUES
('Data Structures', 'CS101', 'Computer Science', 4),
('Calculus II', 'MATH201', 'Mathematics', 3),
('Quantum Physics', 'PHY301', 'Physics', 4),
('Database Systems', 'CS301', 'Computer Science', 3),
('Linear Algebra', 'MATH301', 'Mathematics', 3);

INSERT INTO attendance_records (student_id, subject_id, date, status) VALUES
(1, 1, CURRENT_DATE - INTERVAL '7 days', 'present'),
(1, 1, CURRENT_DATE - INTERVAL '6 days', 'absent'),
(1, 1, CURRENT_DATE - INTERVAL '5 days', 'present'),
(2, 2, CURRENT_DATE - INTERVAL '7 days', 'present'),
(2, 2, CURRENT_DATE - INTERVAL '6 days', 'present'),
(3, 3, CURRENT_DATE - INTERVAL '7 days', 'absent'),
(4, 1, CURRENT_DATE - INTERVAL '7 days', 'present'),
(5, 2, CURRENT_DATE - INTERVAL '7 days', 'absent');

INSERT INTO predictions (student_id, subject_id, predicted_attendance, risk_level, prediction_date) VALUES
(1, 1, 75.5, 'medium', CURRENT_DATE),
(2, 2, 92.3, 'low', CURRENT_DATE),
(3, 3, 45.2, 'high', CURRENT_DATE),
(4, 1, 88.7, 'low', CURRENT_DATE),
(5, 2, 67.8, 'medium', CURRENT_DATE);

INSERT INTO alerts (student_id, subject_id, alert_type, message, severity) VALUES
(3, 3, 'low_attendance', 'Student attendance below 50% threshold', 'high'),
(1, 1, 'declining_trend', 'Attendance showing declining pattern', 'medium'),
(5, 2, 'missed_classes', 'Multiple consecutive absences detected', 'medium');
