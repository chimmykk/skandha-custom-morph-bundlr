import { deepHexlify } from "../hexlify";
export class BlockscoutAPI {
    constructor(provider, logger, baseUrl, apiKeys) {
        this.provider = provider;
        this.logger = logger;
        this.baseUrl = baseUrl;
        this.apiKeys = apiKeys;
        this.currentKeyIndex = 0;
    }
    getNextApiKey() {
        if (this.apiKeys.length === 0) {
            return "";
        }
        this.currentKeyIndex = (this.currentKeyIndex + 1) % this.apiKeys.length;
        return this.apiKeys[this.currentKeyIndex];
    }
    async fetchUserOpByHash(hash) {
        const apiKey = this.getNextApiKey();
        let url = `${this.baseUrl}/api/v2/proxy/account-abstraction/operations/${hash}`;
        if (apiKey) {
            url += `?apikey=${apiKey}`;
        }
        try {
            const response = await fetch(url);
            const data = await response.json();
            // userop not found
            if (!data.entry_point_version)
                return null;
            return data;
        }
        catch (err) {
            return null;
        }
    }
    async getUserOperationReceipt(hash) {
        this.logger.debug("Blockscout: getUserOperationReceipt");
        const data = await this.fetchUserOpByHash(hash);
        if (!data) {
            return null;
        }
        const receipt = await this.provider.getTransactionReceipt(data.transaction_hash);
        return deepHexlify({
            userOpHash: hash,
            sender: data.raw.sender,
            nonce: data.raw.nonce,
            actualGasCost: data.fee,
            actualGasUsed: data.gas_used,
            success: data.revert_reason == null,
            logs: receipt.logs,
            receipt,
        });
    }
    async getUserOperationByHash(hash) {
        this.logger.debug("Blockscout: getUserOperationByHash");
        const data = await this.fetchUserOpByHash(hash);
        if (!data) {
            return null;
        }
        const { raw, transaction_hash: transactionHash, entry_point: { hash: entryPoint }, block_number: blockNumber, block_hash: blockHash, } = data;
        return deepHexlify({
            userOperation: {
                sender: raw.sender,
                nonce: raw.nonce,
                initCode: raw.init_code,
                callData: raw.call_data,
                callGasLimit: raw.call_gas_limit,
                verificationGasLimit: raw.verification_gas_limit,
                preVerificationGas: raw.pre_verification_gas,
                maxFeePerGas: raw.max_fee_per_gas,
                maxPriorityFeePerGas: raw.max_priority_fee_per_gas,
                paymasterAndData: raw.paymaster_and_data,
                signature: raw.signature,
            },
            entryPoint,
            transactionHash,
            blockHash,
            blockNumber,
        });
    }
}
//# sourceMappingURL=blockscout.js.map