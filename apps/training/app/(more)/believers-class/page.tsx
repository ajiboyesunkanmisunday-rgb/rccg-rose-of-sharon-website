import type { Metadata } from "next";
import ProgramHub from "@/components/ProgramHub";
import { getProgram } from "@ros/shared/kit/programs";

export const metadata: Metadata = { title: getProgram("believers-class").name, description: getProgram("believers-class").description };

export default function Page() {
  return <ProgramHub slug="believers-class" />;
}
