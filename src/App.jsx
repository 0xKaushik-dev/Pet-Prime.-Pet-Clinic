import React, { useState, useRef, useContext, createContext, useEffect } from 'react';
import {
  Menu, X, Star, Check, MapPin, Mail, Phone,
  Instagram, Facebook, Twitter, ChevronDown, ChevronUp,
  Scissors, Calendar, Heart, Award, Linkedin, Home,
  Sparkles, PawPrint, Smile, Brush, Droplets, Ear,
  Clock
} from 'lucide-react';
import { AnimatePresence, motion, useScroll, useTransform, useMotionValue, animate, useInView as useInViewFramer } from 'framer-motion';

// --- Utility for Tailwind classes ---
const cn = (...classes) => classes.filter(Boolean).join(' ');

// --- Animation Components ---

const BlurredStagger = ({ text, className }) => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.015,
      },
    },
  };

  const letterAnimation = {
    hidden: {
      opacity: 0,
      filter: "blur(10px)",
    },
    show: {
      opacity: 1,
      filter: "blur(0px)",
    },
  };

  return (
    <motion.h2
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-50px" }}
      className={cn("flex flex-wrap", className)}
    >
      {text.split("").map((char, index) => (
        <motion.span
          key={index}
          variants={letterAnimation}
          transition={{ duration: 0.3 }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </motion.h2>
  );
};

const BlurFade = ({
  children,
  className,
  variant,
  duration = 0.4,
  delay = 0,
  yOffset = 12,
  inView = false,
  inViewMargin = "-50px",
  blur = "6px",
}) => {
  const ref = useRef(null);
  const inViewResult = useInViewFramer(ref, { once: true, margin: inViewMargin });
  const isInView = !inView || inViewResult;
  const defaultVariants = {
    hidden: { y: yOffset, opacity: 0, filter: `blur(${blur})` },
    visible: { y: -yOffset, opacity: 1, filter: `blur(0px)` },
  };
  const combinedVariants = variant || defaultVariants;
  return (
    <AnimatePresence>
      <motion.div
        ref={ref}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        exit="hidden"
        variants={combinedVariants}
        transition={{
          delay: 0.04 + delay,
          duration,
          ease: "easeOut",
        }}
        className={className}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};

const FadeIn = ({ children, className, delay = 0, duration = 0.4 }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration, delay, ease: "easeOut" }}
    className={className}
  >
    {children}
  </motion.div>
);

const StaggerContainer = ({ children, className, staggerDelay = 0.05 }) => (
  <motion.div
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, margin: "-50px" }}
    variants={{
      hidden: {},
      show: {
        transition: {
          staggerChildren: staggerDelay,
        },
      },
    }}
    className={className}
  >
    {children}
  </motion.div>
);

const StaggerItem = ({ children, className }) => (
  <motion.div
    variants={{
      hidden: { opacity: 0, y: 20 },
      show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
    }}
    className={className}
  >
    {children}
  </motion.div>
);

function CountAnimation({ number, className, suffix = "", duration = 1.2 }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, Math.round);
  const ref = useRef(null);
  const inView = useInView(ref);

  useEffect(() => {
    if (inView) {
      const animation = animate(count, number, { duration: duration });
      return animation.stop;
    }
  }, [count, number, duration, inView]);

  return (
    <div ref={ref} className={cn("flex items-baseline", className)}>
      <motion.span>{rounded}</motion.span>
      <span>{suffix}</span>
    </div>
  );
}

// Hook to check if element is in view (for triggering the count)
function useInView(ref) {
  const [isIntersecting, setIntersecting] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIntersecting(entry.isIntersecting),
      { threshold: 0.5 } // Trigger when 50% visible
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);
  return isIntersecting;
}

// --- UI Components (Base) ---

const Button = React.forwardRef(({ className, variant = "default", size = "default", ...props }, ref) => {
  const baseStyles = "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";
  const variants = {
    default: "bg-stone-900 text-stone-50 hover:bg-stone-900/90",
    destructive: "bg-red-500 text-stone-50 hover:bg-red-500/90",
    outline: "border border-stone-200 bg-white hover:bg-stone-100 hover:text-stone-900",
    secondary: "bg-stone-100 text-stone-900 hover:bg-stone-100/80",
    ghost: "hover:bg-stone-100 hover:text-stone-900",
    link: "text-stone-900 underline-offset-4 hover:underline",
  };
  const sizes = {
    default: "h-10 px-4 py-2",
    sm: "h-9 rounded-md px-3",
    lg: "h-11 rounded-md px-8",
    icon: "h-10 w-10",
  };
  return (
    <button
      ref={ref}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    />
  );
});
Button.displayName = "Button";

