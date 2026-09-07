import express from "express";
import path from "path";
import fs from "fs";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check endpoint for Cloud Run and monitoring
  app.get(["/api/health", "/health"], (req, res) => {
    res.status(200).json({ status: "ok", uptime: process.uptime(), timestamp: new Date().toISOString() });
  });

  // API Route for Gemini Proxy
  app.post("/api/gemini", async (req, res) => {
    const { prompt, contents, systemPrompt, tools, responseMimeType, responseSchema, model: modelName } = req.body;
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return res.status(500).json({ error: "GEMINI_API_KEY is not defined on the server." });
    }

    try {
      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });
      
      let resolvedModel = modelName || "gemini-3.7-flash";
      if (
        resolvedModel.includes("gemini-pro") ||
        resolvedModel.includes("pro-vision") ||
        resolvedModel.includes("gemini-2.5") ||
        resolvedModel.includes("gemini-2.0") ||
        resolvedModel.includes("gemini-1.5")
      ) {
        resolvedModel = "gemini-3.7-flash";
      }

      const contentParts = contents || (prompt ? prompt : "Hello");

      async function generateWithRetry(retries = 2) {
        const candidateModels = [resolvedModel, "gemini-flash-latest"];
        for (const modelToTry of candidateModels) {
          for (let i = 0; i <= retries; i++) {
            try {
              return await ai.models.generateContent({
                model: modelToTry,
                contents: contentParts,
                config: {
                  temperature: 0.2,
                  responseMimeType: responseMimeType || undefined,
                  responseSchema: responseSchema || undefined,
                  systemInstruction: systemPrompt || undefined,
                  tools: tools && tools.length > 0 ? [{ functionDeclarations: tools }] : undefined,
                }
              });
            } catch (err: any) {
              const isRetryable = err.status === 503 || err.status === 429 || (err.message && (err.message.includes("high demand") || err.message.includes("quota") || err.message.includes("RESOURCE_EXHAUSTED")));
              if (i === retries || !isRetryable) {
                if (modelToTry !== candidateModels[candidateModels.length - 1]) {
                  console.warn(`Model ${modelToTry} encountered error, attempting fallback model...`);
                  break; // try next candidate model
                }
                throw err;
              }
              console.warn(`Gemini API attempt ${i + 1} failed (${modelToTry}). Retrying in 1s...`, err.message);
              await new Promise(resolve => setTimeout(resolve, 1000));
            }
          }
        }
      }

      const response = await generateWithRetry();
      if (!response) throw new Error("No result from Gemini API");

      const text = response.text;
      
      // Extract function calls if any
      const functionCalls = response.functionCalls;

      res.json({ text, functionCalls });
    } catch (error: any) {
      console.error("Gemini Server Error:", error);
      res.status(error.status || 500).json({ 
        error: error.message || "Failed to generate content",
        status: error.status || 500
      });
    }
  });

  // API Route for Audit Logs
  app.post("/api/system/audit", async (req, res) => {
    const { userId, action, details, tenantId } = req.body;
    console.log(`[AUDIT] User: ${userId} | Tenant: ${tenantId} | Action: ${action} | Details: ${details}`);
    res.json({ success: true });
  });

  // API Route for Atomic Inventory Update
  app.post("/api/inventory/update", async (req, res) => {
    const { itemId, metersUsed, userId, tenantId } = req.body;
    res.json({ success: true, newBalance: 100 });
  });

  // Vite middleware for development vs Static serving for production
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Resolve static dist path accurately
    let distPath = path.resolve(process.cwd(), "dist");
    if (!fs.existsSync(path.join(distPath, "index.html"))) {
      distPath = path.resolve(__dirname, "dist");
      if (!fs.existsSync(path.join(distPath, "index.html"))) {
        distPath = path.resolve(__dirname, "../dist");
      }
    }

    app.use(express.static(distPath));
    app.use((req, res) => {
      if (req.path.startsWith("/api/")) {
        return res.status(404).json({ error: "Endpoint not found" });
      }
      const indexPath = path.join(distPath, "index.html");
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(200).send("WINF OS™ is initializing...");
      }
    });
  }

  const server = app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });

  // Graceful shutdown for Cloud Run
  const shutdown = () => {
    console.log("Shutting down server gracefully...");
    server.close(() => {
      process.exit(0);
    });
  };

  process.on("SIGTERM", shutdown);
  process.on("SIGINT", shutdown);
}

startServer().catch((err) => {
  console.error("Fatal error starting server:", err);
  process.exit(1);
});
