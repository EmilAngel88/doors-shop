import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";

export async function GET(
  req: MedusaRequest,
  res: MedusaResponse
) {
  res.sendStatus(200);
}

export async function POST(
  req: MedusaRequest,
  res: MedusaResponse
) {
  const logger = req.scope.resolve("logger")
  const payload = req.body as Record<string, unknown>

  logger.info("Store lead request received")
  logger.info(JSON.stringify(payload))

  res.status(201).json({
    ok: true,
  })
}
