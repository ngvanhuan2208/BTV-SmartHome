import React from "react";

type HeroProps = {
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
};

export default function Hero(props: HeroProps) {
  return (
    <section id="home" className="px-8 py-20">
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl">
          {props.title}
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-zinc-300 md:text-xl">
          {props.description}
        </p>
        <a
          href={props.ctaHref}
          className="mt-10 inline-flex items-center justify-center rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-500"
        >
          {props.ctaLabel}
        </a>
      </div>
    </section>
  );
}

