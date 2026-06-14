# Anchor Details Website

React-based website for displaying and searching anchor specifications by market.

## Features

- 🔍 Search anchors by market name
- 🎨 Beautiful, responsive UI with emojis and cards
- 📱 Mobile-friendly design
- 🏷️ Organized by category (Sizing, Anchors, Down Guy)
- ⚡ Fast and interactive

## Markets Available

- SE21 - Thirupathi (🏛️)
- FL - Srikar/Riya (☀️)
- Texas (⭐)
- Georgia (🍑)

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

The website will open at `http://localhost:3000`

### Build for Production

```bash
npm build
```

## Project Structure

```
anchor-details/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── SearchBox.js
│   │   └── AnchorDetails.js
│   ├── data/
│   │   └── data.js
│   ├── styles/
│   │   ├── SearchBox.css
│   │   └── AnchorDetails.css
│   ├── App.js
│   ├── App.css
│   └── index.js
├── package.json
└── README.md
```

## Data Structure

The anchor data is organized by market, with detailed specifications for each:

```javascript
{
  "Market Name": {
    emoji: "emoji",
    image: "image-file.jpg",
    description: "Description",
    details: [
      {
        title: "Item title",
        code: "CODE-123",
        icon: "emoji",
        description: "Optional description",
        type: "anchor|downguy|sizing|other"
      }
    ]
  }
}
```

## Customization

To add more markets or modify anchor details:

1. Edit [src/data/data.js](src/data/data.js)
2. Add new market objects with the same structure
3. The website will automatically display them

## Technologies Used

- React 18.2.0
- CSS3 (Grid, Flexbox, Gradients)
- JavaScript (ES6+)

## Live Demo

The site is deployed via GitHub Pages:

https://sanamshubham.github.io/anchor

## License

MIT
