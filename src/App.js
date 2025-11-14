import React, { useState } from "react";
import {
  Box,
  CssBaseline,
  AppBar,
  Toolbar,
  Typography,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Grid,
  Paper,
  useTheme,
  useMediaQuery,
  Divider,
} from "@mui/material";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
  Legend,
  ResponsiveContainer,
} from "recharts";

import { DataGrid } from "@mui/x-data-grid";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { StaticDatePicker } from "@mui/x-date-pickers/StaticDatePicker";

/* ------------------------------------------------------------------- */
/* STYLE SYSTEM */
/* ------------------------------------------------------------------- */

const cardStyle = {
  p: 2,
  borderRadius: 2,
  backgroundColor: "#fff",
  border: "1px solid #eee",
  boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
};

const text = {
  title: { fontSize: "1.1rem", fontWeight: 600, mb: 1.5 },
  subtitle: { fontSize: "0.9rem", fontWeight: 500, color: "#555" },
  number: { fontSize: "1.6rem", fontWeight: 700 },
};

/* ------------------------------------------------------------------- */
/* DATA */
/* ------------------------------------------------------------------- */

const lineData = [
  { name: "Jan", users: 400, sales: 240 },
  { name: "Feb", users: 300, sales: 139 },
  { name: "Mar", users: 200, sales: 980 },
  { name: "Apr", users: 278, sales: 390 },
  { name: "May", users: 189, sales: 480 },
  { name: "Jun", users: 239, sales: 380 },
];

const barData = [
  { name: "Q1", revenue: 4000, profit: 2400 },
  { name: "Q2", revenue: 3000, profit: 1398 },
  { name: "Q3", revenue: 2000, profit: 9800 },
  { name: "Q4", revenue: 2780, profit: 3908 },
];

const tableRows = [
  { id: 1, name: "Product A", status: "Active", sales: 320, revenue: "$4,200" },
  { id: 2, name: "Product B", status: "Inactive", sales: 150, revenue: "$1,900" },
  { id: 3, name: "Product C", status: "Active", sales: 210, revenue: "$2,800" },
  { id: 4, name: "Product D", status: "Pending", sales: 90, revenue: "$900" },
];

const tableCols = [
  { field: "name", headerName: "Product Name", flex: 1 },
  { field: "status", headerName: "Status", flex: 1 },
  { field: "sales", headerName: "Sales", flex: 1 },
  { field: "revenue", headerName: "Revenue", flex: 1 },
];

const drawerWidth = 200;
const rightSidebarWidth = 300;

/* ------------------------------------------------------------------- */
/* MAIN COMPONENT */
/* ------------------------------------------------------------------- */

export default function Dashboard() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [date, setDate] = useState(new Date());

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />

      {/* HEADER */}
      <AppBar position="fixed" sx={{ backgroundColor: "#1976d2", zIndex: 2000 }}>
        <Toolbar>
          <Typography variant="h6" fontWeight="bold">
            Analytics Dashboard
          </Typography>
        </Toolbar>
      </AppBar>

      {/* LEFT SIDEBAR */}
      <Drawer
        variant={isMobile ? "temporary" : "permanent"}
        open
        sx={{
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            backgroundColor: "#0d47a1",
            color: "#fff",
            borderRight: "none",
          },
        }}
      >
        <Toolbar />
        <List>
          {["Overview", "Reports", "Users", "Settings"].map((text) => (
            <ListItem button key={text}>
              <ListItemText
                primary={text}
                primaryTypographyProps={{ fontSize: "0.9rem", fontWeight: 500 }}
              />
            </ListItem>
          ))}
        </List>
      </Drawer>

      {/* MAIN CONTENT */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 2.2,
          mt: 7,
          ml: { sm: `${drawerWidth}px` },

          /* ⭐ THE REAL FIX — give proper space to avoid large gap */
          width: {
            sm: `calc(100% - ${drawerWidth + rightSidebarWidth}px)`,
          },

          transition: "width 0.3s ease",
        }}
      >
        {/* KPI CARDS */}
        <Grid container spacing={2}>
          {[
            { label: "Total Users", value: "12,540" },
            { label: "Active Sessions", value: "876" },
            { label: "Revenue", value: "$45,320" },
            { label: "Conversion Rate", value: "3.2%" },
          ].map((item, i) => (
            <Grid item xs={12} sm={6} md={3} key={i}>
              <Paper sx={{ ...cardStyle, textAlign: "center" }}>
                <Typography sx={text.subtitle}>{item.label}</Typography>
                <Typography sx={text.number}>{item.value}</Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>

        {/* CHARTS */}
        <Grid container spacing={2} sx={{ mt: 1 }}>
          {/* LINE CHART */}
          <Grid item xs={12} md={6}>
            <Paper sx={{ ...cardStyle, height: 320, display: "flex", flexDirection: "column" }}>
              <Typography sx={text.title}>Monthly Users & Sales</Typography>
              <Box sx={{ flexGrow: 1 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={lineData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="users" stroke="#1976d2" />
                    <Line type="monotone" dataKey="sales" stroke="#2e7d32" />
                  </LineChart>
                </ResponsiveContainer>
              </Box>
            </Paper>
          </Grid>

          {/* BAR CHART */}
          <Grid item xs={12} md={6}>
            <Paper sx={{ ...cardStyle, height: 320, display: "flex", flexDirection: "column" }}>
              <Typography sx={text.title}>Revenue vs Profit</Typography>
              <Box sx={{ flexGrow: 1 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={barData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="revenue" fill="#1976d2" />
                    <Bar dataKey="profit" fill="#2e7d32" />
                  </BarChart>
                </ResponsiveContainer>
              </Box>
            </Paper>
          </Grid>
        </Grid>

        {/* DATA GRID */}
        <Paper sx={{ ...cardStyle, mt: 2, height: 380 }}>
          <Typography sx={text.title}>Product Overview</Typography>
          <DataGrid
            rows={tableRows}
            columns={tableCols}
            pageSize={5}
            sx={{
              fontSize: "0.85rem",
              "& .MuiDataGrid-columnHeaders": {
                background: "#f5f5f5",
                fontSize: "0.9rem",
              },
            }}
          />
        </Paper>
      </Box>

      {/* RIGHT SIDEBAR */}
      <Box
        sx={{
          width: rightSidebarWidth,
          backgroundColor: "#fafafa",
          p: 2,
          borderLeft: "1px solid #eee",
          position: "fixed",
          top: 64,
          right: 0,
          height: "calc(100vh - 64px)",
          overflowY: "auto",
          display: { xs: "none", sm: "block" },
        }}
      >
        <Typography sx={text.title}>Calendar</Typography>
        <LocalizationProvider dateAdapter={AdapterDateFns}>
          <StaticDatePicker value={date} onChange={(v) => setDate(v)} />
        </LocalizationProvider>

        <Divider sx={{ my: 2 }} />

        <Typography sx={text.title}>Upcoming Tasks</Typography>

        {["UI Review", "API Update", "Client Demo", "Report Submission"].map((task, i) => (
          <Paper key={i} sx={{ ...cardStyle, mb: 2, p: 1.5 }}>
            <Typography>{task}</Typography>
            <Typography variant="caption" color="text.secondary">
              Due: Tomorrow
            </Typography>
          </Paper>
        ))}
      </Box>
    </Box>
  );
}
