# Supply Chain Analytics Dashboard

A comprehensive, real-time supply chain analytics dashboard built with Next.js 16, Neon PostgreSQL, Drizzle ORM, and Recharts.

## Features

### 6 Core Analytics Sections

1. **Inventory Levels** - Treemap visualization showing product quantities across warehouses
2. **Order Status** - Pie chart breakdown of order fulfillment status (Delivered, In Transit, Processing, On Hold)
3. **Warehouse Utilization** - Bar chart showing capacity usage across all warehouse locations
4. **Supplier Performance** - Scatter plot comparing on-time delivery rates vs quality scores
5. **Demand Forecasting** - Line chart projecting product demand with confidence levels
6. **Shipping Cost Analysis** - Dual-axis bar chart showing cost and distance by carrier

### Key Performance Indicators (KPIs)

Real-time metrics with target tracking:
- On-Time Delivery %
- Fill Rate %
- Inventory Turnover
- Order Fulfillment Time
- Supplier Quality Score
- Warehouse Utilization %
- Cost per Unit

Each KPI includes visual indicators (green/yellow/red) showing performance vs targets.

## Technology Stack

- **Frontend**: Next.js 16, React 19, Tailwind CSS
- **Database**: Neon PostgreSQL
- **ORM**: Drizzle ORM
- **Charting**: Recharts with shadcn/ui chart components
- **Icons**: Lucide React
- **UI**: shadcn/ui components

## Project Structure

```
app/
├── actions/
│   └── analytics.ts          # Server actions for data fetching
├── page.tsx                  # Main dashboard page
└── layout.tsx                # Root layout with metadata

components/
└── dashboard/
    ├── inventory-chart.tsx   # Treemap visualization
    ├── order-status-chart.tsx # Pie chart for orders
    ├── warehouse-chart.tsx    # Bar chart for utilization
    ├── supplier-chart.tsx     # Scatter plot for performance
    ├── demand-chart.tsx       # Line chart for forecasting
    ├── cost-chart.tsx         # Dual-axis bar chart
    └── kpi-card.tsx           # KPI metrics display

lib/
├── db/
│   ├── schema.ts             # Drizzle ORM schema definitions
│   └── index.ts              # Database client
└── utils/
    └── analytics.ts          # Data formatting utilities
```

## Database Schema

### Tables

- **warehouses** - Store locations with capacity and utilization data
- **inventory** - Product quantities and reorder levels by warehouse
- **orders** - Order tracking with status and fulfillment dates
- **suppliers** - Supplier performance metrics
- **demand_forecast** - Predicted product demand with confidence levels
- **shipping_costs** - Shipment costs by carrier and distance
- **kpi_metrics** - Aggregated performance indicators

## Setup & Configuration

### Prerequisites

- Node.js 18+
- Neon PostgreSQL database
- pnpm package manager

### Environment Variables

```bash
DATABASE_URL=postgresql://user:password@host/database
```

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev
```

Visit `http://localhost:3000` to view the dashboard.

### Database Setup

The database schema is automatically created through Neon. Data can be:
1. Pre-loaded via SQL scripts
2. Managed through the Drizzle ORM in server actions
3. Seeded with sample data for testing

## Data Flow

1. **Server-Side Rendering**: Main dashboard page fetches all data server-side
2. **Server Actions**: `app/actions/analytics.ts` provides typed data access
3. **Client Components**: Chart components render with Recharts
4. **Real-Time Updates**: Dashboard updates on page refresh (can be extended with streaming)

## Chart Components

Each chart is a client component that accepts typed data props and handles visualization:

- **Treemap**: Inventory hierarchies
- **PieChart**: Categorical breakdowns (order status)
- **BarChart**: Comparisons (warehouse utilization, shipping costs)
- **ScatterChart**: Correlation analysis (supplier performance)
- **LineChart**: Trends (demand forecasting)

## Styling

- **Color Scheme**: Purple/blue primary with supply-chain optimized secondary colors
- **Dark Mode**: Full support for light and dark themes
- **Responsive**: Mobile-first design with lg: breakpoints for desktop
- **Status Colors**: Green (good) → Yellow (warning) → Red (critical)

## Extending the Dashboard

### Adding New Metrics

1. Add table to database schema in `lib/db/schema.ts`
2. Create server action in `app/actions/analytics.ts`
3. Create chart component in `components/dashboard/`
4. Import and render in `app/page.tsx`

### Adding Filters

Extend the main page to accept search params:

```tsx
export default async function Dashboard({ searchParams }) {
  const dateRange = searchParams.dateRange // e.g., 'week', 'month'
  // Fetch data filtered by date range
}
```

### Real-Time Updates

Replace direct data fetching with SWR for client-side updates:

```tsx
'use client'
import useSWR from 'swr'

export function LiveDashboard() {
  const { data } = useSWR('/api/analytics', fetcher, { 
    refreshInterval: 30000 
  })
  // Render with live data
}
```

## Performance Optimization

- **Server-Side Rendering**: Reduces JS bundle and initial load
- **Chart Optimization**: Responsive containers prevent unnecessary re-renders
- **Database Indexing**: Key columns indexed for fast queries
- **Caching**: Server-side caching through Next.js ISR or revalidatePath

## Deployment

### Vercel Deployment

```bash
git push origin main
```

Automatically deploys when changes are pushed to the configured branch.

### Environment Variables

Set `DATABASE_URL` in your Vercel project settings.

## Troubleshooting

### Charts not rendering
- Ensure Recharts is installed: `pnpm add recharts`
- Check browser console for React errors
- Verify data is being fetched correctly via network tab

### Database connection errors
- Confirm `DATABASE_URL` environment variable is set
- Check Neon database is running
- Verify credentials in connection string

### Type errors with Drizzle
- Run `pnpm exec drizzle-kit generate` if migrations are needed
- Ensure schema matches database tables
- Check imports in server actions

## Future Enhancements

- Real-time WebSocket updates for live metrics
- Advanced filtering and date range selection
- Export to CSV/PDF functionality
- Custom alert thresholds
- Comparison views (month-over-month, YoY)
- Integration with additional data sources
