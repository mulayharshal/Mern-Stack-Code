create database college;

USE college;

CREATE TABLE student(
	roll_no INT,
    name VARCHAR(50),
    age INT
);

INSERT INTO student
VALUES
	(101,"harshal",21),
    (102,"mulay",20);
    
    
SELECT * FROM student;

SHOW databases;

show tables;

CREATE DATABASE instagram;
USE instagram;

CREATE TABLE user(
	id INT PRIMARY KEY,
    age int,
    name VARCHAR(30) NOT NULL,
    email  VARCHAR(50) UNIQUE,
    followers INT DEFAULT 0,
    following INT,
    constraint age_check CHECK (age>=13)  
);
create table post (
	id int ,
    content varchar(50),
    user_id int,
    foreign key (user_id) references user(id)
);

insert into user
 (id, age, name,email,followers,following)
 values
 (101,20,"harshal","harsh123@gmail.com",200,300),
 (102,21,"mulay","mulay123@gmail.com",300,400),
 (103,20,"hm","hm54@gmail.com",300,400),
 (104,24,"mh","mh53@gmail.com",300,400);
 
select id, name, age from user;
select * from user;
select distinct age from user;


-- where 
select name, followers from user
where followers>=300;

select name, age from user
where age+1=21;

select name ,age , followers from user
where age >20 OR followers >=300;

select name ,age  from user
where age between 21 and 25;

-- limit
select  name, age from user 
where age >15 
limit 2;

-- Order by

select * from user
order by age asc;


-- Aggrigate function

select max(age)
from user;

select count(age)
from user
where age=20;  

select avg(age)
from user;

select sum(followers)
from user;

-- Group by clause

select  age, count(id) from user group by age;

-- having clause

select age , max(followers)
from user
group by age
having max(followers)>200;

-- general order

select age , max(followers)
from user
group by age
having max(followers)>200
order by age desc;

-- table queries

-- update table

set SQL_SAFE_UPDATES =0;

update user 
set followers=600
where age=20;

select *from user ;

-- delete 
 delete from user
 where age=24;
 
 
 -- alter

-- -- add column table

alter table user 
add column city varchar(25) default "pune";

-- -- drop column  

alter table user 
drop column age;

-- rename table

alter table user
rename to instauser;

alter table instauser
rename to user;

-- -- change column

alter table user 
change column followers subs int default 0;

-- -- modify table  column

alter table user 
modify subs int default 5;

-- truncate 

truncate table user;

drop table post;

select * from user;
select * from post;