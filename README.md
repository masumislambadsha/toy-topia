# 🧸 Toytopia - React Application


A modern, responsive web application built with React that allows users to browse, search, and explore a variety of toys with detailed information, secure authentication, and a delightful UI.

## 🚀 Features

- **Dynamic App Browsing**: Browse through a curated collection of applications with rich details

- **User Authentication**: Register, log in, and access protected routes using Firebase authentication.
- **Toy Details Page**: Detailed view for each application including description, ratings, and reviews
- **Error Handling:**: Custom error pages for smooth navigation.
- **Responsive Design**: Fully responsive layout that works on all device sizes
- **Profile Management**: Manage user profiles and registration
- **Loading States**: Loading spinners for better user experience.
- **Persistent State**: Firebase & local data integration for a consistent experience.


## 🛠️ Technologies Used

- **React** - Frontend library for building user interfaces
- **React Router** - Client-side routing and navigation
- **Tailwind CSS** - Utility-first CSS framework for styling
- **DaisyUI** - Tailwind CSS component library
- **Context API** – Global authentication state
- **Firebase** - Data visualization library for charts and graphs

## 📦 Installation

1. Clone the repository:
git clone <repo-url>
cd toytopia


2. Install dependencies:
npm install


3. Configure Firebase:

Add your Firebase config in src/Firebase/firebase.config.js and/or environment variables in .env.

4.Start the development server:

bash
npm run dev

## 🏗️ Project Structure
```
toy-topia/
├── public/
│   ├── data.json
│   ├── _redirects
│   └── ...
├── src/
│   ├── assets/
│   ├── Components/
│   │   ├── ErrorPage.jsx
│   │   ├── Footer.jsx
│   │   ├── Navbar.jsx
│   │   ├── PrivateRoute.jsx
│   │   └── ToyCard.jsx
│   ├── Context/
│   │   └── AuthProvider.jsx
│   ├── Firebase/
│   │   └── firebase.config.js
│   ├── Layout/
│   │   └── HomeLayout.jsx
│   ├── Pages/
│   │   ├── AllToys.jsx
│   │   ├── ForgotPassword.jsx
│   │   ├── HomePage.jsx
│   │   ├── Login.jsx
│   │   ├── MyProfile.jsx
│   │   ├── Register.jsx
│   │   └── ToyDetails.jsx
│   ├── Routes/
│   │   ├── App.jsx
│   │   ├── index.jsx
│   │   └── main.jsx
│   └── ...
├── package.json
├── vite.config.js
```

## 💡 Key Components

### Toy Browsing
- Real-time search with loading spinner
- Card layouts for each toy with images and short info.
- Debounced search for optimal performance

### Authentication & Security
- Register, login, and manage your session.
- PrivateRoute ensures only authenticated users access protected content.

### Responsive Layout
- Mobile-friendly hamburger menu
- Active route highlighting with NavLink
- Smooth transitions and animations

## 🎨 Styling Features

- **Gradient Text Effects**: Applied using Tailwind's gradient utilities
- **Card Layouts**: Consistent grid-based card system
- **Custom Components**: DaisyUI select dropdowns, buttons, and form controls
- **Dark Theme Footer**: Professional footer with social media links

## 📊 Data Management

- Toy data loaded from public/data.json for demonstration.
- Persistent auth and (optionally) preferences stored with Firebase and context.

## 🔧 Configuration

Define Firebase credentials in .env or firebase.config.js

Routes include:
- `/` - Home page with app listings
- `/alltoys` - Toys listing
- `/toy/:id` - Toy details
- `/myprofile`, `/login`, `/register` and more

## 🌐 Deployment

This project can be deployed on platforms like:
- Netlify
- Vercel
- GitHub Pages

Build the project for production:
npm run build


## 📝 Future Enhancements

- User authentication and profiles
- App review submission
- Advanced filtering options
- Wishlist functionality
- Category-based browsing

## 👨‍💻 Developer

Built by a web development student from Bangladesh, currently learning React and modern JavaScript through Programming Hero (PH) Web Development Course.

## 📄 License

This project is open source and available for learning purposes.

---

**Note**: This project was created as part of a learning journey in web development, focusing on React fundamentals, routing, state management, and modern UI design patterns.
