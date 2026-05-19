import React, { useState } from "react";

import {
  Container,
  Typography,
  Card,
  CardContent,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
  Chip,
} from "@mui/material";

import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

import Loader from "../components/Loader";
import useFetch from "../hooks/useFetch";

const Blog = () => {
  const { data, loading, error } = useFetch("/posts");

  const [open, setOpen] = useState(false);

  const [selectedBlog, setSelectedBlog] = useState(null);

  /* ================= OPEN POPUP ================= */

  const handleOpen = (blog) => {
    setSelectedBlog(blog);

    setOpen(true);
  };

  /* ================= CLOSE POPUP ================= */

  const handleClose = () => {
    setOpen(false);

    setSelectedBlog(null);
  };

  /* ================= LOADING ================= */

  if (loading) return <Loader />;

  /* ================= ERROR ================= */

  if (error)
    return (
      <Typography
        variant="h5"
        color="error"
        sx={{ mt: 10, textAlign: "center" }}
      >
        {error}
      </Typography>
    );

  return (
    <Container
      maxWidth="xl"
      sx={{
        py: 10,
        minHeight: "100vh",
        position: "relative",

        // 🔥 desktop improvement
        px: { xs: 2, lg: 6 },
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* BACKGROUND GLOW */}

      <Box
        sx={{
          position: "absolute",

          width: "450px",
          height: "450px",

          borderRadius: "50%",

          background: "rgba(59,130,246,0.15)",

          top: "-100px",
          left: "-100px",

          filter: "blur(120px)",

          zIndex: 0,
        }}
      />

      <Box
        sx={{
          position: "absolute",

          width: "400px",
          height: "400px",

          borderRadius: "50%",

          background: "rgba(124,58,237,0.15)",

          bottom: "-100px",
          right: "-100px",

          filter: "blur(120px)",

          zIndex: 0,
        }}
      />

      {/* ================= TITLE ================= */}

      <Box
        sx={{
          textAlign: "center",

          mb: 10,

          position: "relative",

          zIndex: 2,
        }}
      >
        <Chip
          icon={<AutoAwesomeIcon />}
          label="StacklyTech Articles"
          sx={{
            mb: 3,

            px: 2,
            py: 2.5,

            fontSize: "1rem",

            borderRadius: "30px",

            background: "rgba(255,255,255,0.15)",

            backdropFilter: "blur(10px)",
          }}
        />

        <Typography
          variant="h2"
          sx={{
            fontWeight: "900",

            background: "linear-gradient(to right,#2563eb,#7c3aed)",

            WebkitBackgroundClip: "text",

            WebkitTextFillColor: "transparent",

            mb: 3,
          }}
        >
          Latest Blogs
        </Typography>

        <Typography
          sx={{
            maxWidth: "850px",

            mx: "auto",

            color: "#6b7280",

            fontSize: "1.1rem",

            lineHeight: 2,
          }}
        >
          Explore scalable React.js architectures, enterprise frontend systems,
          modern UI engineering, dashboard applications, API integrations, and
          premium digital experiences.
        </Typography>
      </Box>

      {/* ================= GRID SECTION ================= */}

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "1fr 1fr",
            lg: "repeat(3, minmax(280px, 1fr))",
            xl: "repeat(3, 420px)",
          },
          gap: { xs: 3, lg: 5 },
          position: "relative",
          zIndex: 2,

          // 🔥 desktop centering fix
          justifyContent: "center",
        }}
      >
        {data.slice(0, 6).map((blog) => (
          <Box key={blog.id}>
            <Card
              sx={{
                position: "relative",

                overflow: "hidden",

                borderRadius: "35px",

                height: "100%",

                background: "rgba(255,255,255,0.08)",

                backdropFilter: "blur(18px)",

                border: "1px solid rgba(255,255,255,0.15)",

                transition: "0.5s ease",

                display: "flex",

                flexDirection: "column",

                justifyContent: "space-between",

                "&:hover": {
                  transform: "translateY(-12px) scale(1.02)",

                  boxShadow: "0 25px 60px rgba(0,0,0,0.25)",
                },

                "&::before": {
                  content: '""',

                  position: "absolute",

                  width: "220px",
                  height: "220px",

                  borderRadius: "50%",

                  background: "rgba(59,130,246,0.18)",

                  top: "-70px",
                  right: "-70px",

                  filter: "blur(25px)",
                },
              }}
            >
              {/* BLOG IMAGE */}

              <Box
                component="img"
                src={`https://picsum.photos/600/400?random=${blog.id}`}
                alt="blog"
                sx={{
                  width: "100%",
                  height: {
                    xs: "230px",
                    lg: "210px",
                    xl: "220px",
                  },
                  objectFit: "cover",
                }}
              />

              <CardContent
                sx={{
                  p: 4,

                  position: "relative",

                  zIndex: 2,

                  display: "flex",

                  flexDirection: "column",

                  justifyContent: "space-between",

                  height: "100%",
                }}
              >
                {/* CATEGORY */}

                <Chip
                  label="Technology"
                  sx={{
                    mb: 3,

                    borderRadius: "12px",

                    background: "linear-gradient(to right,#2563eb,#7c3aed)",

                    color: "#fff",

                    fontWeight: "bold",
                  }}
                />

                {/* TITLE */}

                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: "800",

                    mb: 3,

                    lineHeight: 1.4,

                    color: "#111827",
                  }}
                >
                  {blog.title}
                </Typography>

                {/* BODY */}

                <Typography
                  sx={{
                    color: "#4b5563",

                    lineHeight: 2,

                    mb: 4,

                    fontSize: "1rem",
                  }}
                >
                  {blog.body.slice(0, 160)}...
                </Typography>

                {/* BUTTON */}

                <Button
                  variant="contained"
                  endIcon={<ArrowForwardIcon />}
                  onClick={() => handleOpen(blog)}
                  sx={{
                    mt: "auto",

                    borderRadius: "16px",

                    px: 4,
                    py: 1.5,

                    fontWeight: "bold",

                    background: "linear-gradient(to right,#2563eb,#7c3aed)",

                    boxShadow: "0 10px 25px rgba(37,99,235,0.35)",

                    "&:hover": {
                      transform: {
                        lg: "translateY(-8px) scale(1.01)",
                        xl: "translateY(-10px) scale(1.015)",
                      },
                      boxShadow: "0 25px 60px rgba(0,0,0,0.25)",
                    },
                  }}
                >
                  Read Full Article
                </Button>
              </CardContent>
            </Card>
          </Box>
        ))}
      </Box>

      {/* ================= POPUP ================= */}

      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: "35px",
            p: { xs: 2, lg: 3 },
            maxWidth: { lg: "900px", xl: "1000px" },
            margin: "auto",
          },
        }}
      >
        {/* TITLE */}

        <DialogTitle>
          <Typography
            variant="h4"
            sx={{
              fontWeight: "bold",

              lineHeight: 1.5,

              background: "linear-gradient(to right,#2563eb,#7c3aed)",

              WebkitBackgroundClip: "text",

              WebkitTextFillColor: "transparent",
            }}
          >
            {selectedBlog?.title}
          </Typography>
        </DialogTitle>

        {/* CONTENT */}

        <DialogContent dividers>
          <Typography
            sx={{
              lineHeight: 2.2,

              color: "#374151",

              fontSize: "1.05rem",

              whiteSpace: "pre-line",
            }}
          >
            {selectedBlog?.body}
            {"\n\n"}
            StacklyTech specializes in enterprise React.js development, scalable
            frontend architecture, Material UI systems, API integrations,
            cloud-ready deployments, animation systems, dashboard engineering,
            and premium user experiences.
            {"\n\n"}
            Our engineering workflow focuses on: performance optimization,
            accessibility, reusable component systems, responsive layouts, clean
            architecture, maintainability, and scalable frontend ecosystems.
            {"\n\n"}
            We continuously research modern web technologies to deliver premium
            digital experiences for startups, enterprises, SaaS products, and
            large-scale platforms.
          </Typography>
        </DialogContent>

        {/* ACTIONS */}

        <DialogActions sx={{ p: 3 }}>
          <Button
            onClick={handleClose}
            variant="contained"
            sx={{
              borderRadius: "14px",

              px: 5,
              py: 1.3,

              fontWeight: "bold",

              background: "linear-gradient(to right,#2563eb,#7c3aed)",
            }}
          >
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default Blog;
