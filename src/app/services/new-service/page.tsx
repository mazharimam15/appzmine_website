
import { PremiumCardShowcase } from "@/components/shared/premium-card";
import { FieryCard } from "@/components/services/fiery-card";

export default function NewServicePage() {
  return (
    <div className="container mx-auto py-24 px-4 md:px-8 lg:px-16">
       <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold font-headline mb-4">Premium Card Designs</h1>
          <p className="text-sm md:text-base text-muted-foreground">
            A showcase of different high-fidelity card components with interactive effects.
          </p>
        </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8 items-start justify-items-center">
        <div className="flex justify-center xl:col-span-2">
           <PremiumCardShowcase />
        </div>
        <div className="flex justify-center xl:col-span-1">
          <FieryCard />
        </div>
      </div>
    </div>
  );
}
