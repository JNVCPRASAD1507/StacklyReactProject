// import React from "react";

// import {
//   Container,
//   Typography,
//   Paper,
//   Box,
//   Chip,
//   Avatar,
// } from "@mui/material";

// const About = () => {
//   return (
//     <Container
//       maxWidth="xl"
//       sx={{
//         minHeight: "100vh",
//         py: 10,
//         position: "relative",
//         overflow: "hidden",

//         background:
//           "linear-gradient(135deg,#0f172a,#111827,#1e293b)",
//       }}
//     >
//       {/* BACKGROUND GLOW */}

//       <Box
//         sx={{
//           position: "absolute",
//           width: "500px",
//           height: "500px",

//           background:
//             "radial-gradient(circle,rgba(59,130,246,0.35),transparent)",

//           top: "-10%",
//           left: "-10%",

//           filter: "blur(100px)",

//           zIndex: 0,
//         }}
//       />

//       <Box
//         sx={{
//           position: "absolute",
//           width: "450px",
//           height: "450px",

//           background:
//             "radial-gradient(circle,rgba(168,85,247,0.3),transparent)",

//           bottom: "-10%",
//           right: "-10%",

//           filter: "blur(100px)",

//           zIndex: 0,
//         }}
//       />

//       {/* HEADER */}

//       <Box
//         sx={{
//           position: "relative",
//           zIndex: 2,
//           textAlign: "center",
//           mb: 10,
//         }}
//       >
//         {/* <Chip
//           label="ABOUT COMPANY"
//           sx={{
//             mb: 3,
//             background:
//               "rgba(255,255,255,0.08)",

//             color: "#fff",

//             backdropFilter: "blur(10px)",

//             border:
//               "1px solid rgba(255,255,255,0.15)",
//           }}
//         /> */}

//         <Typography
//           variant="h2"
//           sx={{
//             fontWeight: 800,

//             color: "#fff",

//             fontSize: {
//               xs: "2.5rem",
//               md: "4rem",
//             },

//             lineHeight: 1.2,

//             animation:
//               "fadeInDown 1s ease",
//           }}
//         >
//           Engineering Modern
//           <br />

//           Digital Experiences
//         </Typography>

//         <Typography
//           sx={{
//             mt: 3,
//             color: "rgba(255,255,255,0.7)",

//             maxWidth: "700px",
//             mx: "auto",

//             fontSize: "1.1rem",

//             lineHeight: 2,
//           }}
//         >
//           We create scalable, high-performance,
//           enterprise-grade React applications with
//           modern UI systems, animations, cloud-ready
//           architecture, and premium user experiences.
//         </Typography>
//       </Box>

//       {/* MAIN SECTION */}

//       <Box
//         sx={{
//           position: "relative",

//           display: "flex",
//           justifyContent: "center",
//           alignItems: "center",

//           minHeight: "850px",
//         }}
//       >
//         {/* CENTER IMAGE */}

//         <Box
//           sx={{
//             position: "relative",
//             zIndex: 5,

//             animation:
//               "floatImage 5s ease-in-out infinite",
//           }}
//         >
//           {/* GLOW */}

//           <Box
//             sx={{
//               position: "absolute",

//               inset: "-20px",

//               background:
//                 "linear-gradient(135deg,#3b82f6,#8b5cf6)",

//               borderRadius: "40px",

//               filter: "blur(40px)",

//               opacity: 0.5,

//               zIndex: -1,
//             }}
//           />

//           <Box
//             component="img"
//             src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop"
//             alt="Team"

//             sx={{
//               width: {
//                 xs: "320px",
//                 sm: "450px",
//                 md: "580px",
//               },

//               height: {
//                 xs: "420px",
//                 md: "650px",
//               },

//               objectFit: "cover",

//               borderRadius: "35px",

//               border:
//                 "1px solid rgba(255,255,255,0.12)",

//               boxShadow:
//                 "0 30px 80px rgba(0,0,0,0.45)",
//             }}
//           />
//         </Box>

//         {/* CARD 1 */}

//         <Paper
//           elevation={0}
//           sx={{
//             position: "absolute",

//             top: {
//               xs: "-2%",
//               md: "8%",
//             },

//             left: {
//               xs: "0%",
//               md: "2%",
//             },

//             width: {
//               xs: "100%",
//               md: "320px",
//             },

//             p: 4,

//             background:
//               "rgba(255,255,255,0.08)",

//             backdropFilter: "blur(18px)",

//             border:
//               "1px solid rgba(255,255,255,0.1)",

//             borderRadius: "30px",

//             color: "#fff",

//             animation:
//               "slideLeft 1s ease",
//           }}
//         >
//           <Avatar
//             sx={{
//               width: 60,
//               height: 60,

//               mb: 2,

//               background:
//                 "linear-gradient(135deg,#3b82f6,#8b5cf6)",
//             }}
//           >
//             UI
//           </Avatar>

//           <Typography
//             variant="h5"
//             fontWeight="bold"
//             mb={2}
//           >
//             UI Engineering
//           </Typography>

