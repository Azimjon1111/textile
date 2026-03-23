# Quick Start Guide - Textile Production Management System

## 🚀 Getting Started in 2 Minutes

### Step 1: Install Dependencies
```bash
pnpm install
# or: npm install
# or: yarn install
```

### Step 2: Start Development Server
```bash
pnpm dev
# or: npm run dev
```

### Step 3: Open in Browser
```
http://localhost:3000
```

The app will automatically redirect to the dashboard!

## 🔐 Default Login

**No login required!** The app comes pre-authenticated as:
- **User**: Ahmed Manager
- **Email**: manager@textile.com
- **Role**: Manager (full access)

## 📱 What to Explore First

### 1. Dashboard (Start Here!)
Navigate to `/dashboard` to see:
- Real-time production statistics
- Interactive charts
- Employee leaderboard
- Quick overview of all operations

### 2. Orders Module
Go to `/orders` to:
- View all production orders
- Search and filter orders
- Click any order to see detailed timeline
- Check production progress

### 3. Production Flow
Check `/production` to:
- See three production stages
- View tasks in each stage
- Monitor worker assignments

### 4. Employees Directory
Visit `/employees` to:
- See all team members
- View performance metrics
- Click on an employee for detailed stats
- Check personal performance trends

### 5. Analytics Dashboard
Check `/analytics` to:
- View comprehensive production metrics
- See trend analysis
- Review defect patterns
- Get key insights

### 6. Settings (Most Powerful!)
Open `/settings` to:
- **Customize Product Types** - Add/remove products your factory produces
- **Configure Sizes** - Manage size options (S, M, L, XL, etc.)
- **Manage Colors** - Define available colors with visual indicators
- **Define Employee Roles** - Create custom roles for your team
- **Design Status Flow** - Customize the production pipeline
- **Switch Theme** - Toggle between Light and Dark modes
- **Change Language** - Switch between English and Uzbek

## 🎨 Theme & Customization

### Change Theme
1. Click the **sun/moon icon** in the top navbar
2. Theme toggles between Light and Dark modes
3. Changes persist automatically

### Customize System
1. Go to **Settings** (sidebar)
2. Choose a tab (Products, Sizes, Colors, Roles, Status, Theme)
3. Add/remove/edit items
4. Changes apply immediately across the app

## 🔍 Key Features

### Dashboard
- 6 key metric cards with trend indicators
- Production timeline chart
- Daily orders bar chart
- Top 5 employee leaderboard

### Orders
- Search by order number, product, or customer
- Filter by status
- Detailed order timeline
- Worker assignment tracking

### Production
- Visual three-stage process
- Real-time task tracking
- Worker assignments per stage
- Status progression

### Employees
- Team directory with cards
- Individual performance profiles
- Performance trend charts
- Rating system

### Warehouse
- Real-time inventory levels
- Low stock alerts
- Material categorization
- Location tracking

### Analytics
- Multiple chart views
- Production metrics
- Defect analysis
- Key performance indicators

## 💡 Tips & Tricks

### Navigation
- Use the **sidebar** to jump between modules
- **Breadcrumbs** at the top show your current location
- Click your **avatar** to see user profile

### Searching
- Use the **search bar** in Orders to find items quickly
- Search works across order number, product, and customer

### Filtering
- Use **status filters** to narrow down results
- Click "All" to reset filters

### Charts
- **Hover over charts** to see detailed values
- Charts are responsive and scale for different screen sizes

### Dark Mode
- Default theme is **Dark**
- Reduces eye strain in low-light environments
- Toggle in the navbar

## 📊 Mock Data Included

The system comes with realistic sample data:
- **4 Orders** in various stages (Cutting → Delivered)
- **6 Employees** with performance metrics
- **4 Warehouse items** with stock levels
- **10 days** of analytics data

All data is stored in Zustand and can be modified through the interface (UI structure ready for full CRUD).

## 🛠 File Structure Quick Reference

```
Dashboard: /app/dashboard/page.tsx
Orders: /app/orders/page.tsx
Order Details: /app/orders/[id]/page.tsx
Production: /app/production/page.tsx
Quality Control: /app/quality-control/page.tsx
Employees: /app/employees/page.tsx
Employee Details: /app/employees/[id]/page.tsx
Warehouse: /app/warehouse/page.tsx
Analytics: /app/analytics/page.tsx
Packaging: /app/packaging/page.tsx
Settings: /app/settings/page.tsx

Stores: /store/*.ts (settingsStore, authStore, ordersStore, etc.)
Components: /components (Sidebar, Navbar, StatsCard, DataTable)
Types: /lib/types.ts
Mock Data: /lib/mockData.ts
```

## 🔧 Common Tasks

### Add a New Product Type
1. Go to **Settings** → **Product Types**
2. Click "Add Product Type"
3. Enter name and code
4. It appears in the dropdown immediately!

### Change Theme
1. Click the **sun/moon** icon in navbar
2. Or go to **Settings** → **Theme Settings**
3. Select Light or Dark

### Switch Language
1. Go to **Settings** → **Theme Settings**
2. Select English or Uzbek
3. Changes apply app-wide

### View Employee Performance
1. Go to **Employees**
2. Click any employee card
3. See detailed performance trends
4. Review monthly statistics

### Track Order Progress
1. Go to **Orders**
2. Click any order
3. See full timeline with worker assignments
4. Check completion status

## 📚 Documentation

For more detailed information:
- **README.md** - Full feature documentation
- **IMPLEMENTATION_SUMMARY.md** - Technical implementation details
- **PROJECT_CHECKLIST.md** - What's implemented
- **QUICK_START.md** - This file!

## 🐛 Troubleshooting

### App not loading?
1. Make sure port 3000 is available
2. Check if `pnpm dev` is running
3. Try refreshing the page

### Theme not changing?
1. The theme setting is in the navbar (sun/moon icon)
2. Check Settings → Theme Settings
3. Changes should apply immediately

### Can't find a module?
1. Check the sidebar for all available modules
2. Use breadcrumbs to navigate back
3. Dashboard is always accessible at the top

### Data not persisting?
- The app uses Zustand stores (in-memory)
- Refresh the page to see default data
- Settings persist to localStorage

## 🚀 Next Steps

1. **Explore** each module (takes ~5 minutes)
2. **Customize** settings for your workflow
3. **Check** the responsive design on mobile
4. **Read** documentation for deeper understanding
5. **Integrate** with a backend when ready

## 💬 Support

For questions or issues:
1. Check the README.md
2. Review the IMPLEMENTATION_SUMMARY.md
3. Look at the code comments
4. Check TypeScript types for API info

## ✨ You're All Set!

Your textile production management system is ready to use. Enjoy exploring! 🎉

**Start with the Dashboard** and navigate through each module to understand the full system.
