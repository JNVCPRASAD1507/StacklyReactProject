import React, { useState } from "react";

import {
  Container,
  Typography,
  TextField,
  Button,
  Box,
  Paper,
  Avatar,
} from "@mui/material";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Message Submitted Successfully");

    setFormData({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <Container
      maxWidth="xl"
      sx={{
        margin:0,
        py: 10,
        minHeight: "100vh",
        //  background:
        //         "rgba(59,130,246,0.25)",
        background:
              "linear-gradient(135deg,#0f172a,#1e293b)",

        display: "flex",
        alignItems: "center",
      }}
    >
      <Box
        sx={{
          display: "flex",

          flexDirection: {
            xs: "column",
            md: "row",
          },

          gap: 5,
          

          width: "100%",

          alignItems: "stretch",
        }}
      >
        {/* LEFT SIDE */}

        <Paper
          elevation={10}
          sx={{
            flex: 1,

            p: {
              xs: 4,
              md: 6,
            },

            borderRadius: "35px",

            background:
              "linear-gradient(135deg,#0f172a,#1e293b)",

            color: "#fff",

            position: "relative",

            overflow: "hidden",

            minHeight: {
              xs: "auto",
              md: "900px",
            },
          }}
        >
          {/* BACKGROUND GLOW */}

          <Box
            sx={{
              position: "absolute",

              width: "350px",
              height: "350px",

              borderRadius: "50%",

              background:
                "rgba(59,130,246,0.25)",

              top: "-120px",
              right: "-120px",

              filter: "blur(70px)",
            }}
          />

          {/* CONTENT */}

          <Box
            sx={{
              position: "relative",
              zIndex: 2,
            }}
          >
            {/* HEADING */}

            <Typography
              variant="h2"
              sx={{
                fontWeight: "bold",

                lineHeight: 1.1,

                mb: 4,

                fontSize: {
                  xs: "2.5rem",
                  md: "4rem",
                },
              }}
            >
              Trusted By
              <br />
              Modern Businesses
            </Typography>

            {/* DESCRIPTION */}

            <Typography
              sx={{
                fontSize: "1.05rem",

                lineHeight: 2,

                color:
                  "rgba(255,255,255,0.82)",

                mb: 5,
              }}
            >
              StacklyTech has helped startups,
              enterprises, agencies, and modern
              businesses build scalable React.js
              applications, admin dashboards,
              responsive frontend systems,
              cloud-ready architectures, and
              premium digital platforms.

              <br />
              <br />

              We specialize in modern frontend
              engineering using React.js,
              Material UI, Context API, REST
              APIs, animations, performance
              optimization, and responsive UI
              ecosystems.

              <br />
              <br />

              Our engineering team focuses on
              scalable architecture, reusable
              component systems, clean UI/UX,
              accessibility, mobile-first
              development, and enterprise-grade
              frontend experiences.
            </Typography>

            {/* STATS */}

            <Box
              sx={{
                display: "flex",

                flexWrap: "wrap",

                gap: 4,

                mb: 6,
              }}
            >
              <Box>
                <Typography
                  variant="h3"
                  sx={{
                    fontWeight: "bold",

                    color: "#60a5fa",
                  }}
                >
                  250+
                </Typography>

                <Typography
                  sx={{
                    color:
                      "rgba(255,255,255,0.7)",
                  }}
                >
                  Projects Delivered
                </Typography>
              </Box>

              <Box>
                <Typography
                  variant="h3"
                  sx={{
                    fontWeight: "bold",

                    color: "#60a5fa",
                  }}
                >
                  120+
                </Typography>

                <Typography
                  sx={{
                    color:
                      "rgba(255,255,255,0.7)",
                  }}
                >
                  Happy Clients
                </Typography>
              </Box>

              <Box>
                <Typography
                  variant="h3"
                  sx={{
                    fontWeight: "bold",

                    color: "#60a5fa",
                  }}
                >
                  5★
                </Typography>

                <Typography
                  sx={{
                    color:
                      "rgba(255,255,255,0.7)",
                  }}
                >
                  Client Ratings
                </Typography>
              </Box>
            </Box>

            {/* CLIENT REVIEWS */}

            <Typography
              variant="h4"
              sx={{
                fontWeight: "bold",

                mb: 3,
              }}
            >
              Client Reviews
            </Typography>

            <Box
              sx={{
                display: "flex",

                flexDirection: "column",

                gap: 3,
              }}
            >
              {/* REVIEW 1 */}

              <Box
                sx={{
                  display: "flex",

                  gap: 2,

                  alignItems: "flex-start",

                  background:
                    "rgba(255,255,255,0.08)",

                  p: 2.5,

                  borderRadius: "20px",

                  backdropFilter: "blur(10px)",

                  transition: "0.4s",

                  "&:hover": {
                    transform:
                      "translateX(8px)",
                  },
                }}
              >
                <Avatar
                  sx={{
                    bgcolor: "#2563eb",
                  }}
                >
                  A
                </Avatar>

                <Box>
                  <Typography fontWeight="bold">
                    Arjun Reddy
                  </Typography>

                  <Typography
                    sx={{
                      color:
                        "rgba(255,255,255,0.7)",

                      mt: 1,
                    }}
                  >
                    "Excellent frontend
                    architecture, modern UI
                    systems, and very clean
                    React implementation."
                  </Typography>
                </Box>
              </Box>

              {/* REVIEW 2 */}

              <Box
                sx={{
                  display: "flex",

                  gap: 2,

                  alignItems: "flex-start",

                  background:
                    "rgba(255,255,255,0.08)",

                  p: 2.5,

                  borderRadius: "20px",

                  backdropFilter: "blur(10px)",

                  transition: "0.4s",

                  "&:hover": {
                    transform:
                      "translateX(8px)",
                  },
                }}
              >
                <Avatar
                  sx={{
                    bgcolor: "#7c3aed",
                  }}
                >
                  S
                </Avatar>

                <Box>
                  <Typography fontWeight="bold">
                    Sneha Sharma
                  </Typography>

                  <Typography
                    sx={{
                      color:
                        "rgba(255,255,255,0.7)",

                      mt: 1,
                    }}
                  >
                    "Professional UI/UX systems
                    and highly responsive
                    cross-device frontend
                    layouts."
                  </Typography>
                </Box>
              </Box>

              {/* REVIEW 3 */}

              <Box
                sx={{
                  display: "flex",

                  gap: 2,

                  alignItems: "flex-start",

                  background:
                    "rgba(255,255,255,0.08)",

                  p: 2.5,

                  borderRadius: "20px",

                  backdropFilter: "blur(10px)",

                  transition: "0.4s",

                  "&:hover": {
                    transform:
                      "translateX(8px)",
                  },
                }}
              >
                <Avatar
                  sx={{
                    bgcolor: "#0ea5e9",
                  }}
                >
                  R
                </Avatar>

                <Box>
                  <Typography fontWeight="bold">
                    Rahul Verma
                  </Typography>

                  <Typography
                    sx={{
                      color:
                        "rgba(255,255,255,0.7)",

                      mt: 1,
                    }}
                  >
                    "Delivered scalable React
                    applications with excellent
                    performance optimization and
                    modern engineering
                    practices."
                  </Typography>
                </Box>
              </Box>
            </Box>

            {/* CLIENT RESPONSE SECTION */}

            <Box
              sx={{
                mt: 6,

                p: 4,

                borderRadius: "25px",

                background:
                  "rgba(255,255,255,0.06)",

                border:
                  "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <Typography
                variant="h5"
                sx={{
                  fontWeight: "bold",

                  mb: 2,
                }}
              >
                Client Responses
              </Typography>

              <Typography
                sx={{
                  color:
                    "rgba(255,255,255,0.75)",

                  lineHeight: 2,
                }}
              >
                Clients frequently contact us
                for scalable frontend systems,
                responsive React.js
                applications, enterprise
                dashboards, cloud-ready
                architecture, premium UI/UX
                systems, and modern web
                engineering solutions.

                <br />
                <br />

                We maintain long-term client
                relationships through
                engineering quality,
                transparent communication,
                optimized performance, and
                professional development
                standards.
              </Typography>
            </Box>
          </Box>
        </Paper>

        {/* RIGHT SIDE */}

        <Paper
        //   elevation={10}
          sx={{
            flex: 1,

            p: {
              xs: 4,
              md: 6,
            },

            borderRadius: "35px",

            background:
              "rgb(255, 255, 255)",

            backdropFilter: "blur(18px)",

            border:
              "1px solid rgba(255,255,255,0.15)",

            display: "flex",

            flexDirection: "column",

            justifyContent: "center",

            minHeight: {
              xs: "auto",
              md: "900px",
            },
          }}
        >
          <Typography
            variant="h3"
            sx={{
              fontWeight: "bold",

              textAlign: "center",

              mb: 2,

              background:
                "linear-gradient(to right,#2563eb,#7c3aed)",

              WebkitBackgroundClip: "text",

              WebkitTextFillColor:
                "transparent",
            }}
          >
            Contact Us
          </Typography>

          <Typography
            sx={{
              textAlign: "center",

              color: "#666",

              mb: 5,

              lineHeight: 1.8,
            }}
          >
            Contact us for project enquiries,
            scalable web applications, frontend
            engineering, dashboard systems, and
            modern React.js development
            solutions.
          </Typography>

          {/* FORM */}

          <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{
              display: "flex",

              flexDirection: "column",

              gap: 3,
            }}
          >
            <TextField
              label="Enter Your Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              fullWidth

              sx={{
                "& .MuiOutlinedInput-root":
                  {
                    borderRadius: "15px",
                  },
              }}
            />

            <TextField
              label="Enter Your Email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              fullWidth

              sx={{
                "& .MuiOutlinedInput-root":
                  {
                    borderRadius: "15px",
                  },
              }}
            />

            <TextField
              label="Enter Message"
              multiline
              rows={6}
              name="message"
              value={formData.message}
              onChange={handleChange}
              fullWidth

              sx={{
                "& .MuiOutlinedInput-root":
                  {
                    borderRadius: "15px",
                  },
              }}
            />

            <Button
              type="submit"
              variant="contained"
              size="large"

              sx={{
                py: 1.8,

                borderRadius: "15px",

                fontWeight: "bold",

                background:
                  "linear-gradient(to right,#2563eb,#7c3aed)",

                transition: "0.4s",

                "&:hover": {
                  transform:
                    "translateY(-4px)",

                  boxShadow:
                    "0 15px 30px rgba(0,0,0,0.2)",
                },
              }}
            >
              Send Message
            </Button>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
};

export default Contact;