//           <Typography
//             sx={{
//               lineHeight: 2,
//               color:
//                 "rgba(255,255,255,0.75)",
//             }}
//           >
//             We craft visually immersive user
//             interfaces with responsive layouts,
//             fluid animations, glassmorphism, dark
//             mode systems, and scalable component
//             architecture.
//           </Typography>
//         </Paper>

//         {/* CARD 2 */}

//         <Paper
//           elevation={0}
//           sx={{
//             position: "absolute",

//             top: {
//               xs: "32%",
//               md: "14%",
//             },

//             right: {
//               xs: "0%",
//               md: "4%",
//             },

//             width: {
//               xs: "100%",
//               md: "320px",
//             },

//             p: 4,

//             background:
//               "rgba(255,255,255,0.08)",

//             backdropFilter: "blur(18px)",

//             border:
//               "1px solid rgba(255,255,255,0.1)",

//             borderRadius: "30px",

//             color: "#fff",

//             animation:
//               "slideRight 1.2s ease",
//           }}
//         >
//           <Avatar
//             sx={{
//               width: 60,
//               height: 60,

//               mb: 2,

//               background:
//                 "linear-gradient(135deg,#06b6d4,#3b82f6)",
//             }}
//           >
//             API
//           </Avatar>

//           <Typography
//             variant="h5"
//             fontWeight="bold"
//             mb={2}
//           >
//             API Architecture
//           </Typography>

//           <Typography
//             sx={{
//               lineHeight: 2,
//               color:
//                 "rgba(255,255,255,0.75)",
//             }}
//           >
//             Advanced REST integrations, secure
//             authentication systems, scalable
//             backend connectivity, real-time data
//             flow, and enterprise API ecosystems.
//           </Typography>
//         </Paper>

//         {/* CARD 3 */}

//         <Paper
//           elevation={0}
//           sx={{
//             position: "absolute",

//             bottom: {
//               xs: "-12%",
//               md: "10%",
//             },

//             left: {
//               xs: "0%",
//               md: "5%",
//             },

//             width: {
//               xs: "100%",
//               md: "340px",
//             },

//             p: 4,

//             background:
//               "rgba(255,255,255,0.08)",

//             backdropFilter: "blur(18px)",

//             border:
//               "1px solid rgba(255,255,255,0.1)",

//             borderRadius: "30px",

//             color: "#fff",

//             animation:
//               "slideUp 1.3s ease",
//           }}
//         >
//           <Avatar
//             sx={{
//               width: 60,
//               height: 60,

//               mb: 2,

//               background:
//                 "linear-gradient(135deg,#8b5cf6,#ec4899)",
//             }}
//           >
//             AI
//           </Avatar>

//           <Typography
//             variant="h5"
//             fontWeight="bold"
//             mb={2}
//           >
//             Future Vision
//           </Typography>

//           <Typography
//             sx={{
//               lineHeight: 2,
//               color:
//                 "rgba(255,255,255,0.75)",
//             }}
//           >
//             We are actively building AI-powered
//             systems, automation platforms,
//             analytics dashboards, and cloud-native
//             applications for future-ready digital
//             ecosystems.
//           </Typography>
//         </Paper>
//       </Box>

//       {/* ANIMATIONS */}

//       <style>
//         {`
//           @keyframes fadeInDown {
//             from {
//               opacity: 0;
//               transform: translateY(-40px);
//             }

//             to {
//               opacity: 1;
//               transform: translateY(0);
//             }
//           }

//           @keyframes slideLeft {
//             from {
//               opacity: 0;
//               transform: translateX(-80px);
//             }

//             to {
//               opacity: 1;
//               transform: translateX(0);
//             }
//           }

//           @keyframes slideRight {
//             from {
//               opacity: 0;
//               transform: translateX(80px);
//             }

//             to {
//               opacity: 1;
//               transform: translateX(0);
//             }
//           }

//           @keyframes slideUp {
//             from {
//               opacity: 0;
//               transform: translateY(80px);
//             }

//             to {
//               opacity: 1;
//               transform: translateY(0);
//             }
//           }

//           @keyframes floatImage {
//             0% {
//               transform: translateY(0px);
//             }

//             50% {
//               transform: translateY(-15px);
//             }

//             100% {
//               transform: translateY(0px);
//             }
//           }
//         `}
//       </style>
//     </Container>
//   );
// };

// export default About;

import React from "react";
import {
  Container,
  Typography,
  Paper,
  Box,
  Avatar,
  Grid,
} from "@mui/material";

