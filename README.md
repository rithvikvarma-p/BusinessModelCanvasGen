# Business Model Canvas Generator

A modern, production-ready web application for creating and visualizing Business Model Canvases. Built with React, Vite, and Tailwind CSS with PDF export capabilities.

## Features

- ✅ 9-section Business Model Canvas form
- ✅ Real-time canvas generation
- ✅ Professional, responsive layout
- ✅ PDF export functionality
- ✅ Mobile-friendly design
- ✅ Minimal, clean UI
- ✅ No backend required
- ✅ No authentication needed

## Sections Included

1. **Key Partners** - Your strategic partners and suppliers
2. **Key Activities** - Core operations and processes
3. **Key Resources** - Essential assets and capabilities
4. **Value Propositions** - Unique value you provide
5. **Customer Relationships** - How you interact with customers
6. **Channels** - Distribution and communication paths
7. **Customer Segments** - Your target markets
8. **Cost Structure** - Main expenses and operational costs
9. **Revenue Streams** - Income sources and pricing models

## Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **html2canvas** - Canvas to image conversion
- **jsPDF** - PDF generation
- **lucide-react** - Icons

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

## Development

Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Production Build

Build for production:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Usage

1. Fill in each section of the Business Model Canvas form
2. Click "Generate Canvas" to visualize your model
3. Download as PDF using the "Download PDF" button
4. Click "Back to Edit" to make changes

## Features Explained

### Form View
- Clean, organized form with 9 textarea fields
- One textarea per BMC section
- Supports multi-line text with preserved formatting

### Canvas View
- Grid-based layout matching traditional BMC design
- Professional card-based presentation
- Sections properly arranged according to BMC methodology
- Scrollable content within sections

### PDF Export
- High-quality PDF generation
- Landscape orientation for optimal viewing
- Maintains layout and formatting
- Ready for sharing and printing

## Responsive Design

- Desktop: Full-featured grid layout
- Tablet: Adjusted grid columns
- Mobile: Single column with horizontal scrolling

## File Structure

```
src/
├── App.tsx                    # Main app component
├── BusinessModelCanvas.tsx    # BMC component (form + canvas)
├── index.css                  # Tailwind styles
└── main.tsx                   # React entry point
```

## Configuration Files

- `vite.config.ts` - Vite configuration
- `tailwind.config.js` - Tailwind CSS configuration
- `postcss.config.js` - PostCSS configuration
- `tsconfig.json` - TypeScript configuration

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## License

MIT

## Author

Created with ❤️ for entrepreneurs and business planners
