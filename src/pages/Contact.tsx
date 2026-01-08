import { useState, useRef } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Linkedin, Loader2, CheckCircle2, ArrowRight, Paperclip, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import ExpertiseSection from "@/components/ExpertiseSection";
import ClientReviewsSection from "@/components/ClientReviewsSection";
import React from "react";
// import { InlineWidget } from "react-calendly"; // Removed for lazy load
const CalendlyWidget = React.lazy(() => import("react-calendly").then(module => ({ default: module.InlineWidget })));
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const budgetOptions = [
  "UP TO $10K",
  "$10-$20K",
  "$20-$50K",
  "$50-$100K",
  ">$100K"
];

const Contact = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedBudget, setSelectedBudget] = useState("");
  const [attachment, setAttachment] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const contactSectionRef = useRef<HTMLElement>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  // Enable GSAP Curtain Effect
  useGSAP(() => {
    // Kill any existing triggers to prevent duplication on HMR
    ScrollTrigger.getAll().forEach(t => t.kill());

    ScrollTrigger.create({
      trigger: contactSectionRef.current,
      start: "bottom bottom", // Pin when bottom of section hits bottom of viewport
      end: "+=100%", // Pin for at least the height of the viewport/overlap
      pin: true,
      pinSpacing: false, // Allows the next section to slide UP over this one
      // markers: true, // Uncomment for debugging
    });

    // Refresh to ensure start/end are calculated correctly after layout
    ScrollTrigger.refresh();
  }, { scope: contactSectionRef });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setAttachment(e.target.files[0]);
    }
  };

  const handleAttachClick = () => {
    fileInputRef.current?.click();
  };

  const handleRemoveAttachment = () => {
    setAttachment(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      let attachmentUrl = null;

      if (attachment) {
        const fileExt = attachment.name.split('.').pop();
        const fileName = `${Math.random()}.${fileExt}`;
        const filePath = `${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from('contact_attachments')
          .upload(filePath, attachment);

        if (uploadError) {
          throw uploadError;
        }

        const { data } = supabase.storage
          .from('contact_attachments')
          .getPublicUrl(filePath);

        attachmentUrl = data.publicUrl;
      }

      const { error } = await supabase
        .from('contact_submissions')
        .insert([
          {
            name: formData.name,
            email: formData.email,
            message: formData.message,
            project_budget: selectedBudget,
            company: "Not specified",
            attachment_url: attachmentUrl
          }
        ]);

      if (error) throw error;

      toast({
        title: (
          <div className="flex items-center gap-3">
            <CheckCircle2 className="text-green-500 w-5 h-5" />
            <span className="font-semibold">Message sent!</span>
          </div>
        ),
        description: "We'll get back to you within 24 hours.",
        className: "bg-zinc-900 border-zinc-800 text-white",
      });

      setFormData({ name: "", email: "", message: "" });
      setSelectedBudget("");
      setAttachment(null);
      if (fileInputRef.current) fileInputRef.current.value = "";

      // Send Welcome Email
      try {
        await supabase.functions.invoke('send-welcome-email', {
          body: {
            name: formData.name,
            email: formData.email
          }
        });
      } catch (emailError) {
        console.error("Failed to send welcome email:", emailError);
        // Don't show error to user as the submission itself was successful
      }

    } catch (error) {
      console.error('Error submitting form:', error);
      toast({
        title: "Error",
        description: (error as any).message || "Failed to send message. Please try again later.",
        variant: "destructive",
        className: "bg-red-900 border-red-800 text-white",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#050505] text-white">
      <Navigation />

      <main className="flex-1 pt-24 md:pt-32">
        <section
          ref={contactSectionRef}
          className="w-full px-4 md:px-8 pt-12 md:pt-20 pb-40 md:pb-60 min-h-screen flex flex-col justify-center relative z-0"
        >
          {/* Header */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-start">
            {/* Left Column: Header and Form */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="mb-20"
              >
                <p className="text-zinc-500 text-sm md:text-base tracking-widest uppercase mb-6 font-medium">
                  We Turn Bold Ideas Into Successful Products
                </p>
                <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold leading-[0.9]">
                  Got an idea?
                  <br />
                  Let's talk!
                </h1>
              </motion.div>

              {/* Form Column */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <form onSubmit={handleSubmit} className="space-y-12">
                  <div className="grid md:grid-cols-2 gap-10">
                    <div className="space-y-4">
                      <label htmlFor="name" className="block text-xs font-bold text-zinc-500 tracking-wider uppercase">
                        Your Name
                      </label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="ENTER YOUR NAME *"
                        className="bg-transparent border-0 border-b border-zinc-800 rounded-none px-0 py-4 h-auto text-lg md:text-xl placeholder:text-zinc-600 focus-visible:ring-0 focus-visible:border-[#FF5F15] transition-colors shadow-none"
                      />
                    </div>
                    <div className="space-y-4">
                      <label htmlFor="email" className="block text-xs font-bold text-zinc-500 tracking-wider uppercase">
                        Your Email
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="ENTER YOUR EMAIL *"
                        className="bg-transparent border-0 border-b border-zinc-800 rounded-none px-0 py-4 h-auto text-lg md:text-xl placeholder:text-zinc-600 focus-visible:ring-0 focus-visible:border-[#FF5F15] transition-colors shadow-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label htmlFor="message" className="block text-xs font-bold text-zinc-500 tracking-wider uppercase">
                      Message
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      placeholder="TELL US ABOUT YOUR PROJECT"
                      className="bg-transparent border-0 border-b border-zinc-800 rounded-none px-0 py-4 min-h-[100px] resize-y text-lg md:text-xl placeholder:text-zinc-600 focus-visible:ring-0 focus-visible:border-[#FF5F15] transition-colors shadow-none"
                    />
                  </div>

                  <div className="space-y-8">
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleFileChange}
                      className="hidden"
                    />

                    <div className="flex items-center gap-4">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={handleAttachClick}
                        className="bg-[#111] border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-800 hover:border-zinc-700 h-12 rounded-lg px-6 uppercase text-xs font-bold tracking-widest"
                      >
                        <Paperclip className="w-4 h-4 mr-2" />
                        {attachment ? "Change File" : "Attach File"}
                      </Button>

                      {attachment && (
                        <div className="flex items-center gap-2 text-sm text-zinc-300 bg-zinc-900/50 px-3 py-2 rounded-lg border border-zinc-800">
                          <span className="truncate max-w-[200px]">{attachment.name}</span>
                          <button
                            type="button"
                            onClick={handleRemoveAttachment}
                            className="text-zinc-500 hover:text-white transition-colors"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="space-y-4">
                      <label className="block text-xs font-bold text-zinc-500 tracking-wider uppercase">
                        Your Budget For This Project?
                      </label>
                      <div className="flex flex-wrap gap-3">
                        {budgetOptions.map((option) => (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setSelectedBudget(option)}
                            className={`px-6 py-3 rounded-lg border text-sm font-bold transition-all duration-300 ${selectedBudget === option
                              ? "bg-white text-black border-white"
                              : "bg-[#0A0A0A] text-zinc-500 border-zinc-800 hover:border-zinc-600 hover:text-zinc-300"
                              }`}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <p className="text-zinc-500 text-xs mb-6 max-w-lg leading-relaxed">
                      BY CLICKING THIS BUTTON YOU ACCEPT <a href="#" className="underline hover:text-white">TERMS OF SERVICE</a> AND <a href="#" className="underline hover:text-white">PRIVACY POLICY</a>
                    </p>
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="bg-[#FF5F15] hover:bg-[#ff7a3d] text-white rounded-lg px-10 py-8 text-sm font-bold tracking-widest uppercase transition-all shadow-none w-full md:w-auto"
                    >
                      {isSubmitting ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : (
                        <>
                          Submit
                          <ArrowRight className="ml-3 w-5 h-5" />
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              </motion.div>
            </div>

            {/* Right Column: Calendly Section */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-12 lg:mt-0"
            >
              <h2 className="text-5xl md:text-6xl font-bold mb-8">
                Or schedule a call directly
              </h2>
              <div className="w-full h-[700px] rounded-lg overflow-hidden border border-zinc-800 bg-[#050505] flex items-center justify-center">
                <React.Suspense fallback={<div className="text-zinc-500 flex items-center gap-2"><Loader2 className="animate-spin w-5 h-5" /> Loading Calendar...</div>}>
                  <CalendlyWidget
                    url="https://calendly.com/iamvrshraj"
                    pageSettings={{
                      backgroundColor: '050505',
                      hideEventTypeDetails: false,
                      hideLandingPageDetails: false,
                      primaryColor: 'FF5F15',
                      textColor: 'ffffff'
                    }}
                    styles={{
                      height: '100%',
                      width: '100%'
                    }}
                  />
                </React.Suspense>
              </div>
            </motion.div>
          </div>

          {/* Background decorative elements */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        </section>

        <div className="relative z-10 bg-white">
          <ExpertiseSection />
          <ClientReviewsSection />
        </div>

      </main>

      <Footer />
    </div>
  );
};

export default Contact;