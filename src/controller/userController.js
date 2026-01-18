import pool from "../config/database.js";

// GET all users
export const getAllUsers = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM users");
    res.json({
      success: true,
      data: rows,
      message: "Senarai users berjaya diambil"
    });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};

// GET single user by ID
export const getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.query("SELECT * FROM users WHERE id = ?", [id]);

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "User tidak ditemui"
      });
    }

    res.json({
      success: true,
      data: rows[0]
    });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};

// POST create new user
export const createUser = async (req, res) => {
  try {
    const { nama, email, password } = req.body;

    // Validation
    if (!nama || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Nama, email dan password diperlukan"
      });
    }

    // Check if email already exists
    const [existing] = await pool.query(
      "SELECT uuid FROM users WHERE email = ?",
      [email]
    );
    if (existing.length > 0) {
      return res.status(400).json({
        success: false,
        message: "Email sudah wujud"
      });
    }

    const [result] = await pool.query(
      "INSERT INTO users (nama, email, password) VALUES (?, ?, ?)",
      [nama, email, password]
    );

    res.status(201).json({
      success: true,
      data: {
        uuid: result.insertId,
        nama,
        email
        // password,
      },
      message: "User berjaya dicipta"
    });
  } catch (error) {
    console.error("Error:", error);

    // Check for duplicate email
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(400).json({
        success: false,
        message: "Email sudah wujud"
      });
    }

    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};

// PUT update user
export const updateUser = async (req, res) => {
  try {
    const { uuid } = req.params;
    const { name, email, phone } = req.body;

    const [result] = await pool.query(
      "UPDATE users SET name = ?, email = ?, phone = ? WHERE uuid = ?",
      [name, email, phone, uuid]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "User tidak ditemui"
      });
    }

    res.json({
      success: true,
      message: "User berjaya dikemaskini"
    });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};

// DELETE user
export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await pool.query("DELETE FROM users WHERE id = ?", [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "User tidak ditemui"
      });
    }

    res.json({
      success: true,
      message: "User berjaya dipadam"
    });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};

// POST login (authentication)
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email dan password diperlukan"
      });
    }

    const [rows] = await pool.query("SELECT * FROM users WHERE email = ?", [
      email
    ]);

    if (rows.length === 0) {
      return res.status(401).json({
        success: false,
        message: "Email atau password salah"
      });
    }

    const user = rows[0];

    if (!user.password) {
      return res.status(400).json({
        success: false,
        message: "Password tidak disimpan untuk user ini"
      });
    }

    // Try to use bcrypt (if installed). If bcrypt is not available, fall back to plain-text comparison.
    let passwordMatch = false;
    try {
      // dynamic import so the app won't crash if bcryptjs isn't installed
      const bcrypt = await import("bcryptjs");
      passwordMatch = await bcrypt.compare(password, user.password);
    } catch (e) {
      // fallback to plain-text comparison
      passwordMatch = password === user.password;
    }

    if (!passwordMatch) {
      return res.status(401).json({
        success: false,
        message: "Email atau password salah"
      });
    }

    // Remove password before sending user data
    const { password: _pwd, ...userData } = user;

    res.json({
      success: true,
      data: userData,
      message: "Login berjaya"
    });
  } catch (error) {
    console.error("Error (login):", error);
    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};
