// import React from "react";

// import {
//   Container,
//   Typography,
//   Grid,
//   Card,
//   CardContent,
// } from "@mui/material";

// import HeroSection from "../components/HeroSection";
// // import Blog from "./Blog";
// // import ProjectCard from "./Projects";

// const Home = () => {
//   const services = [
//     {
//       title: "Frontend Development",
//       description: "Responsive React applications with modern UI",
//     },
//     {
//       title: "API Integration",
//       description: "REST APIs with Axios and async operations",
//     },
//     {
//       title: "UI/UX Design",
//       description: "Professional and clean user interfaces",
//     },
//   ];

//   return (
//     <>
//       <HeroSection />

//       {/* <Container maxWidth="lg" sx={{ py: 8 }}>
//         <Typography
//           variant="h3"
//           fontWeight="bold"
//         sx={{ textAlign: "center" , mb:5 }}
//         >
//           Our Services
//         </Typography>

//         <Grid container spacing={4}>
//           {services.map((service, index) => (
//             <Grid xs={12} sm={6} md={4} key={index}>
//               <Card
//                 sx={{
//                   borderRadius: 4,
//                   transition: "0.3s",
//                   "&:hover": {
//                     transform: "translateY(-5px)",
//                     boxShadow: 6,
//                   },
//                 }}
//               >
//                 <CardContent>
//                   <Typography variant="h5" fontWeight="bold">
//                     {service.title}
//                   </Typography>

//                   <Typography mt={2}>
//                     {service.description}
//                   </Typography>
//                 </CardContent>
//               </Card>
//             </Grid>
//           ))}
//         </Grid>
//       </Container>
//       <ProjectCard />
//       <Blog /> */}
//     </>
//   );
// };

// export default Home;

import React from "react";

import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Box,
} from "@mui/material";

import HeroSection from "../components/HeroSection";

const Home = () => {
  const services = [
    {
      title: "Frontend Development",
      description: "Responsive React applications with modern UI",
    },
    {
      title: "API Integration",
      description: "REST APIs with Axios and async operations",
    },
    {
      title: "UI/UX Design",
      description: "Professional and clean user interfaces",
    },
  ];

  return (
    <>
      {/* HERO */}
      <HeroSection />

      {/* SERVICES SECTION */}
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>

        <Typography
          sx={{
            textAlign: "center",
            fontWeight: 800,
            fontSize: { xs: "2rem", md: "3rem" },
            mb: { xs: 4, md: 6 },
          }}
        >
          Our Services
        </Typography>

        <Grid container spacing={3}>
          {services.map((service, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card
                sx={{
                  height: "100%",
                  borderRadius: "20px",
                  transition: "0.3s",
                  p: 2,
                  "&:hover": {
                    transform: "translateY(-6px)",
                    boxShadow: 6,
                  },
                }}
              >
                <CardContent>
                  <Typography
                    sx={{
                      fontWeight: "bold",
                      fontSize: { xs: "1.2rem", md: "1.5rem" },
                    }}
                  >
                    {service.title}
                  </Typography>

                  <Typography
                    sx={{
                      mt: 2,
                      color: "#555",
                      fontSize: { xs: "0.95rem", md: "1rem" },
                      lineHeight: 1.8,
                    }}
                  >
                    {service.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

      </Container>

      {/* OPTIONAL COMPONENTS */}
      {/* <ProjectCard /> */}
      {/* <Blog /> */}
    </>
  );
};

export default Home;