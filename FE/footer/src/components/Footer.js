import {
  Box,
  Container,
  Grid,
  Typography,
  IconButton,
  TextField,
  Button,
  Link as MuiLink,
} from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";

const Footer = () => {

  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "primary.main",
        color: "primary.contrastText",
        py: { xs: 4, md: 6 },
        mt: 6,
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Typography variant="h6" component="div" sx={{ fontWeight: 700 }}>
              TasteLink
            </Typography>
            <Typography variant="body2" sx={{ mt: 1, opacity: 0.95 }}>
              TasteLink — connecting suppliers and food lovers. Fresh products,
              reliable suppliers, and a quick shopping experience.
            </Typography>

            <Box sx={{ mt: 2, display: "flex", gap: 1 }}>
              <IconButton
                aria-label="facebook"
                color="inherit"
                size="small"
                href="#"
              >
                <FacebookIcon />
              </IconButton>
              <IconButton
                aria-label="twitter"
                color="inherit"
                size="small"
                href="#"
              >
                <TwitterIcon />
              </IconButton>
              <IconButton
                aria-label="instagram"
                color="inherit"
                size="small"
                href="#"
              >
                <InstagramIcon />
              </IconButton>
              <IconButton
                aria-label="linkedin"
                color="inherit"
                size="small"
                href="#"
              >
                <LinkedInIcon />
              </IconButton>
            </Box>
          </Grid>

          <Grid item xs={6} sm={4} md={2}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
              Quick Links
            </Typography>
            <Box sx={{ mt: 1, display: "flex", flexDirection: "column", gap: 0.5 }}>
              <MuiLink href="#" color="inherit" underline="hover" variant="body2">
                Home
              </MuiLink>
              <MuiLink href="#" color="inherit" underline="hover" variant="body2">
                Catalogue
              </MuiLink>
              <MuiLink href="#" color="inherit" underline="hover" variant="body2">
                Suppliers
              </MuiLink>
              <MuiLink href="#" color="inherit" underline="hover" variant="body2">
                Orders
              </MuiLink>
            </Box>
          </Grid>

          {/* Support */}
          <Grid item xs={6} sm={4} md={3}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
              Support
            </Typography>
            <Box sx={{ mt: 1, display: "flex", flexDirection: "column", gap: 0.5 }}>
              <MuiLink href="#" color="inherit" underline="hover" variant="body2">
                Help Center
              </MuiLink>
              <MuiLink href="#" color="inherit" underline="hover" variant="body2">
                Terms &amp; Privacy
              </MuiLink>
              <MuiLink href="mailto:support@tastelink.example" color="inherit" underline="hover" variant="body2">
                support@tastelink.com
              </MuiLink>
            </Box>
          </Grid>
        </Grid>

        <Box
          sx={{
            borderTop: "1px solid rgba(255,255,255,0.12)",
            mt: { xs: 3, md: 4 },
            pt: 2,
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
          }}
        >
          <Typography variant="body2" sx={{ opacity: 0.9 }}>
            © {new Date().getFullYear()} TasteLink. All rights reserved.
          </Typography>

          <Box sx={{ display: "flex", gap: 2 }}>
            <MuiLink href="#" color="inherit" underline="hover" variant="body2">
              Privacy
            </MuiLink>
            <MuiLink href="#" color="inherit" underline="hover" variant="body2">
              Cookies
            </MuiLink>
            <MuiLink href="#" color="inherit" underline="hover" variant="body2">
              Contact
            </MuiLink>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
