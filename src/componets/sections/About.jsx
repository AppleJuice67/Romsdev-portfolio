
import { RevealOnScroll} from "../RevealOnScroll";
import SpotlightCard from "../SpotLightCard";

export const About = () => {

    const frontendSkils = [
        "React",
        "VueJs",
        "BootStrap",
        "TailwindCSS",
        "TypeScript",
        "CSS",
        "Vuetify"

    ];

    const backendSkills = [
        "Nodejs",
        "JavaScript",
        "PHP",
        "mySQL",
        "C#"
    ];

    return (
        
        <section id="about" className="min-h-screen flex items-center justify-center py-20">
            <RevealOnScroll>

                <SpotlightCard className="custom-spotlight-card" spotlightColor="rgba(0, 229, 255, 0.2)">

                <div className="max-w-3xl mx-auto px-4">
                    <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
                        About Me
                        </h2>

                        <div className="glass rounded-xl p-8 border-white/10 border hover:-translate-y-1 translation-all">
                            <p className="text-gray-300 margin-b-6">
                                I specialize in web and software development, I’m passionate about creating user-friendly, efficient, and innovative applications. As I step into the tech industry, I’m driven to continuously learn, improve, and turn ideas into reality.
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="rounded-xl p-6 hover:-translate-y-1 translation-all">
                                    <h3 className="text-xl font-bold mb-4"> FrontEnd</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {frontendSkils.map((tech, key) => (
                                            <span
                                                key={key}
                                                className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                        <div className="rounded-xl p-6 hover:-translate-y-1 translation-all">
                                    <h3 className="text-xl font-bold mb-4">BackEnd</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {backendSkills.map((tech, key) => (
                                            <span
                                                key={key}
                                                className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                            </div>
                        </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                        <div className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all">
                                    <h3 className="text-xl font-bold mb-4"> 🎓 Education</h3>
                                    <ul className="list-disc list-inside texr-gray-300 space-y-2">
                                        <li>
                                            <strong>Bachelor's In Engineering Technology Major In Computer Engineering Technology</strong> - Technological University of the Philippines (2021 - 2025)
                                        </li>
                                        <li>
                                            Relevant Coursework: Web Development, Data Sturctures, Micro Controllers...
                                        </li>
                                    </ul>
                        </div>

                        <div className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all">
                                    <h3 className="text-xl font-bold mb-4"> 💼 Work Experience</h3>
                                <div className="space-y-4 text-gray-300">
                                        <div>
                                            <h4 className="font-semibold"> INTERN – IT Helpdesk Assistant at XRC Mall Developer (2024 - 2025) </h4>
                                            <p>
                                                Troubleshooting desktops, laptops, and printers; installation and setup of    CCTV systems, biometric devices, and brand-new PCs.
                                            </p>
                                        </div>
                                </div>
                        </div>
                    </div>

                </div>

                    </SpotlightCard>

            </RevealOnScroll>

        </section>
    );
}