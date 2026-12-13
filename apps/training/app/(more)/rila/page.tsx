import { getProgram } from "@ros/shared/kit/programs";
import type { Metadata } from "next";
import ProgramHub from "@/components/ProgramHub";

export const metadata: Metadata = { title: "RILA", description: getProgram("rila").description };

export default function Page() {
  return <ProgramHub slug="rila" />;
}
