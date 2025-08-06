# FinTrack - Wallet Ledger Dashboard

A modern, responsive financial tracking dashboard built with Next.js, TypeScript, and Tailwind CSS.

## Features

- 📊 **Dashboard Overview**: Real-time financial metrics and summaries
- 💳 **Transaction Management**: Sortable transaction table with filtering
- 📱 **Responsive Design**: Mobile-first approach with responsive breakpoints
- 🎨 **Modern UI**: Clean, professional interface with smooth interactions
- ⚡ **TypeScript**: Fully typed components and data structures
- 🔄 **Real-time Updates**: Dynamic data handling with proper state management

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Deployment**: Vercel (recommended)

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd fintrack
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Main dashboard page
│   └── globals.css        # Global styles
├── components/            # Reusable components
│   ├── Header.tsx         # Top navigation header
│   ├── Sidebar.tsx        # Desktop sidebar navigation
│   ├── MobileSidebar.tsx  # Mobile sidebar with hamburger menu
│   ├── WalletLedgerHeader.tsx # Wallet ledger section header
│   ├── SummaryCards.tsx   # Financial summary cards
│   ├── TransactionsTable.tsx # Sortable transactions table
│   ├── LoadingSpinner.tsx # Loading state component
│   └── EmptyState.tsx     # Empty state component
├── types/                 # TypeScript type definitions
│   └── dashboard.ts       # Dashboard data interfaces
├── data/                  # Sample data
│   └── sampleData.ts      # Mock data for development
└── utils/                 # Utility functions
    └── formatting.ts      # Formatting helpers
```

## Data Structure

### Transaction Interface
```typescript
interface Transaction {
  id: string;
  date: string;
  remark: string;
  amount: number;
  currency: string;
  type: 'Credit' | 'Debit';
}
```

### Dashboard Summary Interface
```typescript
interface DashboardSummary {
  totalBalance: number;
  totalCredits: number;
  totalDebits: number;
  transactionCount: number;
  balanceChange: number;
  creditsChange: number;
  debitsChange: number;
  transactionChange: number;
}
```

## Features

### Dashboard Components

1. **Header Section**
   - FinTrack logo and branding
   - Search functionality
   - User avatar and menu options
   - Mobile-responsive hamburger menu

2. **Sidebar Navigation**
   - Dashboard, Transactions, Reports, Settings
   - Active state indicators
   - Mobile overlay with smooth transitions

3. **Wallet Ledger Header**
   - Title with dropdown indicator
   - Active status badge
   - Collaborator avatars
   - Share and more options buttons
   - Tab navigation (Overview/Transactions)

4. **Summary Cards**
   - Total Balance with percentage change
   - Total Credits with percentage change
   - Total Debits with percentage change
   - Transaction count with percentage change
   - Responsive grid layout

5. **Transactions Table**
   - Sortable columns (Date, Remark, Amount, Currency, Type)
   - Color-coded transaction types (Green for credits, Red for debits)
   - Responsive table with horizontal scroll
   - Loading and empty states

### Responsive Design

- **Mobile**: Single column layout with collapsible sidebar
- **Tablet**: Two-column summary cards, full sidebar
- **Desktop**: Four-column summary cards, persistent sidebar

### Error Handling

- Loading states for all data components
- Empty state handling for no data scenarios
- Responsive breakpoint management
- Graceful fallbacks for invalid data

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically on push

### Manual Deployment

```bash
npm run build
npm start
```

## Customization

### Styling
- Modify `src/app/globals.css` for global styles
- Update Tailwind classes in components for design changes
- Customize color scheme in `tailwind.config.js`

### Data
- Replace sample data in `src/data/sampleData.ts`
- Connect to your API endpoints
- Implement real-time data fetching

### Components
- All components are modular and reusable
- Add new features by creating new components
- Extend existing components for additional functionality

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please open an issue in the repository.
