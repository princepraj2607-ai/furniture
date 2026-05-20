# LuxeSpace - Premium Furniture & Interior Design Website

Welcome to the **LuxeSpace** React Web Application! This project was built to showcase premium furniture and bespoke interior design services using a modern, responsive, and high-end aesthetic.

## 🌟 Features
- **Fully Responsive Layout:** Optimized for all devices (Desktops, Laptops, Tablets, and Mobile Phones).
- **Modern UI/UX:** Features a dark, elegant color palette, smooth CSS micro-animations, and glassmorphism design elements.
- **Dynamic Navigation:** A sticky navigation bar that reacts to user scrolling, complete with a mobile hamburger menu.
- **Working Contact Form:** Integrated with Web3Forms to securely send customer messages directly to an email inbox without a backend server.
- **Custom Components:** Modular React architecture including Hero, About, Features, Contact, and Footer sections.

## 💻 Technology Stack
- **Framework:** React.js (via Vite for blazing-fast performance)
- **Styling:** Vanilla CSS (CSS3) with CSS Variables for easy theming
- **Form Handling:** Web3Forms API
- **Fonts:** Google Fonts (Playfair Display & Inter)

## 🚀 How to Run Locally

If you are a developer looking to run this project on your own machine, follow these steps:

1. **Install Node.js:** Ensure you have Node.js installed on your computer.
2. **Install Dependencies:** Open your terminal in the project folder and run:
   ```bash
   npm install
   ```
3. **Start Development Server:** Run the following command to start the Vite server:
   ```bash
   npm run dev
   ```
4. **View in Browser:** Open your web browser and go to `http://localhost:5173/`

## 🛠️ How to Customize

- **Images:** All placeholder images are currently sourced from Unsplash. To use your own images, replace the URLs in the `src/components/*.jsx` files or add local images to the `src/assets` folder.
- **Colors:** The primary color scheme can be easily modified by changing the CSS Variables located at the top of the `src/index.css` file.
- **Email Form:** To receive emails, go to [Web3Forms](https://web3forms.com), generate a free Access Key for your email address, and replace the existing key in `src/components/Contact.jsx`.

---
*Built with ❤️ for a premium web experience.*
