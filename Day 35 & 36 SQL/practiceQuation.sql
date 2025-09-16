-- practice q1

-- create database
create database college;

use college;
-- create table
create table teacher(
	id int primary key,
    name varchar(50),
    subject varchar(50),
    salary int
    );
    
-- inser the values in the table
insert into teacher
values
		(23,"ajay","math",50000),
        (47,"bharat","english",60000),
        (18,"chetan","chemistry",45000),
        (9,"divya","physics",75000);
        
-- print the table
select * from teacher;

-- practice q2

-- print the teachers whos salary is grater than 50000
select name, salary from teacher
where salary>50000;

-- change column name salary to ctc
alter table teacher
change column salary ctc int;

-- update ctc (salary) by 25%
update teacher
set ctc=ctc +(0.25)*ctc;

-- add new column is city their default value is Gurgaoun
alter table teacher
add column city varchar(50) default "Gurgaoun";

-- delete the column ctc(salary)
alter table teacher
drop column ctc;

select * from teacher;


--  ------- next pracice quation

-- create the student table
create table student(roll_no int, name varchar(25), city varchar(25),marks int);

-- insert the values in the student table 
insert into student
values
		(110,"adam","Delhi",76),
        (108,"bob","mumbai",65),
        (124,"casey","pune",94),
        (112,"duke","pune",80);
        
-- select the students who score 75+
select * from student
where marks>75;

-- find the name of all city where student are from 
select city from student 
group by city;

-- find the max marks of students from each city
select city, max(marks) from student
group by city;

-- average of the class 
select avg(marks) from student;

-- add new column grade assign the grade
alter table student
add column grade varchar(5);

update student 
set grade ="O"
where marks>=80;  

update student 
set grade ="A"
where marks>=70 AND marks<80;

update student 
set grade ="B"
where marks>=60 AND marks<70;

select *  from student;
