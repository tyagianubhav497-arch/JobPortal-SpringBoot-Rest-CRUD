# Job Portal Application

A backend-focused Job Portal application built using Spring Boot, Spring Data JPA, Hibernate, Spring Security, and PostgreSQL. It provides REST APIs for managing and searching job postings, with a React.js frontend.

## Features

* Job post CRUD operations
* Keyword-based job search
* RESTful APIs
* PostgreSQL persistence
* JWT-based Authentication and Authorization
* BCrypt password encryption
* Stateless authentication
* Dockerized backend

## Tech Stack

**Backend:** Java, Spring Boot, Spring Data JPA, Hibernate, Spring Security, REST APIs, PostgreSQL

**Frontend:** React.js, Axios, React Router, Material UI

**DevOps:** Docker, Docker Compose, Dockerfile

## Security

* JWT-based Authentication and Authorization
* Spring Security integration
* Custom `UserDetailsService` with `UserPrincipal`
* `DaoAuthenticationProvider` for authentication
* BCrypt password hashing
* Stateless session management
* Protected REST API endpoints

## Dockerization

The Spring Boot backend is containerized using Docker.

* Dockerfile for building the application image
* Docker Compose for managing application and database services
* Containerized backend execution

## API Endpoints

| Method | Endpoint                      | Description       |
| ------ | ----------------------------- | ----------------- |
| GET    | `/jobPosts`                   | Get all job posts |
| GET    | `/jobPost/{id}`               | Get job by ID     |
| GET    | `/jobPosts/keyword/{keyword}` | Search jobs       |
| POST   | `/jobPost`                    | Create job        |
| PUT    | `/jobPost`                    | Update job        |
| DELETE | `/jobPost/{id}`               | Delete job        |

## Learning Outcomes

* REST API development with Spring Boot
* JPA/Hibernate and PostgreSQL integration
* JWT authentication with Spring Security
* Password encryption using BCrypt
* Stateless API security
* Docker and Docker Compose
* API testing and debugging

## Future Improvements

* Role-based access control
* Pagination and sorting
* Cloud deployment

## Author

Anubhav Tyagi
