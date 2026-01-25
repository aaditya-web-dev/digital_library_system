# 📚 Digital Library System

A web-based **Digital Library System** built using **Django**, **Django REST Framework (DRF)**, **JWT Authentication**, and **MySQL**.  
It enables students to access approved digital library resources **24×7**, while giving admins full control over users, books, and requests.

---

## ✨ Key Highlights

- 🔐 Secure JWT-based authentication  
- 👨‍🎓 Student & 🛠️ Admin role separation  
- 📘 Digital book request & approval workflow  
- 🌐 24×7 remote access to approved books  
- 📂 PDF upload & controlled access  
- ⚡ RESTful APIs with Django REST Framework  

---

## 🚀 Features

### 👨‍🎓 Student Features
- Student registration (admin approval required)
- Secure login using JWT
- Browse available books
- Request books online
- View request status (Pending / Approved / Rejected)
- Access approved digital book PDFs
- Secure logout

### 🛠️ Admin Features
- Approve or reject student registrations
- Manage books (Create, Read, Update, Delete)
- Manage authors and streams
- Approve or reject book requests
- Upload and manage book PDFs

---

## 🧰 Tech Stack

- **Backend:** Django, Django REST Framework
- **Authentication:** JWT (Simple JWT)
- **Database:** MySQL
- **Frontend:** HTML, CSS, JavaScript
- **Version Control:** Git & GitHub

---

## 📁 Project Structure

```bash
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
```


## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/aaditya-web-dev/digital_library_system.git
cd digital-library-system
```

### 2️⃣ Create Virtual Environment (Recommended)
```bash
python -m venv env
```

Activate it:

Windows
```bash
env\Scripts\activate
```

Linux / macOS
```bash
source env/bin/activate
```
### 3️⃣ Install Dependencies
```bash
pip install -r requirements.txt
```

Or manually:
```bash
pip install django djangorestframework djangorestframework-simplejwt mysqlclient
```
### 4️⃣ Configure MySQL Database

Update settings.py:
```bash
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
```
### 5️⃣ Run Migrations
```bash
python manage.py makemigrations
python manage.py migrate
```
### 6️⃣ Create Admin User
```bash
python manage.py createsuperuser
```
### 7️⃣ Run Development Server
```bash
python manage.py runserver
```

Visit: http://127.0.0.1:8000/

### 🔐 Authentication (JWT)

- Login generates Access Token and Refresh Token.

Include token in API requests:

- Authorization: Bearer <access_token>

### 📜 License

This project is developed for academic purposes as part of the Master of Computer Applications (MCA) program.






