import BabyRequestForm from "@/components/BabyRequestForm";

export const metadata = { title: "Baby Dedication Form | RCCG Rose of Sharon", description: "Request a baby dedication at RCCG Rose of Sharon." };

export default function BabyDedicationPage() {
  return <BabyRequestForm kind="dedication" />;
}
