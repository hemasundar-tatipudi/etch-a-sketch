# PixelPad 🎨

A browser-based **sketchpad app** inspired by Etch-a-Sketch. Built with **HTML, CSS, and JavaScript**, PixelPad lets you draw, shade, erase, and export your creations on a dynamic grid.

---

## ✨ Live Demo

👉 [Try PixelPad](https://hemasundar-tatipudi.github.io/pixelpad/)

---

## 🎮 How to Use

1. **Resize** → Choose the number of squares per side (up to 100).
2. **Draw** → Click and drag across the grid (supports mouse + touch).
3. **Modes**:

   * 🎨 **Color**: Fill cells with the selected swatch.
   * 🌑 **Shade**: Progressive darkening (10% per stroke).
   * 🧽 **Eraser**: Clear individual cells.
4. **Palette** → Pick from built-in colors, add a custom color, or select the eraser swatch.
5. **Clear** → Reset the entire grid.
6. **Grid Toggle** → Show or hide cell borders.
7. **Export PNG** → Save your artwork as a crisp PNG.

---

## 🛠 Built With

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5\&logoColor=fff\&style=for-the-badge)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3\&logoColor=fff\&style=for-the-badge)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript\&logoColor=000\&style=for-the-badge)

---

## 📂 Project Structure

```
pixelpad/
│
├── index.html    # Main HTML file
├── script.js     # Drawing logic and controls
├── style.css     # Styling and responsiveness
└── README.md     # Project documentation
```

---

## 🛠 Features

* Responsive, resizable grid (1–100 cells per side).
* Click + drag or touch-based drawing.
* Color palette with **predefined swatches**, **custom color picker**, and **eraser swatch**.
* Drawing modes: **Color** and **Shade** (progressive darkening).
* Clear/reset entire grid with one click.
* Grid lines toggle for cleaner canvas view.
* Export canvas as **PNG** with 2× scaling for sharpness.
* Responsive design using CSS variables (`clamp`, `vmin`, `rem`, `dvh`).
* Separate **titles**: sidebar title for desktop, gradient header for mobile.

---

## 🚀 Getting Started

1. Clone this repo:

   ```bash
   git clone https://github.com/hemasundar-tatipudi/pixelpad.git
   ```

2. Open `index.html` in your browser.

3. Start sketching!

---

## 📚 Notes

* Built entirely with **vanilla JavaScript, HTML, and CSS** — no external libraries.
* Designed to be lightweight and responsive across devices.
* Inspired by the **Etch-a-Sketch project** from [The Odin Project](https://www.theodinproject.com/).

---

## 📖 Acknowledgment

This project was built for practice as part of an **assignment in [The Odin Project](https://www.theodinproject.com/)** curriculum.

---