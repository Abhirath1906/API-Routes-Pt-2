import { students } from "./index";

export default function handler(req, res) {
  const { id } = req.query;

  try {
    if (req.method === "PUT") {
      const index = students.findIndex((s) => s.id == id);
      if (index === -1) {
        return res.status(404).json({ error: `Student ${id} not found` });
      }

      const updatedData = req.body;
      students[index] = { ...students[index], ...updatedData };
      return res.status(200).json({ message: `Updated student ${id}`, student: students[index] });
    }

    else if (req.method === "DELETE") {
      const index = students.findIndex((s) => s.id == id);
      if (index === -1) {
        return res.status(404).json({ error: `Student ${id} not found` });
      }

      const deleted = students[index];
      students.splice(index, 1);
      return res.status(200).json({ message: `Deleted student ${id}`, deleted });
    }

    else {
      res.status(405).json({ error: `Method ${req.method} not allowed` });
    }
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
}