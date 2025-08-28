import { useMemo, useState } from "react";
import { ShoppingCart, Star, Minus, Plus, X, MessageCircle, Coffee, Sandwich, IceCream, MapPin, Phone, Mail } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// ====== QUICK SETUP (edit these) ======
const CAFE_NAME = "Café Bliss"; // Your cafe name
const WHATSAPP_NUMBER = "919999999999"; // <-- Put your WhatsApp number here (country code + number, no + sign)
const ADDRESS = "123 Coffee Street, Bhopal, India";
const OPEN_HOURS = "Mon–Sun: 9:00 AM – 11:00 PM";
const EMAIL = "hello@cafebliss.in";
const PHONE_NUMBER = "+91 99999 99999";

// ====== SAMPLE MENU DATA ======
const MENU = [
  { id: "espresso", name: "Espresso", price: 99, category: "Coffee", icon: Coffee, desc: "Strong & bold Italian classic." },
  { id: "americano", name: "Americano", price: 129, category: "Coffee", icon: Coffee, desc: "Espresso with hot water." },
  { id: "latte", name: "Caffè Latte", price: 169, category: "Coffee", icon: Coffee, desc: "Espresso with steamed milk." },
  { id: "cappuccino", name: "Cappuccino", price: 159, category: "Coffee", icon: Coffee, desc: "Creamy, frothy perfection." },
  { id: "mocha", name: "Mocha", price: 189, category: "Coffee", icon: Coffee, desc: "Chocolate meets coffee." },
  { id: "brownie", name: "Chocolate Brownie", price: 149, category: "Dessert", icon: IceCream, desc: "Rich & fudgy delight." },
  { id: "cheesecake", name: "Cheesecake Slice", price: 199, category: "Dessert", icon: IceCream, desc: "Smooth, sweet indulgence." },
  { id: "sandwich", name: "Grilled Sandwich", price: 149, category: "Snacks", icon: Sandwich, desc: "Freshly made, served warm." },
  { id: "paneer_tikka", name: "Paneer Tikka Sandwich", price: 179, category: "Snacks", icon: Sandwich, desc: "Spicy paneer, melty cheese." },
];

// ====== STARTER REVIEWS ======
const STARTER_REVIEWS = [
  { name: "Aditi", stars: 5, text: "Best cappuccino in town!" },
  { name: "Rohan", stars: 4, text: "Loved the ambiance and latte." },
  { name: "Simran", stars: 5, text: "Perfect place for evening coffee." },
];

function classNames(...c) { return c.filter(Boolean).join(" "); }

function SectionHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="text-center mb-10">
      <h2 className="text-3xl md:text-4xl font-extrabold text-amber-400 drop-shadow-sm">{title}</h2>
      {subtitle && <p className="text-stone-300 mt-2">{subtitle}</p>}
    </div>
  );
}

