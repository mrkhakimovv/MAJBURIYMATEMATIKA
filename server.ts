import { execSync } from "child_process";
import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { db } from "./src/server/db/index.js";
import { questions, users } from "./src/server/db/schema.js";

// Import modules
import bcrypt from "bcryptjs";
import { eq, desc, or, ilike } from "drizzle-orm";
import jwt from "jsonwebtoken";
import multer from "multer";
import TelegramBot from "node-telegram-bot-api";
import xlsx from "xlsx";

dotenv.config();

// Configs
const PORT = 3000;
const JWT_SECRET = process.env.JWT_SECRET || "majburiy_mathematics_secret_token";
const ADMIN_SECRET = process.env.ADMIN_SECRET || "M1971x1978#";
const BOT_TOKEN = process.env.BOT_TOKEN || "";
const ADMIN_CHAT_ID = process.env.ADMIN_CHAT_ID || "";

const app = express();
app.use(cors());
app.use(express.json({ limit: "20mb" }));
app.use(express.urlencoded({ limit: "20mb", extended: true }));

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 20 * 1024 * 1024 } });

// --- Bot Setup ---
let bot: TelegramBot | null = null;
if (BOT_TOKEN) {
  bot = new TelegramBot(BOT_TOKEN, { polling: true });
  bot.onText(/\/start/, (msg) => {
    const chatId = msg.chat.id;
    const opts = {
      reply_markup: {
        inline_keyboard: [
          [
            {
              text: "Majburiy Matematika ilovasiga kirish",
              web_app: { url: process.env.APP_URL || "https://ais-dev-o2m6ambwau5h37n5y6kjxy-188441935411.asia-southeast1.run.app" },
            },
          ],
        ],
      },
    };
    bot!.sendMessage(chatId, "Assalomu alaykum! Majburiy Matematika tizimiga xush kelibsiz. Quyidagi tugma orqali ilovaga kiring:", opts);
  });
}

function notifyAdmin(message: string) {
  if (bot && ADMIN_CHAT_ID) {
    bot.sendMessage(ADMIN_CHAT_ID, message).catch((e) => console.error("Failed to notify admin", e));
  }
}

// --- Middlewares ---
function authUser(req: express.Request, res: express.Response, next: express.NextFunction) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    (req as any).user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ error: "Invalid token" });
  }
}

function authAdmin(req: express.Request, res: express.Response, next: express.NextFunction) {
  authUser(req, res, () => {
    if (!(req as any).user.isAdmin) {
      res.status(403).json({ error: "Forbidden. Admin only." });
      return;
    }
    next();
  });
}

// --- API ROUTES ---

