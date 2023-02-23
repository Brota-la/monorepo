# Brota.la URL Shortener

Brota.la is a URL shortening service aimed at young people in Brazil. It allows users to shorten long URLs and track clicks on those shortened links. Additionally, it has an A/B testing feature that lets users test different versions of their landing pages to see which one performs better.

## Tech Stack

- Backend: Node.js
- Frontend: React
- Database: MongoDB
- Cloud provider: AWS
- Authentication: Cognito

## Features

- User registration and authentication
- URL shortening and redirection
- Click tracking and reporting
- A/B testing with customizable landing pages

## Backend Functionality

### URL Shortening

A POST request to the endpoint `/api/shorten` with a long URL in the request body will create a new short URL and save it to the database. The response will include the short URL and a unique ID for tracking clicks.

### Redirection

A GET request to the short URL endpoint `/api/:id` will redirect the user to the corresponding long URL. The server will also log the click in the database.

### Click Tracking and Reporting

The server will record clicks on each shortened URL in the database, along with the timestamp and IP address of the user. Users can view click statistics and reports in their dashboard.

### A/B Testing

Users can create A/B tests for their landing pages in the dashboard by specifying different versions of the page and a metric to track. The server will split traffic between the different versions and track the chosen metric for each one. Users can view the results of their tests in real-time in the dashboard.

## Frontend Functionality

The frontend will allow users to register and log in to their accounts, create and manage shortened URLs, view click statistics and reports, and set up A/B tests for their landing pages.

## Conclusion

The Brota.la URL shortener aims to provide a simple and user-friendly service for young people in Brazil who need to share links quickly and easily. With its focus on tracking and A/B testing, it also offers a valuable tool for businesses and marketers looking to optimize their online campaigns.
