import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";

// Load environment variables
dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // JSON parsing middleware
  app.use(express.json());

  // Store veterinarians in memory as a fallback or cache
  // This ensures the local interface can still fetch and read them if Strapi is not configured
  let memoryVets = [
    {
      id: 'vet-1',
      name: 'Dra. Sofía Martínez',
      specialty: 'Medicina General y Vacunación',
      licenseNumber: 'VET-2015-492',
      phone: '+34 600 777 111',
      email: 'sofia.martinez@vetconnect.com',
      status: 'Activo'
    },
    {
      id: 'vet-2',
      name: 'Dr. Javier Gómez',
      specialty: 'Traumatología y Ortopedia',
      licenseNumber: 'VET-2018-883',
      phone: '+34 600 777 222',
      email: 'javier.gomez@vetconnect.com',
      status: 'Activo'
    },
    {
      id: 'vet-3',
      name: 'Dr. Alejandro Ruíz',
      specialty: 'Cirugía y Odontología Felina/Canina',
      licenseNumber: 'VET-2012-105',
      phone: '+34 600 777 333',
      email: 'alejandro.ruiz@vetconnect.com',
      status: 'Activo'
    }
  ];

  // API Route: Check if Strapi integration is configured
  app.get("/api/strapi/status", (req, res) => {
    const isConfigured = !!(process.env.STRAPI_URL && process.env.STRAPI_API_TOKEN);
    res.json({
      configured: isConfigured,
      strapiUrl: process.env.STRAPI_URL ? process.env.STRAPI_URL : null
    });
  });

  // API Route: Get list of veterinarians (from Strapi if configured, fallback to memory)
  app.get("/api/vets", async (req, res) => {
    const strapiUrl = process.env.STRAPI_URL;
    const strapiToken = process.env.STRAPI_API_TOKEN;

    if (strapiUrl && strapiToken) {
      try {
        // Querying Strapi. Expects content-type name in plural or singular based on Strapi setup
        // Standard Strapi v4 endpoint for veterinarians is /api/veterinarians or /api/veterinarians-plural
        const fetchUrl = `${strapiUrl.replace(/\/$/, '')}/api/veterinarians`;
        const response = await fetch(fetchUrl, {
          headers: {
            'Authorization': `Bearer ${strapiToken}`,
            'Accept': 'application/json'
          }
        });

        if (response.ok) {
          const data = await response.json();
          // Map Strapi structure back to our Veterinarian interface
          // Strapi v4 structure: { data: [ { id: 1, attributes: { name, specialty... } } ] }
          if (data && Array.isArray(data.data)) {
            const mappedVets = data.data.map((item: any) => {
              const attrs = item.attributes || item;
              return {
                id: item.id?.toString() || `vet-${Date.now()}-${Math.random()}`,
                name: attrs.name || '',
                specialty: attrs.specialty || '',
                licenseNumber: attrs.licenseNumber || '',
                phone: attrs.phone || '',
                email: attrs.email || '',
                status: attrs.status || 'Activo'
              };
            });
            return res.json(mappedVets);
          }
        }
      } catch (err) {
        console.warn("Strapi fetch failed, falling back to memory:", err);
      }
    }

    res.json(memoryVets);
  });

  // API Route: Create a veterinarian in memory and Strapi
  app.post("/api/vets", async (req, res) => {
    const { name, specialty, licenseNumber, phone, email, status } = req.body;

    if (!name || !specialty || !licenseNumber) {
      return res.status(400).json({ error: "Missing required fields: name, specialty, licenseNumber" });
    }

    const newVet = {
      id: `vet-${Date.now()}`,
      name,
      specialty,
      licenseNumber,
      phone: phone || "",
      email: email || "",
      status: status || "Activo"
    };

    // Store in memory cache
    memoryVets.push(newVet);

    const strapiUrl = process.env.STRAPI_URL;
    const strapiToken = process.env.STRAPI_API_TOKEN;

    if (strapiUrl && strapiToken) {
      try {
        const fetchUrl = `${strapiUrl.replace(/\/$/, '')}/api/veterinarians`;
        
        // Prepare payload following Strapi's v4 wrapper convention: { data: { ...fields } }
        const payload = {
          data: {
            name,
            specialty,
            licenseNumber,
            phone,
            email,
            status
          }
        };

        const response = await fetch(fetchUrl, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${strapiToken}`,
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify(payload)
        });

        if (response.ok) {
          const strapiData = await response.json();
          return res.json({
            success: true,
            syncedWithStrapi: true,
            data: newVet,
            strapiResponse: strapiData
          });
        } else {
          const errorDetails = await response.text();
          console.error("Strapi returned error status:", response.status, errorDetails);
          return res.json({
            success: true,
            syncedWithStrapi: false,
            data: newVet,
            error: `Strapi API returned ${response.status}: ${errorDetails}`
          });
        }
      } catch (err: any) {
        console.error("Failed to connect to Strapi server:", err);
        return res.json({
          success: true,
          syncedWithStrapi: false,
          data: newVet,
          error: `Network error connecting to Strapi: ${err.message}`
        });
      }
    }

    // Default response when Strapi is not configured (offline mode)
    return res.json({
      success: true,
      syncedWithStrapi: false,
      data: newVet
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start custom server:", err);
});
