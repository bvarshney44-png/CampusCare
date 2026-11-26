/**
 * CampusCare — Database Seed Script
 * Clears all existing data and inserts fresh dummy data with photos for testing
 */

require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const User = require("./models/User");
const Complaint = require("./models/Complaint");

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/campuscare";

// ─── DUMMY USERS ────────────────────────────────────────────────────────────
const USERS = [
  {
    name: "Admin User",
    email: "admin@campus.edu",
    password: "admin123",
    role: "admin",
    department: "Administration",
  },
  {
    name: "Priya Sharma",
    email: "priya@campus.edu",
    password: "student123",
    role: "student",
    department: "Computer Science",
  },
  {
    name: "Rahul Verma",
    email: "rahul@campus.edu",
    password: "student123",
    role: "student",
    department: "Electronics",
  },
  {
    name: "Ananya Singh",
    email: "ananya@campus.edu",
    password: "student123",
    role: "student",
    department: "Mechanical",
  },
];

// ─── DUMMY COMPLAINTS (with real public photo URLs) ──────────────────────────
const COMPLAINTS = [
  // PENDING
  {
    title: "Leaking Tap in Boys Restroom",
    category: "Plumbing",
    building: "AB-1",
    roomNumber: "Ground Floor Restroom",
    description:
      "The cold water tap in the boys restroom on the ground floor has been leaking continuously since Monday. Water is pooling on the floor creating a slip hazard.",
    urgency: "high",
    status: "pending",
    resolutionNote: "",
    imageUrl:
      "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&q=80",
    studentName: "Priya Sharma",
    studentEmail: "priya@campus.edu",
  },
  {
    title: "Ceiling Fan Not Working",
    category: "Electrical",
    building: "AB-3",
    roomNumber: "Room 301",
    description:
      "The ceiling fan in classroom 301 stopped working completely. The room gets very hot during afternoon classes. All students are uncomfortable.",
    urgency: "medium",
    status: "pending",
    resolutionNote: "",
    imageUrl:
      "https://images.unsplash.com/photo-1597848212624-a19eb35e2651?w=800&q=80",
    studentName: "Rahul Verma",
    studentEmail: "rahul@campus.edu",
  },
  {
    title: "Wi-Fi Not Working on 2nd Floor",
    category: "Internet/Wi-Fi",
    building: "AB-5",
    roomNumber: "2nd Floor Corridor",
    description:
      "The Wi-Fi access point on the 2nd floor of AB-5 is not working. Students cannot connect to the campus internet for online assignments and attendance.",
    urgency: "high",
    status: "pending",
    resolutionNote: "",
    imageUrl:
      "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&q=80",
    studentName: "Ananya Singh",
    studentEmail: "ananya@campus.edu",
  },
  {
    title: "Broken Classroom Chairs",
    category: "Furniture",
    building: "AB-2",
    roomNumber: "Room 204",
    description:
      "Three chairs in room 204 have broken legs and are unsafe to sit on. Students are forced to stand or share chairs during lectures.",
    urgency: "low",
    status: "pending",
    resolutionNote: "",
    imageUrl:
      "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=800&q=80",
    studentName: "Priya Sharma",
    studentEmail: "priya@campus.edu",
  },

  // IN PROGRESS
  {
    title: "AC Unit Blowing Hot Air",
    category: "Appliance",
    building: "AB-2",
    roomNumber: "Room 102",
    description:
      "The air conditioning unit in room 102 is blowing hot air instead of cooling. Temperature in the room is unbearable during afternoon sessions.",
    urgency: "emergency",
    status: "in_progress",
    resolutionNote:
      "Technician from facilities team has been dispatched. Replacement parts are being arranged.",
    imageUrl:
      "https://images.unsplash.com/photo-1587131782738-de30ea91a542?w=800&q=80",
    studentName: "Rahul Verma",
    studentEmail: "rahul@campus.edu",
  },
  {
    title: "Washroom Not Being Cleaned Regularly",
    category: "Cleanliness",
    building: "AB-4",
    roomNumber: "3rd Floor Washroom",
    description:
      "The washroom on the 3rd floor of AB-4 has not been cleaned for over 2 days. Bins are overflowing and there is a strong odor. Immediate cleaning required.",
    urgency: "high",
    status: "in_progress",
    resolutionNote:
      "Housekeeping supervisor has been informed. Deep cleaning scheduled for tomorrow morning.",
    imageUrl:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    studentName: "Ananya Singh",
    studentEmail: "ananya@campus.edu",
  },

  // RESOLVED
  {
    title: "Projector Not Displaying in Lab",
    category: "Electrical",
    building: "AB-6",
    roomNumber: "Computer Lab 1",
    description:
      "The projector in Computer Lab 1 was not displaying anything on the screen. HDMI cable appeared to be faulty.",
    urgency: "medium",
    status: "resolved",
    resolutionNote:
      "HDMI cable replaced and projector recalibrated. Issue fully resolved.",
    imageUrl:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80",
    studentName: "Priya Sharma",
    studentEmail: "priya@campus.edu",
  },
  {
    title: "Water Dispenser Empty for 3 Days",
    category: "Appliance",
    building: "Library",
    roomNumber: "Reading Hall",
    description:
      "The water dispenser near the reading hall in the library has been empty for 3 days. Students have no access to drinking water in that area.",
    urgency: "medium",
    status: "resolved",
    resolutionNote:
      "Water refill completed. Dispenser is working and sanitized.",
    imageUrl:
      "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80",
    studentName: "Rahul Verma",
    studentEmail: "rahul@campus.edu",
  },

  // REJECTED
  {
    title: "Vending Machine Not Accepting Coins",
    category: "Others",
    building: "AB-9",
    roomNumber: "Ground Floor Lobby",
    description:
      "The vending machine in the lobby of AB-9 is not accepting coins. This is a student convenience issue.",
    urgency: "low",
    status: "rejected",
    resolutionNote:
      "Vending machine is managed by a private vendor, not within campus maintenance scope. Please contact the vendor directly.",
    imageUrl:
      "https://images.unsplash.com/photo-1612539465863-3b85a30ee4a3?w=800&q=80",
    studentName: "Ananya Singh",
    studentEmail: "ananya@campus.edu",
  },
];

