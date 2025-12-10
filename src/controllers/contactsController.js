import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import { v4 as uuidv4 } from "uuid";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_FILE = path.join(__dirname, "../data/contacts.json");

async function readContacts() {
  try {
    const content = await fs.readFile(DATA_FILE, "utf-8");
    return JSON.parse(content);
  } catch (err) {
    if (err.code === "ENOENT") return [];
    throw err;
  }
}

async function writeContacts(data) {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2), "utf-8");
}

export async function getAllContacts(req, res, next) {
  try {
    let contacts = await readContacts();

    // Query params: ?name=John&city=Moscow&sort=name or -name
    const { name, city, sort } = req.query;

    if (name) {
      contacts = contacts.filter((c) => c.name.toLowerCase().includes(name.toLowerCase()));
    }
    if (city) {
      contacts = contacts.filter((c) => c.city && c.city.toLowerCase() === city.toLowerCase());
    }
    if (sort) {
      const key = sort.replace("-", "");
      contacts.sort((a, b) => {
        if (!a[key]) return -1;
        if (!b[key]) return 1;
        if (a[key] < b[key]) return sort.startsWith("-") ? 1 : -1;
        if (a[key] > b[key]) return sort.startsWith("-") ? -1 : 1;
        return 0;
      });
    }

    res.json(contacts);
  } catch (err) {
    next(err);
  }
}

export async function getContactById(req, res, next) {
  try {
    const { id } = req.params;
    const contacts = await readContacts();
    const contact = contacts.find((c) => c.id === id);
    if (!contact) return res.status(404).json({ message: "Contact not found" });
    res.json(contact);
  } catch (err) {
    next(err);
  }
}

export async function createContact(req, res, next) {
  try {
    const { name, phone, email, city } = req.body;
    const contacts = await readContacts();
    const newContact = {
      id: uuidv4(),
      name,
      phone,
      email: email || null,
      city: city || null,
      createdAt: new Date().toISOString(),
    };
    contacts.push(newContact);
    await writeContacts(contacts);
    res.status(201).json(newContact);
  } catch (err) {
    next(err);
  }
}

export async function updateContact(req, res, next) {
  try {
    const { id } = req.params;
    const payload = req.body;
    const contacts = await readContacts();
    const idx = contacts.findIndex((c) => c.id === id);
    if (idx === -1) return res.status(404).json({ message: "Contact not found" });
    contacts[idx] = { ...contacts[idx], ...payload, updatedAt: new Date().toISOString() };
    await writeContacts(contacts);
    res.json(contacts[idx]);
  } catch (err) {
    next(err);
  }
}

export async function deleteContact(req, res, next) {
  try {
    const { id } = req.params;
    let contacts = await readContacts();
    const idx = contacts.findIndex((c) => c.id === id);
    if (idx === -1) return res.status(404).json({ message: "Contact not found" });
    const [deleted] = contacts.splice(idx, 1);
    await writeContacts(contacts);
    res.json({ message: "Deleted", contact: deleted });
  } catch (err) {
    next(err);
  }
}
