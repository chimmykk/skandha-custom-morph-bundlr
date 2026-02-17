import { getEtherscanGasFee } from "./utils";
export async function getCeloGasFee(apiKey = undefined) {
    return getEtherscanGasFee("https://api.celoscan.io/api", apiKey);
}
//# sourceMappingURL=celo.js.map