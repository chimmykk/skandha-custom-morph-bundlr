import { fetchJson, hexValue } from "ethers/lib/utils";
import { BigNumber } from "ethers";
import { parseGwei } from "./utils";
export const getAncient8GasFee = async (apiKey, provider) => {
    try {
        if (provider) {
            const gasPrice = await provider.getGasPrice();
            return {
                maxPriorityFeePerGas: gasPrice,
                gasPrice: gasPrice,
                maxFeePerGas: gasPrice,
            };
        }
    }
    catch (err) {
        /* empty */
    }
    const { gas_prices } = await fetchJson({
        url: "https://scan.ancient8.gg/api/v2/stats",
        headers: {
            "updated-gas-oracle": "true",
        },
    });
    const maxPriorityFeePerGas = hexValue(BigNumber.from(gas_prices.average.priority_fee_wei));
    const maxFeePerGas = parseGwei(gas_prices.average.priority_fee);
    return {
        maxPriorityFeePerGas: maxPriorityFeePerGas,
        gasPrice: maxFeePerGas,
        maxFeePerGas: maxFeePerGas,
    };
};
//# sourceMappingURL=ancient8.js.map