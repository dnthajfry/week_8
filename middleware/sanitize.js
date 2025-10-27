// middleware/sanitize.js
import sanitizeHtml from "sanitize-html";
import { body, validationResult } from "express-validator";

/**
 * Utility: bersihkan string dari tag <script>...</script> (hapus beserta isinya),
 * lalu strip semua tag HTML (tetapkan teks "aman" saja).
 */
function stripDangerousTags(str = "") {
  // 1) Hapus seluruh <script>..</script> beserta isinya
  let s = str.replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "");

  // 2) strip semua tag HTML, tapi biarkan teks di dalam tag non-script
  s = sanitizeHtml(s, {
    allowedTags: [],         // tidak izinkan tag HTML
    allowedAttributes: {},   // tidak izinkan atribut
    // transformText atau textFilter bisa digunakan kalau perlu normalisasi tambahan
  });

  // 3) collapse whitespace dan trim
  s = s.replace(/\s+/g, " ").trim();

  return s;
}

/**
 * Middleware array untuk route POST /nambah_kue
 *  - validasi presence & tipe
 *  - sanitasi (strip tags/JS) → hasilnya "bersih & readable"
 */
export const validateAndSanitizeCake = [
  // Validasi & sanitasi awal dengan express-validator
  body("name")
    .exists().withMessage("name wajib diisi")
    .bail()
    .isLength({ min: 1 }).withMessage("name tidak boleh kosong")
    .bail()
    .customSanitizer((v) => stripDangerousTags(String(v))),

  body("price")
    .exists().withMessage("price wajib diisi")
    .bail()
    .isNumeric().withMessage("price harus berupa angka")
    .bail()
    .toFloat(),

  body("description")
    .exists().withMessage("description wajib diisi")
    .bail()
    .isLength({ min: 1 }).withMessage("description tidak boleh kosong")
    .bail()
    .customSanitizer((v) => stripDangerousTags(String(v))),

  // error handler middleware express-validator
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ status: 400, errors: errors.array() });
    }
    next();
  }
];
