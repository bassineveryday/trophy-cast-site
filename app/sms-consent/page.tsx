import { Container } from "@/components/Container";
import { TextProgram } from "@/components/TextProgram";

export const metadata = {
  title: "SMS Consent & Program Details — Trophy Cast",
  description:
    "How Trophy Cast texts work: the four ways to turn them on, what they cover, how to stop, and sample texts.",
};

export default function SmsConsentPage() {
  return (
    <div className="min-h-screen py-14">
      <Container>
        <div className="mx-auto max-w-3xl space-y-8 text-sm leading-relaxed text-copyMuted">
          <div className="space-y-4">
            <h1 className="font-heading text-3xl font-extrabold text-white sm:text-4xl">Trophy Cast text message details</h1>
            <p className="sm:text-base">
              This page shows how adults turn on Trophy Cast texts, the words they see, and how to stop.
            </p>
          </div>
          <TextProgram />
        </div>
      </Container>
    </div>
  );
}
