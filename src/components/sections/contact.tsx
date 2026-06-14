"use client";

import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  projectType: z.string().min(2, { message: "Please specify the project type." }),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

export function Contact() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      projectType: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    alert("Message sent successfully!");
    reset();
  }

  return (
    <section id="contact" className="py-24 md:py-32 relative bg-background">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row gap-16">
          <motion.div 
            className="w-full lg:w-1/2"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-6xl font-heading font-bold mb-6">
              Let's Build Something <span className="text-gradient-gold block mt-2">Amazing Together</span>
            </h2>
            <p className="text-neutral-400 text-lg font-light max-w-md mb-12">
              Ready to elevate your digital presence? Reach out and let's discuss how we can bring your vision to life.
            </p>

            <div className="space-y-6 text-neutral-300">
              <div className="flex flex-col gap-1">
                <span className="text-neutral-500 uppercase tracking-widest text-xs font-bold">Email</span>
                <a href="mailto:anishajju08@gmail.com" className="hover:text-[#d4af37] transition-colors hover-target text-lg">anishajju08@gmail.com</a>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-neutral-500 uppercase tracking-widest text-xs font-bold">Location</span>
                <p className="text-lg">Coimbatore</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="w-full lg:w-1/2"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="glass-card p-8 md:p-10">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium leading-none text-neutral-300">Name</label>
                    <Input placeholder="John Doe" {...register("name")} className="bg-white/5 border-white/10 focus:border-[#d4af37] text-white" />
                    {errors.name && <p className="text-sm font-medium text-destructive">{errors.name.message}</p>}
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium leading-none text-neutral-300">Email</label>
                    <Input placeholder="john@example.com" {...register("email")} className="bg-white/5 border-white/10 focus:border-[#d4af37] text-white" />
                    {errors.email && <p className="text-sm font-medium text-destructive">{errors.email.message}</p>}
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium leading-none text-neutral-300">Project Type</label>
                  <Input placeholder="Website Redesign, Branding, etc." {...register("projectType")} className="bg-white/5 border-white/10 focus:border-[#d4af37] text-white" />
                  {errors.projectType && <p className="text-sm font-medium text-destructive">{errors.projectType.message}</p>}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium leading-none text-neutral-300">Message</label>
                  <Textarea 
                    placeholder="Tell me about your project..." 
                    className="min-h-[120px] bg-white/5 border-white/10 focus:border-[#d4af37] text-white resize-none"
                    {...register("message")} 
                  />
                  {errors.message && <p className="text-sm font-medium text-destructive">{errors.message.message}</p>}
                </div>
                
                <button type="submit" className="w-full flex items-center justify-center bg-white text-black hover:bg-neutral-200 py-4 text-base font-medium rounded-xl hover-target transition-colors">
                  Start A Project
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

