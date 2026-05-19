// import React, { useMemo, useState } from "react";

// import {
//   Box,
//   Typography,
//   Grid,
//   Card,
//   CardContent,
//   Container,
//   TextField,
//   InputAdornment,
// } from "@mui/material";

// import SearchIcon from "@mui/icons-material/Search";

// const Services = () => {
//   const [search, setSearch] = useState("");

//   const services = [
//     {
//       title: "Web Development",
//       description: "Modern React and frontend development",
//     },
//     {
//       title: "Responsive Design",
//       description: "Mobile-first responsive websites",
//     },
//     {
//       title: "Performance Optimization",
//       description: "Fast loading and scalable apps",
//     },
//     {
//       title: "CRUD Applications",
//       description: "Dynamic applications with forms and APIs",
//     },
//     {
//       title: "UI / UX Design",
//       description: "Beautiful user-friendly interfaces",
//     },
//     {
//       title: "API Integration",
//       description: "REST API and backend connectivity",
//     },
//     {
//       title: "Authentication",
//       description: "Secure login and signup systems",
//     },
//     {
//       title: "Dashboard Systems",
//       description: "Admin dashboards and analytics",
//     },
//     {
//       title: "Cloud Deployment",
//       description: "Deploy scalable cloud applications",
//     },
//     {
//       title: "E-Commerce",
//       description: "Modern online shopping platforms",
//     },
//     {
//       title: "Animations",
//       description: "Smooth modern UI animations",
//     },
//     {
//       title: "Material UI",
//       description: "Professional MUI component systems",
//     },
//   ];

//   /* SEARCH FILTER */

//   const filteredServices = useMemo(() => {
//     return services.filter((service) =>
//       service.title.toLowerCase().includes(search.toLowerCase()),
//     );
//   }, [search]);

//   return (
//     <Container
//       maxWidth="xl"
//       sx={{
//         py: 10,
//         overflow: "hidden",
//       }}
//     >
//       {/* TITLE */}

//       <Typography
//         variant="h2"
//         sx={{
//           fontWeight: "bold",
//           textAlign: "center",
//           mb: 5,

//           background: "linear-gradient(to right,#3b82f6,#8b5cf6)",

//           WebkitBackgroundClip: "text",

//           WebkitTextFillColor: "transparent",

//           animation: "fadeDown 1s ease",
//         }}
//       >
//         Our Services
//       </Typography>

//       {/* SEARCH BAR */}

//       <Box
//         sx={{
//           display: "flex",
//           justifyContent: "center",

//           mb: 8,
//         }}
//       >
//         <TextField
//           placeholder="Search services..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           sx={{
//             width: {
//               xs: "100%",
//               sm: "450px",
//             },

//             background: "rgba(255,255,255,0.08)",

//             borderRadius: "15px",

//             backdropFilter: "blur(12px)",

//             "& .MuiOutlinedInput-root": {
//               borderRadius: "15px",

//               color: "#000000",
//             },
//           }}
//           InputProps={{
//             startAdornment: (
//               <InputAdornment position="start">
//                 <SearchIcon sx={{ color: "#999" }} />
//               </InputAdornment>
//             ),
//           }}
//         />
//       </Box>

//       {/* AUTO SCROLL SECTION */}

//       <Box
//         sx={{
//           overflow: "hidden",
//           width: "100%",
//           position: "relative",
//         }}
//       >
//         <Box
//           sx={{
//             display: "flex",
//             gap: 4,
//             width: "max-content",

//             animation: search ? "none" : "marquee 50s linear infinite",

//             "&:hover": {
//               animationPlayState: "paused",
//             },
//           }}
//         >
//           {filteredServices.length > 0 ? (
//   (search
//     ? filteredServices
//     // : [...filteredServices]
//     : [...filteredServices, ...filteredServices] 
//   ).map((service, index) => (
//             <Card
//               key={index}
//               sx={{
//                 minWidth: {
//                   xs: "280px",
//                   sm: "320px",
//                   md: "350px",
//                 },

//                 height: "250px",

//                 borderRadius: "30px",

//                 background: "rgba(255,255,255,0.08)",

