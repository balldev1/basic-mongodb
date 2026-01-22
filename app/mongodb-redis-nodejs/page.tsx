import { codeToHtml } from "shiki";
import { MongoDBRedisNodeJs } from "@/components/mongodb/MongoDBRedisNodeJs";

export default async function MongoDBRedisNodeJsPage() {
  const codes = [
    `
  Redis   - เก็บ cache มี TTL / expire , เน้นความเร็ว / ข้อมูลสด
  Mongodb - เก็บ ข้อมูลถาวร (source of truth) ข้อมูลทั้งหมด / ย้อนหลังได้
  Node.js - รัน backend logic / ตัดสินใจว่าจะไป Redis หรือ MongoDB

  Client
    ↓
  Node.js
    ↓
  Check Redis
    ├─ ✅ Hit
    │     ↓
    │   Return data from Redis
    │
    └─ ❌ Miss
          ↓
      Query MongoDB
          ↓
      Save / Update Redis (set + TTL)
          ↓
      Return data to Client
 `,
    `
  MongoDB = เก็บที่ Disk (SSD / HDD) ของเครื่องที่รัน MongoDB ห้องเก็บเอกสารทั้งบริษัท
  Redis = RAM (Memory) ของเครื่องที่รัน Redis แฟ้มบนโต๊ะ

  Client
    ↓
  Node.js (logic)
    ↓
  Redis (RAM)  ← หยิบเร็ว
    ↓
  MongoDB (Disk) ← แม่ข้อมูล
 
  `,
    `
  - Exmaple 1
  
  npm init -y
  npm install express mongoose redis dotenv

  - - - - - - - - - - - - - - 

  - โครงสร้างไฟล์ (แนะนำ)

  src/
  ├─ app.js
  ├─ mongo.js
  ├─ redis.js
  ├─ models/User.js
  └─ routes/user.route.js

  - ตั้งค่า Cloud Connection String
  
  PORT=3000
  MONGO_URI=mongodb+srv://user:password@cluster.mongodb.net/mydb
  REDIS_URL=rediss://default:password@redis-cloud-host:6380

  - - - - - - - - - - - - - - 

  - MongoDB (mongoose)

  const mongoose = require("mongoose");

  mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.error(err));

  module.exports = mongoose;
  
  - - - - - - - - - - - - - - 

  - สร้าง models/User.js

  const mongoose = require("mongoose");

  const UserSchema = new mongoose.Schema({
    name: String,
    email: String,
    role: String,
  }, { timestamps: true });

  module.exports = mongoose.model("User", UserSchema);

  - - - - - - - - - - - - - - 

  - Redis (Cloud)

  const { createClient } = require("redis");

  const redis = createClient({
    url: process.env.REDIS_URL,
  });

  redis.on("error", err => console.error("Redis error", err));

  (async () => {
    await redis.connect();
    console.log("Redis connected");
  })();

  module.exports = redis;

  - - - - - - - - - - - - - - 

  CRUD + Cache Logic (หัวใจสำคัญ)

  const express = require("express");
  const User = require("../models/User");
  const redis = require("../redis");

  const router = express.Router();

  /**
   * CREATE
   */
  router.post("/", async (req, res) => {
    const user = await User.create(req.body);

    // clear cache list
    await redis.del("users:all");

    res.json(user);
  });

  /**
   * READ ALL (with cache)
   */
  router.get("/", async (req, res) => {
    const cacheKey = "users:all";

    const cache = await redis.get(cacheKey);
    if (cache) {
      return res.json(JSON.parse(cache));
    }

    const users = await User.find();
    await redis.set(cacheKey, JSON.stringify(users), { EX: 60 });

    res.json(users);
  });

  /**
   * READ ONE
   */
  router.get("/:id", async (req, res) => {
    const key = \`user:\${req.params.id}\`;
;
    const cache = await redis.get(key);
    if (cache) {
      return res.json(JSON.parse(cache));
    }

    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).end();

    await redis.set(key, JSON.stringify(user), { EX: 60 });

    res.json(user);
  });

  /**
   * UPDATE
   */
  router.put("/:id", async (req, res) => {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    // update cache
    await redis.set(\`user:\${req.params.id}\`, JSON.stringify(user), { EX: 60 });
    await redis.del("users:all");

    res.json(user);
  });

  /**
   * DELETE
   */
  router.delete("/:id", async (req, res) => {
    await User.findByIdAndDelete(req.params.id);

    await redis.del(\`user:\${req.params.id}\`);
    await redis.del("users:all");

    res.json({ success: true });
  });

  module.exports = router;

  - - - - - - - - - - - - - - 

  app.js

  require("dotenv").config();
  require("./mongo");
  require("./redis");

  const express = require("express");
  const userRoutes = require("./routes/user.route");

  const app = express();
  app.use(express.json());

  app.use("/users", userRoutes);

  app.listen(process.env.PORT, () => {
    console.log("Server running");
  });

  - - - - - - - - - - - - - - 

  Flow ที่เกิดขึ้นจริง (Production Pattern)

  GET /users/123
    ↓
    Node.js
    ↓
    Redis get user:123
    ├─ HIT → return
    └─ MISS
          ↓
      MongoDB
          ↓
      redis.set(EX=60)
          ↓
      return client

  - - - - - - - - - - - - - - 

  - Key Design (สำคัญมาก)
  user:{id}
  users:all

  - - - - - - - - - - - - - - 

  - สรุปให้จำง่าย
  MongoDB → CRUD จริง

  Redis → Cache

  Redis หาย → MongoDB ยังอยู่

  Cache miss → rebuild เอง

  `,
  ];

  const htmlBlocks = await Promise.all(
    codes.map((code) =>
      codeToHtml(code, {
        lang: "javascript",
        theme: "github-dark",
      }),
    ),
  );

  return (
    <div className="p-5 mx-96">
      <h2 className="text-4xl font-bold mb-4">MongoDB | Redis | NodeJs</h2>
      {/* ส่ง html ไปให้ client เช็คสิทธิ์ */}
      <MongoDBRedisNodeJs htmlBlocks={htmlBlocks} />
    </div>
  );
}
