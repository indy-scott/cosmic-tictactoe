# Design Guidelines: 3-Board Tic-Tac-Toe Space Game

## Design Approach
**Reference-Based Gaming Aesthetic**: Drawing inspiration from modern web games like chess.com's clean interfaces and space-themed games like 2048 Space Edition. Emphasizing clarity, immediate game state recognition, and immersive space atmosphere.

## Core Design Principles
1. **Instant Readability**: Players must identify active board, current turn, and scores at a glance
2. **Space Immersion**: Deep cosmic theme without compromising gameplay visibility
3. **Responsive Fluidity**: Seamless experience from mobile (320px) to desktop (1920px+)

## Color Palette

**Dark Mode Space Theme**:
- Background Base: 222 47% 11% (deep space navy)
- Background Secondary: 230 35% 7% (darker cosmic void)
- Board Active: 271 91% 65% (vibrant nebula purple)
- Board Inactive: 195 53% 45% (cyan stellar blue)
- Board Won: 142 71% 45% (emerald victory green)
- Accent/Highlights: 38 92% 50% (solar orange)
- Text Primary: 0 0% 98% (near white)
- Text Secondary: 220 13% 69% (muted gray-blue)
- Player X: 338 100% 67% (cosmic pink)
- Player O: 199 89% 48% (bright cyan)

## Typography
- **Font Family**: 'Space Grotesk' from Google Fonts for headers/game text, system-ui for body
- **Turn Indicator**: Bold, 2xl to 4xl responsive sizing
- **Board Labels**: Medium weight, lg sizing
- **Score Display**: Semibold, xl sizing
- **Game Status**: Bold, 3xl for winner announcements

## Layout System
**Spacing Primitives**: Tailwind units 2, 4, 6, 8, 12, 16 for consistent rhythm

**Responsive Breakpoints**:
- Mobile (base): Vertical stack, boards 100% width, p-4
- Tablet (md:): 2-column board grid or horizontal scroll, p-6
- Desktop (lg:): Horizontal 3-board layout, generous spacing, p-8 to p-12

**Container Strategy**:
- Game container: max-w-7xl centered with px-4
- Board containers: Equal width, gap-6 to gap-8
- Control panel: Sticky top positioning on mobile

## Component Library

### A. Game Header
- **Turn Indicator**: Large animated text showing "Player X's Turn" or "Player O's Turn" with player color
- **Match Score**: Display "Best of 3 - X: 0 | O: 0" prominently
- **Reset Button**: Subtle but accessible, top-right positioning

### B. Board Components
**Individual Board Structure**:
- 3×3 grid with thick borders (border-4)
- Cell size: Square, min 60px tap target on mobile, 80-100px desktop
- Active board: Pulsing glow effect using box-shadow with board active color
- Inactive boards: 60% opacity, subtle scale reduction (scale-95)
- Won boards: Green overlay, checkmark icon, reduced interaction

**Cell States**:
- Empty: Hover effect (bg-white/10) on active board only
- X: Large X symbol in player X color, bold stroke
- O: Large O symbol in player O color, bold stroke
- Winning cells: Highlighted with subtle animation

### C. Background Elements
**Space Theme**:
- Animated star field using CSS particles or canvas
- Subtle nebula gradients radiating from corners
- Floating planet/asteroid decorative elements (SVG) in margins
- Parallax effect on scroll (mobile) or mouse movement (desktop)

### D. Status Displays
- **Board Labels**: "Board 1", "Board 2", "Board 3" above each board
- **Individual Winners**: Badge/chip showing "X Wins!" or "O Wins!" on completed boards
- **Match Winner Modal**: Full-screen overlay with celebration animation, space confetti effect
- **Draw Indicator**: Subtle "Draw" text on tied boards

### E. Interactive Feedback
- **Cell Click**: Immediate visual response with scale animation
- **Board Activation**: Smooth transition with glow intensification (200ms ease)
- **Turn Change**: Subtle fade transition on turn indicator
- **Win Celebration**: Brief firework/sparkle effect on winning board

## Responsive Behavior

**Mobile (320-768px)**:
- Vertical stack: Turn indicator → Board 1 → Board 2 → Board 3 → Scores
- Full-width boards with 16px margin
- Sticky turn indicator at top
- Larger tap targets (70px minimum)

**Tablet (768-1024px)**:
- 2-column layout with third board below, or horizontal scroll
- Turn indicator centered above boards
- Score panel below boards

**Desktop (1024px+)**:
- Horizontal 3-board layout in single row
- Turn indicator centered above or as sidebar
- Score panel integrated into header or sidebar
- Boards scale proportionally maintaining aspect ratio

## Accessibility
- ARIA labels for all interactive cells
- Keyboard navigation support (arrow keys between cells, Enter to play)
- High contrast ratios (minimum 4.5:1) between symbols and backgrounds
- Screen reader announcements for turn changes and wins
- Focus indicators with space-themed styling (glowing outlines)

## Animation Strategy (Minimal)
**Purposeful Animations Only**:
- Active board pulse (subtle, 2s interval)
- Cell placement: Quick scale animation (100ms)
- Board transition: Smooth opacity/glow change (200ms)
- Win celebration: One-time particle effect
- Background stars: Slow drift (30s+ animation)

**NO excessive animations** - gameplay clarity is paramount.

## Images
No hero images needed. Decorative SVG space elements (planets, stars, asteroids) used sparingly as background accent elements only.