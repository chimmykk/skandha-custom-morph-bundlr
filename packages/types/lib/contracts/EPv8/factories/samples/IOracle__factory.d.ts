import { Signer } from "ethers";
import type { Provider } from "@ethersproject/providers";
import type { IOracle, IOracleInterface } from "../../samples/IOracle.js";
export declare class IOracle__factory {
    static readonly abi: readonly [{
        readonly inputs: readonly [{
            readonly internalType: "uint256";
            readonly name: "ethOutput";
            readonly type: "uint256";
        }];
        readonly name: "getTokenValueOfEth";
        readonly outputs: readonly [{
            readonly internalType: "uint256";
            readonly name: "tokenInput";
            readonly type: "uint256";
        }];
        readonly stateMutability: "view";
        readonly type: "function";
    }];
    static createInterface(): IOracleInterface;
    static connect(address: string, signerOrProvider: Signer | Provider): IOracle;
}
//# sourceMappingURL=IOracle__factory.d.ts.map