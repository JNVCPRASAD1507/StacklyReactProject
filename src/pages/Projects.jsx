
// import React, { useContext, useState } from "react";

// import {
//   Box,
//   Typography,
//  Grid,
//   Card,
//   CardContent,
//   Container,
//   TextField,
//  Button,
//   IconButton,
//   Fab,
//   Modal,
//   Paper,
//   Chip,
// } from "@mui/material";

// import DeleteIcon from "@mui/icons-material/Delete";
// import AddIcon from "@mui/icons-material/Add";
// import UploadFileIcon from "@mui/icons-material/UploadFile";
// import CheckCircleIcon from "@mui/icons-material/CheckCircle";

// import { ProjectContext } from "../context/ProjectContext";

// const Projects = () => {
//   const { projects, setProjects } =
//     useContext(ProjectContext);

//   /* ================= ADD PROJECT MODAL ================= */

//   const [open, setOpen] = useState(false);

//   /* ================= READ MORE MODAL ================= */

//   const [readOpen, setReadOpen] =
//     useState(false);

//   const [selectedProject, setSelectedProject] =
//     useState(null);

//   /* ================= FORM DATA ================= */

//   const [formData, setFormData] = useState({
//     title: "",
//     description: "",
//     file: null,
//   });

//   /* ================= HANDLE INPUT ================= */

//   const handleChange = (e) => {
//     const { name, value, files } = e.target;

//     if (name === "file") {
//       setFormData({
//         ...formData,
//         file: files[0],
//       });
//     } else {
//       setFormData({
//         ...formData,
//         [name]: value,
//       });
//     }
//   };

