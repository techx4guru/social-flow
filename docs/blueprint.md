# **App Name**: SocialFlow

## Core Features:

- Content Scheduling: Schedule social media posts across multiple platforms.
- AI-Powered Trend Discovery: Leverage AI to identify trending topics and generate content ideas, with a tool to determine the usefullness of that trending information for the user.
- Order Placement: Place orders for social media services such as followers, likes, and views.
- Wallet Management: Manage funds, deposit, and withdraw earnings.
- Analytics Dashboard: Visualize social media performance with charts and graphs.
- Affiliate Program: Track referrals, earnings, and payouts within an affiliate system.
- Authentication & Roles: Sign-up, login, password reset; OAuth (Google, Apple, etc.); Roles: user, reseller, admin
- Order Management Lifecycle: Firestore schema for Orders (status, delivery type, providerId, logs); Provider API integrations (bot vs. organic); Cloud Functions for webhooks, retries, refunds/refills; Manual review pipeline for organic campaigns
- Wallet Atomicity: Transaction-safe deposits, withdrawals, balance adjustments; Multiple gateways (Stripe, Paystack, Flutterwave, crypto stub); Webhook validation, fraud prevention
- Content Scheduler Deep Features: Account integrations via OAuth (Instagram, TikTok, YouTube, Twitter/X); Calendar view + bulk import (CSV/Excel); Retry + error logs for failed posts
- Analytics (user & admin): Nightly aggregation job (followers, likes, engagement, revenue); Recharts dashboards for both customers and admins; Export options (CSV, Excel)
- Affiliate Program Details: Referral codes, commission logic (per deposit/order); Payout workflow + admin approval; Fraud detection for fake referrals
- Integrations Panel: For users: connect accounts (social media); For admins: manage provider APIs (add/update/delete credentials); Health check endpoints
- Security & Reliability: Firestore security rules (per collection/role); Cloud Functions with retries + Pub/Sub queueing; 2FA support (optional); Logging & monitoring

## Style Guidelines:

- Primary color: Deep purple (#6750A4) to convey sophistication and trust.
- Background color: Light gray (#F2F0FA), almost the same hue as the primary, creating a muted backdrop for content.
- Accent color: Vibrant pink (#E539B1), analogous to the primary, used sparingly for call-to-action elements and highlights.
- Font Pairing: 'Space Grotesk' (sans-serif) for headlines and 'Inter' (sans-serif) for body text, for a modern, readable aesthetic.
- Use a set of consistent, modern icons throughout the platform to represent different features and actions. Use feather icons for a simple design.
- Mobile-first responsive design. Prioritize content and actions for smaller screens. Employ a grid-based system to allow scaling content to bigger displays.
- Subtle animations and transitions using Framer Motion to enhance the user experience, such as hover effects and loading indicators.
- Responsive details per page: e.g., how Dashboard collapses on mobile, how Scheduler calendar becomes a list view.
- Accessibility (A11y): proper ARIA labels, keyboard nav.
- Dark mode support (expected in modern SaaS).
- Empty states for when users have no data yet.