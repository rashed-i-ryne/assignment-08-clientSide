import { SafeImage } from "@/components/ui/SafeImage";

const GALLERY_ITEMS = [
  {
    src: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=900&q=80",
    title: "Urban Tree Plantation",
    caption: "Restoring neighborhood green belts with native saplings.",
  },
  {
    src: "https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?auto=format&fit=crop&w=900&q=80",
    title: "Riverside & Park Cleanup",
    caption: "Weekend volunteer teams clearing plastic waste from public waterways.",
  },
  {
    src: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=900&q=80",
    title: "Youth Learning Circles",
    caption: "Free weekend literacy and mentoring sessions for underserved students.",
  },
  {
    src: "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=900&q=80",
    title: "Winter Warmth Drive",
    caption: "Distributing blankets and warm clothing to families in need.",
  },
  {
    src: "https://images.unsplash.com/photo-1593113630400-ea4288922497?auto=format&fit=crop&w=900&q=80",
    title: "Community Food Pantry",
    caption: "Packing nutritious meal kits with neighborhood volunteers.",
  },
  {
    src: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80",
    title: "Neighborhood Health Camp",
    caption: "Free primary checkups and blood donation awareness drives.",
  },
];

export const GallerySection = () => {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <span className="text-xs font-bold uppercase tracking-wider text-terracotta">
          Community In Action
        </span>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Moments from local service drives
        </h2>
        <p className="mt-3 text-base leading-relaxed text-ink-muted">
          A glimpse into how volunteers show up across neighborhoods to make a
          tangible difference.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {GALLERY_ITEMS.map((item) => (
          <figure
            key={item.title}
            className="group overflow-hidden rounded-2xl border border-line bg-surface-card shadow-xs"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-alt">
              <SafeImage
                src={item.src}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <figcaption className="p-4">
              <h3 className="text-base font-bold text-ink">{item.title}</h3>
              <p className="mt-1 text-sm text-ink-muted">{item.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
};