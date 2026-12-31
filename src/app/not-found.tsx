import Link from "next/link";
import { en } from "@/i18n/en";
import { buttonStyles } from "@/ui/button-styles";
import { Container } from "@/ui/container";

export default function NotFound() {
  return (
    <Container className="py-24">
      <h1 className="mb-8 font-serif text-4xl">{en.notFound.title}</h1>
      <Link href="/projects" className={buttonStyles("primary")}>
        {en.notFound.back}
      </Link>
    </Container>
  );
}
