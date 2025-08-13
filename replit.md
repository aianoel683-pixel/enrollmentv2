# replit.md

## Overview

AgCaraRao is a comprehensive educational management system built for academic institutions. The application serves as a multi-role platform featuring a public-facing landing page for student enrollment and role-specific dashboards for different staff members. The system handles student registration, enrollment status management, user administration, and provides real-time analytics for institutional oversight.

## Recent Changes (February 2025)

✓ **Built comprehensive admin content management system**:
  - **Content Management Tab**: Added dedicated tab in admin dashboard for editing landing page content
  - **Dynamic Content Loading**: Landing page now reads content from localStorage in real-time
  - **Tabbed Editor Interface**: Organized content editing into Hero, Navigation, Contact, About, Announcements, and Footer sections
  - **Live Preview**: Preview button opens landing page in new tab to see changes immediately
  - **Persistent Storage**: Content changes saved to localStorage and loaded automatically

✓ **Enhanced authentication with separate login systems**:
  - **Student Login Modal**: Dedicated student portal access with student ID authentication
  - **Staff Login Modal**: Role-based staff authentication with email and role selection
  - **Dual Login Buttons**: Landing page now has separate "Student Login" and "Staff Login" buttons
  - **Student Portal**: Complete student dashboard with grades, schedule, and announcements

✓ **Improved landing page with dynamic content**:
  - **Editable Hero Section**: Admin can modify main title, subtitle, and button text
  - **Customizable Navigation**: School name, logo text, and menu items are editable
  - **Dynamic Contact Info**: Phone, email, and address pulled from content management
  - **Manageable Announcements**: Add, edit, and remove announcements with different types
  - **Flexible Footer**: Editable footer description and copyright information

✓ **Previous system features maintained**:
  - **Role-specific Dashboards**: Registrar, Teacher, Principal, Accounting dashboards
  - **Firebase Integration**: Real-time enrollment updates and user management
  - **Admin Dashboard**: User creation, device monitoring, and enrollment oversight

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for fast development and building
- **Routing**: Wouter for lightweight client-side routing
- **UI Components**: Radix UI primitives with shadcn/ui component system for consistent design
- **Styling**: Tailwind CSS with CSS custom properties for theming and responsive design
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Form Handling**: React Hook Form with Zod validation for type-safe form processing

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Build System**: ESBuild for production bundling and TSX for development
- **Database**: PostgreSQL with Neon serverless database hosting
- **ORM**: Drizzle ORM for type-safe database operations and migrations
- **Session Management**: Express sessions with PostgreSQL store (connect-pg-simple)
- **API Design**: RESTful endpoints with proper error handling and logging middleware

### Data Storage Solutions
- **Primary Database**: PostgreSQL via Neon serverless platform
- **Schema Management**: Drizzle Kit for database migrations and schema synchronization
- **In-Memory Fallback**: MemStorage class for development/testing without database dependency
- **Session Storage**: Database-backed sessions for secure user state management

### Authentication and Authorization
- **Admin Authentication**: Firebase Authentication for secure admin access
- **Session Management**: Express sessions with secure cookie configuration
- **Real-time Updates**: Firebase Realtime Database for live enrollment updates
- **Role-based Access**: Multi-role system (admin, registrar, teacher, principal, accounting)

## External Dependencies

### Third-party Services
- **Firebase**: Authentication, Realtime Database for live updates and user management
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Replit Platform**: Development environment with hot-reload and debugging tools

### Key Libraries
- **UI Framework**: React ecosystem with Radix UI primitives and shadcn/ui components
- **Database**: Drizzle ORM with PostgreSQL driver and Neon serverless connector
- **Validation**: Zod for runtime type checking and form validation
- **Styling**: Tailwind CSS with class-variance-authority for component variants
- **Development**: Vite build system with TypeScript support and ESM modules