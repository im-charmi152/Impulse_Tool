import axios from "axios";

const ORDER_API_BASE_URL =
  import.meta.env.VITE_ORDER_API_BASE_URL || "http://localhost:5298/api/order";
const TBX_API_URL =
  import.meta.env.VITE_TBX_API_URL ||
  `${ORDER_API_BASE_URL.replace(/\/api\/order\/?$/i, "")}/api/tbx/rows`;

const client = axios.create({ timeout: 60000 });

export async function getTbxTableRows(
  { tableName, countryCode, environment },
  signal,
) {
  const response = await client.post(
    TBX_API_URL,
    { tableName, countryCode, environment },
    { signal },
  );
  return response.data;
}
