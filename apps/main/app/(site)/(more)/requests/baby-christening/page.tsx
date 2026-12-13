import BabyRequestForm from "@/components/BabyRequestForm";

export const metadata = { title: "Baby Christening Form | RCCG Rose of Sharon", description: "Request a baby christening at RCCG Rose of Sharon." };

export default function BabyChristeningPage() {
  return <BabyRequestForm kind="christening" />;
}
