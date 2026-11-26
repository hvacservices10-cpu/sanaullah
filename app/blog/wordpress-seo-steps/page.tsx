import { redirect } from 'next/navigation';

// Blog articles now live on the homepage (one page, scroll to read).
// This old separate page sends visitors back to the blog section.
export default function BlogPost() {
  redirect('/#blog');
}
