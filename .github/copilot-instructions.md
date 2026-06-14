# Anchor Details Website - Development Setup

This is a React-based website for displaying and searching anchor specifications by market.

## Project Created ✅

Your React project has been successfully set up with:

- ✅ React 18.2.0 configured
- ✅ Data structure with 4 markets (SE21, FL, Texas, Georgia)
- ✅ Search functionality to filter markets
- ✅ Beautiful responsive UI with emojis and cards
- ✅ Mobile-friendly design
- ✅ Organized component structure

## Next Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm start
```

This will open the website at `http://localhost:3000`

### 3. Add More Markets

To add more markets, edit [src/data/data.js](src/data/data.js) and add new market objects:

```javascript
"Your Market Name": {
  emoji: "🎯",
  image: "market-image.jpg",
  description: "Market description",
  details: [
    {
      title: "Specification Title",
      code: "CODE-123",
      icon: "🔗",
      description: "Details...",
      type: "anchor" // or "downguy", "sizing", "other"
    }
  ]
}
```

### 4. Customize Styling

Modify CSS files in [src/styles/](src/styles/) to change colors, layouts, and themes.

## Project Structure

```
anchor-details/
├── public/
│   └── index.html           # Main HTML file
├── src/
│   ├── components/
│   │   ├── SearchBox.js     # Market search component
│   │   └── AnchorDetails.js # Display details component
│   ├── data/
│   │   └── data.js          # Anchor specifications data
│   ├── styles/
│   │   ├── SearchBox.css    # Search styles
│   │   └── AnchorDetails.css # Details styles
│   ├── App.js               # Main app component
│   ├── App.css              # App styles
│   └── index.js             # React entry point
├── package.json             # Dependencies
├── README.md                # Full documentation
└── .gitignore              # Git ignore patterns
```

## Features

- 🔍 **Search**: Find markets by name
- 🎨 **Modern UI**: Beautiful cards with emojis
- 📱 **Responsive**: Works on desktop, tablet, mobile
- 🏷️ **Organized**: Grouped by category (Sizing, Anchors, etc.)
- ⚡ **Fast**: Built with React

## Current Markets

1. **SE21 - Thirupathi** (🏛️) - South East region
2. **FL - Srikar/Riya** (☀️) - Florida region
3. **Texas** (⭐) - Texas region
4. **Georgia** (🍑) - Georgia region

## Build for Production

```bash
npm build
```

This creates an optimized build in the `build/` folder.

## Need Help?

- Check [README.md](README.md) for detailed documentation
- Review component code in [src/components/](src/components/)
- Modify data in [src/data/data.js](src/data/data.js)
- Update styles in [src/styles/](src/styles/)
