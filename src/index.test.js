import { PaymentDatasource } from "@ares/payment-datasource";
import PayPalDatasource from "./index.js";

describe("PayPalDatasource", () => {
  it("should initialize as a PaymentDatasource", () => {
    const mockAres = {};
    const config = {
      name: "paypal",
      environments: {
        dev: {
          default: {}
        }
      }
    };
    
    const ds = new PayPalDatasource(mockAres, config);
    expect(ds).toBeInstanceOf(PaymentDatasource);
    expect(ds.environments.dev.default.driver.name).toBe("RESTConnection");
  });
});
