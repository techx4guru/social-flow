import { redirect } from 'next/navigation';

export default function HomePage() {
  // In a real app, this would likely be a marketing landing page.
  // For this project, we'll just redirect to the dashboard.
  redirect('/dashboard');
}
