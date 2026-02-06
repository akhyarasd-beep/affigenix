# Affigenix - TikTok Affiliate Script Generator

A modern, production-ready SaaS web application built with Next.js 14 that helps TikTok creators generate professional affiliate marketing scripts instantly.

## 🎯 Features

- **4-Step Script Generation Flow**
  - Upload product images and optional reference videos
  - Choose from multiple script styles (Storytelling, Skeptical Hook, etc.)
  - Select script length (Standard ~25-40s or Long ~50-70s)
  - Generate instant, ready-to-read scripts

- **Smart Script Output**
  - Structured sections: Hook, Body, CTA
  - Copy to clipboard functionality
  - Manual editing capability
  - Script revision with custom notes
  - Regenerate for variations

- **Premium UX**
  - Mobile-first responsive design
  - Smooth step transitions with progress tracking
  - Form state persistence (localStorage)
  - Toast notifications
  - File upload with drag & drop
  - Real-time validation

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Animations**: Framer Motion (optional)
- **State Management**: React useState + localStorage

## 📁 Project Structure

```
affigenix/
├── app/
│   ├── layout.tsx                 # Root layout with fonts
│   ├── globals.css                # Global styles & Tailwind
│   ├── page.tsx                   # Landing page
│   └── generator/
│       └── page.tsx               # Main generator with 4 steps
├── components/
│   ├── ui/
│   │   ├── Button.tsx             # Primary UI button
│   │   ├── Card.tsx               # Card components
│   │   ├── StepProgressBar.tsx   # Step indicator
│   │   ├── Tooltip.tsx            # Help tooltips
│   │   └── Toast.tsx              # Notifications
│   ├── ImagePreview.tsx           # Image upload & preview
│   └── ScriptOutput.tsx           # Generated script display
├── lib/
│   ├── utils.ts                   # Helper functions
│   └── mockScript.ts              # Script generation logic
└── public/                        # Static assets
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd affigenix
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 🎨 Design System

### Colors
- **Primary**: `#6C63FF` (Vibrant purple-blue)
- **Accent**: `#00D1FF` (Cyan)
- **Gradient**: `linear-gradient(90deg, #6C63FF 0%, #00D1FF 100%)`
- **Background**: `#FFFFFF`
- **Secondary BG**: `#F7F7FB`
- **Text**: `#111827` / `#1F2937`

### Typography
- **Headings**: Poppins (Bold)
- **Body**: Inter (Regular)

### Components
- **Buttons**: `rounded-xl`, gradient on primary, hover glow
- **Cards**: `rounded-2xl`, subtle border + shadow
- **Spacing**: Generous (p-6, gap-6)

## 📝 Key Features Explained

### Step Progress Bar
- Visual indication of current step
- Click previous steps to navigate back
- Completed steps show green checkmark
- Mobile-responsive with condensed view

### Script Generation
Currently uses mock templates stored in `lib/mockScript.ts`. Ready for integration with:
- OpenAI GPT-4
- Claude API
- Custom fine-tuned models

The `generateScript()` function is async and returns:
```typescript
{
  hook: string;      // Opening hook
  body: string;      // Main content
  cta: string;       // Call to action
  estimatedDuration: number; // Seconds
}
```

### State Persistence
Form data automatically saves to `localStorage` as users progress through steps. Survives page refreshes.

### Premium Features
Non-premium users see locked script styles with upgrade prompts. Easy to integrate with payment systems.

## 🔧 Customization

### Adding New Script Styles
Edit `app/generator/page.tsx`:

```typescript
const scriptStyles = [
  {
    id: 'new-style',
    name: 'New Style Name',
    description: 'Description of the style',
    isPremium: false, // or true
  },
  // ...
];
```

Then add templates to `lib/mockScript.ts`.

### Changing Brand Colors
Update `tailwind.config.ts`:

```typescript
colors: {
  primary: '#YOUR_COLOR',
  accent: '#YOUR_ACCENT',
  // ...
}
```

### Adding Real AI Integration
Replace the mock function in `lib/mockScript.ts`:

```typescript
export async function generateScript(data: ScriptData): Promise<GeneratedScript> {
  const response = await fetch('/api/generate', {
    method: 'POST',
    body: JSON.stringify(data),
  });
  
  return response.json();
}
```

## 🎯 Roadmap

- [ ] User authentication
- [ ] Payment integration (Premium features)
- [ ] Real AI script generation (OpenAI/Claude)
- [ ] Script history & favorites
- [ ] A/B testing for scripts
- [ ] Analytics dashboard
- [ ] Export to PDF
- [ ] Multi-language support

## 🤝 Contributing

This is a production-ready template. Feel free to:
1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

MIT License - feel free to use for commercial projects!

## 👨‍💻 Developer Notes

### Code Quality
- Fully typed with TypeScript
- ESLint ready
- Component-based architecture
- Reusable UI components
- Clean separation of concerns

### Performance
- Next.js App Router for optimal performance
- Image optimization ready
- Lazy loading supported
- Client-side state management

### Accessibility
- Semantic HTML
- Keyboard navigation support
- ARIA labels where needed
- Focus management

## 🙏 Acknowledgments

Built with modern best practices for SaaS applications. Designed specifically for TikTok affiliate marketers in Indonesia.

---

**Made with ❤️ for Content Creators**
