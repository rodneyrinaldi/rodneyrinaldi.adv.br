import { StatusPage } from "@/components/layout/StatusPage";

/** Address that does not exist. Shown inside the site frame; the text is in Portuguese (default language). */
export default function NotFound() {
  return <StatusPage lang="pt" notFound />;
}
