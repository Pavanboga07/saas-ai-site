import VideoThumb from "@/public/images/hero-image-01.jpg";
import ModalVideo from "@/components/modal-video";

export default function HeroHome() {
  return (
    <section>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="py-12 md:py-20">
          <div className="pb-12 text-center md:pb-16">
            <div
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-300"
              data-aos="fade-up"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Autonomous Agents for Sales &amp; IT Operations
            </div>

            <h1
              className="animate-[gradient_6s_linear_infinite] bg-[linear-gradient(to_right,var(--color-gray-100),var(--color-indigo-300),var(--color-emerald-300),var(--color-indigo-200),var(--color-gray-100))] bg-[length:200%_auto] bg-clip-text pb-5 font-nacelle text-4xl font-semibold text-transparent md:text-5xl lg:text-6xl"
              data-aos="fade-up"
            >
              Deploy AI agents that run outreach and IT ops on autopilot
            </h1>

            <div className="mx-auto max-w-3xl">
              <p
                className="mb-8 text-lg text-indigo-200/75 md:text-xl"
                data-aos="fade-up"
                data-aos-delay={150}
              >
                FlowPilot AI orchestrates multi-step agents that research
                accounts, send hyper-personalized B2B outreach, resolve IT
                tickets, and escalate only high-signal decisions to your team.
              </p>

              <div className="mx-auto flex max-w-xs flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center">
                <div data-aos="fade-up" data-aos-delay={250}>
                  <a
                    className="btn group w-full bg-linear-to-t from-indigo-600 to-indigo-500 text-white shadow-[inset_0px_1px_0px_0px_--theme(--color-white/.16)] hover:from-indigo-500 hover:to-emerald-500 sm:w-auto"
                    href="#demo"
                  >
                    <span className="relative inline-flex items-center">
                      Request Early Access
                      <span className="ml-1.5 text-emerald-200 transition-transform group-hover:translate-x-0.5">
                        →
                      </span>
                    </span>
                  </a>
                </div>
                <div data-aos="fade-up" data-aos-delay={350}>
                  <a
                    className="btn relative w-full bg-linear-to-b from-gray-800 to-gray-800/60 text-gray-200 before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-transparent before:[background:linear-gradient(to_right,var(--color-gray-800),var(--color-gray-700),var(--color-gray-800))_border-box] before:[mask-composite:exclude_!important] before:[mask:linear-gradient(white_0_0)_padding-box,_linear-gradient(white_0_0)] hover:text-white sm:w-auto"
                    href="#pricing"
                  >
                    View Pricing
                  </a>
                </div>
              </div>

              <div
                className="mx-auto mt-10 grid max-w-2xl grid-cols-3 gap-4 border-t border-gray-800/80 pt-7 text-center"
                data-aos="fade-up"
                data-aos-delay={450}
              >
                <div>
                  <p className="font-nacelle text-2xl font-semibold text-white md:text-3xl">
                    3.4x
                  </p>
                  <p className="mt-1 text-xs text-indigo-200/60">
                    More qualified replies
                  </p>
                </div>
                <div>
                  <p className="font-nacelle text-2xl font-semibold text-emerald-400 md:text-3xl">
                    74%
                  </p>
                  <p className="mt-1 text-xs text-indigo-200/60">
                    IT tickets auto-resolved
                  </p>
                </div>
                <div>
                  <p className="font-nacelle text-2xl font-semibold text-white md:text-3xl">
                    &lt;15m
                  </p>
                  <p className="mt-1 text-xs text-indigo-200/60">
                    Setup to first live agent
                  </p>
                </div>
              </div>
            </div>
          </div>

          <ModalVideo
            thumb={VideoThumb}
            thumbWidth={1104}
            thumbHeight={576}
            thumbAlt="FlowPilot AI workflow orchestration walkthrough"
            video="/videos/video.mp4"
            videoWidth={1920}
            videoHeight={1080}
          />
        </div>
      </div>
    </section>
  );
}
