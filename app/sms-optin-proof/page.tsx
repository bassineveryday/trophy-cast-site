import { Container } from "@/components/Container";
import { TextProgram } from "@/components/TextProgram";

export const metadata = {
  title: "SMS Opt-In Proof — Trophy Cast",
  description:
    "Public reference page showing every way adults turn on Trophy Cast texts, for A2P 10DLC campaign verification.",
};

export default function SmsOptinProofPage() {
  return (
    <div className="min-h-screen py-14">
      <Container>
        <div className="mx-auto max-w-3xl space-y-8 text-sm leading-relaxed text-copyMuted">
          <div className="space-y-4">
            <h1 className="font-heading text-3xl font-extrabold text-white sm:text-4xl">Trophy Cast SMS opt-in proof</h1>
            <p className="sm:text-base">
              This page is the public proof for A2P 10DLC review. It lists every way an adult can turn on Trophy Cast texts and the exact words shown.
            </p>
          </div>
          <TextProgram />
        </div>
      </Container>
    </div>
  );
}
