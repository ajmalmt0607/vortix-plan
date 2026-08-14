export default function Card({ children, className = "", hover = true, as: Component = "div", ...rest }) {
  return (
    <Component
      className={`bg-white border border-ink-100 rounded-2xl shadow-[0_1px_2px_rgba(14,20,40,0.04),0_8px_24px_-8px_rgba(14,20,40,0.10)] ${
        hover
          ? "transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_4px_12px_rgba(14,20,40,0.06),0_20px_40px_-12px_rgba(31,41,76,0.16)] hover:border-accent-200"
          : ""
      } ${className}`}
      {...rest}
    >
      {children}
    </Component>
  );
}
