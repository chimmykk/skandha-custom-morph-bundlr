import axios from "axios";
import { constants } from "ethers";
export class TenderlyValidationService {
    constructor(tenderlyApiUrl, tenderlyAccessKey, tenderlySave, chainId, logger) {
        this.tenderlyApiUrl = tenderlyApiUrl;
        this.tenderlyAccessKey = tenderlyAccessKey;
        this.tenderlySave = tenderlySave;
        this.chainId = chainId;
        this.logger = logger;
    }
    async validate(userOp, entryPoint, gasLimit) {
        const config = {
            method: "post",
            url: `${this.tenderlyApiUrl}/simulate`,
            headers: {
                "Content-Type": "application/json",
                "X-Access-Key": this.tenderlyAccessKey,
            },
            data: JSON.stringify({
                network_id: `${this.chainId}`,
                from: constants.AddressZero,
                to: entryPoint.address,
                input: entryPoint.interface.encodeFunctionData("simulateValidation", [
                    userOp,
                ]),
                gas: gasLimit === null || gasLimit === void 0 ? void 0 : gasLimit.toNumber(),
                save: this.tenderlySave,
            }),
        };
        return await axios
            .request(config)
            .then((response) => {
            const parsed = entryPoint.interface.parseError(response.data.transaction.call_trace[0].output);
            return {
                ...parsed,
                errorName: parsed.name,
                errorArgs: parsed.args,
            };
        })
            .catch((err) => {
            this.logger.error(`Tenderly validation failed: ${err}`);
        });
    }
}
//# sourceMappingURL=tenderly.js.map