import Link from "@ros/shared/link";
import { Btn, Hero, Section, SectionTitle } from "@ros/shared/kit/ui";
import FaceOfTheMonthHallOfFame from "@/components/FaceOfTheMonthHallOfFame";

export const metadata = {
  title: "Face of the Month Hall of Fame | RCCG Rose of Sharon",
  description: "Meet the past winners of the Rose of Sharon Face of the Month.",
};

export default function FaceOfTheMonthHallOfFamePage() {
  return (
    <>
      <Hero
        pill="🏆 FACE OF THE MONTH"
        title={<>Hall of <span className="text-textRed">Fame</span></>}
        subtitle="Celebrate the members who have been recognized as Faces of the Month."
        bg="/home/celebrations-banner.jpg"
      >
        <Btn href="/face-of-the-month" variant="outline-white">Back to voting</Btn>
      </Hero>
      <Section>
        <SectionTitle
          center
          pill="🌟 OUR PAST WINNERS"
          title={<>Faces of <span className="text-textRed">the Month</span></>}
          sub="Browse previous months and open each one to meet its winners."
        />
        <div className="ros:mt-8">
          <FaceOfTheMonthHallOfFame />
        </div>
        <div className="ros:mt-10 ros:flex ros:justify-center">
          <Link
            href="/face-of-the-month"
            className="ros:rounded-full ros:border ros:border-[#DF4E4E] ros:bg-[#DF4E4E] ros:px-5 ros:py-3 ros:text-[0.75rem] ros:font-extrabold ros:uppercase ros:tracking-[.25em] ros:text-white ros:transition ros:hover:border-black ros:hover:bg-white ros:hover:text-black"
          >
            Go to voting
          </Link>
        </div>
      </Section>
    </>
  );
}