const About = () => {
  return (
    <Container
      maxWidth="xl"
      sx={{
        minHeight: "100vh",
        py: { xs: 6, md: 10 },
        position: "relative",
        overflow: "hidden",
        background: "linear-gradient(135deg,#0f172a,#111827,#1e293b)",
      }}
    >
      {/* BACKGROUND GLOW */}
      <Box
        sx={{
          position: "absolute",
          width: { xs: "300px", md: "500px" },
          height: { xs: "300px", md: "500px" },
          background:
            "radial-gradient(circle,rgba(59,130,246,0.35),transparent)",
          top: "-10%",
          left: "-10%",
          filter: "blur(100px)",
          zIndex: 0,
        }}
      />

      <Box
        sx={{
          position: "absolute",
          width: { xs: "280px", md: "450px" },
          height: { xs: "280px", md: "450px" },
          background:
            "radial-gradient(circle,rgba(168,85,247,0.3),transparent)",
          bottom: "-10%",
          right: "-10%",
          filter: "blur(100px)",
          zIndex: 0,
        }}
      />

      {/* HEADER */}
      <Box sx={{ textAlign: "center", mb: { xs: 6, md: 10 }, position: "relative", zIndex: 2 }}>
        <Typography
          sx={{
            fontWeight: 800,
            color: "#fff",
            fontSize: { xs: "2rem", md: "4rem" },
            lineHeight: 1.2,
            animation: "fadeInDown 1s ease",
          }}
        >
          Engineering Modern
          <br />
          Digital Experiences
        </Typography>

        <Typography
          sx={{
            mt: 3,
            color: "rgba(255,255,255,0.7)",
            maxWidth: "700px",
            mx: "auto",
            fontSize: { xs: "0.95rem", md: "1.1rem" },
            lineHeight: 2,
          }}
        >
          We create scalable, high-performance React applications with modern UI systems,
          animations, cloud architecture, and premium user experiences.
        </Typography>
      </Box>

      {/* MAIN SECTION */}
      <Box sx={{ position: "relative", zIndex: 2 }}>
        <Grid container spacing={4} alignItems="center" justifyContent="center">

          {/* LEFT CARD */}
          <Grid item xs={12} md={3}>
            <Paper
              sx={{
                p: 3,
                background: "rgba(255,255,255,0.08)",
                backdropFilter: "blur(18px)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "25px",
                color: "#fff",
              }}
            >
              <Avatar sx={{ mb: 2, background: "linear-gradient(135deg,#3b82f6,#8b5cf6)" }}>
                UI
              </Avatar>

              <Typography variant="h6" fontWeight="bold" mb={1}>
                UI Engineering
              </Typography>

              <Typography sx={{ color: "rgba(255,255,255,0.75)", lineHeight: 2 }}>
                Responsive layouts, animations, glassmorphism, and scalable UI systems.
              </Typography>
            </Paper>
          </Grid>

          {/* CENTER IMAGE */}
          <Grid item xs={12} md={5}>
            <Box
              sx={{
                position: "relative",
                display: "flex",
                justifyContent: "center",
              }}
            >
              <Box
                sx={{
                  position: "absolute",
                  inset: "-15px",
                  background: "linear-gradient(135deg,#3b82f6,#8b5cf6)",
                  filter: "blur(35px)",
                  opacity: 0.4,
                  borderRadius: "30px",
                }}
              />

              <Box
                component="img"
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop"
                alt="Team"
                sx={{
                  width: { xs: "100%", sm: "400px", md: "550px" },
                  height: { xs: "320px", md: "600px" },
                  objectFit: "cover",
                  borderRadius: "30px",
                  border: "1px solid rgba(255,255,255,0.12)",
                  boxShadow: "0 30px 80px rgba(0,0,0,0.45)",
                }}
              />
            </Box>
          </Grid>

          {/* RIGHT CARD */}
          <Grid item xs={12} md={3}>
            <Paper
              sx={{
                p: 3,
                background: "rgba(255,255,255,0.08)",
                backdropFilter: "blur(18px)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "25px",
                color: "#fff",
              }}
            >
              <Avatar sx={{ mb: 2, background: "linear-gradient(135deg,#06b6d4,#3b82f6)" }}>
                API
              </Avatar>

              <Typography variant="h6" fontWeight="bold" mb={1}>
                API Architecture
              </Typography>

              <Typography sx={{ color: "rgba(255,255,255,0.75)", lineHeight: 2 }}>
                Secure APIs, authentication systems, and scalable backend integrations.
              </Typography>
            </Paper>
          </Grid>

          {/* BOTTOM CARD (FULL WIDTH ON MOBILE) */}
          <Grid item xs={12}>
            <Paper
              sx={{
                mt: 2,
                p: 3,
                background: "rgba(255,255,255,0.08)",
                backdropFilter: "blur(18px)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "25px",
                color: "#fff",
                maxWidth: "700px",
                mx: "auto",
              }}
            >
              <Avatar sx={{ mb: 2, background: "linear-gradient(135deg,#8b5cf6,#ec4899)" }}>
                AI
              </Avatar>

              <Typography variant="h6" fontWeight="bold" mb={1}>
                Future Vision
              </Typography>

              <Typography sx={{ color: "rgba(255,255,255,0.75)", lineHeight: 2 }}>
                AI systems, automation platforms, analytics dashboards, and cloud-native applications.
              </Typography>
            </Paper>
          </Grid>

        </Grid>
      </Box>

      {/* ANIMATIONS */}
      <style>
        {`
          @keyframes fadeInDown {
            from { opacity: 0; transform: translateY(-40px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>
    </Container>
  );
};

export default About;