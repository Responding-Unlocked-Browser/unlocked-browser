import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Marquee } from "@/components/ui/3d-testimonials";
import { site } from "@/lib/site";

const testimonials = [
  {
    name: "Ava Green",
    username: "@ava · student",
    body: "Bought 4 weeks for my thesis. Key arrived Tuesday, one click and MATLAB was running on my MacBook.",
    img: "https://cdn.21st.dev/assets/mirror/55/55cf6231499bcdc496f15ff1d28d4170ac9b99e9279495caa44fca70886d8b2e.jpg",
    country: "🇦🇺",
  },
  {
    name: "Ana Miller",
    username: "@ana · designer",
    body: "The one Windows-only plugin my client insists on now runs on my Mac. No dual-boot drama.",
    img: "https://cdn.21st.dev/assets/mirror/f0/f07b84f12ef125cbb837a7bd64da401992f5f62bd55fee10d01cd3dcc8abae80.jpg",
    country: "🇩🇪",
  },
  {
    name: "Mateo Rossi",
    username: "@mat · gamer",
    body: "Plugged the key into my Linux laptop, set my password, hit Connect. The GPU stream feels local.",
    img: "https://cdn.21st.dev/assets/mirror/7c/7c0d2aa99715b15c218385f5679347782843c02f939d8eee6f9cb1cad6ba6ed0.jpg",
    country: "🇮🇹",
  },
  {
    name: "Maya Patel",
    username: "@maya · accountant",
    body: "Tax season used to mean borrowing a PC. Now it's a 4-week pass and a key in my laptop.",
    img: "https://cdn.21st.dev/assets/mirror/f8/f8f2ddc445b6b2318430260bdebb665c9415865827230565aa42f57c9c794baf.jpg",
    country: "🇮🇳",
  },
  {
    name: "Noah Smith",
    username: "@noah · IT lead",
    body: "Each contractor gets a key paired to their own laptop. Access ends the day their pass does.",
    img: "https://cdn.21st.dev/assets/mirror/ae/ae1d49872fdd6f8d9aa933f6ca8bce8cb1ba7e87dfb9d2926661184cb7bfe26d.jpg",
    country: "🇺🇸",
  },
  {
    name: "Lucas Stone",
    username: "@luc · developer",
    body: "Testing my app on real Windows 11 without a second machine on my desk. One click, done.",
    img: "https://cdn.21st.dev/assets/mirror/9a/9aac54d62e727561f6958213b8a3649230a3bba61ba5ddf63c69d3c6e4aecb0a.jpg",
    country: "🇫🇷",
  },
  {
    name: "Haruto Sato",
    username: "@haru · engineer",
    body: "I like that the key only works on my computer with my password. Nobody else can use it.",
    img: "https://cdn.21st.dev/assets/mirror/e5/e55f3cdab57eb4084f7006cfe9f7f047e638e1b257a53498aaed14b83087152a.jpg",
    country: "🇯🇵",
  },
  {
    name: "Emma Lee",
    username: "@emma · teacher",
    body: "Ordered 12 weeks on Sunday, plugged in on Wednesday, taught my first class on Windows software that afternoon.",
    img: "https://cdn.21st.dev/assets/mirror/03/03410c155320ba33ecb8d798807c6c9610f33b2b2acdd4ed961a68185806df79.jpg",
    country: "🇨🇦",
  },
  {
    name: "Carlos Ray",
    username: "@carl · architect",
    body: "Revit on an M-series Mac, finally. Plug in once, then it's just one click every morning.",
    img: "https://cdn.21st.dev/assets/mirror/b5/b58616f0d669595c9a42d60a0b9803364c9859f1c3db93a5e3dc408b603e03e8.jpg",
    country: "🇪🇸",
  },
];

function TestimonialCard({ img, name, username, body, country }: (typeof testimonials)[number]) {
  return (
    <Card className="w-56">
      <CardContent className="p-4">
        <div className="flex items-center gap-2.5">
          <Avatar className="size-9">
            <AvatarImage src={img} alt={name} />
            <AvatarFallback>{name[0]}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <figcaption className="flex items-center gap-1 text-sm font-medium text-foreground">
              {name} <span className="text-xs">{country}</span>
            </figcaption>
            <p className="text-xs font-medium text-muted-foreground">{username}</p>
          </div>
        </div>
        <blockquote className="mt-3 text-sm text-secondary-foreground">{body}</blockquote>
      </CardContent>
    </Card>
  );
}

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="relative w-full overflow-hidden bg-background py-24">
      <div className="mx-auto mb-12 max-w-2xl px-6 text-center">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">Loved by key-carriers</p>
        <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-5xl">
          One key. One click. Windows.
        </h2>
        <p className="mt-4 text-balance text-muted-foreground">
          Students, designers, gamers and IT teams use {site.name} to get a real Windows PC: choose your days, plug in the key, one click.
        </p>
      </div>

      <div className="relative mx-auto flex h-[28rem] w-full max-w-6xl flex-row items-center justify-center overflow-hidden [perspective:300px]">
        <div
          className="flex flex-row items-center gap-4"
          style={{
            transform:
              "translateX(-100px) translateY(0px) translateZ(-100px) rotateX(20deg) rotateY(-10deg) rotateZ(20deg)",
          }}
        >
          <Marquee vertical pauseOnHover repeat={3} className="[--duration:40s]">
            {testimonials.map((review) => (
              <TestimonialCard key={review.username} {...review} />
            ))}
          </Marquee>
          <Marquee vertical pauseOnHover reverse repeat={3} className="[--duration:40s]">
            {testimonials.map((review) => (
              <TestimonialCard key={review.username} {...review} />
            ))}
          </Marquee>
          <Marquee vertical pauseOnHover repeat={3} className="[--duration:40s]">
            {testimonials.map((review) => (
              <TestimonialCard key={review.username} {...review} />
            ))}
          </Marquee>
          <Marquee vertical pauseOnHover reverse repeat={3} className="[--duration:40s]">
            {testimonials.map((review) => (
              <TestimonialCard key={review.username} {...review} />
            ))}
          </Marquee>
        </div>
        <div className="pointer-events-none absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-background" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-background" />
        <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-background" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-background" />
      </div>
    </section>
  );
}
