"use client";

import Image from "next/image";
import React, { useState } from "react";

// Images
import bgImage from "../../../public/images/bg.png";
import logoImage from "../../../public/images/logo.png";
import roadImage from "../../../public/images/road.png";
import sb2Image from "../../../public/images/sb2.png";
import libImage from "../../../public/images/Liberal-professions.png";
import govImage from "../../../public/images/Government.png";
import financeImage from "../../../public/images/Finance.png";

// MUI Components
import {
  AppBar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Divider,
  Drawer,
  Grid,
  IconButton,
  InputAdornment,
  Menu,
  MenuItem,
  Paper,
  Select,
  Stack,
  TextField,
  Toolbar,
  Typography,
  useMediaQuery,
} from "@mui/material";

import { alpha, useTheme } from "@mui/material/styles";

// Icons
import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import DiamondOutlinedIcon from "@mui/icons-material/DiamondOutlined";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import VisibilityIcon from "@mui/icons-material/Visibility";
import BarChartIcon from "@mui/icons-material/BarChart";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import InstagramIcon from "@mui/icons-material/Instagram";
import GitHubIcon from "@mui/icons-material/GitHub";
import YouTubeIcon from "@mui/icons-material/YouTube";

// i18n
import {
  useChangeLocale,
  useCurrentLocale,
  useI18n,
  useScopedI18n,
} from "@/locales/client";


const TEAL = "#1a6b5a";
const TEAL_DARK = "#145047";
const GOLD = "#c8a84b";

// ─── Navbar ─────────────────────────────────────────────────────────────

export function Navbar() {
  const t = useI18n();
  const changeLocale = useChangeLocale();
  const locale = useCurrentLocale();

  const muiTheme = useTheme();
  const isMobile = useMediaQuery(muiTheme.breakpoints.down("md"));

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [dataAnchor, setDataAnchor] = useState<null | HTMLElement>(null);

  const handleChange = (value: string) => {
    changeLocale(value as "en" | "fr" | "ar");
  };

  const navLinks = (
    <>
      <Button color="inherit">{t("nav.maps")}</Button>
      <Button color="inherit">{t("nav.geoapps")}</Button>
      <Button color="inherit" href="/about">{t("nav.about")}</Button>
      <Button color="inherit">{t("nav.register")}</Button>
      <Button color="inherit">{t("nav.signIn")}</Button>
    </>
  );

  return (
    <AppBar position="sticky">
      <Toolbar>
        <Image src={logoImage} alt="logo" width={120} priority />

        <Box sx={{ flexGrow: 1 }} />

        {isMobile ? (
          <>
            <IconButton color="inherit" onClick={() => setDrawerOpen(true)}>
              <MenuIcon />
            </IconButton>
            <Drawer
              anchor={locale === "ar" ? "left" : "right"}
              open={drawerOpen}
              onClose={() => setDrawerOpen(false)}
            >
              <Box sx={{ width: 250, p: 2 }}>
                <Stack spacing={2}>
                  {navLinks}
                  <Select
                    value={locale}
                    size="small"
                    fullWidth
                    onChange={(e) =>
                      handleChange(e.target.value as string)
                    }
                  >
                    <MenuItem value="en">English</MenuItem>
                    <MenuItem value="fr">Français</MenuItem>
                    <MenuItem value="ar">العربية</MenuItem>
                  </Select>
                </Stack>
              </Box>
            </Drawer>
          </>
        ) : (
          <Stack direction="row" spacing={2} alignItems="center">
            <Button
              color="inherit"
              endIcon={<ExpandMoreIcon />}
              onClick={(e) => setDataAnchor(e.currentTarget)}
            >
              {t("nav.data")}
            </Button>
            <Menu
              anchorEl={dataAnchor}
              open={Boolean(dataAnchor)}
              onClose={() => setDataAnchor(null)}
            >
              <MenuItem>{t("nav.layers")}</MenuItem>
              <MenuItem>{t("nav.maps")}</MenuItem>
            </Menu>

            {navLinks}

            <TextField
              size="small"
              placeholder={t("nav.search")}
              sx={{ bgcolor: "white", borderRadius: 1 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
              }}
            />

            <Select
              value={locale}
              size="small"
              onChange={(e) =>
                handleChange(e.target.value as string)
              }
              sx={{
                color: "white",
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: "white",
                },
                "& .MuiSvgIcon-root": { color: "white" },
              }}
            >
              <MenuItem value="en">EN</MenuItem>
              <MenuItem value="fr">FR</MenuItem>
              <MenuItem value="ar">AR</MenuItem>
            </Select>
          </Stack>
        )}
      </Toolbar>
    </AppBar>
  );
}

