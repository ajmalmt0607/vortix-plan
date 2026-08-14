export default function Section({ id, children, className = "", containerClassName = "" }) {
  return (
    <section id={id} className={`py-20 sm:py-28 scroll-mt-20 ${className}`}>
      <div className={`mx-auto max-w-7xl px-6 sm:px-8 ${containerClassName}`}>{children}</div>
    </section>
  );
}
