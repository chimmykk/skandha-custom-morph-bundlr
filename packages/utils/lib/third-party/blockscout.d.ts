import { providers } from "ethers";
import { UserOperationByHashResponse, UserOperationReceipt } from "@skandha/types/lib/api/interfaces";
import { Logger } from "@skandha/types/lib";
export declare class BlockscoutAPI {
    private provider;
    private logger;
    private baseUrl;
    private apiKeys;
    private currentKeyIndex;
    constructor(provider: providers.JsonRpcProvider, logger: Logger, baseUrl: string, apiKeys: string[]);
    private getNextApiKey;
    private fetchUserOpByHash;
    getUserOperationReceipt(hash: string): Promise<UserOperationReceipt | null>;
    getUserOperationByHash(hash: string): Promise<UserOperationByHashResponse | null>;
}
//# sourceMappingURL=blockscout.d.ts.map