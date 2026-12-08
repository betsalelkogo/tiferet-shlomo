// Cardcom payment page ("Low Profile", API v11).
// https://kb.cardcom.solutions/apijosn/he/articles/503/create-payment-page-get-transaction-result
// Credentials are environment variables, never part of the site code:
//   CARDCOM_TERMINAL  the Cardcom terminal number (not the Shva terminal)
//   CARDCOM_API_NAME  the API username (ApiName)

const API_URL = "https://secure.cardcom.solutions/api/v11/LowProfile";

function credentials() {
  const { CARDCOM_TERMINAL, CARDCOM_API_NAME } = process.env;
  const missing = Object.entries({ CARDCOM_TERMINAL, CARDCOM_API_NAME })
    .filter(([, value]) => !value)
    .map(([name]) => name);
  if (missing.length) throw new Error(`Cardcom environment variables are not set: ${missing.join(", ")}`);
  return { TerminalNumber: Number(CARDCOM_TERMINAL), ApiName: CARDCOM_API_NAME };
}

async function call(action, body) {
  const response = await fetch(`${API_URL}/${action}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ ...credentials(), ...body }),
    signal: AbortSignal.timeout(10000),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(`Cardcom HTTP ${response.status}: ${data.ResponseCode ?? ""} ${data.Description ?? ""}`);
  }
  return data;
}

// Card details are entered on Cardcom's page and never reach this site.
// With `receipt`, Cardcom also issues and emails a donation receipt; that needs
// the documents module and Section 46 approval set up on the Cardcom terminal.
export async function createPaymentPage({ order, amount, lang, bid, returnUrl, webhookUrl, receipt }) {
  const description = "דמי רישום למכרז על שם בית המדרש";
  const data = await call("Create", {
    Operation: "ChargeOnly",
    Amount: amount,
    ISOCoinId: 1,
    ReturnValue: order,
    ProductName: description,
    Language: lang === "en" ? "en" : "he",
    SuccessRedirectUrl: returnUrl,
    FailedRedirectUrl: returnUrl,
    WebHookUrl: webhookUrl,
    UIDefinition: {
      CardOwnerNameValue: bid.fullName,
      CardOwnerIdValue: bid.nationalId,
      CardOwnerPhoneValue: bid.phone,
      CardOwnerEmailValue: bid.email,
    },
    AdvancedDefinition: { MinNumOfPayments: 1, MaxNumOfPayments: 1 },
    ...(receipt && {
      Document: {
        DocumentTypeToCreate: "DonationReceipt",
        Name: bid.fullName,
        TaxId: bid.nationalId,
        Email: bid.email,
        Mobile: bid.phone,
        IsSendByEmail: true,
        Products: [{ Description: description, Quantity: 1, UnitCost: amount }],
      },
    }),
  });
  if (data.ResponseCode !== 0 || !data.Url) {
    throw new Error(`Cardcom page creation failed: ${data.ResponseCode} ${data.Description || ""}`);
  }
  return { url: data.Url, lowProfileId: data.LowProfileId };
}

// The redirect and the webhook carry no trusted data; the outcome is always
// read from Cardcom by the LowProfileId saved when the page was created.
export async function paymentResult(lowProfileId) {
  const data = await call("GetLpResult", { LowProfileId: lowProfileId });
  const transaction = data.TranzactionInfo || {};
  return {
    paid: data.ResponseCode === 0 && transaction.ResponseCode === 0,
    order: data.ReturnValue || "",
    amount: Number(transaction.Amount),
    transactionId: data.TranzactionId || transaction.TranzactionId || "",
  };
}