// 1. Auth 
app.post("/api/auth/register", async (req, res) => {
  try {
    const { fullName, phone, appUsername, appCode, telegramId, username } = req.body;
    
    // Check if username exists
    const existing = await db.select().from(users).where(eq(users.appUsername, appUsername)).get();
    if (existing) {
      res.status(400).json({ error: "Username already exists" });
      return;
    }

    const hashedCode = await bcrypt.hash(appCode, 10);
    const result = await db.insert(users).values({
      fullName,
      phone,
      appUsername,
      appCode: hashedCode,
      telegramId,
      username,
    }).returning().get();

    notifyAdmin(`🟢 Yangi foydalanuvchi: ${fullName} (@${appUsername})\nTelefon: ${phone}`);

    const token = jwt.sign({ id: result.id, isAdmin: result.isAdmin }, JWT_SECRET, { expiresIn: "30d" });
    res.json({ token, user: { id: result.id, appUsername, fullName, isAdmin: result.isAdmin } });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/auth/login", async (req, res) => {
  try {
    const { appUsername, appCode } = req.body;
    const user = await db.select().from(users).where(eq(users.appUsername, appUsername)).get();
    if (!user) {
      res.status(400).json({ error: "User not found" });
      return;
    }

    const isMatch = await bcrypt.compare(appCode, user.appCode);
    if (!isMatch) {
      res.status(400).json({ error: "Invalid password" });
      return;
    }

    const token = jwt.sign({ id: user.id, isAdmin: user.isAdmin }, JWT_SECRET, { expiresIn: "30d" });
    res.json({ token, user: { id: user.id, appUsername, fullName: user.fullName, isAdmin: user.isAdmin } });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/auth/admin", async (req, res) => {
  try {
    const { code } = req.body;
    if (code !== ADMIN_SECRET) {
      res.status(403).json({ error: "Invalid admin code" });
      return;
    }
    // Return a dummy admin token. We can also create a db entry if not exists, but for simplicity:
    const token = jwt.sign({ id: 0, isAdmin: true }, JWT_SECRET, { expiresIn: "1d" });
    res.json({ token });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/auth/me", authUser, async (req, res) => {
  try {
    const userId = (req as any).user.id;
    if (userId === 0) {
      res.json({ user: { isAdmin: true, fullName: "Admin" } });
      return;
    }
    const user = await db.select().from(users).where(eq(users.id, userId)).get();
    if (!user) {
      res.status(404).json({ error: "User not found" });
      return;
    }
    // omit appCode
    const { appCode, ...userData } = user;
    res.json({ user: userData });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// 2. Users
app.get("/api/users/rating", async (req, res) => {
  try {
    const allUsers = await db.select({
      id: users.id,
      fullName: users.fullName,
      appUsername: users.appUsername,
      totalCorrect: users.totalCorrect,
      totalTests: users.totalTests,
      avatarData: users.avatarData,
    }).from(users).orderBy(desc(users.totalCorrect)).limit(100).all();

    res.json(allUsers);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/users/check-username/:username", async (req, res) => {
  try {
    const u = await db.select().from(users).where(eq(users.appUsername, req.params.username)).get();
    res.json({ exists: !!u });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Update profile (cooldowns apply usually on frontend, but we enforce it lightly here)
app.patch("/api/users/:id", authUser, async (req, res) => {
  try {
    const userIdStr = req.params.id;
    const currentUserId = (req as any).user.id;
    const isAdminUser = (req as any).user.isAdmin;

    // Only self or admin
    if (currentUserId.toString() !== userIdStr && !isAdminUser) {
      res.status(403).json({ error: "Forbidden" });
      return;
    }

    const { fullName, appUsername, avatarData, totalCorrect, totalTests, timeSpent } = req.body;
    const updateData: any = {};
    if (fullName !== undefined) updateData.fullName = fullName;
    if (appUsername !== undefined) updateData.appUsername = appUsername;
    if (avatarData !== undefined) updateData.avatarData = avatarData;
    if (totalCorrect !== undefined) updateData.totalCorrect = totalCorrect;
    if (totalTests !== undefined) updateData.totalTests = totalTests;
    if (timeSpent !== undefined) updateData.timeSpent = timeSpent;

    await db.update(users).set(updateData).where(eq(users.id, parseInt(userIdStr))).execute();
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// 3. Questions
app.get("/api/questions/random", authUser, async (req, res) => {
  try {
    const qList = await db.select().from(questions).all();
    if (qList.length === 0) {
      res.json(null);
      return;
    }
    // Just simple random for now
    const q = qList[Math.floor(Math.random() * qList.length)];
    res.json(q);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// 4. Admin
app.post("/api/questions", authAdmin, async (req, res) => {
  try {
    const { text, difficulty, options, correctIndex, imageData } = req.body;
    await db.insert(questions).values({
      text, difficulty, options, correctIndex, imageData
    }).execute();
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/admin/questions", authAdmin, async (req, res) => {
  try {
    const list = await db.select().from(questions).orderBy(desc(questions.createdAt)).all();
    res.json(list);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.delete("/api/questions/:id", authAdmin, async (req, res) => {
  try {
    await db.delete(questions).where(eq(questions.id, parseInt(req.params.id))).execute();
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/admin/stats", authAdmin, async (req, res) => {
  try {
    const allUsers = await db.select().from(users).all();
    const allTestsTaken = allUsers.reduce((sum, u) => sum + u.totalTests, 0);
    const allCorrect = allUsers.reduce((sum, u) => sum + u.totalCorrect, 0);
    
    res.json({
      totalUsers: allUsers.length,
      totalTestsTaken: allTestsTaken,
      totalCorrect: allCorrect
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/admin/users", authAdmin, async (req, res) => {
  try {
    const list = await db.select().from(users).orderBy(desc(users.createdAt)).all();
    res.json(list.map(u => ({ ...u, appCode: undefined })));
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.delete("/api/admin/users/:id", authAdmin, async (req, res) => {
  try {
    await db.delete(users).where(eq(users.id, parseInt(req.params.id))).execute();
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.patch("/api/admin/users/:id", authAdmin, async (req, res) => {
  try {
    const { appCode, ...updates } = req.body;
    if (appCode) {
      updates.appCode = await bcrypt.hash(appCode, 10);
    }
    await db.update(users).set(updates).where(eq(users.id, parseInt(req.params.id))).execute();
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});


app.get("/api/admin/users-xlsx", authAdmin, async (req, res) => {
  try {
    const allUsers = await db.select().from(users).all();
    const data = allUsers.map((u, i) => ({
      "#": i + 1,
      "Ism va Familiya": u.fullName,
      "Telefon raqam": u.phone,
      "Username": u.appUsername,
      // "Parol (kod)": u.appCode // can't recover hash, so we omit or just state it's hashed
      "Ballar": u.totalCorrect
    }));

    const worksheet = xlsx.utils.json_to_sheet(data);
    const workbook = xlsx.utils.book_new();
    xlsx.utils.book_append_sheet(workbook, worksheet, "Users");
    
    const buffer = xlsx.write(workbook, { type: 'buffer', bookType: 'xlsx' });
    
    res.setHeader('Content-Disposition', 'attachment; filename="users.xlsx"');
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.send(buffer);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Vite middleware & Start Server
async function startServer() {
  // apply migrations:
  try {
    console.log("Applying SQLite migrations...");
    execSync('npm run db:push', { stdio: 'inherit' });
    console.log("Migrations applied.");
  } catch (e) {
    console.error("Migration error:", e);
  }

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Note: express ^4.21 uses app.get('*', ... )
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
