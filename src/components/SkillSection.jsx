import { useState } from "react";

const skills = [
    //Frontend Skills
    { name: "HTML/CSS", level: 90, category: "frontend" },
    { name: "JavaScript", level: 85, category: "frontend" },
    { name: "React", level: 85, category: "frontend" },
    { name: "TypeScript", level: 85, category: "frontend" },
    { name: "Tailwind CSS", level: 95, category: "frontend" },

    //Backend Skills
    { name: "Node.js", level: 85, category: "backend" },
    { name: "Express", level: 85, category: "backend" },
    { name: "MongoDB", level: 85, category: "backend" },
    { name: "PostgreSQL", level: 85, category: "backend" },

    //Tools
    { name: "Git/Github", level: 95, category: "tools" },
    { name: "Vs Code", level: 90, category: "tools" },
    { name: "Figma", level: 85, category: "tools" },

];

const categories = [
    { id: "all", name: "All Skills" },
    { id: "frontend", name: "Frontend" },
    { id: "backend", name: "Backend" },
    { id: "tools", name: "Tools" },
];

export const SkillSection = () => {
    const [activeCategory, setActiveCategory] = useState("all");
    const filteredSkills = activeCategory === "all" ? skills : skills.filter(skill => skill.category === activeCategory);
    return (
        <section id="skill" className="py-24 relative bg-secondary/30">
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
                    My <span className="text-primary">Skills</span>
                </h2>

            <div className="flex flex-wrap justify-center gap-4 mb-12">
                {categories.map((category) => (
                    <button
                        key={category.id}
                        onClick={() => setActiveCategory(category.id)}
                        className={`px-4 py-2 rounded-full transition-colors ${
                            activeCategory === category.id
                                ? "bg-primary text-white"
                                : "bg-secondary/50 text-foreground hover:bg-secondary"
                        }`}
                    >
                        {category.name}
                    </button>
                ))}
                
            </div>

                <div className="grid grid-col-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredSkills.map((skill, key) => (
                        <div key={key}
                            className="bg-card p-6 rounded-lg shadow-xs card-hover" >

                            <div className="text-left mb-4">
                                <h3 className="text-lg font-semibold">{skill.name}</h3>
                            </div>
                            <div className="w-full bg-secondary/50 h-2 rounded-full overflow-hidden">
                                <div className="bg-primary h-2 rounded-full origin-left animate-[grow_1.5s_ease-out]"
                                    style={{ width: skill.level + "%" }}
                                />
                            </div>
                            <div className="text-right mt-1">
                                <span className="text-sm text-muted-foreground">
                                    {skill.level}%
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};