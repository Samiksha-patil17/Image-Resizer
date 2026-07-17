# 🖼️ AWS Serverless Image Resizer

A serverless image processing application built using AWS services that automatically resizes images uploaded by users. The application uses Amazon S3 event notifications and AWS Lambda to process images without managing servers.

## 📌 Project Overview

Large images consume more storage, increase bandwidth costs, and slow down websites. This project automatically resizes uploaded images using an event-driven serverless architecture.

Users upload an image through a web application hosted on Amazon EC2. The image is uploaded securely to Amazon S3 using a pre-signed URL. An S3 Object Created event triggers an AWS Lambda function that resizes the image using the Pillow library. The resized image is stored back in Amazon S3 and can be downloaded from the web application.

---

# ✨ Features

- Upload images from a web interface
- Automatic image resizing using AWS Lambda
- Event-driven serverless architecture
- Secure upload using Amazon S3 Pre-Signed URLs
- Download resized images
- Frontend hosted on Amazon EC2
- CloudWatch logging for monitoring
- Scalable and cost-effective solution

---

# 🏗️ Architecture

```
                 User
                   │
                   ▼
         EC2 Hosted Website
                   │
                   ▼
         API Gateway (Upload API)
                   │
                   ▼
     GenerateUploadURL Lambda
                   │
                   ▼
      Amazon S3 (uploads/)
                   │
         S3 Object Created Event
                   │
                   ▼
        ImageResizer Lambda
        (Python + Pillow)
                   │
                   ▼
      Amazon S3 (resized/)
                   │
                   ▼
      API Gateway (Download API)
                   │
                   ▼
    GenerateDownloadURL Lambda
                   │
                   ▼
      Download Resized Image
```

---

# 🔄 Workflow

1. User selects an image from the web application.
2. The frontend requests a pre-signed upload URL.
3. The image is uploaded to Amazon S3 (`uploads/`).
4. Amazon S3 triggers the ImageResizer Lambda.
5. Lambda downloads the image and resizes it using the Pillow library.
6. The resized image is stored in the `resized/` folder.
7. The frontend requests a pre-signed download URL.
8. The resized image is displayed and can be downloaded.

---

# ☁️ AWS Services Used

| Service | Purpose |
|----------|----------|
| Amazon EC2 | Hosts the frontend application |
| Amazon S3 | Stores uploaded and resized images |
| AWS Lambda | Resizes uploaded images |
| Amazon API Gateway | Upload and download APIs |
| AWS IAM | Access management |
| Amazon CloudWatch | Monitoring and logging |

---

# 💻 Technologies Used

### Frontend

- HTML5
- CSS3
- JavaScript

### Backend

- Python 3.12
- Boto3
- Pillow (Python Imaging Library)

---

# 📁 Project Structure

```
IMAGE_RESIZER
│
├── README.md
├── .gitignore
│
├── frontend
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── lambda
│   ├── GenerateUploadURL.py
│   ├── ImageResizer.py
│   └── GenerateDownloadURL.py
│
└── screenshots
    ├── home-page.png
    ├── uploads-folder.png
    └── resized-folder.png
```

---

# 📸 Screenshots

## 🏠 Home Page

The web application allows users to select an image, upload it, and download the resized version.

![Home Page](screenshots/home-page.png)

---

## 📂 Amazon S3 - Uploads Folder

Original images uploaded from the web application are stored in the `uploads/` folder.

![Uploads Folder](screenshots/uploads-folder.png)

---

## 🖼️ Amazon S3 - Resized Folder

The ImageResizer Lambda automatically processes uploaded images and stores the resized versions in the `resized/` folder.

![Resized Folder](screenshots/resized-folder.png)

---

# 🚀 Deployment Steps

### 1. Create an Amazon S3 Bucket

Create two folders inside the bucket:

```
uploads/
resized/
```

---

### 2. Deploy Lambda Functions

Deploy the following Lambda functions:

- GenerateUploadURL
- ImageResizer
- GenerateDownloadURL

---

### 3. Configure Amazon API Gateway

Create the following endpoints:

```
POST /upload

GET /download
```

---

### 4. Configure S3 Event Notification

Configure an Object Created event notification for the `uploads/` folder to trigger the ImageResizer Lambda.

---

### 5. Host the Frontend

Copy the frontend files to the EC2 web server:

```
index.html
style.css
script.js
```

Restart Apache:

```bash
sudo systemctl restart apache2
```

---

# 📚 Learning Outcomes

This project helped me gain practical experience with:

- Serverless Computing
- Event-Driven Architecture
- AWS Lambda
- Amazon S3
- API Gateway
- IAM Roles and Policies
- CloudWatch Logs
- EC2 Web Hosting
- Pre-Signed URLs
- Python Image Processing
- Frontend and Backend Integration

---

# 🔮 Future Enhancements

- Support multiple image formats
- Image compression options
- Multiple resize dimensions
- Drag-and-drop upload
- Progress indicator
- User authentication
- Image gallery

---

# 👩‍💻 Author

**Samiksha Patil**

Computer Engineering Student

- AWS Cloud
- Python
- Java
- Web Development

---

## ⭐ If you found this project useful, please consider giving it a star!