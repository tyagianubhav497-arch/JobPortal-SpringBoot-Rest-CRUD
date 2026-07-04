# Job Portal Application

A backend-focused Job Portal application built using Spring Boot, Spring Data JPA, Hibernate, and PostgreSQL. The project exposes RESTful APIs for managing job postings and performing keyword-based searches, while a React.js frontend is used for consuming these APIs.

## Features

- Create new job postings
- View all available jobs
- Update existing job postings
- Delete job postings
- Search jobs using keywords
- REST API based architecture
- Persistent data storage using PostgreSQL

## Tech Stack

### Backend
- Java
- Spring Boot
- Spring Data JPA
- Hibernate
- REST APIs
- PostgreSQL

### Frontend
- React.js
- Axios
- React Router
- Material UI

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/jobPosts` | Retrieve all job posts |
| GET | `/jobPost/{id}` | Retrieve a job post by ID |
| GET | `/jobPosts/keyword/{keyword}` | Search job posts using keywords |
| POST | `/jobPost` | Create a new job post |
| PUT | `/jobPost` | Update an existing job post |
| DELETE | `/jobPost/{id}` | Delete a job post |

## Learning Outcomes

This project helped me gain practical experience in:

- Designing and developing RESTful APIs using Spring Boot
- Implementing CRUD operations using Spring Data JPA and Hibernate
- Integrating PostgreSQL with Spring Boot applications
- Handling JSON data exchange between frontend and backend
- Building and consuming APIs in a full-stack environment
- Debugging API requests and entity mapping issues

## Future Improvements

- JWT Authentication and Authorization
- Role-based access control
- Pagination and sorting support
- Docker containerization
- Cloud deployment

## Author

Anubhav Tyagi
