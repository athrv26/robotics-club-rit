export const API_URL =
  import.meta.env.VITE_GOOGLE_SHEETS_API_URL?.trim() || "";
export const SITE_CONFIG = {
  clubName: "Robotics Club RIT",
  instituteName: "Rajarambapu Institute of Technology",
  department: "Mechatronics Department",
  location: "Robotics Lab",
  city: "Rajaramnagar, Islampur, Sangli, Maharashtra",
  region: "IN / MH",
  year: new Date().getFullYear()
};