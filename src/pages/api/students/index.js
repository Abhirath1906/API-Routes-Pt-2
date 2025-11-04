let students = [
    { id: 1, name: "Cihuyy", major: "Informatika" },
    { id: 2, name: "Bahlil", major: "Goblin" },
  ];
  
  export default function handler(req, res) {
    if (req.method === "GET") {
      res.status(200).json(students);
    } else if (req.method === "POST") {
      const newStudent = { id: Date.now(), ...req.body };
      students.push(newStudent);
      res.status(201).json(newStudent);
    } else {
      res.status(405).json({ error: `Method ${req.method} not allowed` });
    }
  }
  
  export { students };