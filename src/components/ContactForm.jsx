import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Loader2, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const CONTACT_API_URL =
  "https://rental-manager-1-7jmg.onrender.com/api/public/afrinextech/contact";

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    const formElement = e.currentTarget;
    const formData = new FormData(formElement);

    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const subject = String(formData.get("subject") || "").trim();
    const message = String(formData.get("message") || "").trim();

    try {
      const res = await fetch(CONTACT_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
        }),
      });

      const data = await res.json().catch(() => null);

      if (!res.ok) {
        throw new Error(
          data?.message || data?.error || `Request failed with status ${res.status}`
        );
      }

      setIsSuccess(true);
      toast({
        title: "Message sent!",
        description:
          data?.message ||
          "Thank you for contacting AfriNex Tech. Our team will get back to you shortly.",
      });

      setTimeout(() => {
        setIsSuccess(false);
        formElement.reset();
      }, 3000);
    } catch (error) {
      console.error("Failed to submit contact form:", error);
      toast({
        title: "Failed to send message",
        description:
          error?.message ||
          "Please try again or contact us directly via email or WhatsApp.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputVariants = {
    focus: { scale: 1.01, transition: { duration: 0.2 } },
    blur: { scale: 1, transition: { duration: 0.2 } },
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      onSubmit={handleSubmit}
      className="organic-block p-8 space-y-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div
          className="space-y-2"
          whileFocus="focus"
          initial="blur"
        >
          <label htmlFor="name" className="text-sm font-medium text-white">
            Name
          </label>
          <motion.div variants={inputVariants}>
            <Input
              id="name"
              name="name"
              placeholder="John Doe"
              required
              className="bg-[#121212]/80 border-white/15 text-white placeholder:text-white/40 transition-all duration-200 focus:ring-2 focus:ring-[#6d7cff]/30"
            />
          </motion.div>
        </motion.div>
        <motion.div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium text-white">
            Email
          </label>
          <motion.div variants={inputVariants}>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="john@example.com"
              required
              className="bg-[#121212]/80 border-white/15 text-white placeholder:text-white/40 transition-all duration-200 focus:ring-2 focus:ring-[#6d7cff]/30"
            />
          </motion.div>
        </motion.div>
      </div>

      <motion.div className="space-y-2">
        <label htmlFor="subject" className="text-sm font-medium text-white">
          Subject
        </label>
        <motion.div variants={inputVariants}>
          <Input
            id="subject"
            name="subject"
            placeholder="Project Inquiry"
            required
            className="bg-[#121212]/80 border-white/15 text-white placeholder:text-white/40 transition-all duration-200 focus:ring-2 focus:ring-[#6d7cff]/30"
          />
        </motion.div>
      </motion.div>

      <motion.div className="space-y-2">
        <label htmlFor="message" className="text-sm font-medium text-white">
          Message
        </label>
        <motion.div variants={inputVariants}>
          <Textarea
            id="message"
            name="message"
            placeholder="Tell us about your project..."
            required
            rows={5}
            className="bg-[#121212]/80 border-white/15 text-white placeholder:text-white/40 resize-none transition-all duration-200 focus:ring-2 focus:ring-[#6d7cff]/30"
          />
        </motion.div>
      </motion.div>

      <motion.div
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
      >
        <Button
          type="submit"
          size="lg"
          className="w-full rounded-full bg-[#3444da] hover:bg-[#6d7cff] text-white font-display font-medium"
          disabled={isSubmitting || isSuccess}
        >
          {isSuccess ? (
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center gap-2"
            >
              <CheckCircle className="h-4 w-4" />
              Message Sent!
            </motion.span>
          ) : isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              Sending...
            </>
          ) : (
            <>
              <Send className="h-4 w-4 mr-2" />
              Send Message
            </>
          )}
        </Button>
      </motion.div>
    </motion.form>
  );
}
