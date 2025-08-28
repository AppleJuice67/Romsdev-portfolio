import { RevealOnScroll } from "../RevealOnScroll";
import SpotlightCard from "../SpotLightCard";

export const Projects = () => {

    return (
        <section id="projects" className="min-h-screen flex items-center justify-center py-20">
      <RevealOnScroll>
            <div className="max-w-5xl mx-auto px-4">
                <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">

                    Featured Projects
                    
                </h2>

            <SpotlightCard className="custom-spotlight-card" spotlightColor="rgba(0, 229, 255, 0.2)">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    <div className="p-6 rounded-xl border border-white/20 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all">
                        <h3 className="text-xl font-bold mb-2">TUP Clienic Management System</h3>
                        <p className="text-gray-400 mb-4">
                            The TUP Clinic Management System is a web-based application that manages patient registration, assigns unique IDs, stores patient details, and facilitates the management of doctors and patients.
                        </p>
                        <div className="flex flex-wrap gap-2 mb-4">
                            {["PHP", "CSS", "mySQL"].map((tech, key) => (
                                <span
                                            key={key}
                                            className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition"
                                        >
                                            {tech}
                                </span>
                            ))}
                        </div>

                        <div className="flex justify-between items-center">
                            <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors my-4">

                                View Projects ➡️
                            </a>
                        </div>
                    </div>

                     <div className="p-6 rounded-xl border border-white/20 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all">
                        <h3 className="text-xl font-bold mb-2">
                            STOP.LOOK’nLISTEN 
                        </h3>
                        <p className="text-gray-400 mb-4">
                            A SENSOR-DRIVEN TEXT-AUDIO NOTIFIER SYSTEM FOR BUS STOPS.
                            This web-based application processes input from an RFID scanner. It records the detected data, links it to the corresponding vehicle account owner, and displays the information on the web application. The system also provides both text and audio notifications. In addition, it includes a login feature that allows users to access and review the recorded data.
                        </p>
                        <div className="flex flex-wrap gap-2 mb-4">
                            {["Vuetify","VueJs", "CSS", "JavaScript","PHP","C#"].map((tech, key) => (
                                <span
                                            key={key}
                                            className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition"
                                        >
                                            {tech}
                                </span>
                            ))}
                        </div>

                        <div className="flex justify-between items-center">
                            <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors my-4">

                                View Projects ➡️
                            </a>
                        </div>
                    </div>

                    

                </div>
                        </SpotlightCard>
            </div>
        </RevealOnScroll>
        </section>
    );


}