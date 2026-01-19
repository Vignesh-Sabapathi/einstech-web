type SectionProps = {
  title: string;
  children: React.ReactNode;
};

export default function Section({ title, children }: SectionProps) {
  return (
    <section className="px-10 py-16 max-w-5xl mx-auto">
      <h2 className="text-3xl font-semibold mb-6">
        {title}
      </h2>
      <div className="text-gray-600 leading-relaxed space-y-4">
        {children}
      </div>
    </section>
  );
}