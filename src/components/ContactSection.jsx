import { Linkedin, Mail, Phone, Instagram, Facebook } from "lucide-react";
import { Send } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

export const ContactSection = () => {

    const { toast } = useToast();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setTimeout(( ) =>{
            toast({
                title: "Message Sent",
                description: "Your message has been sent successfully.",
            });
             setIsSubmitting(false);
        }, 
        1500);

    };


    return (
        <section id="contact"
            className="py-24 px-4 relative bg-secondary/30">

            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
                    Get In <span className="text-primary">Touch</span>
                </h2>

                <p className="text-centertext-muted-foreground mb-12 mx-auto max-w-2xl">
                    Have a project in mind or want to collaborate?
                    <br />
                    Let's connect and bring your ideas to life!
                </p>


                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="space-y-8">
                        <h3 className="text-2xl font-semibold mb-6"> Contact Information</h3>

                        <div className="space-y-6 justify-center">
                            <div className="flex items-start space-x-4">
                                <div className="p-3 bg-primary/10 rounded-full">
                                    <Mail className="w-6 h-6 text-primary" />
                                </div>
                                <div>
                                    <h4 className="font-medium">Email</h4>
                                    <a
                                        href="https://mail.google.com/mail/?view=cm&fs=1&to=smruti300704@gmail.com"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-muted-foreground hover:text-primary transition-colors">
                                        smruti300704@gmail.com
                                    </a>
                                </div>
                            </div>
                        </div>
                        <div className="space-y-6 justify-center">
                            <div className="flex items-start space-x-12">
                                <div className="p-3 bg-primary/10 rounded-full">
                                    <Phone className="w-6 h-6 text-primary" />
                                </div>
                                <div>
                                    <h4 className="font-medium">Phone</h4>
                                    <a
                                        href="tel:+917874533235"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-muted-foreground hover:text-primary transition-colors">
                                        +91 7874533235
                                    </a>
                                </div>
                            </div>
                        </div>
                
                        <div className="pt-8 md:justify-start ">
                            <h4 className="font-semibold mb-4 md:text-left text-xl ">Contact With Me</h4>
                            <div className="flex space-x-4 md:justify-start justify-center">
                                <a href="#" target="_blank">
                                    <Linkedin />
                                </a>
                                 <a href="#" target="_blank">
                                    <Instagram />
                                </a>
                                 <a href="#" target="_blank">
                                    <Facebook />
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="bg-card p-8 rounded-lg shadow-xs" onSubmit={handleSubmit}>
                        <h3 className="text-2xl font-semibold mb-6">Send a Message</h3>

                        <form className="space-y-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium mb-2">Your Name</label>
                                <input type="text" id="name" name="name" required className="rounded-md w-full px-4 py-3 border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary "
                                placeholder="Enter your name"/>
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium mb-2">Your Email</label>
                                <input type="text" id="email" name="email" required className="rounded-md w-full px-4 py-3 border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary "
                                placeholder="jhon@gmail.com"/>
                            </div>
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium mb-2">Your Message </label>
                                <textarea id="text" name="text" required className="rounded-md w-full px-4 py-3 border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary resize-none "
                                placeholder="Enter your message"/>
                            </div>

                            <button type="submit" 
                            disabled={isSubmitting}
                            className={cn( 
                                "cosmic-button w-full flex items-center justify-center gap-2"
                                )}>

                                    {isSubmitting ? "Sending..." : "Send Message"}
                                    <Send size={16}/>
    </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};