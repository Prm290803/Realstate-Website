# Real Estate Floor Plan AI

This project now includes:
- Public apartments page: `/apartments`
- Admin floor-plan console: `/admin/floor-plans`
- Separate backend app at `..\Backend` with API: `POST /api/admin/floorplans/extract`

## Setup

1. Install dependencies:
```bash
npm install
```

2. Install backend dependencies:
```bash
npm install --prefix "..\Backend"
```

3. Create backend env file:
```bash
copy "..\Backend\.env.example" "..\Backend\.env"
```

## Run

Run frontend + backend together:
```bash
npm run dev:full
```

Or run separately:
```bash
npm run dev
npm run dev --prefix "..\Backend"
```

## Admin Workflow

1. Open `/admin/floor-plans`
2. Enter admin PIN (default is `admin123`, change it in code)
3. Upload brochure floor-plan image
4. Click `Generate JSON from Image (AI)`
5. Click `Validate and Publish`

Published plans are stored in browser `localStorage` and automatically shown on `/apartments`.
