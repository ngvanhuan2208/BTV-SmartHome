import React from "react";

type SolutionCardProps = {
  title: string;
  description: string;
};

export default function SolutionCard(props: SolutionCardProps) {
  return (
    <article className="rounded-xl border border-zinc-800 bg-zinc-900 p-6">
      <h3 className="text-lg font-semibold text-white">{props.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-zinc-300">
        {props.description}
      </p>
    </article>
  );
}

