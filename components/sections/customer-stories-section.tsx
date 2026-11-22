import { StaggerTestimonials } from "@/components/ui/stagger-testimonials";

export default function CustomerStoriesSection() {
  return (
    <section id="customer-stories" className="w-full bg-background py-20">
      <div className="mx-auto mb-10 max-w-2xl px-6 text-center">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">Customer stories</p>
        <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-5xl">
          People who never carry a Windows laptop anymore
        </h2>
      </div>
      <StaggerTestimonials />
    </section>
  );
}
