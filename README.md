# E-Commerce Store Application

A modern and responsive e-commerce application with Admin Panel and User Interface, built with Nuxt 4 and connected to Fake Store API for efficient product and user management.

## 📋 Table of Contents

- [Built With](#built-with)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Running the Application](#running-the-application)
- [Default Login Credentials](#default-login-credentials)
- [Author](#author)
- [Additional Information](#additional-information)

## 🛠️ Built With

- **[Nuxt 4](https://nuxt.com/)** - The Intuitive Vue Framework
- **[Vue.js 3](https://vuejs.org/)** - Progressive JavaScript Framework (Composition API)
- **[TypeScript](https://www.typescriptlang.org/)** - Typed superset of JavaScript
- **[Tailwind CSS 4](https://tailwindcss.com/)** - Utility-first CSS framework
- **[Pinia](https://pinia.vuejs.org/)** - Vue Store (State Management)
- **[@nuxtjs/i18n](https://i18n.nuxtjs.org/)** - Internationalization module for Nuxt
- **[Fake Store API](https://fakestoreapi.com/)** - Free fake e-commerce REST API

## 🚀 Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

Before you begin, ensure you have the following installed:

#### Node.js (v20 or higher)

1. Download the Node.js installer from [https://nodejs.org/](https://nodejs.org/)
2. Run the installer
3. Verify installation:
   ```bash
   node --version
   npm --version
   ```

#### Text Editor (Recommended)

- **Visual Studio Code** - [Download here](https://code.visualstudio.com/)
- Or any text editor of your choice

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/jjulianto/nuxt-ecommerce-platform.git
   ```

2. **Change current directory to the project folder**

   ```bash
   cd nuxt-ecommerce-platform
   ```

3. **Install dependencies**

   ```bash
   npm install
   ```

### Running the Application

#### Development Mode

Start the development server at `http://localhost:3000`:

```bash
npm run dev -- -o
```

The application will automatically open in your default browser.

#### Production Mode

1. **Build the application**

   ```bash
   npm run build
   ```

2. **Preview the production build**

   ```bash
   npm run preview
   ```

   The preview will be available at `http://localhost:3000`

## 🔑 Default Login Credentials

The application comes with pre-configured login credentials for testing:

### Admin Account

- **Username:** `johnd`
- **Password:** `m38rmF$`
- **Access:** Full admin panel with CRUD operations for products and users

### User Account (Any other account from Fake Store API)

- **Username:** `mor_2314`
- **Password:** `83r5^_`
- **Access:** User interface with shopping features

### Additional Test Accounts

You can use any account from [Fake Store API users](https://fakestoreapi.com/users):

- `kevinryan` / `kev02937@`
- `donero` / `ewedon`
- `derek` / `jklg*_56`

**Note:** Admin access is determined by username. Only `johnd` has admin privileges by default. You can add more admin usernames in `config/admin.ts`.

## 👤 Author

**Julianto**

- GitHub: [jjulianto](https://github.com/jjulianto)

## 📚 Additional Information

### Features Highlights

- ✅ **Authentication & Authorization** - Role-based access control
- ✅ **Admin Dashboard** - Complete CRUD operations for products and users
- ✅ **Shopping Experience** - Cart, checkout, and order confirmation
- ✅ **Multi-language** - Full i18n support (English & Indonesian)
- ✅ **Responsive Design** - Mobile-first approach, works on all devices
- ✅ **State Management** - Pinia stores with persistent data
- ✅ **Modern UI** - Tailwind CSS 4 with smooth transitions
