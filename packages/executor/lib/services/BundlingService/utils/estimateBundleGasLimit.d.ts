import { BigNumber, BigNumberish } from "ethers";
import { UserOperationStruct } from "@skandha/types/lib/executor/contracts/EntryPoint";
import { MempoolEntry } from "../../../entities/MempoolEntry";
export declare function estimateBundleGasLimit(markup: number, bundle: MempoolEntry[], estimationGasLimit?: BigNumberish): BigNumber;
export declare function getUserOpGasLimit(userOp: UserOperationStruct, markup?: BigNumber, estimationGasLimit?: BigNumberish): BigNumber;
//# sourceMappingURL=estimateBundleGasLimit.d.ts.map