//                 backdropFilter: "blur(18px)",

//                 border: "1px solid rgba(255,255,255,0.1)",

//                 color: "#60a5fa",

//                 flexShrink: 0,

//                 transition: "0.4s",

//                 position: "relative",

//                 overflow: "hidden",

//                 "&:hover": {
//                   transform: "translateY(-12px) scale(1.03)",

//                   boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
//                 },

//                 "&::before": {
//                   content: '""',

//                   position: "absolute",

//                   width: "150px",
//                   height: "150px",

//                   background: "rgba(59,130,246,0.25)",

//                   borderRadius: "50%",

//                   top: "-40px",
//                   right: "-40px",

//                   filter: "blur(20px)",
//                 },
//               }}
//             >
//               <CardContent
//                 sx={{
//                   p: 4,
//                   height: "100%",

//                   display: "flex",

//                   flexDirection: "column",

//                   justifyContent: "space-between",
//                 }}
//               >
//                 <Box>
//                   <Typography
//                     variant="h4"
//                     sx={{
//                       fontWeight: "bold",
//                       mb: 3,
//                     }}
//                   >
//                     {service.title}
//                   </Typography>

//                   <Typography
//                     sx={{
//                       lineHeight: 2,

//                       color: "#60a5fa",
//                     }}
//                   >
//                     {service.description}
//                   </Typography>
//                 </Box>

//                 <Typography
//                   sx={{
//                     mt: 4,

//                     fontWeight: "bold",

//                     color: "#000000",
//                   }}
//                 >
//                   Learn More →
//                 </Typography>
//               </CardContent>
//             </Card>
//           ))
// ) : (
//   <Typography
//     sx={{
//       width: "100%",
//       textAlign: "center",
//       fontSize: "1.5rem",
//       fontWeight: "bold",
//       color: "#933b3bd4",
//       mt: 4,
//     }}
//   >
//     No Services and Featured Solutions Found With "{search}"
//   </Typography>
// )}
//         </Box>
//       </Box>

//       {/* EXTRA GRID SECTION */}

//       <Box sx={{ mt: 12 }}> 
//         <Typography
//           variant="h3"
//           sx={{
//             textAlign: "center",
//             fontWeight: "bold",
//             mb: 6,
//             color: "#000000",
//           }}
//         >
//           Featured Solutions
//         </Typography>

//         <Grid container spacing={4}>
//           {filteredServices.map((service, index) => (
//             <Grid xs={12} sm={6} md={4} key={index}>
//               <Card
//                 sx={{
//                   borderRadius: "25px",

//                   background: "rgba(255,255,255,0.08)",

//                   backdropFilter: "blur(16px)",

//                   border: "1px solid rgba(255,255,255,0.1)",

//                   color: "#60a5fa",

//                   transition: "0.4s",

//                   "&:hover": {
//                     transform: "translateY(-10px)",

//                     boxShadow: "0 18px 40px rgba(0,0,0,0.25)",
//                   },
//                 }}
//               >
//                 <CardContent sx={{ p: 4 }}>
//                   <Typography variant="h5" fontWeight="bold" mb={2}>
//                     {service.title}
//                   </Typography>

//                   <Typography
//                     sx={{
//                       lineHeight: 2,
//                       color: "rgba(0, 0, 0, 0.68)",
//                     }}
//                   >
//                     {service.description}
//                   </Typography>
//                 </CardContent>
//               </Card>
//             </Grid>
//           ))}
//         </Grid>
//       </Box>

//       {/* ANIMATIONS */}

//       <style>
//         {`
//           @keyframes marquee {
//             0% {
//               transform: translateX(0);
//             }

//             100% {
//               transform: translateX(-50%);
//             }
//           }

//           @keyframes fadeDown {
//             from {
//               opacity: 0;
//               transform: translateY(-40px);
//             }

//             to {
//               opacity: 1;
//               transform: translateY(0);
//             }
//           }
//         `}
//       </style>
//     </Container>
//   );
// };

// export default Services;

import React, { useMemo, useState } from "react";

import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Container,
  TextField,
  InputAdornment,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";