//   /* ================= ADD PROJECT ================= */

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const newProject = {
//       id: Date.now(),

//       title: formData.title,

//       description: formData.description,

//       fileName:
//         formData.file?.name || "No File",

//       completed: true,
//     };

//     setProjects((prev) => [
//       ...prev,
//       newProject,
//     ]);

//     setFormData({
//       title: "",
//       description: "",
//       file: null,
//     });

//     setOpen(false);
//   };

//   /* ================= DELETE PROJECT ================= */

//   const handleDelete = (id) => {
//     setProjects(
//       projects.filter(
//         (project) => project.id !== id
//       )
//     );
//   };

//   /* ================= READ MORE ================= */

//   const handleReadMore = (project) => {
//     setSelectedProject(project);

//     setReadOpen(true);
//   };

//   const handleCloseReadMore = () => {
//     setReadOpen(false);

//     setSelectedProject(null);
//   };

//   return (
//     <Container
//       maxWidth="xl"
//       sx={{
//         py: 8,
//         minHeight: "100vh",
//       }}
//     >
//       {/* ================= HEADER ================= */}

//       <Box
//         sx={{
//           display: "flex",

//           justifyContent: "space-between",

//           alignItems: "center",

//           mb: 6,

//           flexWrap: "wrap",

//           gap: 2,
//         }}
//       >
//         <Typography
//           variant="h3"
//           sx={{
//             fontWeight: "bold",

//             background:
//               "linear-gradient(to right,#2563eb,#7c3aed)",

//             WebkitBackgroundClip: "text",

//             WebkitTextFillColor:
//               "transparent",
//           }}
//         >
//           Completed Projects
//         </Typography>

//         {/* ADD BUTTON */}

//         <Button
//           variant="contained"
//           startIcon={<AddIcon />}
//           onClick={() => setOpen(true)}
//           sx={{
//             borderRadius: "14px",

//             px: 3,

//             py: 1.3,

//             fontWeight: "bold",
//           }}
//         >
//           Add Project
//         </Button>
//       </Box>

//       {/* ================= PROJECT GRID ================= */}

//       <Grid container spacing={4}>
//         {projects.map((project) => (
//           <Grid
//             xs={12}
//             sm={6}
//             md={4}
//             key={project.id}
//           >
//             <Card
//               sx={{
//                 width: "400px",
//                 height: "300px",

//                 // height:"100%",
//                 display: "flex",

//                 flexDirection: "column",

//                 justifyContent:
//                   "space-between",

//                 borderRadius: "30px",

//                 position: "relative",

//                 overflow: "hidden",

//                 background:
//                   "rgba(255,255,255,0.08)",

//                 backdropFilter: "blur(18px)",

//                 border:
//                   "1px solid rgba(255,255,255,0.12)",

//                 transition: "0.4s",

//                 "&:hover": {
//                   transform:
//                     "translateY(-10px) scale(1.02)",

//                   boxShadow:
//                     "0 20px 50px rgba(0,0,0,0.25)",
//                 },

//                 "&::before": {
//                   content: '""',

//                   position: "absolute",

//                   width: "180px",

//                   height: "180px",

//                   borderRadius: "50%",

//                   background:
//                     "rgba(59,130,246,0.18)",

//                   top: "-60px",

//                   right: "-60px",

//                   filter: "blur(20px)",
//                 },
//               }}
//             >
//               <CardContent
//                 sx={{
//                   position: "relative",

//                   zIndex: 2,

//                   p: 4,

//                   display: "flex",

//                   flexDirection: "column",

//                   height: "100%",
//                 }}
//               >
//                 {/* STATUS */}

//                 <Chip
//                   icon={<CheckCircleIcon />}
//                   label="Completed"
//                   color="success"
//                   sx={{
//                     mb: 3,

//                     fontWeight: "bold",

//                     width: "fit-content",
//                   }}
//                 />

//                 {/* TITLE */}

//                 <Typography
//                   variant="h5"
//                   sx={{
//                     fontWeight: "bold",

//                     mb: 2,

//                     minHeight: "64px",
//                   }}
//                 >
//                   {project.title}
//                 </Typography>

//                 {/* DESCRIPTION */}

//                 <Typography
//                   sx={{
//                     lineHeight: 1.9,

//                     color: "text.secondary",

//                     overflow: "hidden",

//                     display: "-webkit-box",

//                     WebkitLineClamp: 4,

//                     WebkitBoxOrient:
//                       "vertical",

//                     minHeight: "120px",
//                   }}
//                 >
//                   {project.description}
//                 </Typography>

//                 {/* READ MORE */}

//                 {project.description.length >
//                   120 && (
//                   <Button
//                     variant="outlined"
//                     size="small"
//                     onClick={() =>
//                       handleReadMore(project)
//                     }
//                     sx={{
//                       mt: 2,

//                       width: "fit-content",

//                       borderRadius: "12px",

//                       fontWeight: "bold",
//                     }}
//                   >
//                     Read More
//                   </Button>
//                 )}

//                 {/* FILE */}

//                 <Box
//                   sx={{
//                     display: "flex",

//                     alignItems: "center",

//                     gap: 1,

//                     mt: "auto",

//                     pt: 3,
//                   }}
//                 >
//                   <UploadFileIcon
//                     sx={{
//                       color: "#2563eb",
//                     }}
//                   />

//                   <Typography
//                     variant="body2"
//                     sx={{
//                       color: "#555",
//                     }}
//                   >
//                     {project.fileName}
//                   </Typography>
//                 </Box>

//                 {/* DELETE BUTTON */}

//                 <IconButton
//                   color="error"
//                   onClick={() =>
//                     handleDelete(project.id)
//                   }
//                   sx={{
//                     position: "absolute",

//                     top: 15,

//                     right: 15,

//                     background:
//                       "rgba(255,255,255,0.1)",

//                     "&:hover": {
//                       background:
//                         "rgba(255,0,0,0.12)",
//                     },
//                   }}
//                 >
//                   <DeleteIcon />
//                 </IconButton>
//               </CardContent>
//             </Card>
//           </Grid>
//         ))}
//       </Grid>

//       {/* ================= FLOATING BUTTON ================= */}

//       <Fab
//         color="primary"
//         onClick={() => setOpen(true)}
//         sx={{
//           position: "fixed",

//           right: 25,

//           top: "50%",

//           transform: "translateY(-50%)",

//           width: 70,

//           height: 70,

//           zIndex: 999,

//           background:
//             "linear-gradient(135deg,#2563eb,#7c3aed)",

//           boxShadow:
//             "0 15px 35px rgba(37,99,235,0.4)",

//           "&:hover": {
//             transform:
//               "translateY(-50%) scale(1.08)",
//           },
//         }}
//       >
//         <AddIcon sx={{ fontSize: 30 }} />
//       </Fab>

//       {/* ================= ADD PROJECT MODAL ================= */}

//       <Modal
//         open={open}
//         onClose={() => setOpen(false)}
//       >
//         <Paper
//           sx={{
//             width: {
//               xs: "92%",
//               sm: "80%",
//               md: "550px",
//             },

//             p: 5,

//             borderRadius: "30px",

//             position: "absolute",

//             top: "50%",

//             left: "50%",

//             transform:
//               "translate(-50%, -50%)",

//             background:
//               "rgb(255, 255, 255)",

//             backdropFilter: "blur(18px)",

//             border:
//               "1px solid rgba(255,255,255,0.15)",
//           }}
//         >
//           <Typography
//             variant="h4"
//             sx={{
//               fontWeight: "bold",

//               mb: 4,

//               textAlign: "center",

//               background:
//                 "linear-gradient(to right,black,#7c3aed)",

//               WebkitBackgroundClip:
//                 "text",

//               WebkitTextFillColor:
//                 "transparent",
//             }}
//           >
//             Add New Project
//           </Typography>

//           {/* FORM */}

//           <Box
//             component="form"
//             onSubmit={handleSubmit}
//             sx={{
//               display: "flex",

//               flexDirection: "column",

//               gap: 3,
//             }}
//           >
//             <TextField
//               label="Project Title"
//               name="title"
//               value={formData.title}
//               onChange={handleChange}
//               fullWidth
//               required
//             />

//             <TextField
//               label="Project Description"
//               name="description"
//               multiline
//               rows={4}
//               value={formData.description}
//               onChange={handleChange}
//               fullWidth
//               required
//             />

//             {/* FILE */}

//             <Button
//               variant="outlined"
//               component="label"
//               startIcon={
//                 <UploadFileIcon />
//               }
//               sx={{
//                 borderRadius: "14px",

//                 py: 1.5,
//               }}
//             >
//               Upload Project File

//               <input
//                 hidden
//                 type="file"
//                 name="file"
//                 onChange={handleChange}
//               />
//             </Button>

//             {/* SUBMIT */}

//             <Button
//               type="submit"
//               variant="contained"
//               size="large"
//               sx={{
//                 borderRadius: "14px",

//                 py: 1.5,

//                 fontWeight: "bold",
//               }}
//             >
//               Create Project
//             </Button>
//           </Box>
//         </Paper>
//       </Modal>

//       {/* ================= READ MORE MODAL ================= */}

//       <Modal
//         open={readOpen}
//         onClose={handleCloseReadMore}
//       >
//         <Paper
//           sx={{
//             width: {
//               xs: "92%",
//               sm: "80%",
//               md: "650px",
//             },

//             p: 5,

//             borderRadius: "30px",

//             position: "absolute",

//             top: "50%",

//             left: "50%",

//             transform:
//               "translate(-50%, -50%)",

//             background:
//               "rgba(255,255,255,0.15)",

//             backdropFilter: "blur(20px)",

//             border:
//               "1px solid rgba(255,255,255,0.15)",
//           }}
//         >
//           <Typography
//             variant="h4"
//             sx={{
//               fontWeight: "bold",

//               mb: 3,

//               background:
//                 "linear-gradient(to right,#2563eb,#7c3aed)",

//               WebkitBackgroundClip:
//                 "text",

//               WebkitTextFillColor:
//                 "transparent",
//             }}
//           >
//             {selectedProject?.title}
//           </Typography>

//           <Typography
//             sx={{
//               lineHeight: 2,

//               color: "#444",

//               mb: 4,
//             }}
//           >
//             {selectedProject?.description}
//           </Typography>

//           <Button
//             variant="contained"
//             onClick={handleCloseReadMore}
//             sx={{
//               borderRadius: "12px",

//               px: 4,

//               py: 1.2,

//               fontWeight: "bold",
//             }}
//           >
//             Close
//           </Button>
//         </Paper>
//       </Modal>
//     </Container>
//   );
// };

// export default Projects;

import React, { useContext, useState } from "react";

import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Container,
  TextField,
  Button,
  IconButton,
  Fab,
  Modal,
  Paper,
  Chip,
} from "@mui/material";

