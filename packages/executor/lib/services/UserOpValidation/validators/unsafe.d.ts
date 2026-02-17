import { UserOperationStruct } from "@skandha/types/lib/executor/contracts/EntryPoint";
import { providers } from "ethers";
import { Logger } from "@skandha/types/lib";
import { NetworkConfig, UserOpValidationResult } from "../../../interfaces";
export declare class UnsafeValidationService {
    private provider;
    private chainId;
    private networkConfig;
    private logger;
    private tenderlyValidationService;
    constructor(provider: providers.Provider, chainId: number, networkConfig: NetworkConfig, logger: Logger);
    validateUnsafely(userOp: UserOperationStruct, entryPoint: string): Promise<UserOpValidationResult>;
    validateUnsafelyWithForwarder(userOp: UserOperationStruct, entryPoint: string): Promise<UserOpValidationResult>;
}
//# sourceMappingURL=unsafe.d.ts.map