const Services = () => {
  const [search, setSearch] = useState("");

  const services = [
    { title: "Web Development", description: "Modern React and frontend development" },
    { title: "Responsive Design", description: "Mobile-first responsive websites" },
    { title: "Performance Optimization", description: "Fast loading and scalable apps" },
    { title: "CRUD Applications", description: "Dynamic applications with forms and APIs" },
    { title: "UI / UX Design", description: "Beautiful user-friendly interfaces" },
    { title: "API Integration", description: "REST API and backend connectivity" },
    { title: "Authentication", description: "Secure login and signup systems" },
    { title: "Dashboard Systems", description: "Admin dashboards and analytics" },
    { title: "Cloud Deployment", description: "Deploy scalable cloud applications" },
    { title: "E-Commerce", description: "Modern online shopping platforms" },
    { title: "Animations", description: "Smooth modern UI animations" },
    { title: "Material UI", description: "Professional MUI component systems" },
  ];

  const filtered = useMemo(() => {
    return services.filter((s) =>
      s.title.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <Container maxWidth="xl" sx={{ py: { xs: 6, md: 10 } }}>

      {/* TITLE */}
      <Typography
        sx={{
          textAlign: "center",
          fontWeight: 800,
          fontSize: { xs: "2rem", md: "3.2rem" },
          mb: 4,
          background: "linear-gradient(to right,#3b82f6,#8b5cf6)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        Our Services
      </Typography>

      {/* SEARCH */}
      <Box sx={{ display: "flex", justifyContent: "center", mb: 6 }}>
        <TextField
          placeholder="Search services..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{
            width: { xs: "100%", sm: 450 },
            "& .MuiOutlinedInput-root": {
              borderRadius: "14px",
              background: "rgba(255,255,255,0.08)",
              color: "#000000",
            },
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: "#aaa" }} />
              </InputAdornment>
            ),
          }}
        />
      </Box>

      {/* MARQUEE (desktop only safe) */}
      {!search && (
        <Box sx={{ overflow: "hidden", mb: 10 }}>
          <Box
            sx={{
              display: "flex",
              gap: 3,
              width: "max-content",
              animation: "marquee 40s linear infinite",
              "&:hover": { animationPlayState: "paused" },
            }}
          >
            {[...filtered, ...filtered].map((s, i) => (
              <Card
                key={i}
                sx={{
                  width: 300,
                  flexShrink: 0,
                  borderRadius: 4,
                  background: "rgba(255, 255, 255, 0.45)",
                  color: "#1c1717",
                  p: 2,
                }}
              >
                <CardContent>
                  <Typography fontWeight="bold" mb={1}>
                    {s.title}
                  </Typography>
                  <Typography sx={{ color: "#033f3f" }}>
                    {s.description}
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </Box>
        </Box>
      )}

      {/* GRID */}
      <Box>
        <Typography
          sx={{
            textAlign: "center",
            fontWeight: 700,
            mb: 4,
            fontSize: { xs: "1.6rem", md: "2.4rem" },
            color: "#111",
          }}
        >
          Featured Solutions
        </Typography>

        <Grid container spacing={3}>
          {filtered.map((s, i) => (
            <Grid item xs={12} sm={6} md={4} key={i}>
              <Card
                sx={{
                  height: "100%",
                  borderRadius: 4,
                  p: 2,
                  background: "rgba(255,255,255,0.08)",
                  backdropFilter: "blur(12px)",
                  transition: "0.3s",
                  "&:hover": {
                    transform: "translateY(-6px)",
                  },
                }}
              >
                <CardContent>
                  <Typography fontWeight="bold" variant="h6">
                    {s.title}
                  </Typography>

                  <Typography sx={{ mt: 1, color: "#375a7c", lineHeight: 1.8 }}>
                    {s.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {filtered.length === 0 && (
          <Typography
            sx={{
              textAlign: "center",
              mt: 5,
              color: "red",
              fontWeight: 600,
            }}
          >
            No services Name found with this particular letters "{search}"
          </Typography>
        )}
      </Box>

      {/* ANIMATION */}
      <style>
        {`
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}
      </style>

    </Container>
  );
};

export default Services;

