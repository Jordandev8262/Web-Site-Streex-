export default function PageHeader({ kicker, title, text }) {
  return (
    <section className="border-b border-line bg-chip">
      <div className="mx-auto max-w-[1440px] px-4 py-12 lg:px-6 lg:py-16">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-streex">{kicker}</p>
        <h1 className="mt-3 max-w-3xl break-words text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">{title}</h1>
        {text ? <p className="mt-4 max-w-2xl break-words text-base leading-7 text-white/60">{text}</p> : null}
      </div>
    </section>
  );
}