import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

import { ProjectContext } from "../context/ProjectContext";

const Projects = () => {
  const { projects, setProjects } = useContext(ProjectContext);

  const [open, setOpen] = useState(false);
  const [readOpen, setReadOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    file: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "file") {
      setFormData({ ...formData, file: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newProject = {
      id: Date.now(),
      title: formData.title,
      description: formData.description,
      fileName: formData.file?.name || "No File",
    };

    setProjects((prev) => [...prev, newProject]);

    setFormData({ title: "", description: "", file: null });
    setOpen(false);
  };

  const handleDelete = (id) => {
    setProjects(projects.filter((p) => p.id !== id));
  };

  const handleReadMore = (project) => {
    setSelectedProject(project);
    setReadOpen(true);
  };

  return (
    <Container maxWidth="xl" sx={{ py: { xs: 5, md: 8 } }}>

      {/* HEADER */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          flexDirection: { xs: "column", sm: "row" },
          alignItems: { xs: "flex-start", sm: "center" },
          mb: 5,
          gap: 2,
        }}
      >
        <Typography
          sx={{
            fontWeight: "bold",
            fontSize: { xs: "1.8rem", md: "3rem" },
            background: "linear-gradient(to right,#2563eb,#7c3aed)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Projects
        </Typography>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setOpen(true)}
        >
          Add Project
        </Button>
      </Box>

      {/* GRID */}
      <Grid container spacing={3}>
        {projects.map((project) => (
          <Grid item xs={12} sm={6} md={4} key={project.id}>
            <Card
              sx={{
                height: "100%",
                borderRadius: "20px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                position: "relative",
                p: 2,
                transition: "0.3s",
                "&:hover": {
                  transform: "translateY(-6px)",
                },
              }}
            >
              <CardContent>

                {/* STATUS */}
                <Chip
                  icon={<CheckCircleIcon />}
                  label="Completed"
                  color="success"
                  sx={{ mb: 2 }}
                />

                {/* TITLE */}
                <Typography fontWeight="bold" variant="h6">
                  {project.title}
                </Typography>

                {/* DESCRIPTION */}
                <Typography
                  sx={{
                    mt: 1,
                    color: "#555",
                    display: "-webkit-box",
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }}
                >
                  {project.description}
                </Typography>

                {project.description?.length > 80 && (
                  <Button
                    size="small"
                    onClick={() => handleReadMore(project)}
                    sx={{ mt: 1 }}
                  >
                    Read More
                  </Button>
                )}

                {/* FILE */}
                <Box sx={{ display: "flex", alignItems: "center", mt: 2, gap: 1 }}>
                  <UploadFileIcon color="primary" />
                  <Typography variant="body2">
                    {project.fileName}
                  </Typography>
                </Box>

              </CardContent>

              {/* DELETE */}
              <IconButton
                onClick={() => handleDelete(project.id)}
                sx={{ position: "absolute", top: 10, right: 10 }}
                color="error"
              >
                <DeleteIcon />
              </IconButton>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* FLOATING BUTTON (SAFE FOR MOBILE) */}
      <Fab
        color="primary"
        onClick={() => setOpen(true)}
        sx={{
          position: "fixed",
          bottom: 20,
          right: 20,
          background: "linear-gradient(to right,#2563eb,#7c3aed)",
        }}
      >
        <AddIcon />
      </Fab>

      {/* ADD MODAL */}
      <Modal open={open} onClose={() => setOpen(false)}>
        <Paper
          sx={{
            width: { xs: "90%", md: 500 },
            p: 4,
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            borderRadius: 3,
          }}
        >
          <Typography fontWeight="bold" mb={2}>
            Add Project
          </Typography>

          <Box component="form" onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              sx={{ mb: 2 }}
            />

            <TextField
              fullWidth
              label="Description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              multiline
              rows={4}
              sx={{ mb: 2 }}
            />

            <Button
              component="label"
              startIcon={<UploadFileIcon />}
              sx={{ mb: 2 }}
            >
              Upload File
              <input hidden type="file" name="file" onChange={handleChange} />
            </Button>

            <Button type="submit" fullWidth variant="contained">
              Create
            </Button>
          </Box>
        </Paper>
      </Modal>

      {/* READ MORE MODAL */}
      <Modal open={readOpen} onClose={() => setReadOpen(false)}>
        <Paper
          sx={{
            width: { xs: "90%", md: 600 },
            p: 4,
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
          }}
        >
          <Typography fontWeight="bold" mb={2}>
            {selectedProject?.title}
          </Typography>

          <Typography>{selectedProject?.description}</Typography>

          <Button sx={{ mt: 3 }} onClick={() => setReadOpen(false)}>
            Close
          </Button>
        </Paper>
      </Modal>

    </Container>
  );
};

export default Projects;