// ─── Hero Section ──────────────────────────────────────────────────────

function HeroSection() {
  const t = useScopedI18n("hero");

  return (
    <Box sx={{ position: "relative", height: { xs: 320, md: 420 } }}>
      <Image
        src={bgImage}
        alt="Background"
        fill
        priority
        style={{ objectFit: "cover" }}
      />

      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background: `linear-gradient(135deg, ${alpha(
            TEAL,
            0.8
          )}, ${alpha(TEAL_DARK, 0.9)})`,
        }}
      />

      <Container
        sx={{
          position: "relative",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          color: "white",
        }}
      >
        <Typography variant="h3">Geoweba</Typography>
        <Typography variant="h6" sx={{ mb: 3 }}>
          {t("tagline")}
        </Typography>
        <Button variant="outlined" sx={{ color: "#fff", borderColor: "#fff", width: "fit-content" }}>
          {t("getStarted")}
        </Button>
      </Container>
    </Box>
  );
}

// ─── How It Works ──────────────────────────────────────────────────────

function HowItWorks() {
  const t = useScopedI18n("howItWorks");

  const steps = [
    {
      badge: t("ingest.badge"),
      icon: <CloudUploadIcon sx={{ fontSize: 40, color: TEAL }} />,
      title: t("ingest.title"),
      desc: t("ingest.desc"),
    },
    {
      badge: t("visualize.badge"),
      icon: <VisibilityIcon sx={{ fontSize: 40, color: TEAL }} />,
      title: t("visualize.title"),
      desc: t("visualize.desc"),
    },
    {
      badge: t("analyse.badge"),
      icon: <BarChartIcon sx={{ fontSize: 40, color: TEAL }} />,
      title: t("analyse.title"),
      desc: t("analyse.desc"),
    },
  ];

  return (
    <Box sx={{ py: 8 }}>
      <Container>
        <Typography variant="h4" align="center" sx={{ mb: 6 }}>
          {t("title")}
        </Typography>
        <Grid container spacing={4}>
          {steps.map((step) => (
            <Grid item xs={12} md={4} key={step.title}>
              <Card sx={{ p: 3, textAlign: "center", height: "100%" }}>
                <Chip label={step.badge} sx={{ mb: 2 }} />
                {step.icon}
                <Typography variant="h6">{step.title}</Typography>
                <Typography color="text.secondary">
                  {step.desc}
                </Typography>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

// ─── Data Section ──────────────────────────────────────────────────────

function DataSection() {
  const t = useScopedI18n("data");

  const stats = [
    {
      icon: <DiamondOutlinedIcon sx={{ fontSize: 56 }} />,
      count: t("layers.count"),
      desc: t("layers.desc"),
      cta: t("layers.cta"),
    },
    {
      icon: <LocationOnIcon sx={{ fontSize: 56 }} />,
      count: t("maps.count"),
      desc: t("maps.desc"),
      cta: t("maps.cta"),
    },
  ];

  return (
    <Box sx={{ py: 8, bgcolor: "#fafafa" }}>
      <Container>
        <Typography variant="h4" align="center" sx={{ mb: 6 }}>
          {t("title")}
        </Typography>
        <Grid container spacing={4} justifyContent="center">
          {stats.map((item) => (
            <Grid item xs={12} md={5} key={item.count} textAlign="center">
              {item.icon}
              <Typography variant="h5">{item.count}</Typography>
              <Typography color="text.secondary">
                {item.desc}
              </Typography>
              <Button variant="contained" sx={{ mt: 2 }}>
                {item.cta}
              </Button>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

// ─── Features Section ──────────────────────────────────────────────────

function FeaturesSection() {
  return (
    <Box sx={{ py: 8, bgcolor: "#f8f9fa" }}>
      <Container>
        <Typography variant="h4" align="center" sx={{ mb: 6 }}>
          GeoApps
        </Typography>

        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 4, textAlign: "center" }}>
              <Image src={roadImage} alt="guide" style={{ width: "100%", height: "auto" }} />
              <Typography variant="h6" sx={{ mt: 2 }}>
                Company Creation Guide
              </Typography>
              <Typography color="text.secondary" sx={{ mb: 2 }}>
                Follow a step-by-step guide to company creation in Algeria.
              </Typography>
              <Button variant="contained">Discover The Guide</Button>
            </Paper>
          </Grid>

          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 4, textAlign: "center" }}>
              <Image src={sb2Image} alt="business" style={{ width: "100%", height: "auto" }} />
              <Typography variant="h6" sx={{ mt: 2 }}>
                Start a Business
              </Typography>
              <Typography color="text.secondary" sx={{ mb: 2 }}>
                Select the best location and analyze market opportunities.
              </Typography>
              <Stack direction="row" spacing={2} justifyContent="center">
                <Button variant="contained">Try It</Button>
                <Button variant="contained" color="error">
                  Demo
                </Button>
              </Stack>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

// ─── Featured Datasets ─────────────────────────────────────────────────

function FeaturedDatasets() {
  const t = useScopedI18n("featured");

  const datasets = [
    { title: t("datasets.liberalProfessions"), image: libImage },
    { title: t("datasets.governmentSupport"), image: govImage },
    { title: t("datasets.finance"), image: financeImage },
  ];

  return (
    <Box sx={{ py: 8 }}>
      <Container>
        <Typography variant="h4" align="center" sx={{ mb: 5 }}>
          {t("title")}
        </Typography>

        <Grid container spacing={4}>
          {datasets.map((d) => (
            <Grid item xs={12} sm={6} md={4} key={d.title}>
              <Card>
                <Box sx={{ position: "relative", height: 200 }}>
                  <Image
                    src={d.image}
                    alt={d.title}
                    fill
                    style={{ objectFit: "cover" }}
                  />
                </Box>
                <CardContent>
                  <Typography align="center">{d.title}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

// ─── GeoApps Section ───────────────────────────────────────────────────

function GeoAppsSection() {
  const t = useScopedI18n("geoapps");

  return (
    <Box sx={{ py: 8, bgcolor: "#f5f5f5" }}>
      <Container maxWidth="md">
        <Typography variant="h4" align="center" sx={{ mb: 6 }}>
          {t("title")}
        </Typography>
        <Stack spacing={6}>
          <Box textAlign="center">
            <Typography variant="h6">
              {t("companyGuide.title")}
            </Typography>
            <Typography color="text.secondary">
              {t("companyGuide.desc")}
            </Typography>
            <Button variant="contained" sx={{ mt: 2 }}>
              {t("companyGuide.cta")}
            </Button>
          </Box>

          <Divider />

          <Box textAlign="center">
            <Typography variant="h6">
              {t("startBusiness.title")}
            </Typography>
            <Typography color="text.secondary">
              {t("startBusiness.desc")}
            </Typography>
            <Stack direction="row" spacing={2} justifyContent="center" sx={{ mt: 2 }}>
              <Button variant="contained">
                {t("startBusiness.tryIt")}
              </Button>
              <Button variant="contained" color="error">
                {t("startBusiness.demo")}
              </Button>
            </Stack>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}

// ─── Footer ────────────────────────────────────────────────────────────

export function Footer() {
  const t = useScopedI18n("footer");

  const socials = [
    <FacebookIcon key="fb" />,
    <TwitterIcon key="tw" />,
    <LinkedInIcon key="li" />,
    <InstagramIcon key="ig" />,
    <GitHubIcon key="gh" />,
    <YouTubeIcon key="yt" />,
  ];

  return (
    <Box sx={{ bgcolor: TEAL, color: "white", py: 5 }}>
      <Container>
        <Stack direction="row" justifyContent="center" spacing={2}>
          {socials.map((icon, i) => (
            <IconButton key={i} sx={{ color: GOLD }}>
              {icon}
            </IconButton>
          ))}
        </Stack>
        <Typography align="center" variant="caption" sx={{ mt: 2, display: "block" }}>
          {t("copyright")}
        </Typography>
      </Container>
    </Box>
  );
}

// ─── Root Page ─────────────────────────────────────────────────────────

function GeowebaContent() {
  const locale = useCurrentLocale();

  return (
   <>
        <HeroSection />
        <HowItWorks />
        <DataSection />
        <FeaturesSection />
        <FeaturedDatasets />
        <GeoAppsSection />
        </>
  );
}

export default function GeowebaLandingPage() {
  return <GeowebaContent />;
}