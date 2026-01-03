export default function handler(req, res) {
  res.status(200).json([
    { code: "en", label: "English" },
    { code: "id", label: "Indonesia" },
    { code: "jp", label: "日本語" },
    { code: "fr", label: "Français" },
    { code: "de", label: "Deutsch" },
  ]);
}
