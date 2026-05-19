import React, { useState } from "react";

import { Link } from "react-router-dom";

import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";

const Navbar = () => {
  const [openMenu, setOpenMenu] = useState(false);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Projects", path: "/projects" },
    { name: "Blog", path: "/blog" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      {/* NAVBAR */}

      <AppBar
        position="sticky"
        sx={{
          background: "rgba(15,23,42,0.75)",

          backdropFilter: "blur(12px)",

          WebkitBackdropFilter: "blur(12px)",

          borderBottom:
            "1px solid rgba(255,255,255,0.08)",

          boxShadow: "none",
        }}
      >
        <Toolbar
          sx={{
            display: "flex",
            justifyContent: "space-between",

            py: 1,
          }}
        >
          {/* LOGO */}

          <Typography
            variant="h5"
            sx={{
              fontWeight: "bold",

              letterSpacing: "1px",

              background:
                "linear-gradient(to right,#3b82f6,#8b5cf6)",

              WebkitBackgroundClip: "text",

              WebkitTextFillColor: "transparent",
            }}
          >
            StacklyTech
          </Typography>

          {/* DESKTOP MENU */}

          <Box
            sx={{
              display: {
                xs: "none",
                md: "flex",
              },

              gap: 2,
            }}
          >
            {navItems.map((item) => (
              <Button
                key={item.name}
                color="inherit"
                component={Link}
                to={item.path}
                sx={{
                  fontWeight: 600,

                  position: "relative",

                  "&::after": {
                    content: '""',

                    position: "absolute",

                    width: "0%",

                    height: "2px",

                    left: 0,
                    bottom: 0,

                    background:
                      "linear-gradient(to right,#3b82f6,#8b5cf6)",

                    transition: "0.3s",
                  },

                  "&:hover::after": {
                    width: "100%",
                  },
                }}
              >
                {item.name}
              </Button>
            ))}
          </Box>

          {/* MOBILE MENU ICON */}

          <IconButton
            sx={{
              display: {
                xs: "flex",
                md: "none",
              },

              color: "#fff",
            }}
            onClick={() => setOpenMenu(true)}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* MOBILE DRAWER */}

      <Drawer
        anchor="right"
        open={openMenu}
        onClose={() => setOpenMenu(false)}
      >
        <Box
          sx={{
            width: 260,
            height: "100%",

            background:
              "linear-gradient(135deg,#0f172a,#111827)",

            color: "#fff",

            pt: 4,
          }}
        >
          {/* LOGO */}

          <Typography
            variant="h5"
            sx={{
              textAlign: "center",

              fontWeight: "bold",

              mb: 4,

              background:
                "linear-gradient(to right,#3b82f6,#8b5cf6)",

              WebkitBackgroundClip: "text",

              WebkitTextFillColor: "transparent",
            }}
          >
            StacklyTech
          </Typography>

          {/* MOBILE NAV ITEMS */}

          <List>
            {navItems.map((item) => (
              <ListItem
                key={item.name}
                disablePadding
              >
                <ListItemButton
                  component={Link}
                  to={item.path}
                  onClick={() => setOpenMenu(false)}
                  sx={{
                    py: 2,

                    "&:hover": {
                      background:
                        "rgba(255,255,255,0.08)",
                    },
                  }}
                >
                  <ListItemText
                    primary={item.name}

                    primaryTypographyProps={{
                      fontSize: "1rem",
                      fontWeight: 500,
                    }}
                  />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    </>
  );
};

export default Navbar;