import VisitorForm from "../first-timer/VisitorForm";

export const metadata = { title: "Second-Timer Registration | RCCG Rose of Sharon", description: "Came back to RCCG Rose of Sharon? Register your second visit." };

export default function Page() {
  return <VisitorForm visit="second" />;
}
