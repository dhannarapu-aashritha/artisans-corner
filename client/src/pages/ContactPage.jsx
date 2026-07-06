import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';

const ContactPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-stone-50/50 font-sans py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-bold uppercase tracking-wider border border-amber-200">
            <MessageSquare className="h-3.5 w-3.5" /> Support Hub
          </span>
          <h1 className="text-4xl font-extrabold text-stone-900 tracking-tight">Connect with Us</h1>
          <p className="text-stone-500 text-base max-w-xl mx-auto">
            Have questions about a custom order, shipping, or want to register as an artisan? Send us a message and we'll reply within 24 hours.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 items-stretch">
          {/* Contact Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full lg:w-2/3 bg-white p-8 sm:p-10 rounded-3xl border border-stone-200/50 shadow-sm"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4"
              >
                <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center shadow-inner">
                  <Send className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold text-stone-900">Message Received!</h3>
                <p className="text-stone-500 text-sm max-w-xs">
                  Thank you for reaching out. An Artisan's Corner curator will follow up with you shortly.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name Input */}
                  <div className="relative group">
                    <input
                      required
                      type="text"
                      id="name"
                      placeholder=" "
                      className="peer w-full px-4 py-3 bg-stone-50/50 hover:bg-stone-50 focus:bg-white border border-stone-200 rounded-xl outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600 transition-all text-sm text-stone-950"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                    <label
                      htmlFor="name"
                      className="absolute left-4 top-3.5 text-stone-400 text-sm transition-all pointer-events-none
                                 peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-placeholder-shown:text-stone-400
                                 peer-focus:top-1.5 peer-focus:text-[10px] peer-focus:text-amber-600
                                 [:not(:placeholder-shown)]:top-1.5 [:not(:placeholder-shown)]:text-[10px] [:not(:placeholder-shown)]:text-stone-500"
                    >
                      Your Name
                    </label>
                  </div>

                  {/* Email Input */}
                  <div className="relative group">
                    <input
                      required
                      type="email"
                      id="email"
                      placeholder=" "
                      className="peer w-full px-4 py-3 bg-stone-50/50 hover:bg-stone-50 focus:bg-white border border-stone-200 rounded-xl outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600 transition-all text-sm text-stone-950"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                    <label
                      htmlFor="email"
                      className="absolute left-4 top-3.5 text-stone-400 text-sm transition-all pointer-events-none
                                 peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-placeholder-shown:text-stone-400
                                 peer-focus:top-1.5 peer-focus:text-[10px] peer-focus:text-amber-600
                                 [:not(:placeholder-shown)]:top-1.5 [:not(:placeholder-shown)]:text-[10px] [:not(:placeholder-shown)]:text-stone-500"
                    >
                      Email Address
                    </label>
                  </div>
                </div>

                {/* Subject */}
                <div className="relative group">
                  <input
                    required
                    type="text"
                    id="subject"
                    placeholder=" "
                    className="peer w-full px-4 py-3 bg-stone-50/50 hover:bg-stone-50 focus:bg-white border border-stone-200 rounded-xl outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600 transition-all text-sm text-stone-950"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  />
                  <label
                    htmlFor="subject"
                    className="absolute left-4 top-3.5 text-stone-400 text-sm transition-all pointer-events-none
                               peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-placeholder-shown:text-stone-400
                               peer-focus:top-1.5 peer-focus:text-[10px] peer-focus:text-amber-600
                               [:not(:placeholder-shown)]:top-1.5 [:not(:placeholder-shown)]:text-[10px] [:not(:placeholder-shown)]:text-stone-500"
                  >
                    Subject Topic
                  </label>
                </div>

                {/* Message */}
                <div className="relative group">
                  <textarea
                    required
                    id="message"
                    rows="5"
                    placeholder=" "
                    className="peer w-full px-4 py-3 bg-stone-50/50 hover:bg-stone-50 focus:bg-white border border-stone-200 rounded-xl outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600 transition-all text-sm text-stone-950 resize-none"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                  <label
                    htmlFor="message"
                    className="absolute left-4 top-3 text-stone-400 text-sm transition-all pointer-events-none
                               peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-stone-400
                               peer-focus:top-1 peer-focus:text-[10px] peer-focus:text-amber-600
                               [:not(:placeholder-shown)]:top-1 [:not(:placeholder-shown)]:text-[10px] [:not(:placeholder-shown)]:text-stone-500"
                  >
                    Your Message...
                  </label>
                </div>

                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white font-bold rounded-xl shadow-md hover:shadow-lg transition-all"
                >
                  Send Message
                </motion.button>
              </form>
            )}
          </motion.div>

          {/* Contact Details Panel */}
          <div className="w-full lg:w-1/3 flex flex-col justify-between gap-6">
            {[
              {
                icon: MapPin,
                title: "Visit Our Gallery",
                desc: "2/45 Tower Street, New York, USA"
              },
              {
                icon: Phone,
                title: "Call Direct",
                desc: "0012 678 8899"
              },
              {
                icon: Mail,
                title: "Email Support",
                desc: "support@artisanscorner.com"
              }
            ].map((info) => (
              <div key={info.title} className="bg-white p-6 rounded-3xl border border-stone-200/50 shadow-sm flex items-start gap-4 flex-1">
                <div className="p-3 bg-amber-50 text-amber-700 rounded-xl">
                  <info.icon className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-stone-900 text-sm">{info.title}</h4>
                  <p className="text-stone-500 text-xs sm:text-sm leading-relaxed">{info.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default ContactPage;
