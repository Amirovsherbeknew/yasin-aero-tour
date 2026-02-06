import { CheckCircle } from "lucide-react";

import { title, subtitle } from "@/components/primitives";

const points = [
  "Qulay yo'nalishlar",
  "Individual yondashuv",
  "Tezkor bron",
  "Dunyo bo'ylab hamkorlar",
];

export function HeroSection() {
  return (
    <section className="w-full py-12 md:py-16">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className={title({ size: "md" })}>
          Nega aynan Yasin Aero Tour?
        </h2>
        <p className={subtitle({ class: "mt-4 mx-auto" })}>
          Biz har bir mijozga ishonchli, qulay va tezkor sayohat xizmatini
          taqdim etamiz. Sizning qulayligingiz — bizning ustuvorligimiz.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 max-w-2xl mx-auto">
        {points.map((point) => (
          <div key={point} className="flex items-center gap-3 px-4 py-3">
            <CheckCircle className="text-primary shrink-0" size={20} />
            <span className="text-default-700 text-sm md:text-base">
              {point}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
