<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=7c3aed&height=200&section=header&text=PakBazer&fontSize=70&fontAlignY=35&animation=twinkling&fontColor=ffffff&desc=Pakistan's%20Premium%20E-Commerce%20Marketplace&descAlignY=55&descAlign=50" />

### A Premium Glassmorphism E-Commerce Platform Built with Spring Boot & React

[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2.5-6DB33F?style=for-the-badge&logo=springboot&logoColor=white)](https://spring.io/projects/spring-boot)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![Java](https://img.shields.io/badge/Java-17-007396?style=for-the-badge&logo=java&logoColor=white)](https://www.java.com/)
[![JWT](https://img.shields.io/badge/JWT-Auth-000000?style=for-the-badge&logo=JSON%20web%20tokens&logoColor=white)](https://jwt.io/)

</div>

<br/>

<div align="center">
  <img src="https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/Java-Dark.svg" height="40" />
  <img src="https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/Spring-Dark.svg" height="40" />
  <img src="https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/React-Dark.svg" height="40" />
  <img src="https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/Vite-Dark.svg" height="40" />
  <img src="https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/CSS-Dark.svg" height="40" />
</div>

<br/>

## ✨ Features

- 🛍️ **Comprehensive Product Catalog**: Browse products across categories (Electronics, Fashion, Books, Food).
- 🎨 **Glassmorphism UI**: A premium, frosted-glass design system with fluid animations.
- 🔐 **Secure Authentication**: JWT-based user login, registration, and role-based access.
- 🛒 **Dynamic Shopping Cart**: Real-time cart updates with a sleek side-drawer interface.
- 📦 **Order Management**: Complete checkout flow and user order history tracking.
- 🔍 **Real-time Search**: Instantly search for products with category filtering.

## 🚀 Tech Stack

### Backend
- **Java 17** & **Spring Boot 3.2.5**
- **Spring Security** (JWT Authentication)
- **Spring Data JPA** (Hibernate)
- **H2 In-Memory Database** (Auto-seeded with product data)

### Frontend
- **React 18** (Vite)
- **Framer Motion** (Page transitions & micro-interactions)
- **Lucide React** (Beautiful consistent icons)
- **Axios** (API integration)
- **Custom CSS** (Advanced Glassmorphism & Responsive Layouts)

## 💻 Getting Started

### 1. Start the Backend (Spring Boot)
```bash
cd backend
./mvnw spring-boot:run
```
*The backend will run on `http://localhost:8080` and auto-seed the database.*

### 2. Start the Frontend (React/Vite)
```bash
cd frontend
npm install
npm run dev
```
*The frontend will be available at `http://localhost:5173`.*

## 📐 OOP Concepts Implemented
As an **OOP Lab Project**, this application heavily relies on core Object-Oriented Programming principles:
1. **Inheritance**: Base `Product` entity extended by specialized categories (`Electronics`, `Clothing`, etc.).
2. **Polymorphism**: Interface-driven repository design (`JpaRepository`) and dynamic method overriding.
3. **Encapsulation**: Strict use of Data Transfer Objects (DTOs) and private properties with controlled getters/setters to protect internal domain state.
4. **Abstraction**: Service layer abstraction hiding complex business logic from REST controllers.

<br/>

<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=7c3aed&height=100&section=footer" />
</div>


## Suggested GitHub Topics

~~~text
html css javascript responsive-design frontend java ecommerce storefront
~~~

## License

This project is available under the MIT License. See [LICENSE](LICENSE).