const Input = React.forwardRef(({ className, type, ...props }, ref) => {
  return (
    <input
      type={type}
      className={cn(
        "flex h-10 w-full rounded-md border border-stone-200 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-stone-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-950 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      ref={ref}
      {...props}
    />
  );
});
Input.displayName = "Input";

const Label = React.forwardRef(({ className, ...props }, ref) => (
  <label
    ref={ref}
    className={cn(
      "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
      className
    )}
    {...props}
  />
));
Label.displayName = "Label";

const Badge = ({ className, variant = "default", ...props }) => {
  const variants = {
    default: "border-transparent bg-stone-900 text-stone-50 hover:bg-stone-900/80",
    secondary: "border-transparent bg-stone-100 text-stone-900 hover:bg-stone-100/80",
    destructive: "border-transparent bg-red-500 text-white hover:bg-red-500/80",
    outline: "text-stone-900 border-stone-200 border",
  };
  return (
    <div className={cn("inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2", variants[variant], className)} {...props} />
  );
};

// --- Scroll X Carousel Components ---

const ScrollXCarouselContext = createContext(null);
function useScrollXCarousel() {
  const context = useContext(ScrollXCarouselContext);
  if (!context) {
    throw new Error('useScrollXCarousel must be used within a ScrollXCarousel');
  }
  return context;
}

function ScrollXCarousel({ children, className, ...props }) {
  const carouselRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: carouselRef,
    offset: ["start end", "end start"]
  });
  // Adjust scroll progress to be active when component is in view
  const activeProgress = useScroll({
    target: carouselRef,
    offset: ["start start", "end end"]
  });

  return (
    <ScrollXCarouselContext.Provider value={{ scrollYProgress: activeProgress.scrollYProgress }}>
      <div
        ref={carouselRef}
        className={cn('relative w-full', className)}
        {...props}
      >
        {children}
      </div>
    </ScrollXCarouselContext.Provider>
  );
}

function ScrollXCarouselContainer({ className, ...props }) {
  return (
    <div
      className={cn('sticky overflow-hidden w-full top-0 left-0', className)}
      {...props}
    />
  );
}

function ScrollXCarouselWrap({ className, style, xRange = ['0%', '-75%'], ...props }) {
  const { scrollYProgress } = useScrollXCarousel();
  const x = useTransform(scrollYProgress, [0, 1], xRange);

  return (
    <motion.div
      className={cn('w-fit flex', className)}
      style={{ x, ...style }}
      {...props}
    />
  );
}

function ScrollXCarouselProgress({ className, style, progressStyle, ...props }) {
  const { scrollYProgress } = useScrollXCarousel();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <div className={cn('max-w-screen overflow-hidden', className)} {...props}>
      <motion.div
        className={cn('origin-left', progressStyle)}
        style={{ scaleX, ...style }}
      />
    </div>
  );
}

// --- Card Hover Reveal Components ---

const CardHoverRevealContext = createContext({});
const useCardHoverRevealContext = () => {
  const context = useContext(CardHoverRevealContext);
  if (!context) throw new Error("useCardHoverRevealContext must be used within a CardHoverRevealProvider");
  return context;
};

const CardHoverReveal = React.forwardRef(({ className, ...props }, ref) => {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <CardHoverRevealContext.Provider value={{ isHovered, setIsHovered }}>
      <div
        ref={ref}
        className={cn("relative overflow-hidden cursor-pointer", className)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        {...props}
      />
    </CardHoverRevealContext.Provider>
  );
});
CardHoverReveal.displayName = "CardHoverReveal";

const CardHoverRevealMain = React.forwardRef(({ className, initialScale = 1, hoverScale = 1.05, ...props }, ref) => {
  const { isHovered } = useCardHoverRevealContext();
  return (
    <div
      ref={ref}
      className={cn("size-full transition-transform duration-500 ease-out", className)}
      style={
        isHovered
          ? { transform: `scale(${hoverScale})`, ...props.style }
          : { transform: `scale(${initialScale})`, ...props.style }
      }
      {...props}
    />
  );
});
CardHoverRevealMain.displayName = "CardHoverRevealMain";

const CardHoverRevealContent = React.forwardRef(({ className, ...props }, ref) => {
  const { isHovered } = useCardHoverRevealContext();
  return (
    <div
      ref={ref}
      className={cn(
        "absolute inset-[auto_1.5rem_1.5rem] p-6 backdrop-blur-md transition-all duration-500 ease-in-out",
        className
      )}
      style={
        isHovered
          ? { translate: "0%", opacity: 1, ...props.style }
          : { translate: "0% 20%", opacity: 0, ...props.style }
      }
      {...props}
    />
  );
});
CardHoverRevealContent.displayName = "CardHoverRevealContent";

