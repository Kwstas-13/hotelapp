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


# 🏨 HotelApp - Hotel Reservation System

Εφαρμογή κρατήσεων ξενοδοχείου φτιαγμένη στο πλαίσιο του **Coding Factory 10** του Οικονομικού Πανεπιστημίου Αθηνών.

## 📋 Περιγραφή

Η εφαρμογή επιτρέπει στους χρήστες να αναζητούν και να κάνουν κρατήσεις δωματίων ξενοδοχείου. Οι διαχειριστές μπορούν να διαχειρίζονται τα δωμάτια και τις κρατήσεις.

## 🛠️ Τεχνολογίες

### Backend
- Java 21 + Spring Boot 3.5
- Spring Security + JWT Authentication
- Spring Data JPA + Hibernate
- MySQL 8
- Swagger/OpenAPI 3.0

### Frontend
- React.js 18
- Axios
- React Router DOM

### Εργαλεία
- Docker (MySQL container)
- Maven
- Git

## ⚙️ Οδηγίες Εκκίνησης

### Προαπαιτούμενα
- Java 21
- Node.js 18+
- Docker Desktop
- Git

### Βήμα 1: Εκκίνηση Βάσης Δεδομένων
```bash
docker run --name hotelapp-mysql \
  -e MYSQL_ROOT_PASSWORD=root \
  -e MYSQL_DATABASE=hotelapp_db \
  -p 3307:3306 -d mysql:8
```

### Βήμα 2: Εκκίνηση Backend
```bash
cd hotelapp
./mvnw spring-boot:run
```
Το backend τρέχει στο: **http://localhost:8080**

### Βήμα 3: Εκκίνηση Frontend
```bash
cd frontend
npm install
npm start
```
Το frontend τρέχει στο: **http://localhost:3000**

## 📖 API Documentation
Swagger UI: **http://localhost:8080/swagger-ui/index.html**

## 👥 Roles & Λειτουργίες

### 👤 Customer
- Εγγραφή / Σύνδεση
- Προβολή διαθέσιμων δωματίων
- Κράτηση δωματίου με ημερομηνίες
- Ακύρωση κράτησης

### 🔧 Admin
- Προσθήκη / Διαγραφή δωματίων
- Προβολή όλων των κρατήσεων
- Διαχείριση χρηστών

## 🏗️ Αρχιτεκτονική

hotelapp/ ← Spring Boot Backend
├── controller/ ← REST API endpoints
├── service/ ← Business logic
├── repository/ ← Database layer
├── model/ ← Domain entities
├── dto/ ← Data Transfer Objects
└── security/ ← JWT Authentication

frontend/ ← React Frontend
├── pages/ ← Login, Register, Rooms, Booking, Admin
└── services/ ← API calls

## 🔐 Test Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@hotelapp.com | admin123 |
| Customer | kostas2@test.com | 123456 |