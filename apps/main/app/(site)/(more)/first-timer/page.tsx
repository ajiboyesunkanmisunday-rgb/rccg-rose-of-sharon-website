import VisitorForm from "./VisitorForm";

export const metadata = { title: "First-Timer Registration | RCCG Rose of Sharon", description: "Visited RCCG Rose of Sharon for the first time? Register your visit so the church can stay in touch." };

export default function Page() {
  return <VisitorForm visit="first" />;
}
