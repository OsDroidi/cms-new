# Real Estate CMS Dashboard

A comprehensive dashboard built with Next.js, Supabase, and Ant Design for managing real estate projects, units, and features.

## Features

- **Project Management**: Create, edit, and manage real estate projects with detailed information including location, images, and specifications
- **Unit Management**: Manage individual units within projects with customizable features
- **Feature Management**: Define and assign features to units (parking, maid's room, private entrance, etc.)
- **Responsive Dashboard**: Clean, modern interface built with Ant Design
- **Real-time Data**: Powered by Supabase for real-time database operations

## Technology Stack

- **Frontend**: Next.js 15 with TypeScript
- **UI Framework**: Ant Design
- **Backend**: Supabase (PostgreSQL)
- **Styling**: CSS-in-JS with Ant Design theme system

## Database Schema

The application uses 5 main tables:

1. **Projects**: Main projects table with summary information
2. **Project Images**: Multiple images for project sliders
3. **Units**: Individual apartments/villas within projects
4. **Features**: Master list of property features
5. **Unit Features Junction**: Many-to-many relationship between units and features

See `database-schema.sql` for the complete schema.

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Supabase account

### Installation

1. Clone this repository:
   ```bash
   git clone <repository-url>
   cd cms
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local` and add your Supabase credentials:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. Set up the database:
   - Go to your Supabase dashboard
   - Navigate to SQL Editor
   - Run the SQL commands from `database-schema.sql`

5. Start the development server:
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout with Ant Design setup
│   ├── page.tsx           # Main dashboard page
│   └── globals.css        # Global styles
├── components/
│   └── pages/             # Page components
│       ├── ProjectsPage.tsx
│       ├── UnitsPage.tsx
│       └── FeaturesPage.tsx
├── lib/
│   └── supabase.ts        # Supabase client configuration
└── types/
    └── database.ts        # TypeScript type definitions
```

## Key Components

### Projects Page
- Create and manage real estate projects
- Track project status (Selling, Sold Out, Coming Soon)
- Manage project details, location, and files

### Units Page
- Manage individual units within projects
- Assign features to units using a transfer component
- Track unit availability and specifications

### Features Page
- Manage master list of property features
- Features can be assigned to multiple units

## API Integration

The application uses Supabase client-side SDK for:
- Real-time data fetching
- CRUD operations
- Relationship queries
- Type-safe database operations

## Deployment

### Build for Production

```bash
npm run build
npm start
```

### Deploy to Vercel

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

## Environment Variables

- `NEXT_PUBLIC_SUPABASE_URL`: Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Your Supabase anon/public key

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the ISC License.

## Support

For support, please email [your-email] or create an issue in the repository.

## Roadmap

- [ ] Image upload functionality
- [ ] Advanced filtering and search
- [ ] Export functionality
- [ ] Multi-language support
- [ ] Role-based access control
- [ ] Dashboard analytics
- [ ] Mobile app version
