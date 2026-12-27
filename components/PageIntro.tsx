import Breadcrumb from "@/components/Breadcrumb";

// Breadcrumb and the page's only h1.
export default function PageIntro() {
  return (
    <div className="flex flex-col items-center gap-intro-gap px-page pt-intro-top text-center">
      <Breadcrumb items={[{ label: "Integrations", href: "/" }, { label: "Essentials" }]} />

      <h1 className="max-w-title text-title font-semibold text-balance">
        Key integrations to enhance your Linear experience
      </h1>
    </div>
  );
}
