import React from "react";

type FeatureItemProps = {
  title: string;
  description: string;
};

export default function FeatureItem(props: FeatureItemProps) {
  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-6 text-center">
      <h3 className="text-lg font-semibold text-white">{props.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-zinc-300">
        {props.description}
      </p>
    </div>
  );
}

