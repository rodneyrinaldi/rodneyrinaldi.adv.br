import { NotFound } from "@/components/notfound/NotFound";

/**
 * notFound() inside a page (for example /en/status): shown in the site frame, whose <html lang> picks the
 * language block. Addresses that match no route at all get app/global-not-found.tsx (D-025).
 */
export default function NotFoundPage() {
  return <NotFound />;
}
