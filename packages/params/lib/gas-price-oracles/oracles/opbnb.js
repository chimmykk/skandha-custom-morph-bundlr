import { getEtherscanGasFee } from "./utils";
export async function getOpBnbGasFee(apiKey = undefined) {
    return getEtherscanGasFee("https://api-opbnb.bscscan.com/api", apiKey);
}
//# sourceMappingURL=opbnb.js.map