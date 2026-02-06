import { title } from "@/components/primitives";

export function BrandMessage() {
  return (
    <section className="w-full py-16 md:py-24">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className={title({ size: "lg", color: "blue" })}>
          Safaringizni ishonch bilan boshlang
        </h2>
        <p className="mt-6 text-default-600 text-base md:text-lg lg:text-xl leading-relaxed max-w-2xl mx-auto">
          Xotirjamlik, qulaylik va mas&apos;uliyatli xizmat — bularning
          barchasi Yasin Aero Tour bilan kafolatlanadi. Biz sizning
          sayohatingizni unutilmas tajribaga aylantiramiz.
        </p>
      </div>
    </section>
  );
}
