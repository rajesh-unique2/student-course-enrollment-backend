create database task_1;
use task_1;
create table students (
	stu_id int primary key auto_increment,
	name varchar(25) not null,
    email varchar(50) unique not null,
    phone varchar(10) not null,
    dept varchar(25) not null
);
create table courses (
	c_id int primary key auto_increment,
    c_name varchar(25) not null,
    credits int not null,
    description varchar(100) 
);
create table enrollments (
	enroll_id int primary key auto_increment,
    stu_id int not null,
    c_id int not null,
    enroll_date date default (current_date),
    foreign key (stu_id) references students(stu_id) on delete cascade,
    foreign key (c_id) references courses(c_id) on delete cascade
);
INSERT INTO students (name, email, phone, dept) VALUES
('Rajesh', 'rajesh@gmail.com', '9876543210', 'CSE'),
('Arun', 'arun@gmail.com', '9876543211', 'ECE'),
('Karthik', 'karthik@gmail.com', '9876543212', 'IT'),
('Vijay', 'vijay@gmail.com', '9876543213', 'CSE'),
('Suresh', 'suresh@gmail.com', '9876543214', 'EEE');

INSERT INTO courses (c_name, credits, description) VALUES
('Java Programming', 4, 'Learn Java programming'),
('Database Systems', 3, 'Learn database concepts'),
('Web Development', 4, 'Learn web development'),
('Computer Networks', 3, 'Learn networking concepts'),
('Operating Systems', 4, 'Learn operating systems');

INSERT INTO enrollments (stu_id, c_id) VALUES
(1, 1),
(2, 2),
(3, 3),
(4, 4),
(5, 5);