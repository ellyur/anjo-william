interface YouTubeCoverSectionProps {
  videoId: string;
  title?: string;
  className?: string;
}

const YouTubeCoverSection = ({ videoId, title = "Save the Date", className = "" }: YouTubeCoverSectionProps) => {
  return (
    <section className={`relative w-full overflow-hidden ${className}`}>
      {/* Full Width Video Container */}
      <div className="relative w-screen left-1/2 -translate-x-1/2 overflow-hidden bg-black">
        <div className="relative w-full" style={{ paddingTop: '56.25%' }}>
          <iframe
            className="absolute top-0 left-0 w-full h-full"
            src={`https://www.youtube.com/embed/${videoId}?autoplay=0&mute=0&controls=1&rel=0&modestbranding=1`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{
              border: 0,
              display: 'block'
            }}
            data-testid="youtube-cover-video"
          />
        </div>
      </div>
    </section>
  );
};

export default YouTubeCoverSection;