// --- Main App Component ---

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen w-full bg-stone-50 font-sans text-stone-900 selection:bg-stone-200">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

      <main className="pt-20">
        <HeroSection />
        <StatsSection />
        <AboutSection />
        <VideoSection />
        <PricingSection />
        <ProcessSection />
        <GallerySection />
        <TestimonialsSection />
        <FAQSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
};

// --- Page Sections ---

const Navbar = ({ isMenuOpen, setIsMenuOpen }) => (
  <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-stone-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center h-20">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex-shrink-0 flex items-center gap-2"
        >
          <Scissors className="h-6 w-6 text-stone-800" />
          <span className="font-serif text-2xl font-bold tracking-tight text-stone-900">Pet Prime.</span>
        </motion.div>

        <div className="hidden md:flex items-center space-x-8">
          {['Home', 'Services', 'About', 'Contact'].map((item, i) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="relative text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors after:absolute after:bg-stone-900 after:bottom-0 after:left-0 after:h-px after:w-full after:origin-bottom-right after:scale-x-0 hover:after:origin-bottom-left hover:after:scale-x-100 after:transition-transform after:ease-in-out after:duration-300"
            >
              {item}
            </motion.a>
          ))}
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="bg-stone-900 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-stone-800 transition-all hover:scale-105"
          >
            Book Appointment
          </motion.button>
        </div>

        <div className="md:hidden">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-stone-600 hover:text-stone-900">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </div>
    {isMenuOpen && (
      <div className="md:hidden bg-white border-b border-stone-100 animate-fade-in-down">
        <div className="px-4 pt-2 pb-6 space-y-2">
          {['Home', 'Services', 'About', 'Contact'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="block px-3 py-2 text-base font-medium text-stone-600 hover:text-stone-900 hover:bg-stone-50 rounded-md"
              onClick={() => setIsMenuOpen(false)}
            >
              {item}
            </a>
          ))}
          <button className="w-full mt-4 bg-stone-900 text-white px-5 py-3 rounded-full text-sm font-medium">
            Book Appointment
          </button>
        </div>
      </div>
    )}
  </nav>
);

const HeroSection = () => (
  <section id="home" className="relative overflow-hidden pt-10 pb-20 lg:pt-20 lg:pb-28">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="space-y-2">
            <BlurredStagger text="Treat your pet" className="font-serif text-5xl md:text-6xl lg:text-7xl leading-[1.1] text-stone-900" />
            <BlurredStagger text="to a luxurious" className="font-serif text-5xl md:text-6xl lg:text-7xl leading-[1.1] text-stone-900" />
            <BlurredStagger text="care experience" className="font-serif text-5xl md:text-6xl lg:text-7xl leading-[1.1] text-stone-900" />
          </div>

          <BlurFade delay={0.4} inView duration={1.2}>
            <p className="text-lg text-stone-600 max-w-md leading-relaxed">
              Expert veterinary care and grooming for your furry friends. We provide top-tier medical and spa treatments in a compassionate environment.
            </p>
          </BlurFade>

          <BlurFade delay={0.6} inView duration={1.2}>
            <div className="flex flex-wrap gap-4">
              <button className="bg-stone-900 text-white px-8 py-4 rounded-full font-medium hover:bg-stone-800 transition-all hover:scale-105 shadow-lg shadow-stone-900/10">
                Get started
              </button>
              <div className="flex items-center gap-2 px-6 py-4 rounded-full bg-white border border-stone-200">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full bg-stone-200 border-2 border-white overflow-hidden">
                      <img src={`https://randomuser.me/api/portraits/thumb/women/${i + 20}.jpg`} alt="User" className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
                <span className="text-sm font-medium text-stone-600">500+ Happy Clients</span>
              </div>
            </div>
          </BlurFade>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
          className="relative"
        >
          <div className="relative aspect-[4/5] md:aspect-square lg:aspect-[4/5] rounded-[2rem] overflow-hidden bg-stone-100">
            <img
              src="https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?q=80&w=2071&auto=format&fit=crop"
              alt="White poodle grooming"
              className="w-full h-full object-cover"
            />
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0, duration: 1.0 }}
              className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-lg max-w-[200px]"
            >
              <div className="flex items-center gap-2 mb-1">
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                <span className="font-bold text-sm">4.3 Rating</span>
              </div>
              <p className="text-xs text-stone-500">Based on 498 reviews.</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

