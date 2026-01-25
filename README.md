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
