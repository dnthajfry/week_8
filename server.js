// server.js
import express from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";
import prisma from "./db.js"; // import PrismaClient dari db.js
import { validateAndSanitizeCake  } from "./middleware/sanitize.js";

dotenv.config();

const app = express();


// middleware
  app.use(cors({
      origin: ["http://localhost:5500", "http://127.0.0.1:5500"],
      methods: [ "PUT", "POST"],
      // hanya izinkan dari frontend ini// metode yang diizinka
    }));

  // app.use(cors(
  //   {
  //     origin: "http://localhost:5500",
  //     methods: [ 'GET','POST'],
      
  //   }
  // ));


    // contoh jika disuruh buat suatu router saja
    // app.use("/hapus_kue", cors({
    //   origin: "http://localhost:3000",

    // }));

  app.use(helmet());
  app.use(express.json());

  // route utama
  app.get("/", async (req, res) => {
    try {
      console.log("CORS GAGAL");
      const cakes = await prisma.cake.findMany();
      res.status(200).json({
        status: "success",
        message: "Data kue berhasil diambil",
        data: cakes,
      });
    } catch (err) {
      console.error("Database error:", err);
      res.status(500).json({
        status: "error",
        message: "Gagal mengambil data dari database",
        error: err.message,
      });
    }
  });

app.post("/nambah_kue", validateAndSanitizeCake , async (req, res) => {
    try {
        const {name, price, description} = req.body;
        if (!name || !price || !description) {
            return res.status(400).json({
              status: 400,
              message: "Semua field wajib diisi",
            });
        }
        const newCake = await prisma.cake.create({
            data: {
            name,
            price: parseFloat(price),
            description,
            },
        });
      
        res.status(201).json({
            status: 201,
            message: "Data kue baru berhasil ditambahkan",
            data: newCake,
        });
    } catch (err) {
        res.status(500).json({
          status: 500,
          message: "Gagal menambahkan data kue baru",
          error: err.message,
        });
    }
});

app.delete("/hapus_kue/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await prisma.cake.delete({
        where: { id: Number(id) },
      });
      res.status(200).json({
        status: 200,
        message: "Kue berhasil dihapus",
        data: deleted,
      });
    } catch (err) {
      res.status(500).json({
        status: 500,
        message: "Gagal menghapus kue",
        error: err.message,
      });
    }
  });

const PORT = process.env.PORT;
console.log(PORT)
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});

app.post('/check', async (req, res)=>{
  // const option = {
  //   method: "POST",
  //   header: {'Content-Type': 'application/json'}
  // }
  // // fetch("http://localhost:5409", option).then((data) => { return res.json(data.json())})
  // res.json("Kembali!")


  const data = await fetch("http://localhost:5409/")
  return res.json(data )
  // try {
  //   const response = await fetch("http://localhost:5409", {
  //     method: "POST",
  //     headers: {
  //       "Content-Type": "application/json",
  //     },
  //   });

  //   if (!response.ok) {
  //     throw new Error(`Fetch failed with status ${response.status}`);
  //   }

  //   const data = await response.json();
  //   console.log("woY!")

  //   // Kirim ulang ke client sebagai JSON
  //   res.json(data);
  // } catch (err) {
  //   console.error("Error fetching:", err.message);
  //   res.status(500).json({
  //     error: "Failed to fetch data from target API",
  //     details: err.message,
  //   });
  // }
})


