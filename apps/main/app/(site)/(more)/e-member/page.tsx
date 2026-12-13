import MembershipForm from "./MembershipForm";

export const metadata = { title: "E-Member Registration | RCCG Rose of Sharon", description: "Join RCCG Rose of Sharon as an online member, wherever you are." };

export default function Page() {
  return <MembershipForm kind="e-member" />;
}
