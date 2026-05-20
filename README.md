# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)

# StudyShare – MERN Based Academic Resource Sharing Platform

## Project Overview

StudyShare is a MERN stack web application developed for students to upload, manage, and access study resources online. The platform allows users to upload PDF notes, search resources, filter by subjects, and manage uploaded materials through an admin panel.

---

# Technologies Used

## Frontend

- React.js
- Axios
- Tailwind CSS

## Backend

- Node.js
- Express.js

## Database

- MongoDB
- Mongoose

## Other Tools

- Multer (File Upload)
- JWT Authentication
- Nodemon

---

# Features

- User Login & Authentication
- Upload Study Materials
- PDF File Validation
- View Uploaded Resources
- Search Resources
- Subject Filter
- Download Resources
- Download Counter
- Admin Panel
- Edit Resource Feature
- Delete Resource Feature
- Responsive Dashboard UI
- Analytics Dashboard
- Error Handling
- Loading Indicators

---

# Project Structure

```plaintext
StudyShare/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── App.js
│
├── server/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   └── server.js
```

---

# Installation Steps

## Step 1: Clone Project

```bash
git clone <repository-url>
```

OR download ZIP file.

---

## Step 2: Install Frontend Dependencies

Open terminal inside client folder:

```bash
cd client
npm install
```

---

## Step 3: Install Backend Dependencies

Open another terminal inside server folder:

```bash
cd server
npm install
```

---

# MongoDB Setup

Install:

- MongoDB Community Server
- MongoDB Compass

Start MongoDB service.

Create `.env` file inside server folder:

```env
MONGO_URI=mongodb://127.0.0.1:27017/studyshare
JWT_SECRET=studyshare123
```

---

# Run Project

## Backend

Inside server folder:

```bash
npm run dev
```

Runs on:

```plaintext
http://localhost:5000
```

---

## Frontend

Inside client folder:

```bash
npm start
```

Runs on:

```plaintext
http://localhost:3000
```

---

# Screenshots

## Dashboard

Add screenshot here.

```markdown
![Dashboard](screenshots/dashboard.png)
```

---

## Upload Page

```markdown
![Upload](screenshots/upload.png)
```

---

## Resources Page

```markdown
![Resources](screenshots/resources.png)
```

---

## Admin Panel

```markdown
![Admin](screenshots/admin.png)
```

---

# Future Enhancements

- Cloud File Storage
- AI-based Resource Recommendation
- User Profile Management
- Dark Mode
- Email Notifications

---

# Conclusion

StudyShare simplifies academic resource sharing by providing a centralized platform for uploading, managing, and accessing study materials efficiently using MERN stack technologies.

---

# Developed By

Usha M
