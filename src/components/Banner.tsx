interface BannerProps {
  title: string;
  subtitle?: string;
  image?: string;
}

export const Banner = ({ title, subtitle, image }: BannerProps) => {
  return (
    <section 
      className="relative h-[300px] md:h-[400px] flex items-center justify-center overflow-hidden"
      style={image ? { backgroundImage: `url(${image})`, backgroundSize: 'cover', backgroundPosition: 'center' } : {}}
    >
      {!image && (
        <div className="absolute inset-0 bg-gradient-primary" />
      )}
      <div className="absolute inset-0 bg-black/40" />
      <div className="container mx-auto px-4 relative z-10 text-center text-white">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading mb-4">
          {title}
        </h1>
        {subtitle && (
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
};
