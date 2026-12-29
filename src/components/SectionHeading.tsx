type Props = { title: string[]; text: string };

export function SectionHeading({ title, text }: Props) {
  return (
    <div data-reveal className="max-lg:scroll-reveal flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
      <h2 className="text-[clamp(1.75rem,2.85vw,3.4rem)] leading-[1.27]">
        {title.map((line) => (
          <span key={line} className="sm:block">{line} </span>
        ))}
      </h2>
      <p className="max-w-[17.5rem] text-[clamp(0.875rem,1.05vw,1.15rem)] leading-[1.7] text-neutral-600 md:mt-1">{text}</p>
    </div>
  );
}