function Navbar({ onOpenCart }: { onOpenCart: () => void }) {
  const links = [
    { href: "#home", label: "Home" },
    { href: "#menu", label: "Menu" },
    { href: "#reviews", label: "Reviews" },
    { href: "#about", label: "About" },
    { href: "#contact", label: "Contact" },
    { href: "#assets", label: "What We Need" },
  ];
  return (
    <div className="fixed top-0 inset-x-0 z-40 backdrop-blur bg-stone-900/70 border-b border-stone-800">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <a href="#home" className="text-amber-400 font-extrabold text-xl tracking-wide">{CAFE_NAME}</a>
        <nav className="hidden md:flex gap-6 text-stone-300">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-amber-300 transition">{l.label}</a>
          ))}
        </nav>
        <button onClick={onOpenCart} className="flex items-center gap-2 bg-amber-500 text-black px-4 py-2 rounded-2xl font-semibold shadow hover:bg-amber-400">
          <ShoppingCart className="w-4 h-4" /> Cart
        </button>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section id="home" className="min-h-[92vh] flex flex-col justify-center items-center text-center px-6 pt-20 bg-[radial-gradient(ellipse_at_top_right,rgba(245,158,11,0.15),transparent_40%),radial-gradient(ellipse_at_bottom_left,rgba(120,113,108,0.25),transparent_40%)]">
      <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
        className="text-5xl md:text-6xl font-black mb-4 text-amber-400 drop-shadow-lg">
        Brewed Fresh. Served with Love ☕
      </motion.h1>
      <p className="text-lg md:text-xl max-w-2xl mb-6 text-stone-300">
        Welcome to <span className="text-amber-300 font-semibold">{CAFE_NAME}</span> – your cozy spot for the finest coffee and delightful bites.
      </p>
      <div className="flex flex-col sm:flex-row gap-3">
        <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi! I want to place an order.")}`} target="_blank" rel="noopener noreferrer"
          className="bg-amber-500 text-black px-6 py-3 rounded-2xl font-semibold shadow-lg hover:bg-amber-400 transition">
          Order on WhatsApp
        </a>
        <a href="#menu" className="border border-amber-400 text-amber-300 px-6 py-3 rounded-2xl font-semibold hover:bg-amber-400 hover:text-black transition">
          View Menu
        </a>
      </div>
    </section>
  );
}

function Rating({ value = 0, onChange }: { value?: number; onChange?: (v: number) => void }) {
  return (
    <div className="flex">
      {Array.from({ length: 5 }).map((_, i) => {
        const filled = i < value;
        return (
          <button key={i} onClick={() => onChange && onChange(i + 1)} className="p-0.5" aria-label={`Set rating ${i + 1}`}>
            <Star className={classNames("w-5 h-5", filled ? "text-amber-400" : "text-stone-500")} fill={filled ? "currentColor" : "none"} />
          </button>
        );
      })}
    </div>
  );
}

