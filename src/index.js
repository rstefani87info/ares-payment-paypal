import { PaymentDatasource } from "@ares/payment-datasource";

export default class PayPalDatasource extends PaymentDatasource {
  /**
   * @description doclets.index.paypalDatasourceConstructor
   */
  constructor(aReS, dbConfig = {}) {
    super(aReS, dbConfig);
  }
}
