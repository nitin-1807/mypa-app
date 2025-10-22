# MYPA - My Personal Assistant

## Overview
MYPA is a voice-enabled personal assistant web application for task management, scheduling, and personalized notifications. Built with React, Express, and Web Speech API, it provides a modern, productivity-focused interface optimized for both desktop and mobile devices.

## Project Architecture

### Frontend (React + TypeScript)
- **Framework**: React with Wouter for routing
- **Styling**: Tailwind CSS with Shadcn UI components
- **State Management**: TanStack Query for server state
- **Voice Interface**: Web Speech API for voice recognition and synthesis
- **Theme**: Dark mode primary with light mode support

### Backend (Express + TypeScript)
- **Server**: Express.js
- **Storage**: In-memory storage (MemStorage) for MVP
- **API**: RESTful API with CRUD operations for tasks, events, and notifications

### Data Models
- **Tasks**: Title, description, priority (low/medium/high), due date, completion status
- **Events**: Title, description, start/end time, location
- **Notifications**: Title, message, type (info/success/warning/error), read status

## Key Features

### 1. Voice Command Interface
- Voice recognition using Web Speech API
- Text-to-speech feedback for commands
- Visual waveform animation during listening
- Supported commands:
  - Create tasks and events
  - View tasks and calendar
  - Mark tasks complete

### 2. Task Management
- Create, edit, delete, and complete tasks
- Priority levels with color-coded badges
- Due date tracking with overdue detection
- Grouped views: All, Today, Overdue, Completed
- Quick add feature with voice integration

### 3. Calendar & Scheduling
- Month view calendar grid
- Event creation with date/time selection
- Upcoming events list
- Day-based event filtering

### 4. Notifications
- In-app notification center
- Browser notification support (requires permission)
- Mark as read/unread functionality
- Type-based color coding

### 5. Responsive Design
- Desktop: Sidebar navigation
- Mobile: Bottom navigation bar
- Touch-optimized interface (44px+ touch targets)
- Responsive grid layouts

## Design System

### Colors
- **Primary**: Blue (210 100% 56% dark, 210 100% 48% light)
- **Success**: Green (142 76% 45%)
- **Warning**: Orange (38 92% 50%)
- **Destructive**: Red (0 84% 60%)
- **Background**: Deep charcoal (222 15% 8%) in dark mode

### Typography
- System font stack for optimal performance
- Scale: 12px (caption) to 36px (hero)
- Font weights: normal, medium, semibold, bold

### Spacing
- Consistent spacing: 4px, 8px, 12px, 16px, 24px, 32px
- Card padding: 16px (p-4)
- Container max-width: 1280px (max-w-7xl)

### Components
- Cards with hover elevation
- Rounded borders (8px border-radius)
- Icon buttons (40px × 40px)
- Voice FAB (56px circle, bottom-right)

## API Endpoints

### Tasks
- `GET /api/tasks` - List all tasks
- `POST /api/tasks` - Create task
- `PATCH /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

### Events
- `GET /api/events` - List all events
- `POST /api/events` - Create event
- `PATCH /api/events/:id` - Update event
- `DELETE /api/events/:id` - Delete event

### Notifications
- `GET /api/notifications` - List notifications
- `POST /api/notifications` - Create notification
- `PATCH /api/notifications/:id` - Update notification
- `DELETE /api/notifications/:id` - Delete notification
- `POST /api/notifications/mark-all-read` - Mark all as read

### Voice
- `POST /api/voice/process` - Process voice command text

## Voice Command Processing
The voice system:
1. Captures speech via Web Speech API
2. Converts to text transcript
3. Sends to backend for processing
4. Backend parses intent and entities
5. Executes appropriate action
6. Returns confirmation message
7. Frontend speaks response via TTS

## Browser Compatibility
- **Voice Recognition**: Chrome, Edge, Safari (iOS 14+)
- **Speech Synthesis**: All modern browsers
- **Fallback**: Text input for unsupported browsers

## Development Workflow
1. Schema-first approach (shared/schema.ts)
2. Type-safe API contracts
3. Component-driven UI development
4. Dark mode by default
5. Mobile-first responsive design

## User Preferences
- Theme: Dark mode preferred
- Voice feedback: Enabled by default
- Notifications: Browser notifications supported
- Accessibility: WCAG 2.1 AA compliant

## Recent Changes
- 2025-10-22: Initial project setup with complete frontend and schema
