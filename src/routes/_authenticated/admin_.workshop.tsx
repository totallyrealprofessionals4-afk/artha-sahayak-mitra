import { createFileRoute, redirect } from '@tanstack/react-router';
import { pageHead } from '@/lib/page-head';

export const Route = createFileRoute('/_authenticated/admin_/workshop')({
  head: () => pageHead('Workshop workspace redirect', 'Continue to the unified Artha Sahayak admin workspace.', true),
  beforeLoad: () => { throw redirect({ to: '/admin', replace: true }); },
});