function MenuSection({ addToCart }: { addToCart: (id: string) => void }) {
  const categories = useMemo(() => Array.from(new Set(MENU.map(m => m.category))), []);
  const [active, setActive] = useState<string>("All");
  const items = useMemo(() => active === "All" ? MENU : MENU.filter(m => m.category === active), [active]);

  return (
    <section id="menu" className="py-16 px-6 bg-stone-900">
      <SectionHeader title="Our Menu" subtitle="Freshly brewed coffee, cozy bites, sweet treats" />
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap gap-3 justify-center mb-8">
          {(["All", ...categories]).map(cat => (
            <button key={cat} onClick={() => setActive(cat)}
              className={classNames("px-4 py-2 rounded-full border", active === cat ? "bg-amber-500 text-black border-amber-500" : "border-stone-700 text-stone-300 hover:border-amber-400")}>{cat}</button>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <motion.div key={item.id} whileHover={{ scale: 1.03 }} className="bg-stone-800 rounded-2xl p-5 shadow-lg border border-stone-700">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-stone-900 rounded-xl border border-stone-700">
                  <item.icon className="w-6 h-6 text-amber-400" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-amber-300">{item.name}</h3>
                  <p className="text-stone-400 text-sm mt-1">{item.desc}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-amber-200 font-bold">₹{item.price}</span>
                    <button onClick={() => addToCart(item.id)} className="bg-amber-500 text-black px-3 py-2 rounded-xl font-semibold hover:bg-amber-400">Add</button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CartDrawer({ open, onClose, cart, setCart }: { open: boolean; onClose: () => void; cart: Record<string, number>; setCart: (c: Record<string, number>) => void; }) {
  const items = Object.entries(cart).map(([id, qty]) => ({ ...MENU.find(m => m.id === id)!, qty }));
  const total = items.reduce((s, it) => s + it.price * it.qty, 0);
  const orderText = `*${CAFE_NAME} Order*
${items.map(i => `• ${i.name} x ${i.qty} = ₹${i.price * i.qty}`).join("
")}
Total: ₹${total}
Pickup/Delivery?`;
  const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(orderText)}`;

  const inc = (id: string) => setCart({ ...cart, [id]: (cart[id] || 0) + 1 });
  const dec = (id: string) => {
    const next = { ...cart, [id]: Math.max(0, (cart[id] || 0) - 1) };
    if (next[id] === 0) delete next[id];
    setCart(next);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.aside initial={{ x: 400 }} animate={{ x: 0 }} exit={{ x: 400 }} transition={{ type: "spring", stiffness: 260, damping: 25 }}
          className="fixed top-0 right-0 h-full w-full max-w-md bg-stone-900 border-l border-stone-800 shadow-2xl z-50">
          <div className="p-4 flex items-center justify-between border-b border-stone-800">
            <h3 className="text-xl font-bold text-amber-300">Your Cart</h3>
            <button onClick={onClose} className="p-2 rounded-xl hover:bg-stone-800"><X className="w-5 h-5" /></button>
          </div>
          <div className="p-4 space-y-4 overflow-y-auto h-[calc(100%-180px)]">
            {items.length === 0 ? (
              <p className="text-stone-400">Your cart is empty. Add tasty items from the menu 🍰</p>
            ) : (
              items.map((it) => (
                <div key={it.id} className="flex items-center justify-between bg-stone-800 p-3 rounded-xl border border-stone-700">
                  <div>
                    <p className="text-amber-200 font-semibold">{it.name}</p>
                    <p className="text-stone-400 text-sm">₹{it.price} each</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => dec(it.id)} className="p-2 rounded-lg bg-stone-900 border border-stone-700 hover:border-amber-400"><Minus className="w-4 h-4" /></button>
                    <span className="w-8 text-center font-semibold">{it.qty}</span>
                    <button onClick={() => inc(it.id)} className="p-2 rounded-lg bg-stone-900 border border-stone-700 hover:border-amber-400"><Plus className="w-4 h-4" /></button>
                  </div>
                </div>
              ))
            )}
          </div>
          <div className="p-4 border-t border-stone-800">
            <div className="flex items-center justify-between mb-3">
              <span className="text-stone-300">Subtotal</span>
              <span className="text-amber-200 font-bold">₹{total}</span>
            </div>
            <a href={waLink} target="_blank" rel="noopener noreferrer"
               className={classNames("w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl font-semibold", items.length ? "bg-green-500 text-black hover:bg-green-400" : "bg-stone-800 text-stone-500 cursor-not-allowed")}
               aria-disabled={items.length === 0}>
              <MessageCircle className="w-5 h-5" /> Send Order on WhatsApp
            </a>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

function ReviewsSection() {
  const [reviews, setReviews] = useState(STARTER_REVIEWS);
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [stars, setStars] = useState(5);

  const submit = (e: any) => {
    e.preventDefault();
    if (!name || !text) return;
    setReviews([{ name, stars, text }, ...reviews]);
    setName(""); setText(""); setStars(5);
  };

  return (
    <section id="reviews" className="py-16 px-6 bg-stone-800">
      <SectionHeader title="Customer Reviews" subtitle="Real words from our lovely regulars" />
      <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 grid sm:grid-cols-2 gap-6">
          {reviews.map((r, i) => (
            <motion.div key={i} whileHover={{ scale: 1.02 }} className="bg-stone-900 rounded-2xl p-6 shadow-lg border border-stone-700">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold text-lg">{r.name}</h4>
                <Rating value={r.stars} />
              </div>
              <p className="text-stone-300">“{r.text}”</p>
            </motion.div>
          ))}
        </div>
        <form onSubmit={submit} className="bg-stone-900 rounded-2xl p-6 shadow-lg border border-stone-700">
          <h4 className="text-amber-300 font-semibold mb-4">Leave a review</h4>
          <label className="block text-sm text-stone-400 mb-1">Your name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} className="w-full mb-3 px-3 py-2 rounded-xl bg-stone-800 border border-stone-700 focus:outline-none focus:border-amber-400" />
          <label className="block text-sm text-stone-400 mb-1">Rating</label>
          <Rating value={stars} onChange={setStars} />
          <label className="block text-sm text-stone-400 mt-3 mb-1">Your review</label>
          <textarea value={text} onChange={(e) => setText(e.target.value)} rows={4} className="w-full mb-4 px-3 py-2 rounded-xl bg-stone-800 border border-stone-700 focus:outline-none focus:border-amber-400" />
          <button type="submit" className="w-full bg-amber-500 text-black px-4 py-2 rounded-2xl font-semibold hover:bg-amber-400">Submit</button>
        </form>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="py-16 px-6 bg-stone-900">
      <SectionHeader title="Our Story" subtitle="Small-batch beans, big heart." />
      <div className="max-w-5xl mx-auto text-stone-300 leading-relaxed">
        <p>
          {CAFE_NAME} is a neighborhood café dedicated to craft coffee and comfort food. We source ethically, brew carefully,
          and serve with a smile. Whether you're here to study, meet friends, or grab a quick bite, we’ve got a cozy corner for you.
        </p>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="py-16 px-6 bg-stone-900">
      <SectionHeader title="Visit & Contact" />
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 items-start">
        <div className="space-y-3 text-stone-300">
          <p className="flex items-center gap-2"><MapPin className="w-5 h-5 text-amber-400" /> {ADDRESS}</p>
          <p className="flex items-center gap-2"><Phone className="w-5 h-5 text-amber-400" /> {PHONE_NUMBER}</p>
          <p className="flex items-center gap-2"><Mail className="w-5 h-5 text-amber-400" /> {EMAIL}</p>
          <p className="mt-2"><span className="text-stone-400">Hours:</span> {OPEN_HOURS}</p>
        </div>
        <iframe
          title="map"
          className="w-full h-72 rounded-xl border border-stone-700"
          src="https://www.google.com/maps?q=Bhopal%20India&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}

function AssetsNeeded() {
  const items = [
    "Your logo (SVG/PNG)",
    "Brand colors & fonts (optional)",
    "High‑quality café photos (interior, products)",
    "Final menu with prices (CSV or text)",
    "WhatsApp phone number for orders",
    "Address, opening hours, Google Maps link",
    "Contact email & phone",
    "Social links (Instagram, Facebook, Zomato, Swiggy)",
    "Any offers to highlight (e.g., Happy Hour)"
  ];
  return (
    <section id="assets" className="py-16 px-6 bg-stone-800">
      <SectionHeader title="What We Need From You" subtitle="Share these assets to go live fast" />
      <ul className="max-w-3xl mx-auto grid sm:grid-cols-2 gap-3 text-stone-200">
        {items.map((it) => (
          <li key={it} className="bg-stone-900 border border-stone-700 rounded-xl px-4 py-3">• {it}</li>
        ))}
      </ul>
    </section>
  );
}

export default function CafeWebsite() {
  const [cart, setCart] = useState<Record<string, number>>({});
  const [drawerOpen, setDrawerOpen] = useState(false);

  const addToCart = (id: string) => {
    setCart({ ...cart, [id]: (cart[id] || 0) + 1 });
    setDrawerOpen(true);
  };

  return (
    <div className="bg-gradient-to-br from-stone-900 to-stone-950 text-white min-h-screen font-sans">
      <Navbar onOpenCart={() => setDrawerOpen(true)} />
      <Hero />
      <MenuSection addToCart={addToCart} />
      <ReviewsSection />
      <AboutSection />
      <AssetsNeeded />
      <ContactSection />

      {/* Floating WhatsApp Button */}
      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello! I have a quick question about the menu.")}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 p-4 rounded-full shadow-xl hover:bg-green-400 transition"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-6 h-6 text-white" />
      </a>

      <CartDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} cart={cart} setCart={setCart} />

      {/* Footer */}
      <footer className="py-8 text-center text-stone-400 border-t border-stone-800">© {new Date().getFullYear()} {CAFE_NAME}. All rights reserved.</footer>
    </div>
  );
}
