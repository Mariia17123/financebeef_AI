# FinanceBeef AI Automation Landing Page

A modern landing page designed to collect data on the most desirable AI automation services for SMEs and large corporations.

## Features

- **Hero Section** with animated statistics showcasing AI impact
- **Live Demand Chart** displaying trending AI services in real-time
- **Interactive 4-Step Survey** to capture service preferences, business profiles, and contact information
- **AI Integration Section** focused on helping businesses integrate AI into existing products
- **Social Proof** sections highlighting participation benefits
- **CTA Banner** for conversion optimization
- **Responsive Design** optimized for both desktop and mobile

## Design System

The page follows the **FinanceBeef** brand identity:
- Pure near-black backgrounds (`#0A0A0A`, `#0D0D0D`)
- Warm gold/amber accent (`#E8B52A`)
- Dark charcoal cards (`#111111`)
- Sharp angular corners
- No blue or violet tones

## Tech Stack

- **React 18** with TypeScript
- **Tailwind CSS 4** for styling
- **Vite** for build tooling
- **Recharts** for data visualization
- **Motion** (Framer Motion) for animations
- **Radix UI** for accessible components
- **Lucide React** for icons

## Getting Started

### Prerequisites

- Node.js 18+ 
- pnpm (recommended) or npm

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build
```

## Project Structure

```
src/
├── app/
│   ├── App.tsx                    # Main application component
│   └── components/
│       ├── Navbar.tsx             # Navigation bar
│       ├── Hero.tsx               # Hero section with animated stats
│       ├── TrustedBy.tsx          # Social proof section
│       ├── TrendingServices.tsx   # Live demand chart
│       ├── AIIntegration.tsx      # AI integration focus section
│       ├── WhyParticipate.tsx     # Benefits section
│       ├── SurveyForm.tsx         # 4-step survey form
│       ├── CtaBanner.tsx          # Call-to-action banner
│       ├── Footer.tsx             # Footer with links
│       └── ui/                    # Reusable UI components
└── styles/
    ├── globals.css                # Global styles
    ├── theme.css                  # Theme tokens
    ├── fonts.css                  # Font imports
    └── tailwind.css               # Tailwind directives
```

## Components

### Survey Form Flow
1. **Service Selection** - Choose desired AI automation services
2. **Business Profile** - Company size, industry, current AI usage
3. **Contact Capture** - Email and company information
4. **Review & Submit** - Confirm selections before submission

### Data Collection
The form collects:
- Preferred AI automation services
- Company size and industry
- Current AI maturity level
- Contact information for follow-up

## License

Private - FinanceBeef © 2026

## Contact

For questions or collaboration opportunities, reach out through the landing page form.
