import { Button } from "@/components/ui/button";
import { Github, ExternalLink } from "lucide-react";
import MedAiImg from "@/assets/Med ai.jpg";
import FarmAiImg from "@/assets/Farm ai.jpg";
import OptiAiImg from "@/assets/opti code.jpg";

const projects = [
 {
  "title": "Farm Ai",
  "description": "Agriculture Portal is a machine learning-based project designed to provide predictions and recommendations for farmers. The system uses different algorithms to predict crops, recommend fertilizers, and provide rainfall and yield predictions to help farmers make informed decisions about their crops.",
  "techStack": ["HTML", "CSS", "JavaScript", "python", "Javascript", "MySQL", "Java"],
  "image": FarmAiImg,
  "githubUrl": "https://github.com/Gunasriii/Farm_Ai",
  "demoUrl": "https://github.com/Gunasriii/Farm_Ai"
},
{
  title: "Med-Ai",
  description: "MedAI-Assist is an innovative web-based platform that leverages artificial intelligence (AI) to provide medical assistance and information. Our AI-powered chatbot is designed to assist users with medical queries, offer health-related advice, and facilitate efficient interactions with healthcare services.",
  techStack: ["Python", "TensorFlow", "Keras", "NumPy", "Pandas", "OpenCV", "scikit-learn", "Matplotlib", "Seaborn"],
  image: MedAiImg,
  githubUrl: "https://github.com/Gunasriii/MedAI-Assist",
  demoUrl: "https://github.com/Gunasriii/MedAI-Assist"
},
{
  title: "Opti-Code",
  description: "OptiCode is an intelligent code review platform that helps developers write cleaner, optimized, and error-free code by providing instant feedback, error detection, and optimization suggestions using AI.",
  techStack: ["Python", "TensorFlow", "Keras", "NumPy", "Pandas", "OpenCV", "scikit-learn", "Matplotlib", "Seaborn"],
  image: OptiAiImg,
  githubUrl: "https://github.com/Gunasriii/opticode",
  demoUrl: "https://github.com/Gunasriii/opticode"
}

];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold neon-text mb-6">
            Featured Projects
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Showcasing my experience in full-stack development and modern web technologies
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div 
              key={project.title}
              className="glass-card group hover:scale-105 transition-all duration-500 overflow-hidden"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Project Image */}
              <div className="relative overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-display font-bold mb-3 text-primary group-hover:text-primary-glow transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {project.description}
                </p>
                
                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.techStack.map((tech) => (
                    <span 
                      key={tech}
                      className="text-xs px-3 py-1 bg-muted/30 text-foreground rounded-full border border-border/50 hover:border-primary/50 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                {/* Action Buttons */}
                <div className="flex gap-3">
                  <Button 
                    size="sm" 
                    variant="outline"
                    className="flex-1 glass-button border-primary/30 hover:border-primary/60"
                    onClick={() => window.open(project.githubUrl, '_blank')}
                  >
                    <Github className="h-4 w-4 mr-2" />
                    Code
                  </Button>
                  
                  <Button 
                    size="sm"
                    className="flex-1 glass-button"
                    onClick={() => window.open(project.demoUrl, '_blank')}
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Demo
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;