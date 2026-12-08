import Link from "next/link";
import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";

// page that we redirect to on email verification success when signing up for the mailing list

export default function Success() {
  return (
    <Container>
      <PageHeader title="Success!" />
      <Card className="flex flex-col items-center gap-3 text-center">
        <p className="mb-2 text-2xl lg:text-3xl">Nice! You are on the list.</p>
        <p className="text-yellow text-2xl hover:underline">
          <Link href="/">Back To Home</Link>
        </p>
      </Card>
    </Container>
  );
}
