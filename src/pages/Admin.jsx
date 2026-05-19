import React from 'react'

import { useContext, useState } from "react";

const Admin = () => {
  const { projects, addProject, deleteProject } = useContext(ProjectContext);

  const [project, setProject] = useState({
    title: "",
    description: "",
  });

  const handleChange = (e) => {
    setProject({
      ...project,
      [e.target.name]: e.target.value,
    });
  };
  const handleSubmit = (e) => {
    e.preventDefault();

    addProject(project);

    setProject({
      title: "",
      description: "",
    });
  };

  return (
    <section className="section">
      <h1 className="title">Admin Dashboard</h1>

      <form className="contact-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Project Title"
          value={project.title}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Project Description"
          rows="5"
          value={project.description}
          onChange={handleChange}
          required
        />

        <button type="submit">Add Project</button>
      </form>

      <div className="grid">
        {projects.map((project) => (
          <div key={project.id} className="card">
            <h3>{project.title}</h3>
            <p>{project.description}</p>

            <button
              className="delete-btn"
              onClick={() => deleteProject(project.id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Admin;
