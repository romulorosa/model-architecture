# Model Architecture Tradeoffs Visualization

An interactive visualization tool to explore the fundamental tradeoffs in AI model architecture between Performance, Speed, and Memory - similar to the CAP theorem in distributed systems.

## 🎯 Features

- **Interactive Triangle Visualization**: Explore the three-way tradeoff space
- **Configurable Parameters**: Adjust number of layers and layer width to see how it affects the tradeoffs
- **Reference Models**: Compare against popular models from Anthropic, OpenAI, Google, and Meta
- **Advanced Controls**:
  - Zoom up to 300% (Ctrl/Cmd + Scroll)
  - Pan and drag to explore different areas
  - Toggle visibility of individual models or entire companies
- **Educational**: Clear explanations of each metric and comprehensive disclaimers about data sources

## 🚀 Live Demo

Visit: [https://romulorosa.github.io/model-architecture](https://romulorosa.github.io/model-architecture)

## 💻 Local Development

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone git@github.com:romulorosa/model-architecture.git
cd model-architecture
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to `http://localhost:5173`

## 📦 Build

To build for production:

```bash
npm run build
```

The built files will be in the `dist` directory.

## 🚢 Deployment to GitHub Pages

1. Ensure your repository is set up on GitHub
2. Run the deployment command:

```bash
npm run deploy
```

This will build the project and push it to the `gh-pages` branch.

3. Enable GitHub Pages in your repository settings:
   - Go to Settings → Pages
   - Source: Deploy from a branch
   - Branch: `gh-pages` / `root`

## 🎨 Technologies Used

- **React** - UI framework
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **SVG** - Interactive graphics

## 📊 About the Data

The layer counts and dimensions shown for reference models are **estimated approximations** based on publicly available information. Model creators typically do not disclose exact architectural details. This visualization is for educational purposes to illustrate general tradeoff principles.

## 📝 License

MIT License - feel free to use and modify for your own projects!

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

## 📧 Contact

Created by Romulo Rosa - feel free to reach out!
