# Taste the Extraordinary - React Recipe App

A premium, responsive recipe application built with React, Vite, and modern CSS. Discover gourmet recipes, filter by difficulty, and search for your favorite dishes in a beautifully designed interface.

![Project Preview](./src/assets/preview.png) *(Add a screenshot here)*

## 🌟 Features

-   **Modern UI/UX**: clean, glassmorphism-inspired design with smooth animations.
-   **Recipe Discovery**: Browse a curated list of gourmet recipes.
-   **Search Functionality**: Instantly find recipes by title.
-   **Smart Filtering**: Filter recipes by difficulty level (Easy, Medium, Hard).
-   **Responsive Design**: Fully optimized for desktop, tablet, and mobile devices.
-   **Detailed Recipe Views**: View cooking time, calories, ingredients, and detailed instructions.

## 🛠️ Tech Stack

-   **Frontend Framework**: [React 19](https://react.dev/)
-   **Build Tool**: [Vite](https://vitejs.dev/)
-   **Routing**: [React Router 7](https://reactrouter.com/)
-   **Icons**: [Lucide React](https://lucide.dev/)
-   **Styling**: Modern CSS3 (Variables, Flexbox, Grid, Animations)

## 🚀 Getting Started

### Prerequisites

-   Node.js (v18 or higher)
-   npm (v9 or higher)

### Installation

1.  **Clone the repository**
    ```bash
    git clone <repository-url>
    cd cpanel-host-react
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Start the development server**
    ```bash
    npm run dev
    ```
    The app will be available at `http://localhost:5173`.

## 📦 Build & Deployment

To build the application for production:

```bash
npm run build
```

This command generates a `dist` folder containing the optimized production build.

### Deploying to cPanel

1.  Run `npm run build` locally.
2.  Compress the contents of the `dist` folder into a `.zip` file.
3.  Log in to your cPanel File Manager.
4.  Navigate to `public_html` (or your subdomain folder).
5.  Upload and extract the `.zip` file.
6.  Ensure the `.htaccess` file handles React routing (rewrites all requests to `index.html`).

**Example .htaccess:**
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

## 📂 Project Structure

```
cpanel-host-react/
├── src/
│   ├── components/   # Reusable UI components
│   ├── data/         # Static data (recipes.js)
│   ├── pages/        # Page components (Home, Recipes, RecipeDetail)
│   ├── styles/       # Global styles
│   ├── App.jsx       # Main application component
│   └── main.jsx      # Entry point
├── public/           # Static assets
└── package.json      # Project dependencies and scripts
```

## 📄 License

This project is licensed under the MIT License.
