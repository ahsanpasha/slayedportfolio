"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import {
  AppBar,
  Toolbar,
  IconButton,
  Drawer,
  Box,
  List,
  ListItem,
  ListItemButton,
  useMediaQuery,
  useTheme,
  Container
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();
  // Match standard desktop breakpoint logic if needed, or stick to md
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const navLinks = [
    { name: 'Home', href: '#Home' },
    { name: 'About', href: '#about' },
    { name: 'Project', href: '#Project' },
    { name: 'Services', href: '#Service' },
    { name: 'Pricing', href: '#Pricing' },
    { name: 'Blog', href: '#Blog' },
  ];

  // Drawer Content
  const drawer = (
    <Box
      sx={{
        width: 300, 
        height: '100%',
        bgcolor: '#0f0f0f', // Approx dark background based on context, or use default
        color: 'white',
        p: 2
      }}
      role="presentation"
      onClick={handleDrawerToggle}
    >
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
        <IconButton onClick={handleDrawerToggle} sx={{ color: 'white' }}>
          <CloseIcon />
        </IconButton>
      </Box>
       <ul role="list" className="nav-menu w-list-unstyled" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link href={link.href} className="nav-link" style={{ fontSize: '18px' }}>
                {link.name}
              </Link>
               <div className="line" style={{ transform: 'translate3d(0px, 0px, 0px) scale3d(0, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)', transformStyle: 'preserve-3d' }}></div>
            </li>
          ))}
      </ul>
      
      <Box sx={{ mt: 4 }}>
        <Link href="#Contact" className="primary-btn-wrap navber w-inline-block">
          <div className="text-wrap">
            <div className="button-text">Let’s Contact</div>
            <div className="button-text">Let’s Contact</div>
          </div>
          <div className="icon-wrapper">
             <img loading="lazy" src="https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67988202770fafd43db61996_arrow-right.svg" alt="" className="arrow-01" />
            <img loading="lazy" src="https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67988202770fafd43db61996_arrow-right.svg" alt="" className="arrow-01" />
          </div>
        </Link>
      </Box>
    </Box>
  );

  return (
    <div id="Home" className="page-wrapper">
      {/* 
        We use MUI AppBar but attempt to wrap it or style it to match existing layout.
        The existing layout heavily relies on `navbar` class for positioning (fixed/sticky presumably).
      */}
      <AppBar 
        position="fixed" 
        sx={{ 
          background: 'transparent', 
          boxShadow: 'none',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000, 
          padding: 0
        }}
        className="navbar" // Keep existing class for potential global styles
      >
        <div className="navbar-no-shadow-container w-nav" style={{ background: 'transparent' }}>
          <Container maxWidth="xl" className="container"> 
             <Toolbar disableGutters className="navbar-wrapper" sx={{ display: 'flex', justifyContent: 'space-between', padding: '0 !important' }}>
                
                {/* Logo Section */}
                <div className="navber-wrap">
                  <Link href="/" className="navbar-brand w-nav-brand">
                    <img
                      src="https://cdn.prod.website-files.com/679483819d9e3571bda6479b/6935633e2c49ab4956d267d1_Slayed.svg"
                      loading="lazy"
                      alt=""
                      className="image"
                    />
                  </Link>
                </div>

                {/* Desktop Menu */}
                <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center' }} className="nav-menu-wrapper">
                   <div className="navber-wrapper">
                    <ul role="list" className="nav-menu w-list-unstyled">
                      {navLinks.map((link) => (
                        <li key={link.name}>
                          <Link href={link.href} className="nav-link">
                            {link.name}
                          </Link>
                          <div className="line" style={{ transform: 'translate3d(0px, 0px, 0px) scale3d(0, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)', transformStyle: 'preserve-3d' }}></div>
                        </li>
                      ))}
                    </ul>
                   </div>
                </Box>

                {/* Desktop Action Button */}
                <Box sx={{ display: { xs: 'none', md: 'flex' } }} className="navber-menu-wrap">
                  <Link href="#Contact" className="primary-btn-wrap navber w-inline-block">
                    <div className="text-wrap">
                      <div className="button-text" style={{ transform: 'translate3d(0px, 0%, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)', transformStyle: 'preserve-3d' }}>Let’s Contact</div>
                      <div className="button-text" style={{ transform: 'translate3d(0px, 0%, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)', transformStyle: 'preserve-3d' }}>Let’s Contact</div>
                    </div>
                    <div className="icon-wrapper">
                      <img loading="lazy" src="https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67988202770fafd43db61996_arrow-right.svg" alt="" className="arrow-01" style={{ transform: 'translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)', transformStyle: 'preserve-3d' }} />
                      <img loading="lazy" src="https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67988202770fafd43db61996_arrow-right.svg" alt="" className="arrow-01" style={{ transform: 'translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)', transformStyle: 'preserve-3d' }} />
                    </div>
                  </Link>
                </Box>

                {/* Mobile Menu Icon */}
                <Box sx={{ display: { xs: 'flex', md: 'none' } }}>
                  <IconButton
                    color="inherit"
                    aria-label="open drawer"
                    edge="end"
                    onClick={handleDrawerToggle}
                    className="menu-button w-nav-button" // Keep class for potential styles
                    sx={{ p: 0 }}
                  >
                     <div style={{ width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                         <MenuIcon sx={{ fontSize: 30, color: 'white' }} />
                     </div>
                  </IconButton>
                </Box>

             </Toolbar>
          </Container>
        </div>
      </AppBar>

      {/* Mobile Drawer */}
      <nav>
        <Drawer
          anchor="right"
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true, // Better open performance on mobile.
          }}
          sx={{
            display: { xs: 'block', md: 'none' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: 300, bgcolor: '#0f0f0f' },
          }}
        >
          {drawer}
        </Drawer>
      </nav>
      
    </div>
  );
};

export default Navbar;