const StatsSection = () => (
  <section className="py-24 bg-transparent">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-2 gap-16 items-start">
        <FadeIn className="space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-stone-200 bg-white/50 backdrop-blur-sm shadow-sm">
            <Home className="w-3.5 h-3.5 text-stone-600" />
            <span className="text-xs font-medium text-stone-600 uppercase tracking-wide">About Us</span>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <BlurredStagger text="Pet Prime" className="font-serif text-5xl md:text-6xl text-stone-900 leading-[1.1]" />
              <BlurredStagger text="Animal Hospital" className="font-serif text-5xl md:text-6xl text-stone-900 leading-[1.1]" />
            </div>
            <p className="text-stone-600 text-lg leading-relaxed max-w-md">
              For over 12 years, we've been dedicated to the health and happiness of your pets. Because to us, your pet isn't just a patient — they're family.
            </p>
          </div>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-2 gap-x-12 gap-y-16 pt-8 lg:pl-12">
          {[
            { label: 'Rating on Google', value: 4.3, suffix: '' },
            { label: 'Google Reviews', value: 498, suffix: '' },
            { label: 'Photos Uploaded', value: 305, suffix: '+' },
            { label: 'Years Experience', value: 12, suffix: '+' },
          ].map((stat, idx) => (
            <StaggerItem key={idx} className="space-y-2">
              <CountAnimation
                number={stat.value}
                suffix={stat.suffix}
                duration={1.2}
                className="text-5xl font-serif text-stone-700"
              />
              <p className="text-stone-500 font-medium text-sm tracking-wide">{stat.label}</p>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </div>
  </section>
);

const AboutSection = () => (
  <section id="about" className="py-24 bg-stone-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <FadeIn className="order-2 lg:order-1 relative">
          <div className="aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1544568100-847a948585b9?q=80&w=2074&auto=format&fit=crop"
              alt="Dog and owner looking at view"
              className="w-full h-full object-cover transition-transform hover:scale-105 duration-700"
            />
          </div>
        </FadeIn>
        <FadeIn delay={0.2} className="order-1 lg:order-2 space-y-6">
          <div className="inline-block px-3 py-1 bg-stone-200 rounded-full text-xs font-semibold uppercase tracking-wider text-stone-600">
            About Pet Prime
          </div>
          <BlurredStagger text="Comprehensive veterinary services" className="font-serif text-4xl md:text-5xl text-stone-900" />
          <p className="text-stone-600 text-lg leading-relaxed">
            Our hospital is designed to be a safe haven for your pets. From routine check-ups to complex treatments, they are treated with patience, expertise, and love.
          </p>
          <ul className="space-y-3 pt-4">
            {['Experienced Veterinarians', 'Compassionate Staff', 'Modern Facilities', 'Emergency Care'].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-stone-700">
                <Check className="w-5 h-5 text-stone-900" />
                {item}
              </li>
            ))}
          </ul>
        </FadeIn>
      </div>
    </div>
  </section>
);

const VideoSection = () => (
  <section className="py-24">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
      <FadeIn className="space-y-4 flex flex-col items-center">
        <span className="text-sm font-medium text-stone-500 uppercase tracking-widest">Our Facility</span>
        <BlurredStagger text="Where healing happens" className="font-serif text-4xl md:text-5xl justify-center" />
      </FadeIn>
      <FadeIn delay={0.2} className="relative aspect-video w-full rounded-[2rem] overflow-hidden shadow-2xl group cursor-pointer">
        <img
          src="https://images.unsplash.com/photo-1516371535707-512a1e83bb9a?q=80&w=2064&auto=format&fit=crop"
          alt="Yorkie being groomed"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/20 flex items-center justify-center group-hover:bg-black/30 transition-colors">
          <div className="w-20 h-20 bg-white/90 rounded-full flex items-center justify-center backdrop-blur-sm transition-transform group-hover:scale-110">
            <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-stone-900 border-b-[10px] border-b-transparent ml-1"></div>
          </div>
        </div>
      </FadeIn>
    </div>
  </section>
);

const PricingSection = () => {
  const [activeTab, setActiveTab] = useState('Full Grooming');
  const packages = {
    'Full Grooming': {
      price: '$65',
      image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=2688&auto=format&fit=crop',
      features: ['Bath & Blow Dry', 'Full Body Haircut', 'Nail Trimming', 'Ear Cleaning', 'Anal Gland Expression']
    },
    'Bath & Tidy': {
      price: '$45',
      image: 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?q=80&w=2594&auto=format&fit=crop',
      features: ['Bath & Blow Dry', 'Face, Feet & Sanitary Trim', 'Nail Trimming', 'Ear Cleaning', 'Brush Out']
    },
    'Puppy Cut': {
      price: '$55',
      image: 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?q=80&w=2670&auto=format&fit=crop',
      features: ['Gentle Bath', 'Teddy Bear Cut', 'Nail Buffing', 'Introduction to Grooming', 'Free Bandana']
    }
  };

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-16 space-y-4 flex flex-col items-center">
          <BlurredStagger text="Tailored packages for every pet" className="font-serif text-4xl md:text-5xl text-center justify-center" />
          <p className="text-stone-600">Choose the perfect spa day for your companion.</p>
        </FadeIn>

        <FadeIn delay={0.1} className="flex justify-center mb-12">
          <div className="inline-flex bg-stone-100 p-1.5 rounded-full">
            {Object.keys(packages).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 rounded-full text-sm font-medium transition-all ${activeTab === tab
                    ? 'bg-white text-stone-900 shadow-sm'
                    : 'text-stone-500 hover:text-stone-900'
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.2} className="grid lg:grid-cols-2 gap-8 items-center bg-stone-50 rounded-[2.5rem] p-4 lg:p-12 max-w-5xl mx-auto">
          <div className="aspect-[4/3] rounded-[2rem] overflow-hidden">
            <img
              key={activeTab}
              src={packages[activeTab].image}
              alt={activeTab}
              className="w-full h-full object-cover animate-fade-in"
            />
          </div>
          <div className="space-y-8 px-4 py-6">
            <div className="space-y-2">
              <h3 className="font-serif text-3xl">{activeTab} Package</h3>
              <p className="text-stone-500">Starting at <span className="text-4xl font-serif text-stone-900 ml-2">{packages[activeTab].price}</span></p>
            </div>
            <ul className="space-y-4">
              {packages[activeTab].features.map((feature, i) => (
                <li key={i} className="flex items-center gap-3 text-stone-700">
                  <div className="w-6 h-6 rounded-full bg-stone-200 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3.5 h-3.5 text-stone-800" />
                  </div>
                  {feature}
                </li>
              ))}
            </ul>
            <button className="w-full sm:w-auto bg-stone-900 text-white px-8 py-4 rounded-full font-medium hover:bg-stone-800 transition-colors">
              Book this package
            </button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

const ProcessSection = () => {
  const services = [
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "Blueberry Facial",
      price: "$15",
      desc: "A gentle cleanse designed to brighten, soothe, and refresh your pet's face, getting rid of tear stains."
    },
    {
      icon: <PawPrint className="w-6 h-6" />,
      title: "Pawdicure Plus",
      price: "$20",
      desc: "A complete paw treatment with a nail trim, gentle filing, and a soothing paw massage for ultimate comfort."
    },
    {
      icon: <Smile className="w-6 h-6" />,
      title: "Teeth Brushing",
      price: "$10",
      desc: "Freshen up your pet's breath and maintain oral health with a thorough minty clean and gentle brushing."
    },
    {
      icon: <Brush className="w-6 h-6" />,
      title: "De-Shedding",
      price: "$35",
      desc: "Minimize loose fur and reduce shedding with a deep brush-out and specialized de-shedding tools."
    },
    {
      icon: <Droplets className="w-6 h-6" />,
      title: "Fur Conditioning",
      price: "$18",
      desc: "Hydrate, soften, and restore shine to your pet's coat with a nourishing deep-conditioning treatment."
    },
    {
      icon: <Ear className="w-6 h-6" />,
      title: "Ear Cleaning",
      price: "$12",
      desc: "Gently and thoroughly remove dirt and wax buildup to keep your pet's ears clean, fresh, and infection-free."
    }
  ];

  return (
    <section className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="flex flex-col items-center text-center gap-6 mb-20">
          <Badge variant="secondary" className="uppercase tracking-widest text-[10px] px-3 py-1 bg-stone-200/50 text-stone-600 border-none">
            A La Carte Services
          </Badge>
          <div className="space-y-2 flex flex-col items-center">
            <BlurredStagger text="Customize your" className="font-serif text-4xl md:text-5xl text-stone-900 leading-tight justify-center" />
            <BlurredStagger text="pet's perfect day" className="font-serif text-4xl md:text-5xl text-stone-900 leading-tight justify-center" />
          </div>
          <p className="text-stone-600 max-w-lg text-lg leading-relaxed">
            Need something specific? Pick and choose from our a la carte services to create a grooming experience tailored just for your pet.
          </p>
        </FadeIn>

        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {services.map((service, index) => (
            <StaggerItem key={index} className="flex flex-col items-center text-center space-y-4 group">
              <div className="w-16 h-16 rounded-full bg-white border border-stone-200 flex items-center justify-center shadow-sm text-stone-700 group-hover:scale-110 group-hover:border-stone-300 transition-all duration-300">
                {service.icon}
              </div>
              <div className="flex items-center gap-2">
                <h3 className="font-serif text-xl text-stone-900">{service.title}</h3>
                <Badge variant="secondary" className="bg-stone-100 text-stone-600 border border-stone-200">
                  {service.price}
                </Badge>
              </div>
              <p className="text-stone-500 text-sm leading-relaxed max-w-xs">
                {service.desc}
              </p>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <FadeIn delay={0.4} className="mt-20 text-center">
          <button className="bg-stone-900 text-white px-8 py-4 rounded-full font-medium hover:bg-stone-800 transition-all hover:scale-105 shadow-lg shadow-stone-900/10">
            Book Appointment
          </button>
        </FadeIn>
      </div>
    </section>
  );
};

// Completely refreshed image list with reliable Unsplash IDs
const PORTFOLIO_SLIDES = [
  {
    id: 'img-1',
    imageUrl: 'https://images.unsplash.com/photo-1552053831-71594a27632d?q=80&w=2662&auto=format&fit=crop', // Golden Retriever
  },
  {
    id: 'img-2',
    imageUrl: 'https://images.unsplash.com/photo-1598133894008-61f7fdb8cc3a?q=80&w=2576&auto=format&fit=crop', // Pomeranian
  },
  {
    id: 'img-3',
    imageUrl: 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?q=80&w=2594&auto=format&fit=crop', // Dog in Bath
  },
  {
    id: 'img-4',
    imageUrl: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?q=80&w=2698&auto=format&fit=crop', // White Poodle
  },
  {
    id: 'img-5',
    imageUrl: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=2670&auto=format&fit=crop', // Spaniel
  },
  {
    id: 'img-6',
    imageUrl: 'https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?q=80&w=2576&auto=format&fit=crop', // Dog running on beach
  },
];

const GallerySection = () => (
  <section className="bg-stone-50 py-24 border-t border-stone-200">
    <style>{`
      .no-scrollbar::-webkit-scrollbar {
        display: none;
      }
      .no-scrollbar {
        -ms-overflow-style: none;
        scrollbar-width: none;
      }
    `}</style>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 text-center">
      <FadeIn className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-stone-200 shadow-sm mb-6">
        <Sparkles className="w-3.5 h-3.5 text-stone-600" />
        <span className="text-xs font-medium text-stone-600 uppercase tracking-wide">Transformations</span>
      </FadeIn>

      <FadeIn delay={0.1}>
        <div className="space-y-2 flex flex-col items-center">
          <BlurredStagger text="Smiles, styles," className="font-serif text-5xl md:text-6xl text-stone-900 leading-[1.1] justify-center" />
          <BlurredStagger text="and happy tails" className="font-serif text-5xl md:text-6xl text-stone-500 leading-[1.1] justify-center" />
        </div>
      </FadeIn>

      <FadeIn delay={0.2}>
        <p className="text-stone-600 max-w-lg mx-auto text-lg leading-relaxed mt-6">
          Take a peek at some of our recent transformations. From fluffy pups to sleek kitties, every pet leaves looking like a star.
        </p>
      </FadeIn>
    </div>

    <FadeIn delay={0.3} className="relative w-full">
      {/* Manual horizontal scroll */}
      <div className="flex gap-6 overflow-x-auto px-4 md:px-8 pb-8 snap-x snap-mandatory w-full no-scrollbar">
        {PORTFOLIO_SLIDES.map((slide) => (
          <div
            key={slide.id}
            className="relative w-[300px] aspect-square rounded-[2rem] overflow-hidden shrink-0 bg-stone-200 snap-center transition-transform hover:scale-105 duration-300"
          >
            <img
              alt="Pet transformation"
              src={slide.imageUrl}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
    </FadeIn>
  </section>
);

const TestimonialsColumn = ({ className, testimonials, duration }) => (
  <div className={className}>
    <motion.div
      animate={{
        y: "-50%",
      }}
      transition={{
        duration: duration || 10,
        repeat: Infinity,
        ease: "linear",
        repeatType: "loop",
      }}
      style={{ willChange: "transform" }}
      className="flex flex-col"
    >
      {[...new Array(2)].map((_, index) => (
        <div key={index} className="flex flex-col gap-6 pb-6">
          {testimonials.map(({ text, image, name, role }, i) => (
            <div className="p-8 rounded-3xl border border-stone-100 bg-white shadow-sm hover:shadow-md transition-shadow max-w-xs w-full" key={i}>
              <div className="text-stone-600 text-sm leading-relaxed mb-6">"{text}"</div>
              <div className="flex items-center gap-3">
                <img
                  src={image}
                  alt={name}
                  className="h-10 w-10 rounded-full object-cover bg-stone-100"
                />
                <div className="flex flex-col">
                  <div className="font-serif font-medium text-stone-900">{name}</div>
                  <div className="text-xs text-stone-500 uppercase tracking-wide">{role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ))}
    </motion.div>
  </div>
);

const TestimonialsSection = () => {
  const testimonialsData = [
    {
      text: "I have been bringing my cat Jacky here since he was 3 months old, and now as he will be turning 5 in September, I can confidently say this is one of the best veterinary clinics.",
      image: "https://randomuser.me/api/portraits/women/40.jpg",
      name: "Nidhi Ahuja",
      role: "Cat Parent",
    },
    {
      text: "Great experience. There was no hope of survival of my pet jullie as she was suffering from pyometra. Dr. Soni operated her. Now she is doing well and playing around. Must visit clinic.",
      image: "https://randomuser.me/api/portraits/women/41.jpg",
      name: "Dr Sulekha Talwar",
      role: "Pet Owner",
    },
    {
      text: "From the day one I got oreo…I totally trust Dr. Sapna…she was always available with great supportive staff. I would recommended everyone looking for vet specialist, do visit Pet Prime.",
      image: "https://randomuser.me/api/portraits/women/42.jpg",
      name: "Rupali Srivastava",
      role: "Dog Owner",
    },
    {
      text: "We bring our Guniea pig & Dr Soni give medicine. Now he perfectly alright. Dr Sapna Soni such a good dr. We are so happy.",
      image: "https://randomuser.me/api/portraits/men/43.jpg",
      name: "JAYESH MEHTA",
      role: "Local Guide",
    },
    {
      text: "Service is very good doctor behaviour is so polite so if you have any type of pet related problem so visit here.",
      image: "https://randomuser.me/api/portraits/men/44.jpg",
      name: "Jassu Sidhu",
      role: "Pet Parent",
    },
    {
      text: "Took my dog to Pet Prime for excessive shedding and ear infection. The doctor dealt with both issues with competence and empathy. My dog was better in no time.",
      image: "https://randomuser.me/api/portraits/women/45.jpg",
      name: "Nupur Krishna",
      role: "Dog Owner",
    },
    {
      text: "Great experience. Must visit this clinic with your pets as they provide best treatment. Dr. Soni's treatment for my Labrador's ear infection was excellent.",
      image: "https://randomuser.me/api/portraits/men/46.jpg",
      name: "Satish Ram",
      role: "Labrador Owner",
    },
    {
      text: "Dr. Sapna is so kind and professional. I have been going to pet prime for sometime now. And my dogs are healthy as ever.",
      image: "https://randomuser.me/api/portraits/women/47.jpg",
      name: "Shreya Dagar",
      role: "Dog Owner",
    },
    {
      text: "I want to express my heartfelt gratitude to Dr. Sapna for her unwavering dedication and compassionate care for my pug Suzy.",
      image: "https://randomuser.me/api/portraits/women/48.jpg",
      name: "Aastha Gaba",
      role: "Pug Owner",
    },
  ];

  // Using the new data for columns
  const firstColumn = testimonialsData.slice(0, 3);
  const secondColumn = testimonialsData.slice(3, 6);
  const thirdColumn = testimonialsData.slice(6, 9);

  return (
    <section className="bg-stone-50 py-20 relative overflow-hidden">
      <div className="container z-10 mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="flex flex-col items-center justify-center max-w-[540px] mx-auto text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-stone-200 shadow-sm mb-6">
            <Star className="w-3.5 h-3.5 text-stone-600" />
            <span className="text-xs font-medium text-stone-600 uppercase tracking-wide">Testimonials</span>
          </div>

          <BlurredStagger text="What our users say" className="font-serif text-4xl md:text-5xl text-stone-900 leading-tight mb-4 justify-center" />
          <p className="text-stone-600 text-lg leading-relaxed">
            See what our happy customers have to say about their experience at Pet Prime.
          </p>
        </motion.div>

        <FadeIn className="flex justify-center gap-6 [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)] h-[600px] overflow-hidden">
          <TestimonialsColumn testimonials={firstColumn} duration={30} className="block" />
          <TestimonialsColumn testimonials={secondColumn} duration={40} className="hidden md:block" />
          <TestimonialsColumn testimonials={thirdColumn} duration={35} className="hidden lg:block" />
        </FadeIn>
      </div>
    </section>
  );
};

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    { q: "Do I need to book an appointment?", a: "Yes, we recommend booking in advance to ensure your preferred time slot is available." },
    { q: "What are your operating hours?", a: "We are open Monday through Sunday from 10:00 AM to 7:00 PM. Please note we open at 10:00 AM on Saturdays." },
    { q: "What vaccinations do you require?", a: "For the safety of all pets, we require proof of Rabies and other core vaccinations before treatment." },
    { q: "Do you treat emergency cases?", a: "Yes, we provide emergency care. Please call us immediately at 094163 15202 for urgent assistance." },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <FadeIn className="aspect-[3/4] rounded-[2rem] overflow-hidden sticky top-24">
            <img
              src="https://images.unsplash.com/photo-1583512603805-3cc6b41f3edb?q=80&w=2680&auto=format&fit=crop"
              alt="FAQ Dog"
              className="w-full h-full object-cover"
            />
          </FadeIn>
          <FadeIn delay={0.2} className="space-y-8">
            <div className="inline-block px-3 py-1 bg-stone-100 rounded-full text-xs font-semibold uppercase tracking-wider text-stone-600">
              FAQ
            </div>
            <BlurredStagger text="Frequently asked questions" className="font-serif text-4xl md:text-5xl mb-8" />
            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <div key={i} className="border-b border-stone-100 last:border-0 pb-4">
                  <button
                    onClick={() => setOpenIndex(i === openIndex ? -1 : i)}
                    className="flex justify-between items-center w-full py-4 text-left hover:text-stone-600 transition-colors"
                  >
                    <span className="font-serif text-xl">{faq.q}</span>
                    {openIndex === i ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </button>
                  <div className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === i ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
                    <p className="text-stone-600 pb-4 pr-8">{faq.a}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

const ContactSection = () => (
  <section id="contact" className="py-24 bg-stone-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-12 bg-white rounded-[2.5rem] p-4 lg:p-8 shadow-sm">
        <FadeIn className="space-y-8 p-4 lg:p-8">
          <div className="space-y-4">
            <BlurredStagger text="How to get in touch with us" className="font-serif text-4xl" />
            <p className="text-stone-500">We'd love to hear from you. Visit us or send a message.</p>
          </div>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-stone-100 rounded-full flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-stone-900" />
              </div>
              <div>
                <h4 className="font-medium text-lg">Visit Us</h4>
                <p className="text-stone-500">Shop no. 4, Huda Market, Sector 5, Gurugram, Haryana 122006</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-stone-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5 text-stone-900" />
              </div>
              <div>
                <h4 className="font-medium text-lg">Hours</h4>
                <p className="text-stone-500">Mon-Sun: 10:00 AM - 7:00 PM</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-stone-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5 text-stone-900" />
              </div>
              <div>
                <h4 className="font-medium text-lg">Call Us</h4>
                <p className="text-stone-500">094163 15202</p>
              </div>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.2} className="relative h-64 lg:h-auto min-h-[400px] rounded-[2rem] overflow-hidden bg-stone-200">
          <iframe
            width="100%"
            height="100%"
            frameBorder="0"
            title="Pet Prime Location"
            scrolling="no"
            marginHeight="0"
            marginWidth="0"
            src="https://maps.google.com/maps?q=Pet%20Prime%2C%20Shop%20no.%204%2C%20Huda%20Market%2C%20Sector%205%2C%20Gurugram%2C%20Haryana%20122006&t=&z=15&ie=UTF8&iwloc=&output=embed"
            style={{ filter: "grayscale(1) contrast(1.2) opacity(0.7)" }}
          ></iframe>
        </FadeIn>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-stone-900 text-stone-200 py-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-white">
            <Scissors className="h-6 w-6" />
            <span className="font-serif text-2xl font-bold">Pet Prime.</span>
          </div>
          <p className="text-stone-400 text-sm leading-relaxed max-w-xs">
            Providing compassionate and expert veterinary care for your beloved pets in Gurugram.
          </p>
          <div className="flex gap-4 pt-2">
            <a href="#" className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-stone-700 hover:text-white transition-colors">
              <Facebook size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-stone-700 hover:text-white transition-colors">
              <Instagram size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-stone-700 hover:text-white transition-colors">
              <Twitter size={18} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-serif text-lg text-white mb-6">Services</h4>
          <ul className="space-y-4 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">Veterinary Care</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Surgery</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Grooming</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Pet Boarding</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-lg text-white mb-6">Company</h4>
          <ul className="space-y-4 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Team</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-lg text-white mb-6">Newsletter</h4>
          <p className="text-stone-400 text-sm mb-4">Subscribe to get special offers and pet care tips.</p>
          <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full bg-stone-800 border-none rounded-lg px-4 py-3 text-sm text-white focus:ring-1 focus:ring-stone-500 placeholder:text-stone-600 outline-none"
            />
            <button className="w-full bg-stone-100 text-stone-900 font-medium py-3 rounded-lg text-sm hover:bg-white transition-colors">
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-stone-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-stone-500">
        <p>© 2025 Pet Prime Animal Hospital. All rights reserved.</p>
        <div className="flex gap-8 mt-4 md:mt-0">
          <a href="#" className="hover:text-stone-300">Privacy Policy</a>
          <a href="#" className="hover:text-stone-300">Terms of Service</a>
          <a href="#" className="hover:text-stone-300">Cookie Settings</a>
        </div>
      </div>
    </div>
  </footer>
);

export default App;
