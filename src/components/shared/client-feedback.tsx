
"use client";

import { Marquee } from "@/components/magicui/marquee";
import { Quote } from "lucide-react";
import AnimatedDots from "@/components/newsletter/newsletter1/animated-dots";
import Image from "next/image";
import Earth from "@/components/ui/globe";

interface Testimonial {
  id: number;
  name: string;
  title: string;
  content: string;
  rating: number;
  image: string;
  logo: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Mitchell",
    logo: `https://picsum.photos/seed/orbit/200/40`,
    title: "CTO, OrbitNext",
    content:
      "The development process was seamless and incredibly efficient. Their team delivered a robust platform that exceeded our performance expectations and has been a cornerstone of our growth.",
    rating: 5,
    image: `https://picsum.photos/seed/sarah/200/200`,
  },
  {
    id: 2,
    name: "David Chen",
    logo: `https://picsum.photos/seed/quantum/200/40`,
    title: "Founder, QuantumLeap",
    content:
      "As a startup, we needed a partner who was both fast and detail-oriented. They delivered on all fronts, turning our complex vision into a user-friendly reality that our customers love.",
    rating: 5,
    image: `https://picsum.photos/seed/david/200/200`,
  },
  {
    id: 3,
    name: "Jessica Taylor",
    logo: `https://picsum.photos/seed/zenith/200/40`,
    title: "Head of Product, Zenith",
    content:
      "I was impressed by their commitment to quality and their proactive communication. They didn't just build what we asked for; they provided strategic insights that improved the final product.",
    rating: 5,
    image: `https://picsum.photos/seed/jessica/200/200`,
  },
  {
    id: 4,
    name: "Michael Rodriguez",
    logo: `https://picsum.photos/seed/fusion/200/40`,
    title: "CEO, Fusion Dynamics",
    content:
      "Their team's technical expertise is top-notch. They handled our complex backend architecture with ease and built a scalable solution that is ready for future expansion. A truly reliable partner.",
    rating: 5,
    image: `https://picsum.photos/seed/michael/200/200`,
  },
];


export function ClientFeedback() {
  return (
    <>
      <section className="relative  h-full min-h-screen   py-14 bg-black text-white">
        <div className="absolute bottom-0 left-0 z-[2] right-0 top-0  [mask-image:radial-gradient(ellipse_40%_50%_at_50%_0%,#000_60%,transparent_110%)]"></div>

        <article
          className={"max-w-screen-md mx-auto text-center space-y-2 pb-7"}
        >
          <h1 className={"sm:text-4xl text-2xl  font-medium"}>
            Don’t just listen to us, <br />
            <span className="bg-gradient-to-tl from-slate-800  to-zinc-400 bg-clip-text text-transparent">
              1000+ people already have
            </span>
          </h1>
          <p className={"mx-auto sm:text-base text-sm text-gray-500"}>
            Let's hear how holidayout client's feels about our service
          </p>
        </article>
        <div className="absolute top-44 flex justify-center w-full">
          <div className="absolute h-fit w-fit ">
            <AnimatedDots />
          </div>
          <Earth className="max-w-[500px] z-[0] " />
        </div>
        <div className="relative z-[2] sm:pt-28 pt-24">
          <Marquee pauseOnHover className="[--duration:20s]">
            {testimonials?.map((testimonial, index) => (
              <>
                <div
                  key={testimonial.id}
                  className={`bg-neutral-950 border border-gray-900 sm:w-[28rem] w-[20rem] sm:p-6 p-3 rounded-xl transition-all duration-300`}
                >
                  
                  <p
                    className={`sm:text-sm text-xs mb-4 text-gray-300 flex gap-1 py-2`}
                  >
                    <Quote className="fill-gray-300 sm:w-5 sm:h-5 w-4 h-4 shrink-0 rotate-180" />
                    {testimonial.content}
                  </p>
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-full overflow-hidden mr-3">
                      <Image
                        src={testimonial.image || "/placeholder.svg"}
                        alt={testimonial.name}
                        width={40}
                        height={40}
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className={`font-medium text-white`}>
                        {testimonial.name}
                      </p>
                      <p className={`text-xs text-gray-400`}>
                        {testimonial.title}
                      </p>
                    </div>
                  </div>
                </div>
              </>
            ))}
          </Marquee>
          <Marquee pauseOnHover reverse className="[--duration:20s]">
            {testimonials?.map((testimonial, index) => (
              <>
                <div
                  key={testimonial.id}
                  className={`bg-neutral-950 border border-gray-900 sm:w-[28rem] w-[20rem] sm:p-6 p-3 rounded-xl transition-all duration-300`}
                >
                  <p
                    className={`sm:text-sm text-xs mb-4 text-gray-300 flex gap-1 py-2`}
                  >
                    <Quote className="fill-gray-300 sm:w-5 sm:h-5 w-4 h-4 shrink-0 rotate-180" />
                    {testimonial.content}
                  </p>
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-full overflow-hidden mr-3">
                      <Image
                        src={testimonial.image || "/placeholder.svg"}
                        alt={testimonial.name}
                        width={40}
                        height={40}
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className={`font-medium text-white`}>
                        {testimonial.name}
                      </p>
                      <p className={`text-xs text-gray-400`}>
                        {testimonial.title}
                      </p>
                    </div>
                  </div>
                </div>
              </>
            ))}
          </Marquee>
        </div>
      </section>
    </>
  );
}
