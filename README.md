<p align="center"><a href="https://laravel.com" target="_blank"><img src="https://raw.githubusercontent.com/laravel/art/master/logo-lockup/5%20SVG/2%20CMYK/1%20Full%20Color/laravel-logolockup-cmyk-red.svg" width="400"></a></p>

<p align="center">
<a href="https://travis-ci.org/laravel/framework"><img src="https://travis-ci.org/laravel/framework.svg" alt="Build Status"></a>
<a href="https://packagist.org/packages/laravel/framework"><img src="https://img.shields.io/packagist/dt/laravel/framework" alt="Total Downloads"></a>
<a href="https://packagist.org/packages/laravel/framework"><img src="https://img.shields.io/packagist/v/laravel/framework" alt="Latest Stable Version"></a>
<a href="https://packagist.org/packages/laravel/framework"><img src="https://img.shields.io/packagist/l/laravel/framework" alt="License"></a>
</p>

## 📋 Backend Development Progress

### ✅ Authentication & Login System
- [x] **Login Backend - COMPLETE**
  - [x] User authentication with email & password
  - [x] Remember Me functionality
  - [x] Session management
  - [x] Login history tracking (LoginLog model)
  - [x] User profiles with login count
  - [x] Role-based access (admin/faculty/student)
  - [x] API endpoints for login data
  - [x] Test users seeded in database
  - [x] LoginController with all methods
  - [x] Routes configured
  - [x] Frontend login view

### 🔄 Other Features (Mark as Complete)
- [x] **Dashboard Backend - COMPLETE**
  - [x] Real-time data from database
  - [x] Student statistics and counts
  - [x] Faculty statistics and counts
  - [x] Course and department statistics
  - [x] Students per course chart data
  - [x] Faculty per department chart data
  - [x] API endpoint for dashboard data
  - [x] API endpoint for detailed statistics
  - [x] Frontend integration with API
  - [x] Dynamic chart rendering
  
- [x] **Student Management Backend - COMPLETE**
  - [x] CRUD operations
  - [x] Student profiles
  - [x] Course enrollment
  - [x] Department assignment
  - [x] Photo upload functionality
  
- [x] **Faculty Management Backend - COMPLETE**
  - [x] CRUD operations (Create, Read, Update, Delete)
  - [x] Faculty profiles with full details
  - [x] Department assignment
  - [x] Position/designation management
  - [x] Experience tracking
  - [x] Status management (active/inactive)
  - [x] Search and filter functionality
  - [x] Statistics API endpoint
  - [x] Form validation (StoreFacultyRequest, UpdateFacultyRequest)
  - [x] Database migration created
  - [x] Sample data seeded (12 faculty members)
  
- [ ] **Course Management Backend**
  - [ ] CRUD operations
  - [ ] Course details
  - [ ] Department linking
  
- [ ] **Department Management Backend**
  - [ ] CRUD operations
  - [ ] Department details

### 📝 Test Credentials
```
Admin:    admin@gmail.com    / admin123
Faculty:  faculty@gmail.com  / faculty123
Student:  student@gmail.com  / student123
```

### 🔗 API Endpoints

#### Authentication APIs (All in `/routes/api.php`)
- `POST /api/login` - Authenticate user (with login tracking)
- `POST /api/logout` - Logout user
- `POST /api/register` - Register new user

#### Dashboard APIs
- `GET /api/dashboard/data` - Get dashboard summary data (cards + charts)
- `GET /api/dashboard/statistics` - Get detailed statistics for all entities

#### Login Logs APIs
- `GET /api/login-logs` - Get all login logs (JSON)
- `GET /api/my-logins` - Get current user login history
- `GET /api/test-backend` - Test backend configuration and status

#### Student APIs
- `GET /api/students` - Get all students
- `GET /api/students/stats` - Get student statistics
- `GET /api/students/options` - Get courses and departments for dropdowns
- `GET /api/students/{id}` - Get single student
- `POST /api/students` - Create new student
- `PUT /api/students/{id}` - Update student
- `DELETE /api/students/{id}` - Delete student

#### Faculty APIs
- `GET /api/faculty` - Get all faculty
- `GET /api/faculty/stats` - Get faculty statistics
- `POST /api/faculty` - Create new faculty
- `PUT /api/faculty/{id}` - Update faculty
- `DELETE /api/faculty/{id}` - Delete faculty

### 🌐 Web Routes (UI)
- `GET /login` - Login page
- `GET /dashboard` - Dashboard page
- `GET /faculty` - Faculty management page
- `GET /student` - Student management page
- `GET /login-logs` - Login history page

---

## About Laravel

Laravel is a web application framework with expressive, elegant syntax. We believe development must be an enjoyable and creative experience to be truly fulfilling. Laravel takes the pain out of development by easing common tasks used in many web projects, such as:


## Note on Scripts Directory

The scripts directory has been renamed to remove the helper scripts from their original path. This change serves as a fallback when delete operations fail.
Laravel is accessible, powerful, and provides tools required for large, robust applications.

## Learning Laravel

Laravel has the most extensive and thorough [documentation](https://laravel.com/docs) and video tutorial library of all modern web application frameworks, making it a breeze to get started with the framework.

If you don't feel like reading, [Laracasts](https://laracasts.com) can help. Laracasts contains over 1500 video tutorials on a range of topics including Laravel, modern PHP, unit testing, and JavaScript. Boost your skills by digging into our comprehensive video library.

## Laravel Sponsors

We would like to extend our thanks to the following sponsors for funding Laravel development. If you are interested in becoming a sponsor, please visit the Laravel [Patreon page](https://patreon.com/taylorotwell).

### Premium Partners

- **[Vehikl](https://vehikl.com/)**
- **[Tighten Co.](https://tighten.co)**
- **[Kirschbaum Development Group](https://kirschbaumdevelopment.com)**
- **[64 Robots](https://64robots.com)**
- **[Cubet Techno Labs](https://cubettech.com)**
- **[Cyber-Duck](https://cyber-duck.co.uk)**
- **[Many](https://www.many.co.uk)**
- **[Webdock, Fast VPS Hosting](https://www.webdock.io/en)**
- **[DevSquad](https://devsquad.com)**
- **[Curotec](https://www.curotec.com/services/technologies/laravel/)**
- **[OP.GG](https://op.gg)**
- **[WebReinvent](https://webreinvent.com/?utm_source=laravel&utm_medium=github&utm_campaign=patreon-sponsors)**
- **[Lendio](https://lendio.com)**

## Contributing

Thank you for considering contributing to the Laravel framework! The contribution guide can be found in the [Laravel documentation](https://laravel.com/docs/contributions).

## Code of Conduct

In order to ensure that the Laravel community is welcoming to all, please review and abide by the [Code of Conduct](https://laravel.com/docs/contributions#code-of-conduct).

## Security Vulnerabilities

If you discover a security vulnerability within Laravel, please send an e-mail to Taylor Otwell via [taylor@laravel.com](mailto:taylor@laravel.com). All security vulnerabilities will be promptly addressed.

## License

The Laravel framework is open-sourced software licensed under the [MIT license](https://opensource.org/licenses/MIT).
