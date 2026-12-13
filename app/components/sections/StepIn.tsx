"use client";

import { APP_URL } from "../../lib/companions";
import RevealText from "../ui/RevealText";
import Magnetic from "../ui/Magnetic";

export default function StepIn() {
  return (
    <section className="relative z-[35] -mt-12 rounded-t-[3rem] bg-paper px-[4vw] pb-[20vh] pt-[22vh]">
      <div className="mx-auto max-w-[1500px]">
        <RevealText
          lines={["Step in.", "Someone's already", "awake."]}
          className="display text-[clamp(3.2rem,11vw,12rem)]"
          style={{ lineHeight: 0.9 }}
        />
        <div className="mt-14 flex flex-wrap items-center justify-between gap-8">
          <p className="max-w-md text-[clamp(1.2rem,2vw,1.7rem)] font-medium leading-snug">
            Is your night ready for company? Say the first thing that comes to mind. They&apos;ll take it from there.
          </p>
          <Magnetic strength={0.35}>
            <a href={APP_URL} data-cursor="Go" className="block rounded-full bg-ink px-10 py-5 text-xl font-bold text-white">
              Let&apos;s talk
            </a>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
