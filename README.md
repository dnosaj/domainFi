# DomainFi Dashboard

A modern, comprehensive dashboard application built with Next.js, TypeScript, and Tailwind CSS for domain management and monitoring.

## 🚀 Features

- **Modern UI/UX**: Built with shadcn/ui components and Tailwind CSS
- **Responsive Design**: Mobile-first approach with responsive layouts
- **Dark/Light Theme**: Toggle between themes with persistent preferences
- **Comprehensive Dashboard**: Multiple sections for different aspects of domain management
- **Real-time Data**: Charts and tables for monitoring domain metrics
- **TypeScript**: Full type safety throughout the application

## 📋 Sections

- **Overview**: Main dashboard with key metrics and charts
- **Identity**: Identity management and verification tools
- **Compliance**: Regulatory compliance monitoring
- **Token Lifecycle**: Token management and lifecycle tracking

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Charts**: Recharts
- **Icons**: Lucide React
- **Package Manager**: pnpm

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- pnpm (recommended) or npm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/dnosaj/domainFi.git
cd domainFi
```

2. Install dependencies:
```bash
pnpm install
```

3. Run the development server:
```bash
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
domainfi-dashboard/
├── app/                    # Next.js app directory
│   ├── compliance/        # Compliance page
│   ├── identity/          # Identity management page
│   ├── token-lifecycle/   # Token lifecycle page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   ├── dashboard-sidebar.tsx
│   ├── top-nav.tsx
│   └── ...               # Other custom components
├── hooks/                # Custom React hooks
├── lib/                  # Utility functions
├── public/               # Static assets
└── styles/               # Additional styles
```

## 🎨 Components

The application includes a comprehensive set of UI components:

- **Tables**: Data tables with sorting, filtering, and pagination
- **Charts**: Various chart types for data visualization
- **Forms**: Form components with validation
- **Navigation**: Sidebar and top navigation
- **Modals**: Dialog and modal components
- **Cards**: Information display cards

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file in the root directory:

```env
# Add your environment variables here
NEXT_PUBLIC_API_URL=your_api_url_here
```

### Tailwind CSS

The project uses Tailwind CSS with a custom configuration. See `tailwind.config.ts` for details.

## 📦 Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint
- `pnpm type-check` - Run TypeScript type checking

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👤 Author

**dnosaj** - [GitHub Profile](https://github.com/dnosaj)

## 🙏 Acknowledgments

- [shadcn/ui](https://ui.shadcn.com/) for the beautiful UI components
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Next.js](https://nextjs.org/) for the React framework
- [Lucide React](https://lucide.dev/) for the icons 