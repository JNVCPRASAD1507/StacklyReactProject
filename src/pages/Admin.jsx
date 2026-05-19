// import React from 'react'

// import { useContext, useState } from "react";

// const Admin = () => {
//   const { projects, addProject, deleteProject } = useContext(ProjectContext);

//   const [project, setProject] = useState({
//     title: "",
//     description: "",
//   });

//   const handleChange = (e) => {
//     setProject({
//       ...project,
//       [e.target.name]: e.target.value,
//     });
//   };
//   const handleSubmit = (e) => {
//     e.preventDefault();

//     addProject(project);

//     setProject({
//       title: "",
//       description: "",
//     });
//   };

//   return (
//     <section className="section">
//       <h1 className="title">Admin Dashboard</h1>

//       <form className="contact-form" onSubmit={handleSubmit}>
//         <input
//           type="text"
//           name="title"
//           placeholder="Project Title"
//           value={project.title}
//           onChange={handleChange}
//           required
//         />

//         <textarea
//           name="description"
//           placeholder="Project Description"
//           rows="5"
//           value={project.description}
//           onChange={handleChange}
//           required
//         />

//         <button type="submit">Add Project</button>
//       </form>

//       <div className="grid">
//         {projects.map((project) => (
//           <div key={project.id} className="card">
//             <h3>{project.title}</h3>
//             <p>{project.description}</p>

//             <button
//               className="delete-btn"
//               onClick={() => deleteProject(project.id)}
//             >
//               Delete
//             </button>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default Admin;

import React, { useContext, useState } from "react";
import {
  Container,
  Typography,
  Box,
  TextField,
  Button,
  Grid,
  Card,
  CardContent,
  IconButton,
} from "@mui/material";

import DeleteIcon from "@mui/icons-material/Delete";

// Make sure ProjectContext is imported correctly
import { ProjectContext } from "../context/ProjectContext";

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
    <Container maxWidth="md" sx={{ py: 5 }}>
      
      {/* TITLE */}
      <Typography
        variant="h4"
        fontWeight="bold"
        textAlign="center"
        gutterBottom
      >
        Admin Dashboard
      </Typography>

      {/* FORM */}
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 2,
          p: 3,
          borderRadius: 3,
          background: "rgba(0,0,0,0.03)",
          mb: 5,
        }}
      >
        <TextField
          label="Project Title"
          name="title"
          value={project.title}
          onChange={handleChange}
          fullWidth
          required
        />

        <TextField
          label="Project Description"
          name="description"
          value={project.description}
          onChange={handleChange}
          multiline
          rows={4}
          fullWidth
          required
        />

        <Button variant="contained" type="submit" size="large">
          Add Project
        </Button>
      </Box>

      {/* PROJECT GRID */}
      <Grid container spacing={2}>
        {projects.map((project) => (
          <Grid item xs={12} sm={6} md={4} key={project.id}>
            <Card
              sx={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  {project.title}
                </Typography>

                <Typography variant="body2" color="text.secondary">
                  {project.description}
                </Typography>
              </CardContent>

              <Box sx={{ display: "flex", justifyContent: "flex-end", p: 1 }}>
                <IconButton
                  color="error"
                  onClick={() => deleteProject(project.id)}
                >
                  <DeleteIcon />
                </IconButton>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default Admin;