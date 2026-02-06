import { Card, CardBody } from "@heroui/card";
import { Headphones, MapPin, ShieldCheck, Zap } from "lucide-react";

const features = [
  {
    icon: MapPin,
    title: "Qulay yo'nalishlar",
    description: "Eng talabgir va samarali marshrutlar",
  },
  {
    icon: ShieldCheck,
    title: "Ishonchli xizmat",
    description: "Har bosqichda siz bilan birga",
  },
  {
    icon: Zap,
    title: "Tezkor bron",
    description: "Bir necha daqiqada rasmiylashtirish",
  },
  {
    icon: Headphones,
    title: "24/7 aloqa",
    description: "Savollaringiz javobsiz qolmaydi",
  },
];

export function FeatureCards() {
  return (
    <section className="w-full py-12 md:py-16">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 max-w-5xl mx-auto">
        {features.map((feature) => (
          <Card key={feature.title} className="p-2">
            <CardBody className="flex flex-col items-center text-center gap-3">
              <div className="rounded-full bg-primary/10 p-3">
                <feature.icon className="text-primary" size={24} />
              </div>
              <h3 className="text-lg font-semibold">{feature.title}</h3>
              <p className="text-default-500 text-sm">{feature.description}</p>
            </CardBody>
          </Card>
        ))}
      </div>
    </section>
  );
}
