# API Monitoring System

## Overview

API Monitoring System is a backend application built with Node.js, Express.js, and MongoDB that monitors website/API availability, tracks response times, stores monitoring logs, calculates uptime statistics, and performs automatic monitoring using cron jobs.

---

## Features

* Create, update, delete, and manage monitors
* Check website/API status
* Track response times
* Store monitoring logs in MongoDB
* Calculate uptime statistics
* Automatic monitoring using cron jobs
* RESTful API architecture

---

## Tech Stack

* Node.js
* Express.js
* MongoDB Atlas
* Mongoose
* Axios
* Node-Cron
* Git & GitHub

---

## Project Structure

```text
├── config
│   └── db.js

├── controllers
│   └── monitorcontroller.js

├── jobs
│   └── monitorjob.js

├── model
│   ├── monitor.js
│   └── monitorlog.js

├── routes
│   └── monitorroutes.js

├── services
│   └── monitorservice.js

├── app.js
├── server.js
├── package.json
```

## Installation

Clone the repository:

```bash
git clone https://github.com/noobcoder0001/api-monitoring-system.git
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Run the server:

```bash
npm start
```

Or:

```bash
npx nodemon server.js
```

---

## API Endpoints

### Create Monitor

```http
POST /api/monitor
```

### Get All Monitors

```http
GET /api/monitor
```

### Get Monitor By ID

```http
GET /api/monitor/:id
```

### Update Monitor

```http
PUT /api/monitor/:id
```

### Delete Monitor

```http
DELETE /api/monitor/:id
```

### Check Monitor

```http
GET /api/monitor/check/:id
```

### Get Monitor Logs

```http
GET /api/monitor/:id/logs
```

### Get Monitor Statistics

```http
GET /api/monitor/:id/stats
```

---

## Example Statistics Response

```json
{
  "totalchecks": 50,
  "successfullchecks": 48,
  "failedchecks": 2,
  "uptime": 96
}
```

---

## Future Improvements

* Email alerts when a website is down
* Dashboard UI
* User authentication
* Multi-user support
* Deployment on cloud platforms

---

## Author

Indra Mohan Singh

GitHub: https://github.com/noobcoder0001

```
```
