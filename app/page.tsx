'use client'
import { useRouter } from 'next/navigation';
import { Button } from "@heroui/button";
import {DatePicker} from "@heroui/date-picker";
import { ArrowLeftRight,PlaneTakeoff,PlaneLanding, Search } from "lucide-react";
import { title, subtitle } from "@/components/primitives";
import CountryInput from "@/components/entities/CountryInput";
import { HeroSection } from "@/components/sections/HeroSection";
import { FeatureCards } from "@/components/sections/FeatureCards";
import { BrandMessage } from "@/components/sections/BrandMessage";

export default function Home() {
  const router = useRouter()
  return (
    <section className="flex flex-col items-center justify-center gap-4 py-8 md:py-10">
      <div className="inline-block max-w-xl text-center justify-center">
        <span className={title()}>Eng&nbsp;</span>
        <span className={title({ color: "violet" })}>qulay reyslar&nbsp;</span>
        <br />
        <span className={title()}>
          eng yaxshi yo‘nalishlar va ishonchli xizmat.
        </span>
        <div className={subtitle({ class: "mt-4" })}>
          Biz bilan parvoz qilish oson va xavfsiz.
        </div>
      </div>

      <div className="flex max-lg:flex-wrap max-lg:justify-center items-center gap-3">
        <CountryInput startContent={<PlaneTakeoff/>} placeholder="Tashkent,Dubai,Taiwland"/>
        <Button isIconOnly >
          <ArrowLeftRight />
        </Button>
        <CountryInput startContent={<PlaneLanding/>} placeholder="Tashkent,Dubai,Taiwland"/>
        <DatePicker size="sm" label="Ketish" className="w-[250px]"/>
        <DatePicker size="sm" label="Qaytish" className="w-[250px]"/>
        <Button color="primary" size="lg" className="gap-1" onPress={() =>router.push('/flights')}>
          <Search className="min-w-[32px]"/>
          Qidiruv
        </Button>
      </div>
      <HeroSection />
      <FeatureCards />
      <BrandMessage />
    </section>
  );
}
