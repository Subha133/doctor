import { useState } from "react";
import { motion } from "framer-motion";
import { Play, X } from "lucide-react";
import data from "@/data/websiteData.json";

const MediaSection = () => {
  const [lightbox, setLightbox] = useState<string | null>(null);
  const { media } = data;

  // Helper to extract Instagram shortcode
  const getInstagramShortcode = (url: string) => {
    const match = url.match(/\/p\/([^/]+)/);
    return match ? match[1] : null;
  };

  const isLocalVideo = (src: string) => src.endsWith(".mp4");

  return (
    <section className="section-padding bg-gradient-to-b from-background to-accent/20" id="media">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">gallary</p>
          <div className="h-1 w-12 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {media.map((item, i) => {
            const isLocal = isLocalVideo(item.src);
            const shortcode = !isLocal ? getInstagramShortcode(item.src) : null;
            // Using weserv.nl as a proxy to bypass Instagram's strict hotlinking/CORS policies
            const thumbUrl = shortcode
              ? `https://images.weserv.nl/?url=https://www.instagram.com/p/${shortcode}/media/?size=l`
              : item.src;

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group"
              >
                <div
                  onClick={() => setLightbox(item.src)}
                  className="relative overflow-hidden rounded-2xl bg-card shadow-md transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 cursor-pointer aspect-[4/5] border border-border"
                >
                  {isLocal ? (
                    <video
                      src={item.src}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      muted
                      onMouseOver={(e) => e.currentTarget.play()}
                      onMouseOut={(e) => {
                        e.currentTarget.pause();
                        e.currentTarget.currentTime = 0;
                      }}
                    />
                  ) : (
                    <img
                      src={thumbUrl}
                      alt=""
                      loading="lazy"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        if (shortcode && !target.src.includes('size=m')) {
                          target.src = `https://www.instagram.com/p/${shortcode}/media/?size=m`;
                        }
                      }}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  )}

                  {/* Modern Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-40 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Play Button Icon */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 transform scale-90 group-hover:scale-100 transition-transform duration-500 shadow-xl">
                      <Play className="w-8 h-8 text-white fill-white translate-x-1" />
                    </div>
                  </div>

                  {/* Aesthetic Badge */}
                  <div className="absolute bottom-6 left-4 right-4 flex justify-center items-center transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    <span className="text-white text-xs font-semibold px-4 py-2 bg-primary/80 backdrop-blur-md rounded-full shadow-lg">
                      Watch Video
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Modern Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={() => setLightbox(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-[400px] relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setLightbox(null)}
              className="absolute -top-12 right-0 text-white/70 hover:text-white transition-colors"
              aria-label="Close"
            >
              <X className="w-10 h-10" />
            </button>

            <div className="aspect-[9/16] bg-black rounded-3xl overflow-hidden shadow-2xl border border-white/10 ring-1 ring-white/20 relative">
              {isLocalVideo(lightbox) ? (
                <video
                  src={lightbox}
                  className="w-full h-full"
                  controls
                  autoPlay
                />
              ) : (
                <iframe
                  src={`${lightbox.split('?')[0].replace(/\/$/, '')}/embed/`}
                  className="w-full h-full border-0"
                  allowTransparency={true}
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  title="Instagram Post"
                ></iframe>
              )}
            </div>

            <div className="flex flex-col items-center gap-3 mt-4">
              <p className="text-white/60 text-center text-xs font-medium uppercase tracking-widest">
                {isLocalVideo(lightbox) ? "Playing local video" : "Tap the video above to play"}
              </p>
              {!isLocalVideo(lightbox) && (
                <a
                  href={lightbox}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary text-xs font-semibold hover:underline bg-white/5 px-4 py-2 rounded-full backdrop-blur-md"
                >
                  Watch on Instagram
                </a>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
};

export default MediaSection;
