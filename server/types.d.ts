type Currency = "IDR" | "PHP" | "THB" | "SGD" | "VND" | "HKD";

type PostCheckoutPayload = {
  flow: "pay" | "save" | "pay_save" | "subscription";
  integration: "session" | "components";
  currency: Currency;
  cart: Array<{
    id: number;
    quantity: number;
  }>;
};

type PaymentLinkSession = {
  payment_link_url: string;
};

type ComponentsSession = {
  components_sdk_key: string;
};
