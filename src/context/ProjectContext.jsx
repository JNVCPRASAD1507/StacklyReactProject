import { createContext, useState } from "react";

export const ProjectContext = createContext();

const ProjectProvider = ({ children }) => {
  const [projects, setProjects] = useState([
    {
      id: 1,
      title: "E-Commerce Website",
      description: "Modern shopping platform using React and API integration",
    },
    {
      id: 2,
      title: "Portfolio Website",
      description: "Responsive portfolio with modern UI/UX",
    },
  ]);

  const addProject = (project) => {
    setProjects([...projects, { id: Date.now(), ...project }]);
  };

  const deleteProject = (id) => {
    setProjects(projects.filter((project) => project.id !== id));
  };

  return (
    <ProjectContext.Provider
      value={{ projects, setProjects, addProject, deleteProject }}
    >
      {children}
    </ProjectContext.Provider>
  );
};

export default ProjectProvider;