# Overview

This is a modern personal portfolio website for Vignatha Royal, a first-year Electronics & Communication Engineering (ECE) student at Sitams Engineering College. The application is built as a full-stack web application using React on the frontend and Express.js on the backend, showcasing the student's academic journey, projects, skills, and achievements in the ECE field.

The portfolio features a clean, professional design with multiple sections including hero, about, education, projects, achievements, skills, and contact information. It demonstrates technical competencies while maintaining a student-appropriate scope and presentation.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development practices
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent, professional UI components
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Build Tool**: Vite for fast development and optimized production builds

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules for modern JavaScript features
- **Storage**: In-memory storage implementation with interface for future database integration
- **Development**: Hot reload and development middleware integration with Vite

## Database Architecture
- **ORM**: Drizzle ORM configured for PostgreSQL with schema-first approach
- **Database**: PostgreSQL (configured but not actively used in current implementation)
- **Migrations**: Drizzle Kit for database schema management
- **Schema**: User model with basic authentication fields (id, username, password)

## Styling and UI System
- **Design System**: shadcn/ui components with Radix UI primitives
- **Theme**: Custom CSS variables for consistent color scheme and professional appearance
- **Typography**: Inter font family for modern, readable text
- **Responsive Design**: Mobile-first approach with Tailwind CSS breakpoints
- **Icons**: Lucide React for consistent iconography

## Development Environment
- **Package Management**: npm with package-lock.json for dependency locking
- **TypeScript Configuration**: Strict mode enabled with path mapping for clean imports
- **Code Organization**: Shared schema between frontend and backend, clean separation of concerns
- **Build Process**: Separate build commands for client and server with ESBuild for server bundling

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL database service (@neondatabase/serverless)
- **Session Storage**: PostgreSQL session store (connect-pg-simple) for Express sessions

## UI Component Libraries
- **Radix UI**: Comprehensive set of unstyled, accessible UI primitives
- **shadcn/ui**: Pre-built components using Radix UI with Tailwind CSS styling
- **Lucide React**: Icon library for consistent visual elements

## Development Tools
- **Vite**: Build tool and development server with React plugin
- **TypeScript**: Type checking and modern JavaScript features
- **Tailwind CSS**: Utility-first CSS framework with PostCSS processing
- **ESBuild**: Fast JavaScript bundler for server-side code

## Frontend Libraries
- **TanStack Query**: Server state management and data fetching
- **React Hook Form**: Form handling with validation (@hookform/resolvers)
- **Wouter**: Lightweight routing library for React
- **Date-fns**: Date utility library for formatting and manipulation

## Backend Framework
- **Express.js**: Web application framework for Node.js
- **Drizzle ORM**: Type-safe ORM for database operations
- **Zod**: Schema validation library (drizzle-zod integration)

## Replit Integration
- **Development Banner**: Replit development environment integration
- **Runtime Error Overlay**: Development debugging tools (@replit/vite-plugin-runtime-error-modal)
- **Cartographer**: Replit-specific development tooling