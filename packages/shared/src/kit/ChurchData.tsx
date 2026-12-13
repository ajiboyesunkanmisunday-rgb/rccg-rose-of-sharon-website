import { CHURCH_DATA } from "../seo";

export default function ChurchData() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(CHURCH_DATA) }} />;
}
