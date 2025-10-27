import prisma from "../db.js";
import validator from "validator";

// ambil semua data kue
export const getAllCakes = async (req, res) => {
  try {
    const cakes = await prisma.cake.findMany();
    res.json({ status: 200, data: cakes });
  } catch (err) {
    res.status(500).json({ status: 500, message: err.message });
  }
};

// tambah data kue baru
export const createCake = async (req, res) => {
  try {
    const { name, price, description } = req.body;

    if (validator.isEmpty(name || "") || !validator.isInt(price.toString())) {
      return res.status(400).json({ status: 400, message: "Input tidak valid" });
    }

    const newCake = await prisma.cake.create({
      data: {
        name,
        price: Number(price),
        description,
      },
    });

    res.status(201).json({ status: 201, data: newCake });
  } catch (err) {
    res.status(500).json({ status: 500, message: err.message });
  }
};
