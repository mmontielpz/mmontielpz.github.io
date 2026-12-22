import { pageMetadata } from "../metadata";
import InteractiveCard from "./InteractiveCard";

export const metadata = pageMetadata({
  title: "Digital Business Card",
  description:
    "Interactive digital business card, QR code, vCard download, and canonical links for Miguel López-Montiel, Ph.D. — Machine Learning Engineer.",
  path: "/card/",
});

export default function DigitalCardPage() {
  return <InteractiveCard />;
}
