import { providers } from "ethers";
import { BundlerCollectorReturn } from "@skandha/types/lib/executor";
import { NetworkConfig, TracerPrestateResponse } from "../../interfaces";
export declare class GethTracer {
    private provider;
    private config;
    constructor(provider: providers.JsonRpcProvider, config: NetworkConfig);
    debug_traceCall(tx: providers.TransactionRequest): Promise<BundlerCollectorReturn>;
    debug_traceCallPrestate(tx: providers.TransactionRequest): Promise<TracerPrestateResponse>;
}
//# sourceMappingURL=GethTracer.d.ts.map