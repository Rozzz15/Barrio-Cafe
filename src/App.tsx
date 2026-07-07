import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Menu, X, MapPin, Phone, ArrowRight, ChevronDown } from 'lucide-react';

const BarrioCafe = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [currentDrink, setCurrentDrink] = useState(0);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  const navOpacity = useTransform(scrollYProgress, [0, 0.1], [0.85, 1]);

  const drinks = [
    {
      name: "Spanish Latte",
      tag: "Our Signature",
      desc: "Espresso, condensed milk, and a hint of cinnamon. Rich, sweet, and perfectly balanced.",
      ingredients: "Espresso • Condensed Milk • Cinnamon Dust",
      profile: "Velvety • Sweet • Warming",
      price: "₱185",
      image: "https://picsum.photos/id/1080/1200/800"
    },
    {
      name: "Sea Salt Cold Brew",
      tag: "Signature",
      desc: "House cold brew topped with a light layer of sea salt foam. Sweet, savory, and utterly addictive.",
      ingredients: "Cold Brew • Sea Salt Foam • Oat Milk",
      profile: "Bold • Salty-Sweet • Refreshing",
      price: "₱195",
      image: "https://picsum.photos/id/106/1200/800"
    },
    {
      name: "Oat Milk Cappuccino",
      tag: "Classic Reimagined",
      desc: "Double espresso with perfectly steamed oat milk. Silky microfoam and a dusting of cacao.",
      ingredients: "Espresso • Oat Milk • Cacao Nibs",
      profile: "Balanced • Creamy • Earthy",
      price: "₱175",
      image: "https://picsum.photos/id/201/1200/800"
    },
    {
      name: "Barako Pour Over",
      tag: "Filipino Heritage",
      desc: "Single-origin Philippine Barako beans, brewed by hand. Bold, spicy, and full of character.",
      ingredients: "Barako Beans • Filtered Water",
      profile: "Spicy • Nutty • Bright",
      price: "₱165",
      image: "https://picsum.photos/id/292/1200/800"
    }
  ];

  const menuCategories = {
    coffee: [
      { name: "Espresso", price: "₱155", desc: "Double shot of our house blend" },
      { name: "Americano", price: "₱165", desc: "Espresso with hot or iced water" },
      { name: "Flat White", price: "₱175", desc: "Espresso with steamed milk" },
      { name: "Pour Over", price: "₱185", desc: "Single origin, brewed to order" },
    ],
    noncoffee: [
      { name: "Spanish Hot Chocolate", price: "₱165", desc: "Tablea, milk, and spices" },
      { name: "Hojicha Latte", price: "₱175", desc: "Roasted green tea with oat milk" },
      { name: "Calamansi Ade", price: "₱145", desc: "Fresh Philippine lime and honey" },
      { name: "Turmeric Golden Milk", price: "₱165", desc: "Turmeric, black pepper, almond milk" },
    ],
    pastries: [
      { name: "Ensaymada", price: "₱95", desc: "Buttery brioche with cheese and sugar" },
      { name: "Bibingka Muffins", price: "₱115", desc: "Coconut rice cake in muffin form" },
      { name: "Matcha Croissant", price: "₱135", desc: "Flaky pastry with ceremonial matcha" },
      { name: "Ube Cheese Tart", price: "₱145", desc: "Purple yam and cream cheese" },
    ]
  };

  const testimonials = [
    {
      quote: "This is where I write my best work. The atmosphere, the coffee, the quiet respect for silence. Barrio Café is a sanctuary.",
      author: "Maria Santos",
      role: "Author & Poet, Los Baños"
    },
    {
      quote: "The Spanish Latte changed my mornings forever. The space feels like it was designed for thoughtful conversations and deep focus.",
      author: "Rico Villanueva",
      role: "Architect, Bay Area"
    },
    {
      quote: "Finally a café that understands Filipino hospitality in the modern age. Every detail is considered. My new home away from home.",
      author: "Liza Mendoza",
      role: "Community Organizer"
    }
  ];

  const locations = [
    {
      name: "Bay Branch",
      address: "National Highway, Bay, Laguna",
      hours: [
        "Mon–Fri: 11:00 AM – 8:00 PM",
        "Sat–Sun: 6:00 AM – 10:00 PM"
      ],
      phone: "+63 917 555 0123"
    },
    {
      name: "Los Baños Branch",
      address: "Lopez Ave, Los Baños, Laguna",
      hours: [
        "Daily: 11:00 AM – 11:00 PM"
      ],
      phone: "+63 917 555 0456"
    }
  ];

  const galleryImages = [
    "https://picsum.photos/id/1015/600/800",
    "https://picsum.photos/id/160/800/600",
    "https://picsum.photos/id/201/600/800",
    "https://picsum.photos/id/251/800/600",
    "https://picsum.photos/id/29/600/800",
    "https://picsum.photos/id/318/800/600",
    "https://picsum.photos/id/133/600/800",
    "https://picsum.photos/id/180/800/600"
  ];

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, { threshold: 0.3 });

    document.querySelectorAll('section[id]').forEach(section => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <>
      {showSplash && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] bg-[#221A16] flex flex-col items-center justify-center"
        >
          <motion.img
            src="/images/logo.jpg"
            alt="Barrio Cafe"
            className="w-28 h-28 rounded-full object-cover"
            animate={{ scale: [1, 1.06, 1] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          />
          <div className="font-serif text-5xl tracking-tight text-[#F8F4EE] mt-8">Barrio Café</div>
          <div className="text-[#C29A63] text-sm tracking-[6px] font-light mt-2">ᜊᜇ᜔ᜌᜓ ᜃᜉᜒ</div>
          <div className="absolute bottom-16 flex flex-col items-center gap-y-2">
            <div className="w-5 h-5 border-2 border-[#B07A48] border-t-transparent rounded-full animate-spin"></div>
            <div className="text-[10px] tracking-[3px] text-[#5E6C54] font-light mt-2">LOADING</div>
          </div>
        </motion.div>
      )}

    <div className="bg-[#221A16] text-[#F8F4EE] overflow-x-hidden font-sans">
      {/* NAV */}
      <motion.nav 
        style={{ opacity: navOpacity }}
        className="fixed top-0 left-0 right-0 z-50 bg-[#221A16]/90 backdrop-blur-lg border-b border-[#3A2D27]"
      >
        <div className="max-w-7xl mx-auto px-8 flex items-center justify-between h-20">
          <div className="flex items-center gap-x-3">
            <img src="/images/logo.jpg" alt="Barrio Cafe" className="w-8 h-8 rounded-full object-cover" />
            <div>
              <div className="font-serif text-2xl tracking-[-1px] leading-none">Barrio</div>
              <div className="text-[10px] text-[#C29A63] -mt-1 tracking-[3px] font-light">CAFÉ</div>
              <div className="text-[10px] text-[#B07A48] tracking-[1px] font-light leading-none">ᜊᜇ᜔ᜌᜓ ᜃᜉᜒ</div>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-x-10 text-sm uppercase tracking-[2px] font-medium">
            {[
              { label: 'Story', id: 'story' },
              { label: 'Drinks', id: 'drinks' },
              { label: 'Experience', id: 'experience' },
              { label: 'Space', id: 'space' },
              { label: 'Menu', id: 'menu' },
              { label: 'Visit', id: 'visit' }
            ].map(item => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`hover:text-[#C29A63] transition-colors ${activeSection === item.id ? 'text-[#C29A63]' : ''}`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-x-6">
            <motion.button 
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.985 }}
              onClick={() => scrollToSection('visit')}
              className="hidden md:block px-8 py-3.5 border border-[#B07A48] text-sm uppercase tracking-widest hover:bg-[#B07A48] hover:text-[#221A16] transition-all"
            >
              Reserve
            </motion.button>
            
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden w-10 h-10 flex items-center justify-center"
            >
              {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

      </motion.nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden fixed inset-0 bg-[#221A16] z-[60] flex flex-col">
          <div className="flex items-center justify-between px-8 h-20 border-b border-[#3A2D27]">
            <div className="flex items-center gap-x-3">
              <img src="/images/logo.jpg" alt="Barrio Cafe" className="w-8 h-8 rounded-full object-cover" />
              <div>
                <div className="font-serif text-2xl tracking-[-1px] leading-none">Barrio</div>
                <div className="text-[10px] text-[#C29A63] -mt-1 tracking-[3px] font-light">CAFÉ</div>
              </div>
            </div>
            <button onClick={() => setIsMenuOpen(false)} className="w-10 h-10 flex items-center justify-center">
              <X size={22} />
            </button>
          </div>
          <div className="flex-1 flex flex-col px-8 pt-8 text-2xl font-light tracking-wide overflow-y-auto">
            {[
              { label: 'Our Story', id: 'story' },
              { label: 'Signature Drinks', id: 'drinks' },
              { label: 'The Experience', id: 'experience' },
              { label: 'The Space', id: 'space' },
              { label: 'Full Menu', id: 'menu' },
              { label: 'Visit Us', id: 'visit' },
              { label: 'Gallery', id: 'gallery' }
            ].map((item, index) => (
              <button
                key={index}
                onClick={() => scrollToSection(item.id)}
                className="py-6 border-b border-[#3A2D27] text-left hover:text-[#C29A63]"
              >
                {item.label}
              </button>
            ))}
            <div className="pt-8 pb-12 mt-auto">
              <button onClick={() => scrollToSection('visit')} className="w-full py-6 bg-[#B07A48] text-[#221A16] text-lg font-medium">
                MAKE A RESERVATION
              </button>
            </div>
          </div>
        </div>
      )}

      {/* HERO */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#3A2D27_0.8px,transparent_1px)] bg-[length:4px_4px] opacity-40"></div>
        
        {/* Background Video Simulation */}
        <div className="absolute inset-0 bg-cover bg-center" 
             style={{ 
               backgroundImage: `url('/images/hero.jpg')`,
               filter: 'contrast(85%) brightness(0.65)'
             }}>
        </div>

        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-[#221A16]/90"></div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex items-center gap-x-2 bg-white/10 text-[#DCC8B2] text-xs tracking-[4px] px-6 py-2.5 rounded-full mb-8 border border-white/20">
              <div className="w-2 h-2 bg-[#C29A63] rounded-full animate-pulse"></div>
              LOS BAÑOS • BAY
            </div>
            
            <h1 className="font-serif text-[92px] md:text-[128px] leading-[0.9] tracking-[-4px] text-white mb-2">
              BARRIO<br />CAFÉ
            </h1>
            <div className="text-[#C29A63] text-sm md:text-lg tracking-[4px] md:tracking-[6px] font-light mb-4">ᜊᜇ᜔ᜌᜓ ᜃᜉᜒ</div>
            
            <div className="max-w-md mx-auto">
              <p className="text-2xl md:text-3xl font-light text-[#E7D9C7] tracking-tight mb-12">
                Modern Filipino Coffee Culture
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <motion.button 
                onClick={() => scrollToSection('story')}
                whileHover={{ scale: 1.02 }}
                className="group px-14 py-6 bg-white text-[#221A16] flex items-center justify-center gap-x-3 text-sm uppercase tracking-[2px] font-medium hover:bg-[#DCC8B2]"
              >
                OUR STORY
                <ArrowRight className="group-hover:translate-x-1 transition" />
              </motion.button>
              
              <motion.button 
                onClick={() => scrollToSection('visit')}
                whileHover={{ scale: 1.02 }}
                className="group px-14 py-6 border-2 border-white/70 flex items-center justify-center gap-x-3 text-sm uppercase tracking-[2px] font-medium hover:border-white"
              >
                RESERVE TABLE
              </motion.button>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-16 left-1/2 flex flex-col items-center gap-y-2 z-20">
          <div className="text-[10px] tracking-[3px] text-[#C29A63] font-light">SCROLL TO BEGIN</div>
          <motion.div 
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2.2, repeat: Infinity }}
          >
            <ChevronDown size={18} className="text-[#C29A63]" />
          </motion.div>
        </div>

        {/* Tagline overlay */}
        <div className="absolute bottom-12 right-12 hidden lg:block font-serif text-[13px] text-right leading-tight text-[#DCC8B2]/70 max-w-[140px]">
          “Where mornings<br />become rituals”
        </div>
      </section>

      {/* BRAND STORY */}
      <section id="story" className="max-w-7xl mx-auto px-8 py-32 border-t border-[#3A2D27]">
        <div className="grid md:grid-cols-12 gap-x-16 items-center">
          <div className="md:col-span-7">
            <div className="sticky top-28">
              <div className="uppercase text-[#B07A48] text-sm tracking-[3px] mb-3">CHAPTER I</div>
              <h2 className="font-serif text-7xl md:text-8xl tracking-tighter leading-none text-[#F8F4EE]">
                The Art<br />of Slow
              </h2>
              <div className="h-px w-20 bg-[#B07A48] my-12"></div>
              <p className="max-w-md text-lg leading-relaxed text-[#E7D9C7]">
                Barrio Café is a love letter to the Philippine café culture. 
                A place that honors the rituals of our grandparents while embracing the thoughtful design language of today.
              </p>
            </div>
          </div>

          <div className="md:col-span-5 mt-16 md:mt-0">
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2 }}
              className="aspect-[4/5] bg-[#2E241F] overflow-hidden relative"
            >
              <img 
                src="/images/about.jpg" 
                alt="Interior of Barrio Café ᜊᜇ᜔ᜌᜓ ᜃᜉᜒ" 
                className="absolute inset-0 w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"></div>
              <div className="absolute bottom-0 p-8 text-white">
                <div className="font-serif text-4xl">“Coffee is memory.<br />We are the vessel.”</div>
                <div className="mt-6 text-xs opacity-60">— Lolo Ben, 3rd generation coffee farmer from Benguet</div>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="mt-32 max-w-2xl mx-auto text-center">
          <p className="text-2xl font-light leading-snug text-[#DCC8B2]">
            We believe every cup tells a story. From the hands that picked the cherries in the mountains of the Cordillera, to the barista who pulls your shot with intention.
          </p>
          <div className="inline-flex mt-16 border border-[#5E6C54] text-xs px-5 py-3 rounded-full items-center gap-x-2">
            <span className="text-[#C29A63]">EST. 2022</span>
            <span className="w-px h-3 bg-[#5E6C54]"></span>
            <span>LOS BAÑOS, LAGUNA</span>
          </div>
        </div>
      </section>

      {/* SIGNATURE DRINKS */}
      <section id="drinks" className="bg-[#2E241F] py-8">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex justify-between items-baseline border-b border-[#3A2D27] pb-8">
            <div>
              <div className="text-[#B07A48] text-sm font-medium tracking-[4px]">SIGNATURE SERIES</div>
              <h3 className="font-serif text-6xl tracking-tighter">Signature Brews</h3>
            </div>
            <button 
              onClick={() => setCurrentDrink((currentDrink + 1) % drinks.length)}
              className="flex items-center gap-x-2 text-sm uppercase group"
            >
              NEXT CHAPTER 
              <div className="w-9 h-px bg-white group-hover:w-12 transition-all"></div>
            </button>
          </div>
        </div>

        <div className="relative">
          {drinks.map((drink, index) => (
            <motion.div
              key={index}
              initial={false}
              animate={{ 
                opacity: currentDrink === index ? 1 : 0.2,
                y: currentDrink === index ? 0 : 60
              }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className={`min-h-[100vh] flex items-center relative ${currentDrink !== index ? 'pointer-events-none' : ''}`}
              style={{ display: Math.abs(currentDrink - index) > 1 ? 'none' : 'flex' }}
            >
              <div className="grid md:grid-cols-2 gap-8 max-w-7xl mx-auto px-8 w-full">
                <div className="relative aspect-video md:aspect-auto md:h-[620px] overflow-hidden">
                  <img 
                    src={drink.image} 
                    alt={drink.name}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#2E241F] to-transparent"></div>
                </div>

                <div className="flex flex-col justify-center py-12 md:py-0">
                  <div className="text-[#B07A48] text-xs tracking-widest mb-1">{drink.tag.toUpperCase()}</div>
                  <h4 className="font-serif text-[68px] leading-none tracking-tighter mb-6">{drink.name}</h4>
                  
                  <p className="text-xl max-w-xs text-[#E7D9C7] mb-12">{drink.desc}</p>
                  
                  <div className="space-y-8">
                    <div>
                      <div className="text-[#C29A63] text-xs tracking-widest mb-3">FLAVOR PROFILE</div>
                      <div className="text-4xl font-light text-white">{drink.profile}</div>
                    </div>
                    
                    <div>
                      <div className="text-[#C29A63] text-xs tracking-widest mb-3">INGREDIENTS</div>
                      <div className="font-medium text-lg">{drink.ingredients}</div>
                    </div>
                  </div>

                  <div className="mt-auto pt-12 flex items-end justify-between">
                    <div>
                      <div className="text-xs text-[#DCC8B2]">STARTING AT</div>
                      <div className="text-6xl font-light text-[#C29A63]">{drink.price}</div>
                    </div>
                    
                    <motion.button 
                      whileHover={{ scale: 1.05 }}
                      onClick={() => alert(`Thank you. Your ${drink.name} has been added to the waitlist. Our team will contact you shortly.`)}
                      className="px-10 py-5 bg-[#B07A48] text-[#221A16] text-sm font-medium tracking-wider flex items-center gap-x-3"
                    >
                      ORDER AHEAD
                      <ArrowRight />
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-8 flex justify-center gap-x-3 pb-16">
          {drinks.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentDrink(i)}
              className={`w-2.5 h-2.5 rounded-full transition-all ${currentDrink === i ? 'bg-[#C29A63] scale-125' : 'bg-[#5E6C54]'}`}
            />
          ))}
        </div>
      </section>

      {/* COFFEE EXPERIENCE */}
      <section id="experience" className="max-w-7xl mx-auto px-8 py-32 border-t border-[#3A2D27]">
        <div className="grid md:grid-cols-12 gap-16">
          <div className="md:col-span-5">
            <img 
              src="https://picsum.photos/id/292/900/1100" 
              alt="Coffee being poured" 
              className="w-full aspect-square object-cover"
            />
          </div>
          
          <div className="md:col-span-7 pt-8 md:pt-16">
            <div className="uppercase text-xs text-[#B07A48] tracking-widest mb-4">THE RITUAL</div>
            <h2 className="font-serif text-[58px] leading-none tracking-[-1.5px]">From Bean to Cup</h2>
            
            <div className="mt-16 space-y-16 text-lg">
              {[
                ["01", "Sourced from smallholder farmers in the highlands of Benguet and Mountain Province. Direct trade. Traceable origin."],
                ["02", "Roasted in small batches in our Los Baños roastery. We roast to highlight the natural sweetness and complexity of each origin."],
                ["03", "Hand-brewed using the Kalita Wave or the iconic V60 depending on the coffee. Precision, patience, and presence."],
                ["04", "Served in locally thrown stoneware by Laguna potters. Every cup is a conversation between land, hands, and time."]
              ].map(([num, text]) => (
                <div key={num} className="flex gap-8">
                  <div className="font-mono text-[#B07A48] text-5xl font-light tabular-nums shrink-0">{num}</div>
                  <p className="leading-relaxed text-[#E7D9C7]">{text}</p>
                </div>
              ))}
            </div>
            
            <div className="mt-20 text-xs uppercase flex items-center gap-x-6">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#5E6C54] to-transparent"></div>
              <div>Filipino Coffee Done Right</div>
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#5E6C54] to-transparent"></div>
            </div>
          </div>
        </div>
      </section>

      {/* THE SPACE */}
      <section id="space" className="bg-[#F8F4EE] text-[#221A16] py-20">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div>
              <div className="text-[#A55B3A] uppercase tracking-[3px] text-sm">CHAPTER II</div>
              <h2 className="font-serif text-7xl text-[#221A16]">The Space</h2>
            </div>
            <p className="max-w-xs md:text-right mt-6 md:mt-0 text-[#3C493F]">
              Thoughtfully designed interiors that invite you to linger. Natural materials. Warm light. Quiet corners for reflection.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {galleryImages.slice(0, 6).map((img, i) => (
              <motion.div 
                key={i}
                whileHover={{ scale: 1.015 }}
                className="relative aspect-[4/3] overflow-hidden group"
              >
                <img src={img} alt="" className="w-full h-full object-cover transition-all group-hover:scale-110 duration-700" />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/60"></div>
                <div className="absolute bottom-6 left-6 text-white text-sm font-light">Interior {i+1}</div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-20">
            <div className="inline text-xs border border-[#3C493F] px-8 py-6 tracking-[1.5px]">NATURAL LIGHT • HANDCRAFTED FURNITURE • LOCAL ART • PLANTS FROM NEARBY FARMS</div>
          </div>
        </div>
      </section>

      {/* FULL MENU */}
      <section id="menu" className="max-w-7xl mx-auto px-8 py-32">
        <div className="flex items-end justify-between mb-16">
          <div>
            <div className="uppercase text-[#B07A48] tracking-widest text-sm mb-2">THE COMPLETE OFFERING</div>
            <h2 className="font-serif text-[64px] tracking-tight">Menu</h2>
          </div>
          <a href="#" className="flex items-center text-sm gap-x-2 group">
            DOWNLOAD PDF 
            <ArrowRight className="group-hover:translate-x-1 transition" />
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-x-16 gap-y-20">
          {Object.entries(menuCategories).map(([category, items]) => (
            <div key={category}>
              <div className="uppercase text-xs tracking-[2px] text-[#C29A63] mb-8 pb-4 border-b">{category.toUpperCase()}</div>
              
              <div className="space-y-8">
                {items.map((item, idx) => (
                  <div key={idx} className="group">
                    <div className="flex justify-between items-baseline">
                      <div className="text-xl font-light group-hover:text-[#C29A63] transition-colors">{item.name}</div>
                      <div className="font-mono text-[#B07A48]">{item.price}</div>
                    </div>
                    <div className="text-sm text-[#DCC8B2] mt-1.5 pr-8">{item.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 text-center">
          <motion.button 
            whileHover={{ scale: 1.03 }}
            className="px-16 py-7 border-2 border-[#B07A48] text-sm tracking-[3px] hover:bg-[#B07A48] hover:text-white transition-all"
          >
            VIEW FULL MENU + ALL-DAY BREAKFAST
          </motion.button>
        </div>
      </section>

      {/* WHY BARRIO */}
      <section className="bg-[#221A16] py-20 border-t border-[#3A2D27]">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <div className="text-[#B07A48] text-xs tracking-widest">WHY WE EXIST</div>
            <h3 className="font-serif text-5xl mt-3">The Barrio Difference</h3>
            <div className="text-[#B07A48] text-xs tracking-[4px] font-light mt-2">ᜊᜇ᜔ᜌᜓ ᜃᜉᜒ</div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              ["Handcrafted Coffee", "Every cup is prepared with care and precision using only the best local beans."],
              ["Filipino Identity", "We celebrate our heritage through ingredients, design, and the spirit of bayanihan."],
              ["Intentional Space", "Designed to slow you down. Comfortable seating. Thoughtful acoustics. Natural light."],
              ["Community First", "A gathering place for creatives, students, and neighbors. Free WiFi, power outlets, and good conversation."],
              ["Seasonal &amp; Local", "Menu changes with the seasons. We partner with local farmers and bakers."],
              ["Sustainability", "Reusable ceramics. Compostable packaging. Carbon negative operations."]
            ].map(([title, description], index) => (
              <div key={index} className="p-8 border border-[#3A2D27] group hover:border-[#B07A48] transition-colors">
                <div className="text-7xl font-serif text-[#3A2D27] mb-4 group-hover:text-[#B07A48]/30 transition">0{index+1}</div>
                <div className="text-3xl font-light tracking-tight mb-6 text-white">{title}</div>
                <p className="text-[#E7D9C7]">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="max-w-5xl mx-auto px-8 py-32 border-t border-[#3A2D27]">
        <div className="text-center mb-12">
          <div className="mx-auto w-16 h-px bg-[#B07A48]"></div>
          <div className="uppercase text-[#C29A63] text-xs mt-8 tracking-[4px]">FROM OUR COMMUNITY</div>
        </div>
        
        <div className="space-y-24">
          {testimonials.map((testimonial, i) => (
            <div key={i} className="border-l-2 border-[#B07A48] pl-12 max-w-2xl">
              <div className="text-6xl text-[#3A2D27] font-serif leading-none -mt-3 mb-8">“</div>
              <div className="text-3xl leading-tight font-light text-[#F8F4EE]">
                {testimonial.quote}
              </div>
              <div className="mt-12 flex items-center gap-x-4">
                <div className="w-9 h-px bg-[#B07A48]"></div>
                <div>
                  <div className="font-medium">{testimonial.author}</div>
                  <div className="text-xs text-[#C29A63]">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="bg-[#F8F4EE] text-[#221A16] py-20">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex justify-between mb-12">
            <div>
              <div className="text-[#A55B3A]">INSTAGRAM</div>
              <div className="font-serif text-5xl tracking-tight">@baryocafe</div>
            </div>
            <a href="https://instagram.com/baryocafe" target="_blank" className="self-end text-sm flex items-center gap-x-3 group">
              FOLLOW THE JOURNEY
              <div className="rounded-full border border-[#A55B3A] p-3 group-hover:rotate-45 transition">
                <span className="text-xl">📷</span>
              </div>
            </a>
          </div>

          <div className="columns-2 md:columns-3 lg:columns-4 gap-4">
            {galleryImages.map((url, index) => (
              <div key={index} className="mb-4 break-inside-avoid overflow-hidden">
                <img 
                  src={url} 
                  alt={`Gallery image ${index}`} 
                  className="w-full hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VISIT US / LOCATIONS */}
      <section id="visit" className="max-w-7xl mx-auto px-8 py-28 border-t border-[#3A2D27]">
        <div className="grid lg:grid-cols-5 gap-x-16">
          <div className="lg:col-span-3">
            <div className="sticky top-28">
              <h2 className="font-serif text-[76px] tracking-tighter leading-none mb-6">Come Sit With Us</h2>
              <p className="text-2xl text-[#DCC8B2]">Two beautiful locations in Laguna, both designed with the same care and intention.</p>
              
              <div className="mt-16 flex flex-col gap-y-6">
                {locations.map((loc, index) => (
                  <div key={index} className="flex gap-8 border-t border-[#3A2D27] pt-8">
                    <div className="w-6 font-mono text-xs text-[#B07A48] shrink-0 mt-1">0{index + 1}</div>
                    <div className="flex-1">
                      <div className="font-medium text-3xl mb-2">{loc.name}</div>
                      <div className="text-[#E7D9C7]">{loc.address}</div>
                      
                      <div className="mt-8 text-sm space-y-1">
                        {loc.hours.map((hour, i) => <div key={i}>{hour}</div>)}
                      </div>
                      
                      <a href={`tel:${loc.phone}`} className="inline-flex items-center gap-x-3 mt-8 text-xs uppercase group">
                        <Phone className="w-4" /> {loc.phone}
                        <div className="text-[#B07A48] group-hover:translate-x-1 transition">→</div>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 mt-16 lg:mt-0">
            <div className="bg-[#2E241F] p-8 text-[#F8F4EE]">
              <div className="flex items-center gap-x-4 mb-8">
                <MapPin className="text-[#C29A63]" />
                <div className="uppercase text-xs tracking-widest">Find Us</div>
              </div>
              
              <div className="space-y-8">
                <div>
                  <div className="text-xs text-[#B07A48]">BAY BRANCH</div>
                  <div className="mt-3 text-2xl">National Highway cor. F. De Leon Street</div>
                  <div className="text-sm mt-1 text-[#DCC8B2]">Bay, Laguna 4033</div>
                </div>
                
                <div className="h-px bg-white/10"></div>
                
                <div>
                  <div className="text-xs text-[#B07A48]">LOS BAÑOS BRANCH</div>
                  <div className="mt-3 text-2xl">2nd Floor, Grove Arcade</div>
                  <div className="text-sm mt-1 text-[#DCC8B2]">Lopez Ave, Los Baños, Laguna</div>
                </div>
              </div>

              <div className="mt-14 w-full aspect-square overflow-hidden rounded border border-[#C29A63]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d70204.96300096935!2d121.25325143307796!3d14.140199831894098!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x33bd5d8b23323885%3A0x22edc7df5546b9e5!2zQmFycmlvIENhZsOpIOGciuGch-GclOGcjOGckyDhnIPhnInhnJI!5e1!3m2!1sen!2sph!4v1783410065471!5m2!1sen!2sph"
                  className="w-full h-full border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <div className="border-t border-[#3A2D27] py-20 bg-[#221A16]">
        <div className="max-w-xl mx-auto text-center px-5">
          <div className="font-serif text-6xl tracking-tight mb-6">Stay in the circle</div>
          <p className="text-[#DCC8B2] max-w-xs mx-auto">
            Receive our seasonal menus, limited edition drinks, and invitations to intimate cupping sessions.
          </p>
          
          <form className="mt-12 flex flex-col sm:flex-row gap-4 max-w-md mx-auto" onSubmit={(e) => { e.preventDefault(); alert("Thank you for joining the Barrio ᜊᜇ᜔ᜌᜓ ᜃᜉᜒ family. Welcome home."); }}>
            <input 
              type="email" 
              placeholder="your@email.com" 
              className="flex-1 bg-transparent border border-[#5E6C54] focus:border-[#C29A63] px-7 py-6 outline-none text-sm placeholder:text-[#5E6C54]"
              required 
            />
            <button type="submit" className="px-12 bg-white text-black font-medium text-sm uppercase tracking-widest">JOIN</button>
          </form>
          
          <div className="text-[10px] text-[#5E6C54] mt-8 tracking-widest">WE RESPECT YOUR INBOX • ONE EMAIL PER SEASON</div>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="bg-black py-20 text-[#DCC8B2]">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-2 md:grid-cols-12 gap-y-16">
          <div className="md:col-span-5">
            <div className="flex items-center gap-x-3 mb-6">
              <img src="/images/logo.jpg" alt="Barrio Cafe" className="w-8 h-8 rounded object-cover" />
              <span className="font-serif text-4xl tracking-tight">Barrio Café</span>
              <div className="text-[10px] text-[#B07A48] mt-0.5 font-light">ᜊᜇ᜔ᜌᜓ ᜃᜉᜒ</div>
            </div>
            
            <div className="text-sm max-w-xs">
              A modern café celebrating Philippine coffee, Filipino hospitality, and the beauty of slowing down.
            </div>
            
            <div className="mt-12 flex gap-x-6 text-xs">
              <a href="#" className="hover:text-white">INSTAGRAM</a>
              <a href="#" className="hover:text-white">FACEBOOK</a>
              <a href="#" className="hover:text-white">TIKTOK</a>
            </div>
          </div>
          
          <div className="md:col-span-3">
            <div className="uppercase text-xs mb-6 text-[#C29A63]">Navigation</div>
            <div className="flex flex-col gap-y-4 text-sm">
              {['Our Story', 'Signature Drinks', 'The Space', 'Menu', 'Locations', 'Events', 'Careers'].map(l => (
                <a key={l} href="#" className="hover:text-white transition">{l}</a>
              ))}
            </div>
          </div>
          
          <div className="md:col-span-4">
            <div className="uppercase text-xs mb-6 text-[#C29A63]">Contact</div>
            
            <div className="text-sm space-y-6">
              <div>
                <a href="mailto:baryocafe@gmail.com" className="hover:text-white">baryocafe@gmail.com</a>
              </div>
              <div className="font-light text-xs leading-relaxed">
                BAY BRANCH<br />
                National Highway, Bay, Laguna<br />
                (049) 557-2314
              </div>
              <div className="font-light text-xs leading-relaxed">
                LOS BAÑOS BRANCH<br />
                Grove Arcade, Lopez Ave.<br />
                (049) 557-3982
              </div>
            </div>
            
            <div className="mt-16 text-[10px] opacity-60">
              © {new Date().getFullYear()} Barrio Café ᜊᜇ᜔ᜌᜓ ᜃᜉᜒ. All rights reserved.<br />
              Crafted with reverence for Philippine coffee culture.
            </div>
          </div>
        </div>
      </footer>
    </div>
    </>
  );
};

export default BarrioCafe;
