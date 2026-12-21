import PageHero from "../components/PageHero";
import Button from "../components/Button";

const REVIEW_VIDEOS = [
  {
    id: "review-1",
    title: "Parent & Student Review 01",
    src: "/videos/review-1.mp4",
  },
  {
    id: "review-2",
    title: "Parent & Student Review 02",
    src: "/videos/review-2.mp4",
  },
  {
    id: "review-3",
    title: "Parent & Student Review 03",
    src: "/videos/review-3.mp4",
  },
  {
    id: "review-4",
    title: "Parent & Student Review 04",
    src: "/videos/review-4.mp4",
  },
  {
    id: "review-5",
    title: "Parent & Student Review 05",
    src: "/videos/review-5.mp4",
  },
  {
    id: "review-6",
    title: "Parent & Student Review 06",
    src: "/videos/review-6.mp4",
  },
  {
    id: "review-7",
    title: "Parent & Student Review 07",
    src: "/videos/review-7.mp4",
  },
];

export default function Reviews() {
  const handlePlay = (e) => {
    const current = e.currentTarget;
    document.querySelectorAll("video").forEach((v) => {
      if (v !== current && !v.paused) v.pause();
    });
  };

  return (
    <main id="main-content" className="w-full">
      <PageHero
        breadcrumb="Reviews"
        titleBefore="Parent & Student"
        titleHighlight="Reviews"
        titleAfter=""
        subtitle="Hear directly from our parents and students about their learning experience with Alfath Online Tutoring."
        image="/images/group-study.webp"
        align="center"
      />

      <section className="w-full bg-[var(--bg)] py-16 md:py-24 px-[clamp(16px,4vw,64px)]">
        <div className="mx-auto max-w-[1680px]">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {REVIEW_VIDEOS.map((video) => (
              <article
                key={video.id}
                className="overflow-hidden rounded-[24px] border border-[var(--dark-border)] bg-[#2B2118] shadow-[var(--shadow-lg)]"
              >
                <div className="aspect-[9/16] max-h-[520px] w-full bg-black">
                  <video
                    src={video.src}
                    controls
                    preload="metadata"
                    playsInline
                    onPlay={handlePlay}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="p-5">
                  <p className="font-serif text-lg font-semibold text-[var(--on-dark)]">
                    {video.title}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Button to="/contact" variant="primary" data-cta="reviews-enquire">
              Enquire Now
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
