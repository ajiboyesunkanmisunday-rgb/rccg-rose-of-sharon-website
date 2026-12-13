import MembershipForm from "../e-member/MembershipForm";

export const metadata = { title: "Member Registration | RCCG Rose of Sharon", description: "Register as a member of RCCG Rose of Sharon, GRA Ikeja, Lagos." };

export default function Page() {
  return <MembershipForm kind="member" />;
}
