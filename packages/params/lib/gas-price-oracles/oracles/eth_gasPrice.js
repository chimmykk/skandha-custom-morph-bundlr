export const getEthGasPrice = async (apiKey, provider) => {
    if (!provider)
        throw new Error("no provider");
    const gasPrice = await provider.getGasPrice();
    return {
        maxPriorityFeePerGas: gasPrice,
        gasPrice: gasPrice,
        maxFeePerGas: gasPrice,
    };
};
//# sourceMappingURL=eth_gasPrice.js.map