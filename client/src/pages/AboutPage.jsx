import { motion } from 'framer-motion';
import { Heart, Sparkles, ShieldCheck, Users } from 'lucide-react';

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-stone-50/50 font-sans py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-16">
        
        {/* Header Hero */}
        <div className="text-center space-y-4">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-bold uppercase tracking-wider border border-amber-200">
              <Sparkles className="h-3.5 w-3.5" /> Our Story
            </span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-black text-stone-900 tracking-tight"
          >
            Preserving the Spirit of <span className="text-[#ff5c26]">Craftsmanship</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-stone-500 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed"
          >
            Artisan's Corner was founded on a simple belief: that the most beautiful things in the world are made by hand, with patience, passion, and care.
          </motion.p>
        </div>

        {/* Brand Banner Block */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden aspect-[21/9] bg-stone-900 max-h-[360px] shadow-lg flex items-center justify-center text-center p-6"
        >
          <div className="absolute inset-0 bg-stone-950/40 z-10" />
          <img
            src="https://images.unsplash.com/photo-1541256996761-85df2eff3139?q=80&w=1200&auto=format&fit=crop"
            alt="Artisan hands shaping pottery clay"
            className="absolute inset-0 w-full h-full object-cover opacity-80"
          />
          <div className="relative z-20 max-w-md text-white space-y-3">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-100">Every Piece Tells a Story</h2>
            <p className="text-sm text-stone-300">Supporting independent makers allows cultural crafts and traditional carpentry to endure.</p>
          </div>
        </motion.div>

        {/* Core Values Grid */}
        <div className="space-y-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-stone-900">What Drives Us</h3>
            <p className="text-stone-500 text-sm mt-1">Our core values guide every interaction on our marketplace.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Heart,
                title: "Craft-first Philosophy",
                desc: "We prioritize unique, slow-made items over cheap mass-manufacturing, providing buyers with items built to last generations."
              },
              {
                icon: Users,
                title: "Empowering Makers",
                desc: "We ensure local creators receive the lion's share of profits (95% payout), helping them make a sustainable living from their art."
              },
              {
                icon: ShieldCheck,
                title: "Guaranteed Authenticity",
                desc: "We verify every vendor store profile manually to protect consumers from imitation mass-produced lookalikes."
              }
            ].map((value, idx) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                key={value.title}
                className="bg-white p-8 rounded-3xl border border-stone-200/50 shadow-sm space-y-4 hover:shadow-md transition-shadow"
              >
                <div className="p-3 w-12 h-12 bg-amber-50 text-amber-700 rounded-xl flex items-center justify-center">
                  <value.icon className="h-6 w-6" />
                </div>
                <h4 className="font-bold text-lg text-stone-900">{value.title}</h4>
                <p className="text-stone-500 text-sm leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default AboutPage;
