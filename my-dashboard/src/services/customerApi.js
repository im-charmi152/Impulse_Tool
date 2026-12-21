import axios from "axios";

// Customer endpoints run on the same backend as the order endpoints.
// Falls back to this address if no env var is set. To override, create a
// .env.local file in your project root with:
//   VITE_CUSTOMER_API_BASE_URL=http://localhost:5298/api/customer
const BASE_URL =
  import.meta.env.VITE_CUSTOMER_API_BASE_URL || "http://localhost:5298/api/customer";

const client = axios.create({
  baseURL: BASE_URL,
  timeout: 60000,
});

const toNullableString = (value) => {
  if (value === null || value === undefined) {
    return null;
  }

  const stringValue = String(value).trim();

  return stringValue === "" ? null : stringValue;
};

// Returns the raw API record (camelCase keys). Use toCustomerRecord() from
// customer/data/responseKeys.js to convert it to DB column names.
// A missing customer rejects with an error whose response.status is 404.
export const getCustomerDetails = async (
  { countryCode, customerBranchNbr, customerNumber, environment, transactionId } = {},
  signal,
) => {
  const response = await client.post(
    "/GetCustomer",
    {
      countryCode: toNullableString(countryCode),
      customerBranchNbr: toNullableString(customerBranchNbr),
      customerNumber: toNullableString(customerNumber),
      environment: toNullableString(environment),
      transactionId: toNullableString(transactionId),
    },
    { signal },
  );

  return response.data;
};
