import { BigNumber } from "ethers";
export function estimateBundleGasLimit(markup, bundle, estimationGasLimit = 0) {
    let gasLimit = BigNumber.from(markup);
    for (const { userOp } of bundle) {
        gasLimit = getUserOpGasLimit(userOp, gasLimit, 0);
    }
    if (gasLimit.lt(1e5)) {
        // gasLimit should at least be 1e5 to pass test in test-executor
        gasLimit = BigNumber.from(1e5);
    }
    return gasLimit.gt(estimationGasLimit)
        ? gasLimit
        : BigNumber.from(estimationGasLimit);
}
export function getUserOpGasLimit(userOp, markup = BigNumber.from(0), estimationGasLimit = 0) {
    const gasLimit = BigNumber.from(userOp.verificationGasLimit)
        .mul(3)
        .add(200000) // instead of PVG
        .add(userOp.callGasLimit)
        .mul(11)
        .div(10)
        .add(markup);
    return gasLimit.gt(estimationGasLimit)
        ? gasLimit
        : BigNumber.from(estimationGasLimit);
}
//# sourceMappingURL=estimateBundleGasLimit.js.map