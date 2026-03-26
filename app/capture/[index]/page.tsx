import { SingleSlideCapture, slideCount } from "../../page";

export function generateStaticParams() {
  return Array.from({ length: slideCount }, (_, index) => ({
    index: String(index + 1),
  }));
}

export default async function CapturePage({
  params,
}: {
  params: Promise<{ index: string }>;
}) {
  const { index } = await params;
  const slideIndex = Number.parseInt(index, 10) - 1;

  return <SingleSlideCapture slideIndex={slideIndex} />;
}
