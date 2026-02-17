import { IEntryPoint__factory } from "@skandha/types/lib/executor/contracts";
import { Contract, constants } from "ethers";
import * as RpcErrorCodes from "@skandha/types/lib/api/errors/rpc-error-codes";
import RpcError from "@skandha/types/lib/api/errors/rpc-error";
import { nonGethErrorHandler, parseErrorResult } from "../utils";
import { getUserOpGasLimit } from "../../BundlingService/utils";
import { TenderlyValidationService } from "./tenderly";
export class UnsafeValidationService {
    constructor(provider, chainId, networkConfig, logger) {
        this.provider = provider;
        this.chainId = chainId;
        this.networkConfig = networkConfig;
        this.logger = logger;
        this.tenderlyValidationService = null;
        if (networkConfig.tenderlyKey && networkConfig.tenderlyApiUrl) {
            this.tenderlyValidationService = new TenderlyValidationService(networkConfig.tenderlyApiUrl, networkConfig.tenderlyKey, networkConfig.tenderlySave, chainId, logger);
        }
    }
    async validateUnsafely(userOp, entryPoint) {
        const entryPointContract = IEntryPoint__factory.connect(entryPoint, this.provider);
        const gasLimit = this.networkConfig.gasFeeInSimulation
            ? getUserOpGasLimit(userOp, constants.Zero, this.networkConfig.estimationGasLimit)
            : undefined;
        let errorResult;
        if (this.tenderlyValidationService) {
            errorResult = await this.tenderlyValidationService.validate(userOp, entryPointContract, gasLimit);
        }
        else {
            errorResult = await entryPointContract.callStatic
                .simulateValidation(userOp, {
                gasLimit,
            })
                .catch((e) => nonGethErrorHandler(entryPointContract, e));
        }
        const result = parseErrorResult(userOp, errorResult);
        const { returnInfo } = result;
        if (returnInfo.sigFailed) {
            throw new RpcError("Invalid UserOp signature or paymaster signature", RpcErrorCodes.INVALID_SIGNATURE);
        }
        const now = Math.floor(Date.now() / 1000);
        if (returnInfo.validUntil != null && returnInfo.validUntil < now) {
            throw new RpcError("already expired", RpcErrorCodes.USEROP_EXPIRED);
        }
        return result;
    }
    async validateUnsafelyWithForwarder(userOp, entryPoint) {
        const forwarderABI = ["function forward(address, bytes)"];
        const entryPointContract = IEntryPoint__factory.connect(entryPoint, this.provider);
        const validationData = entryPointContract.interface.encodeFunctionData("simulateValidation", [userOp]);
        const forwarder = new Contract(this.networkConfig.entryPointForwarder, forwarderABI, this.provider);
        const gasLimit = this.networkConfig.gasFeeInSimulation
            ? getUserOpGasLimit(userOp, constants.Zero, this.networkConfig.estimationGasLimit)
            : undefined;
        const data = await this.provider.call({
            to: this.networkConfig.entryPointForwarder,
            data: forwarder.interface.encodeFunctionData("forward", [
                entryPoint,
                validationData,
            ]),
            gasLimit,
        });
        const error = entryPointContract.interface.parseError(data);
        return parseErrorResult(userOp, {
            errorArgs: error.args,
            errorName: error.name,
        }, false);
    }
}
//# sourceMappingURL=unsafe.js.map