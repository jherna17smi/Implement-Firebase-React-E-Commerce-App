src/
│── components/
│   ├── Navbar.jsx
│   ├── ProductCard.jsx
│
│── pages/
│   ├── Home.jsx
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── Profile.jsx
│   ├── Cart.jsx
│   ├── OrderHistory.jsx
│   ├── OrderDetails.jsx
│   ├── AddProduct.jsx
│
│── context/
│   ├── AuthContext.jsx
│   ├── CartContext.jsx
│
│── firebase/
│   ├── firebase.js
│
│── App.jsx
│── main.jsx
git clone https://github.com/your-username/ecommerce-firebase-app.git
cd ecommerce-firebase-app
npm install
Setup Firebase
Go to 👉 https://console.firebase.google.com
Create a new project
Enable:
Authentication → Email/Password
Firestore Database
Copy your Firebase config and add it to:
src/firebase/firebase.js
Example
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "XXXX",
  appId: "XXXX"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
http://localhost:5173
users/
  └── userId
       ├── email
       ├── createdAt
       products/
  └── productId
       ├── title
       ├── price
       ├── category
       ├── description
       orders/
  └── orderId
       ├── userId
       ├── items[]
       ├── total
       ├── createdAt
       Testing (TDD + CI/CD Ready)
Unit testing with Jest and React Testing Library
Test components:
Product rendering
Cart functionality
Integration testing:
Add product → updates cart

GitHub Actions CI pipeline:

Runs tests on every push
Prevents deployment if tests fa
Deployment

Deploy easily using Vercel:
npm run build
Then:

Push to GitHub
Connect repo to Vercel
Deploy automatically
Why This Project Matters

This project demonstrates real-world full-stack development skills:

Working with cloud databases (Firestore)
Implementing secure authentication
Managing global state in React
Building scalable and maintainable applications

It reflects industry practices and shows readiness for professional software development.

👨‍💻 Author

Jose A. Hernandez Soto
Software Engineering Student
