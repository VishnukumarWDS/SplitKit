<div align="center">
  <img src="assets/splitkit-banner.png" alt="SplitKit Banner" width="100%" />

  <br />
  <img src="assets/splitkit-logo.png" alt="SplitKit Logo" width="240" />

  <p>
    <strong>A fast, secure, and modern PDF & document utility toolkit.</strong>
  </p>

  <p>
    <a href="#preview">Preview</a> •
    <a href="#features">Features</a> •
    <a href="#tech-stack">Tech Stack</a> •
    <a href="#getting-started">Getting Started</a> •
    <a href="#project-structure">Project Structure</a> •
    <a href="#license">License</a>
  </p>

  ![License](https://img.shields.io/badge/license-MIT-red.svg)
  ![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)
  ![Status](https://img.shields.io/badge/status-active-success.svg)
</div>

---

## Preview

<div align="center">
  <img src="assets/splitkit-ui-preview.png" alt="SplitKit App Preview" width="90%" />
</div>

## Overview

**SplitKit** is an intuitive web application built to handle everyday PDF and document tasks effortlessly—inspired by tools like Smallpdf and iLovePDF. Whether you need to extract specific pages, combine reports, shrink file sizes, or convert formats, SplitKit gets the job done quickly with a clean interface.

## Features

| Tool | Description |
| :--- | :--- |
| **✂️ Split PDF** | Extract specific page ranges or split a multi-page PDF into individual documents. |
| **➕ Merge PDF** | Combine multiple PDF files into a single document with drag-and-drop reordering. |
| **🗜️ Compress PDF** | Reduce file size while preserving document readability and layout quality. |
| **🔄 Convert Files** | Convert PDFs to Word/Images and turn Word documents or images into PDFs. |

## Tech Stack

- **Frontend:** HTML5 / CSS3 / JavaScript (or React / Next.js / Vue — *update to match your stack*)
- **PDF Engine:** `pdf-lib` / `PDF.js` / `PyPDF` (*update with the library you use*)
- **Styling:** Tailwind CSS / Custom CSS

## Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org) (v18+) installed on your machine.

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/splitkit.git
   cd splitkit
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:3000`.

## Project Structure

```text
splitkit/
├── assets/
│   ├── splitkit-banner.png       # GitHub repository header banner
│   ├── splitkit-logo.png         # Horizontal brand logo
│   ├── splitkit-icon.png         # Square app icon / favicon
│   └── splitkit-ui-preview.png   # Application interface preview
├── src/
│   ├── components/               # UI components & tool cards
│   ├── tools/                    # Split, Merge, Compress, and Convert logic
│   └── styles/                   # App styling
├── package.json
└── README.md
```

## Contributing

Contributions are welcome! Feel free to open an issue or submit a pull request if you have ideas for new PDF tools or performance improvements.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AddRotateTool`)
3. Commit your changes (`git commit -m 'Add PDF page rotation tool'`)
4. Push to the branch (`git push origin feature/AddRotateTool`)
5. Open a Pull Request

## License

Distributed under the MIT License. See `LICENSE` for more information.
README.md
Displaying README.md.
