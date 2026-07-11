# API Monitoring Dashboard Frontend

A modern, responsive Next.js frontend for monitoring APIs and tracking their health status.

## Features

✨ **Dashboard** - Real-time overview of all monitored APIs
📊 **Charts** - Visualize response times and uptime statistics
📝 **Monitor Management** - Create, update, and delete monitors
📋 **Detailed Logs** - View historical monitoring data
🎨 **Modern UI** - Beautiful, responsive design with Tailwind CSS
⚡ **Real-time Updates** - Auto-refresh data every 30 seconds

## Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **HTTP Client**: Axios
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build

```bash
npm run build
npm start
```

## Project Structure

```
frontend/
├── app/
│   ├── page.tsx              # Dashboard page
│   ├── monitors/
│   │   ├── page.tsx          # Monitors list page
│   │   └── [id]/
│   │       └── page.tsx      # Monitor details page
│   ├── settings/
│   │   └── page.tsx          # Settings page
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles
├── components/
│   ├── Sidebar.tsx           # Navigation sidebar
│   ├── Header.tsx            # Top header
│   ├── DashboardCard.tsx     # Dashboard stat card
│   ├── MonitorList.tsx       # Monitors table
│   ├── MonitorForm.tsx       # Create monitor form
│   ├── MonitorDetails.tsx    # Monitor details panel
│   ├── MonitorLogs.tsx       # Monitor logs viewer
│   └── StatisticsChart.tsx   # Charts component
├── public/                   # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.js
```

## Environment Variables

- `NEXT_PUBLIC_API_URL`: Backend API URL (default: http://localhost:5000)

## API Integration

This frontend integrates with the backend API endpoints:

- `GET /api/monitor` - Fetch all monitors
- `GET /api/monitor/:id` - Fetch monitor details
- `POST /api/monitor` - Create monitor
- `PUT /api/monitor/:id` - Update monitor
- `DELETE /api/monitor/:id` - Delete monitor
- `GET /api/monitor/:id/logs` - Fetch monitor logs
- `GET /api/monitor/:id/stats` - Fetch monitor statistics

## Features in Detail

### Dashboard
- Quick overview of monitor statistics
- Real-time status indicators
- Average response time tracking
- Visual charts for monitoring trends

### Monitor Management
- Create new monitors with URL and HTTP method
- View all monitors in a table format
- Edit existing monitors
- Delete monitors with confirmation
- Detailed monitor information page

### Logs & Analytics
- View recent monitoring logs
- Track response times over time
- Monitor status history
- Uptime percentage calculation

## Styling

The project uses Tailwind CSS for styling. Custom configurations can be found in `tailwind.config.ts`.

## Performance Optimizations

- Server-side rendering with Next.js
- Image optimization
- Code splitting
- Automatic data refresh every 30 seconds

## Future Enhancements

- [ ] User authentication
- [ ] Email alerts and notifications
- [ ] Advanced filtering and search
- [ ] Export logs to CSV/JSON
- [ ] Multi-user support
- [ ] Dark mode toggle
- [ ] Real-time WebSocket updates
- [ ] Performance analytics

## Troubleshooting

### Cannot connect to backend
- Ensure backend is running on the specified `NEXT_PUBLIC_API_URL`
- Check CORS settings on backend

### Port already in use
```bash
npm run dev -- -p 3001
```

### Build errors
- Clear `.next` folder: `rm -rf .next`
- Reinstall dependencies: `rm -rf node_modules && npm install`

## License

MIT

## Author

Created for API Monitoring System
