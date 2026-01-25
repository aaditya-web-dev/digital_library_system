📚 Digital Library System

A web-based Digital Library System built using Django, Django REST Framework (DRF), JWT Authentication, and MySQL.
It enables students to access approved digital library resources 24×7, while giving admins full control over users, books, and requests.

✨ Key Highlights

🔐 Secure JWT-based authentication

👨‍🎓 Student & 🛠️ Admin role separation

📖 Digital book request & approval workflow

🌐 24×7 remote access to approved books

📂 PDF upload & controlled access

⚡ RESTful APIs with Django REST Framework

🚀 Features
👨‍🎓 Student Features

Student registration (admin approval required)

Secure login using JWT

Browse available books

Request books online

View request status (Pending / Approved / Rejected)

Access approved digital book PDFs

Secure logout

🛠️ Admin Features

Approve or reject student registrations

Manage books (Create, Read, Update, Delete)

Manage authors and streams

Approve or reject book requests

Upload & share digital book PDFs

Monitor issued and returned books

🔐 Security Features

JWT Access & Refresh tokens

Role-based access control

Protected API endpoints

Secure password validation

🏗️ Tech Stack
Backend

Python 3.10+

Django

Django REST Framework

Simple JWT

Frontend

HTML

CSS

JavaScript

Database

MySQL

Tools & Utilities

VS Code

Postman

MySQL Workbench

Git & GitHub

📁 Project Structure
digital-library-system/
│
├── accounts/          # Authentication & user management
├── library/           # Books, authors, streams, requests
├── media/             # Uploaded PDF files
├── templates/         # HTML templates
├── static/            # CSS & JavaScript
├── manage.py
├── requirements.txt
└── README.md

⚙️ Installation & Setup
1️⃣ Clone the Repository
git clone https://github.com/your-username/digital-library-system.git
cd digital-library-system

2️⃣ Create Virtual Environment (Recommended)
python -m venv env


Activate it:

Windows

env\Scripts\activate


Linux / macOS

source env/bin/activate

3️⃣ Install Dependencies
pip install -r requirements.txt


Or manually:

pip install django djangorestframework djangorestframework-simplejwt mysqlclient

4️⃣ Configure MySQL Database

Update settings.py:

DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.mysql',
        'NAME': 'digital_library',
        'USER': 'root',
        'PASSWORD': 'your_password',
        'HOST': 'localhost',
        'PORT': '3306',
    }
}

5️⃣ Run Migrations
python manage.py makemigrations
python manage.py migrate

6️⃣ Create Admin User
python manage.py createsuperuser

7️⃣ Run Development Server
python manage.py runserver


Visit:

http://127.0.0.1:8000/

🔑 Authentication (JWT)

Login generates Access Token & Refresh Token

Include token in API requests:

Authorization: Bearer <access_token>

📊 Modules Overview
Module	Description
Authentication	JWT login, logout, password management
Student Module	Register, browse books, request & access
Admin Module	User approval, book management, request approval
Book Module	CRUD operations, PDF handling
Request Module	Issue, approve, return & overdue tracking
🧪 Testing

✅ Unit Testing

✅ Integration Testing

✅ User Acceptance Testing (UAT)

All major workflows tested:

Registration → Approval → Book Request → PDF Access

Admin CRUD operations

JWT security & authorization

📈 Future Enhancements

📧 Email / SMS notifications

🔍 Advanced search & filters

📊 Analytics & reports

📱 Mobile app integration

🤖 AI-based book recommendations

📜 License

This project is developed for academic purposes
as part of the Master of Computer Applications (MCA) program.

👤 Author

Aaditya Pandey
🎓 MCA Student
🏫 Banarsidas Chandiwala Institute of Information Technology
🎓 Guru Gobind Singh Indraprastha University
