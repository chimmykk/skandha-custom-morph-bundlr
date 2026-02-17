import { UserOperationStruct } from "@skandha/types/lib/executor/contracts/EntryPoint";
import { IEntryPoint } from "@skandha/types/src/executor/contracts";
import { BigNumber } from "ethers";
import { Logger } from "@skandha/types/lib";
export declare class TenderlyValidationService {
    private tenderlyApiUrl;
    private tenderlyAccessKey;
    private tenderlySave;
    private chainId;
    private logger;
    constructor(tenderlyApiUrl: string, tenderlyAccessKey: string, tenderlySave: boolean, chainId: number, logger: Logger);
    validate(userOp: UserOperationStruct, entryPoint: IEntryPoint, gasLimit?: BigNumber): Promise<any>;
}
//# sourceMappingURL=tenderly.d.ts.map