async function seed() {
  try {
    console.log("🔗 Connecting to MongoDB...");
    await mongoose.connect(MONGODB_URI);
    console.log("✅ Connected to MongoDB\n");

    // ── Clear existing data ─────────────────────────────────────────────────
    console.log("🗑️  Clearing existing data...");
    await User.deleteMany({});
    await Complaint.deleteMany({});
    console.log("   Users cleared");
    console.log("   Complaints cleared\n");

    // ── Seed users ──────────────────────────────────────────────────────────
    console.log("👤 Creating users...");
    for (const u of USERS) {
      const salt = await bcrypt.genSalt(10);
      const hashed = await bcrypt.hash(u.password, salt);
      await User.create({ ...u, password: hashed });
      console.log(
        `   ✅ ${u.role.toUpperCase()} — ${u.name} (${u.email}) | password: ${u.password}`
      );
    }

    // ── Seed complaints ─────────────────────────────────────────────────────
    console.log("\n📋 Creating complaints...");
    for (const c of COMPLAINTS) {
      await Complaint.create(c);
      const photoTag = c.imageUrl ? "📷" : "  ";
      console.log(`   ✅ ${photoTag} [${c.status.toUpperCase()}] ${c.title}`);
    }

    console.log("\n════════════════════════════════════════");
    console.log("🎉 Seed complete! Database is ready.\n");
    console.log("📌 LOGIN CREDENTIALS:");
    console.log("   Admin   → admin@campus.edu   / admin123");
    console.log("   Student → priya@campus.edu   / student123");
    console.log("   Student → rahul@campus.edu   / student123");
    console.log("   Student → ananya@campus.edu  / student123");
    console.log("════════════════════════════════════════\n");
  } catch (err) {
    console.error("❌ Seed failed:", err.message);
  } finally {
    await mongoose.disconnect();
    console.log("🔌 Disconnected from MongoDB");
  }
}

seed();
