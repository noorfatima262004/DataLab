"use client"
import React from 'react'

  const technologies = [
    { name: "Python", category: "Language" },
    { name: "TensorFlow", category: "ML Framework" },
    { name: "PyTorch", category: "Deep Learning" },
    { name: "OpenAI GPT", category: "LLM" },
    { name: "Hugging Face", category: "NLP" },
    { name: "LangChain", category: "AI Framework" },
    { name: "React", category: "Frontend" },
    { name: "Node.js", category: "Backend" },
    { name: "FastAPI", category: "API" },
    { name: "Docker", category: "DevOps" },
    { name: "Kubernetes", category: "Orchestration" },
    { name: "AWS SageMaker", category: "ML Platform" },
    { name: "Azure AI", category: "Cloud AI" },
    { name: "Google Cloud AI", category: "AI Services" },
    { name: "MLflow", category: "MLOps" },
    { name: "Apache Spark", category: "Big Data" },
    { name: "Elasticsearch", category: "Search" },
    { name: "Redis", category: "Cache" },
    { name: "PostgreSQL", category: "Database" },
    { name: "MongoDB", category: "NoSQL" },
  ] 
const TechStack = () => {
  return (

      <section className="py-24 px-6 sm:px-8 bg-gradient-to-br from-slate-200 via-slate-200 to-slate-200 lg:px-12 xl:px-16 neural-gradient overflow-hidden">
        <div className="container mx-auto max-w-7xl text-center">
          <div className="space-y-6 mb-16">
            <h2 className="text-4xl font-bold text-foreground">Yes. We cover your tech stack.</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Our AI experts have expertise in almost every programming language, framework, and cutting-edge AI
              technology.
            </p>
          </div>
          <div className="relative">
            <div className="flex items-center justify-center">
              <div className="flex animate-scroll-horizontal space-x-12 items-center">
                {/* First set of technologies */}
                {technologies.map((tech, index) => (
                  <div
                    key={`first-${index}`}
                    className="flex-shrink-0 text-center transform transition-all duration-300 hover:scale-110 hover:text-primary group"
                  >
                    <div className="text-base font-semibold text-muted-foreground hover:text-primary transition-colors duration-300 cursor-pointer whitespace-nowrap px-4 py-2 rounded-lg hover:bg-primary/5 hover:ai-glow-subtle group-hover:ai-text-glow">
                      {tech.name}
                    </div>
                    <div className="text-xs text-muted-foreground/60 mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {tech.category}
                    </div>
                  </div>
                ))}
                {/* Duplicate set for seamless loop */}
                {technologies.map((tech, index) => (
                  <div
                    key={`second-${index}`}
                    className="flex-shrink-0 text-center transform transition-all duration-300 hover:scale-110 hover:text-primary group"
                  >
                    <div className="text-base font-semibold text-muted-foreground hover:text-primary transition-colors duration-300 cursor-pointer whitespace-nowrap px-4 py-2 rounded-lg hover:bg-primary/5 hover:ai-glow-subtle group-hover:ai-text-glow">
                      {tech.name}
                    </div>
                    <div className="text-xs text-muted-foreground/60 mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {tech.category}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <style jsx>{`
          @keyframes animate-scroll-horizontal {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-50%);
            }
          }
          
          .animate-scroll-horizontal {
            animation: animate-scroll-horizontal 25s linear infinite;
          }
        `}</style>
      </section>

  )
}

export default TechStack
