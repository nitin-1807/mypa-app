# MYPA (My Personal Assistant) Design Guidelines

## Design Approach
**Selected Approach**: Design System with Productivity App Reference  
**Primary References**: Linear (clean, modern aesthetic), Notion (flexible layouts), Todoist (task clarity)  
**Rationale**: Utility-focused productivity tool requiring efficiency, clarity, and consistent interaction patterns

## Core Design Principles
1. **Clarity First**: Every element serves task completion
2. **Voice-Ready**: Visual feedback for voice interactions
3. **Glanceable**: Information hierarchy enables quick scanning
4. **Mobile-Optimized**: Touch-friendly targets, thumb-zone aware

## Color Palette

### Dark Mode (Primary)
- **Background**: 222 15% 8% (deep charcoal)
- **Surface**: 222 15% 12% (elevated elements)
- **Surface Elevated**: 222 15% 16% (cards, modals)
- **Primary**: 210 100% 56% (vibrant blue for CTAs, active states)
- **Primary Muted**: 210 50% 45% (secondary actions)
- **Success**: 142 76% 45% (completed tasks, confirmations)
- **Warning**: 38 92% 50% (due soon, attention needed)
- **Danger**: 0 84% 60% (overdue, delete actions)
- **Text Primary**: 0 0% 98%
- **Text Secondary**: 0 0% 65%
- **Text Tertiary**: 0 0% 45%
- **Border**: 222 15% 20%

### Light Mode
- **Background**: 0 0% 99%
- **Surface**: 0 0% 100%
- **Surface Elevated**: 220 20% 97%
- **Primary**: 210 100% 48%
- **Text Primary**: 222 15% 12%
- **Text Secondary**: 222 10% 35%
- **Border**: 220 15% 88%

## Typography
**Font Stack**: System fonts for optimal performance
- Primary: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif
- Mono: "SF Mono", Monaco, "Cascadia Code", monospace

**Scale**:
- Hero/Display: text-4xl (36px) font-bold
- Page Titles: text-3xl (30px) font-semibold
- Section Headers: text-xl (20px) font-semibold
- Body Large: text-base (16px) font-medium
- Body: text-sm (14px) font-normal
- Caption: text-xs (12px) font-normal
- Voice Prompt: text-lg (18px) font-medium

## Layout System
**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, 16  
**Container**: max-w-7xl mx-auto px-4 md:px-6  
**Grid**: 12-column responsive grid (1 col mobile, 2-3 cols tablet, 3-4 cols desktop)  
**Component Spacing**: gap-4 for compact, gap-6 for standard, gap-8 for spacious

## Component Library

### Navigation
- **App Shell**: Fixed top nav (h-16) with MYPA logo, voice button, profile
- **Sidebar**: w-64 collapsible on mobile, pinned on desktop with navigation items
- **Bottom Nav** (mobile): Fixed bottom bar with 4 primary actions

### Voice Interface
- **Voice Button**: Prominent floating action button (FAB) bottom-right, 56px circle
- **Voice Active State**: Pulsing animation with primary color, waveform visualization
- **Voice Feedback**: Toast-style transcript display top-center with typing indicator
- **Voice Commands**: Help overlay showing available commands

### Task Components
- **Task Card**: Rounded-lg border p-4 with checkbox, title, due date, priority indicator
- **Task List**: Grouped by status (Today, Upcoming, Overdue, Completed)
- **Quick Add**: Sticky input at top with voice icon, plus icon, keyboard shortcut hint
- **Priority Badges**: Small, rounded-full pills (High: danger, Medium: warning, Low: muted)

### Calendar/Schedule
- **Week View**: 7-column grid with time slots, scrollable vertically
- **Day View**: Single column, hour blocks with task cards
- **Month View**: Calendar grid with task count badges
- **Time Picker**: Custom component with 15-min increments

### Notifications
- **In-App**: Top-right toast stack, auto-dismiss, swipe to close
- **Notification Badge**: Red dot on bell icon with count
- **Notification Center**: Slide-out panel from right

### Forms & Inputs
- **Text Fields**: Rounded-md border-2 focus:border-primary h-10 px-3
- **Checkboxes**: Custom styled, 20px, rounded-md with checkmark animation
- **Date/Time**: Native inputs styled to match theme
- **Voice Input**: Text field with animated voice icon when listening

### Data Display
- **Statistics Cards**: Grid of metric cards (tasks completed, streak, productivity score)
- **Progress Rings**: Circular progress for daily goals
- **Timeline**: Vertical line with connected task events
- **Tags**: Small rounded-full pills, subtle background, hover effects

### Modals & Overlays
- **Task Detail Modal**: Center modal max-w-2xl with backdrop blur
- **Confirmation Dialogs**: Compact center modals with clear action buttons
- **Settings Panel**: Right slide-out panel full-height
- **Voice Help**: Bottom sheet on mobile, popover on desktop

## Images
**Hero Section**: No large hero image - productivity apps prioritize function  
**Empty States**: Friendly illustrations for "No tasks," "All done," "Get started"  
**Onboarding**: 3-4 simple illustrations showing voice features, task creation, reminders  
**Profile**: Avatar placeholder with initials fallback

## Responsive Breakpoints
- Mobile: < 768px (single column, bottom nav)
- Tablet: 768px - 1024px (2-column layout, collapsible sidebar)
- Desktop: > 1024px (3-column layout, persistent sidebar)

## Accessibility
- WCAG 2.1 AA compliance
- Keyboard navigation for all interactions (Tab, Enter, Esc, Arrow keys)
- Voice command alternatives for all actions
- Focus indicators: 2px solid primary with 2px offset
- Screen reader announcements for task updates, voice status
- Touch targets minimum 44x44px
- Dark mode text contrast ratios exceed 7:1

## Animations
- **Micro-interactions**: Checkbox check (200ms ease), button press (100ms)
- **Voice Active**: Gentle pulse (1s infinite), waveform bars (300ms stagger)
- **Task Complete**: Strikethrough animation (400ms) + fade (200ms delay)
- **Page Transitions**: Fade + slight slide (250ms ease-out)
- **Loading States**: Skeleton screens, no spinners

## Key User Flows
1. **Voice Task Creation**: Tap voice → speak → confirm → task created
2. **Quick Add**: Type/speak → auto-suggest time → one-click schedule
3. **Task Completion**: Tap checkbox → animation → move to completed
4. **Daily Review**: Morning notification → open app → see today's agenda
5. **Rescheduling**: Long-press task → drag to new time/date