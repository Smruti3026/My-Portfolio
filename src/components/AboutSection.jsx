import { Briefcase, Code, User } from "lucide-react";


export const AboutSection = () => {
    return (
        <section id="about" className="py-24 px-4 relative">
            {" "}
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                    About <span className="text-primary">Me</span>
                </h2>


                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <h3 className="text-2xl font-semibold">Passionate Web Developer &  Tech creator</h3>

                        <p className="text-muted-foreground">
                            I'm a passionate web developer with a love for creating beautiful, functional, and user-centered digital experiences.gbdujh hiuqdhoiqhjd juwqhdihn jwhqdiohn jwqdhi
                        </p>

                        <p className="text-muted-foreground">
                            With a strong foundation in both frontend and backend technologies, I specialize in building scalable, maintainable, and efficient web applications.jkndkn jnidwjwqjd jodqijowj kiwjhdi iwn dnkwi ikwjdiwj ikjdojn wjdoj.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
                            <a href="#contact" className="cosmic-button">
                                Get In Touch
                            </a>

                            <a href="" className="border border-primary text-primary-foreground px-6 py-2 rounded-full font-semibold hover:bg-primary/10 transition-colors duration-300">
                                Download CV
                            </a>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6">
                        <div className="gradient-border p-6 card-hover">
                            <div className="flex items-start gap-4">
                                <div className="p3 rounded-full bg-primary/10">
                                    <Code className="h6 w-6 text-primary" />
                                </div>
                                <div className="text-left">
                                    <h4 className="font-semibold text-lg">Frontend Development</h4>
                                    <p className=" text-muted-foreground">Building responsive and interactive user interfaces</p>
                                </div>
                            </div>
                        </div>
                        <div className="gradient-border p-6 card-hover">
                            <div className="flex items-start gap-4">
                                <div className="p3 rounded-full bg-primary/10">
                                    <User className="h6 w-6 text-primary" />
                                </div>
                                <div className="text-left">
                                    <h4 className="font-semibold text-lg">Canvas</h4>
                                    <p className=" text-muted-foreground">Designs creative visuals for social media, presentations, and branding needs.</p>
                                </div>
                            </div>
                        </div>
                        <div className="gradient-border p-6 card-hover">
                            <div className="flex items-start gap-4">
                                <div className="p3 rounded-full bg-primary/10">
                                    <Briefcase className="h6 w-6 text-primary" />
                                </div>
                                <div className="text-left">
                                    <h4 className="font-semibold text-lg">Project Management</h4>
                                    <p className=" text-muted-foreground">Plans, organizes, and tracks tasks to ensure smooth and timely project delivery.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};