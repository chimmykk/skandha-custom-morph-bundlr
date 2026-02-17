export declare const _abi: readonly [{
    readonly type: "constructor";
    readonly inputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "binarySearchCallGas";
    readonly inputs: readonly [{
        readonly name: "entryPointSimulation";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "entryPoint";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "queuedUserOps";
        readonly type: "tuple[]";
        readonly internalType: "struct PackedUserOperation[]";
        readonly components: readonly [{
            readonly name: "sender";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "nonce";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "initCode";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "callData";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "accountGasLimits";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "preVerificationGas";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "gasFees";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "paymasterAndData";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "signature";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }];
    }, {
        readonly name: "targetUserOp";
        readonly type: "tuple";
        readonly internalType: "struct PackedUserOperation";
        readonly components: readonly [{
            readonly name: "sender";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "nonce";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "initCode";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "callData";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "accountGasLimits";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "preVerificationGas";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "gasFees";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "paymasterAndData";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "signature";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }];
    }, {
        readonly name: "initialMinGas";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "toleranceDelta";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "gasAllowance";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "tuple";
        readonly internalType: "struct IEntryPointSimulations.BinarySearchResult";
        readonly components: readonly [{
            readonly name: "resultType";
            readonly type: "uint8";
            readonly internalType: "enum IEntryPointSimulations.BinarySearchResultType";
        }, {
            readonly name: "successData";
            readonly type: "tuple";
            readonly internalType: "struct IEntryPointSimulations.BinarySearchSuccess";
            readonly components: readonly [{
                readonly name: "gasUsed";
                readonly type: "uint256";
                readonly internalType: "uint256";
            }, {
                readonly name: "success";
                readonly type: "bool";
                readonly internalType: "bool";
            }, {
                readonly name: "returnData";
                readonly type: "bytes";
                readonly internalType: "bytes";
            }];
        }, {
            readonly name: "outOfGasData";
            readonly type: "tuple";
            readonly internalType: "struct IEntryPointSimulations.BinarySearchOutOfGas";
            readonly components: readonly [{
                readonly name: "optimalGas";
                readonly type: "uint256";
                readonly internalType: "uint256";
            }, {
                readonly name: "minGas";
                readonly type: "uint256";
                readonly internalType: "uint256";
            }, {
                readonly name: "maxGas";
                readonly type: "uint256";
                readonly internalType: "uint256";
            }];
        }];
    }];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "binarySearchPaymasterVerificationGas";
    readonly inputs: readonly [{
        readonly name: "entryPointSimulation";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "entryPoint";
        readonly type: "address";
        readonly internalType: "address payable";
    }, {
        readonly name: "queuedUserOps";
        readonly type: "tuple[]";
        readonly internalType: "struct PackedUserOperation[]";
        readonly components: readonly [{
            readonly name: "sender";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "nonce";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "initCode";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "callData";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "accountGasLimits";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "preVerificationGas";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "gasFees";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "paymasterAndData";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "signature";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }];
    }, {
        readonly name: "targetUserOp";
        readonly type: "tuple";
        readonly internalType: "struct PackedUserOperation";
        readonly components: readonly [{
            readonly name: "sender";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "nonce";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "initCode";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "callData";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "accountGasLimits";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "preVerificationGas";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "gasFees";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "paymasterAndData";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "signature";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }];
    }, {
        readonly name: "initialMinGas";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "toleranceDelta";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "gasAllowance";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "tuple";
        readonly internalType: "struct IEntryPointSimulations.BinarySearchResult";
        readonly components: readonly [{
            readonly name: "resultType";
            readonly type: "uint8";
            readonly internalType: "enum IEntryPointSimulations.BinarySearchResultType";
        }, {
            readonly name: "successData";
            readonly type: "tuple";
            readonly internalType: "struct IEntryPointSimulations.BinarySearchSuccess";
            readonly components: readonly [{
                readonly name: "gasUsed";
                readonly type: "uint256";
                readonly internalType: "uint256";
            }, {
                readonly name: "success";
                readonly type: "bool";
                readonly internalType: "bool";
            }, {
                readonly name: "returnData";
                readonly type: "bytes";
                readonly internalType: "bytes";
            }];
        }, {
            readonly name: "outOfGasData";
            readonly type: "tuple";
            readonly internalType: "struct IEntryPointSimulations.BinarySearchOutOfGas";
            readonly components: readonly [{
                readonly name: "optimalGas";
                readonly type: "uint256";
                readonly internalType: "uint256";
            }, {
                readonly name: "minGas";
                readonly type: "uint256";
                readonly internalType: "uint256";
            }, {
                readonly name: "maxGas";
                readonly type: "uint256";
                readonly internalType: "uint256";
            }];
        }];
    }];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "binarySearchVerificationGas";
    readonly inputs: readonly [{
        readonly name: "entryPointSimulation";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "entryPoint";
        readonly type: "address";
        readonly internalType: "address payable";
    }, {
        readonly name: "queuedUserOps";
        readonly type: "tuple[]";
        readonly internalType: "struct PackedUserOperation[]";
        readonly components: readonly [{
            readonly name: "sender";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "nonce";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "initCode";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "callData";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "accountGasLimits";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "preVerificationGas";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "gasFees";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "paymasterAndData";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "signature";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }];
    }, {
        readonly name: "targetUserOp";
        readonly type: "tuple";
        readonly internalType: "struct PackedUserOperation";
        readonly components: readonly [{
            readonly name: "sender";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "nonce";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "initCode";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "callData";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "accountGasLimits";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "preVerificationGas";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "gasFees";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "paymasterAndData";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "signature";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }];
    }, {
        readonly name: "initialMinGas";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "toleranceDelta";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "gasAllowance";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "tuple";
        readonly internalType: "struct IEntryPointSimulations.BinarySearchResult";
        readonly components: readonly [{
            readonly name: "resultType";
            readonly type: "uint8";
            readonly internalType: "enum IEntryPointSimulations.BinarySearchResultType";
        }, {
            readonly name: "successData";
            readonly type: "tuple";
            readonly internalType: "struct IEntryPointSimulations.BinarySearchSuccess";
            readonly components: readonly [{
                readonly name: "gasUsed";
                readonly type: "uint256";
                readonly internalType: "uint256";
            }, {
                readonly name: "success";
                readonly type: "bool";
                readonly internalType: "bool";
            }, {
                readonly name: "returnData";
                readonly type: "bytes";
                readonly internalType: "bytes";
            }];
        }, {
            readonly name: "outOfGasData";
            readonly type: "tuple";
            readonly internalType: "struct IEntryPointSimulations.BinarySearchOutOfGas";
            readonly components: readonly [{
                readonly name: "optimalGas";
                readonly type: "uint256";
                readonly internalType: "uint256";
            }, {
                readonly name: "minGas";
                readonly type: "uint256";
                readonly internalType: "uint256";
            }, {
                readonly name: "maxGas";
                readonly type: "uint256";
                readonly internalType: "uint256";
            }];
        }];
    }];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "filterOps06";
    readonly inputs: readonly [{
        readonly name: "userOps";
        readonly type: "tuple[]";
        readonly internalType: "struct UserOperation[]";
        readonly components: readonly [{
            readonly name: "sender";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "nonce";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "initCode";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "callData";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "callGasLimit";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "verificationGasLimit";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "preVerificationGas";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "maxFeePerGas";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "maxPriorityFeePerGas";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "paymasterAndData";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "signature";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }];
    }, {
        readonly name: "beneficiary";
        readonly type: "address";
        readonly internalType: "address payable";
    }, {
        readonly name: "entryPoint";
        readonly type: "address";
        readonly internalType: "contract IEntryPoint";
    }];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "tuple";
        readonly internalType: "struct PimlicoSimulations.FilterOpsResult";
        readonly components: readonly [{
            readonly name: "gasUsed";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "balanceChange";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "rejectedUserOps";
            readonly type: "tuple[]";
            readonly internalType: "struct PimlicoSimulations.RejectedUserOp[]";
            readonly components: readonly [{
                readonly name: "userOpHash";
                readonly type: "bytes32";
                readonly internalType: "bytes32";
            }, {
                readonly name: "revertReason";
                readonly type: "bytes";
                readonly internalType: "bytes";
            }];
        }];
    }];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "filterOps07";
    readonly inputs: readonly [{
        readonly name: "userOps";
        readonly type: "tuple[]";
        readonly internalType: "struct PackedUserOperation[]";
        readonly components: readonly [{
            readonly name: "sender";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "nonce";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "initCode";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "callData";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "accountGasLimits";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "preVerificationGas";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "gasFees";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "paymasterAndData";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "signature";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }];
    }, {
        readonly name: "beneficiary";
        readonly type: "address";
        readonly internalType: "address payable";
    }, {
        readonly name: "entryPoint";
        readonly type: "address";
        readonly internalType: "contract IEntryPoint";
    }];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "tuple";
        readonly internalType: "struct PimlicoSimulations.FilterOpsResult";
        readonly components: readonly [{
            readonly name: "gasUsed";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "balanceChange";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "rejectedUserOps";
            readonly type: "tuple[]";
            readonly internalType: "struct PimlicoSimulations.RejectedUserOp[]";
            readonly components: readonly [{
                readonly name: "userOpHash";
                readonly type: "bytes32";
                readonly internalType: "bytes32";
            }, {
                readonly name: "revertReason";
                readonly type: "bytes";
                readonly internalType: "bytes";
            }];
        }];
    }];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "filterOps08";
    readonly inputs: readonly [{
        readonly name: "userOps";
        readonly type: "tuple[]";
        readonly internalType: "struct PackedUserOperation[]";
        readonly components: readonly [{
            readonly name: "sender";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "nonce";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "initCode";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "callData";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "accountGasLimits";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "preVerificationGas";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "gasFees";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "paymasterAndData";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "signature";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }];
    }, {
        readonly name: "beneficiary";
        readonly type: "address";
        readonly internalType: "address payable";
    }, {
        readonly name: "entryPoint";
        readonly type: "address";
        readonly internalType: "contract IEntryPoint";
    }];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "tuple";
        readonly internalType: "struct PimlicoSimulations.FilterOpsResult";
        readonly components: readonly [{
            readonly name: "gasUsed";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "balanceChange";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "rejectedUserOps";
            readonly type: "tuple[]";
            readonly internalType: "struct PimlicoSimulations.RejectedUserOp[]";
            readonly components: readonly [{
                readonly name: "userOpHash";
                readonly type: "bytes32";
                readonly internalType: "bytes32";
            }, {
                readonly name: "revertReason";
                readonly type: "bytes";
                readonly internalType: "bytes";
            }];
        }];
    }];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "simulateAndEstimateGas";
    readonly inputs: readonly [{
        readonly name: "entryPointSimulation";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "entryPoint";
        readonly type: "address";
        readonly internalType: "address payable";
    }, {
        readonly name: "queuedUserOps";
        readonly type: "tuple[]";
        readonly internalType: "struct PackedUserOperation[]";
        readonly components: readonly [{
            readonly name: "sender";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "nonce";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "initCode";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "callData";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "accountGasLimits";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "preVerificationGas";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "gasFees";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "paymasterAndData";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "signature";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }];
    }, {
        readonly name: "targetUserOp";
        readonly type: "tuple";
        readonly internalType: "struct PackedUserOperation";
        readonly components: readonly [{
            readonly name: "sender";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "nonce";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "initCode";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "callData";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "accountGasLimits";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "preVerificationGas";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "gasFees";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "paymasterAndData";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "signature";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }];
    }, {
        readonly name: "initialMinGas";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "toleranceDelta";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "gasAllowance";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
    readonly outputs: readonly [{
        readonly name: "result";
        readonly type: "tuple";
        readonly internalType: "struct PimlicoSimulations.SimulateAndEstimateGasResult";
        readonly components: readonly [{
            readonly name: "simulationResult";
            readonly type: "tuple";
            readonly internalType: "struct IEntryPointSimulations.ExecutionResult";
            readonly components: readonly [{
                readonly name: "preOpGas";
                readonly type: "uint256";
                readonly internalType: "uint256";
            }, {
                readonly name: "paid";
                readonly type: "uint256";
                readonly internalType: "uint256";
            }, {
                readonly name: "accountValidationData";
                readonly type: "uint256";
                readonly internalType: "uint256";
            }, {
                readonly name: "paymasterValidationData";
                readonly type: "uint256";
                readonly internalType: "uint256";
            }, {
                readonly name: "paymasterVerificationGasLimit";
                readonly type: "uint256";
                readonly internalType: "uint256";
            }, {
                readonly name: "paymasterPostOpGasLimit";
                readonly type: "uint256";
                readonly internalType: "uint256";
            }, {
                readonly name: "targetSuccess";
                readonly type: "bool";
                readonly internalType: "bool";
            }, {
                readonly name: "targetResult";
                readonly type: "bytes";
                readonly internalType: "bytes";
            }];
        }, {
            readonly name: "verificationGasLimit";
            readonly type: "tuple";
            readonly internalType: "struct IEntryPointSimulations.BinarySearchResult";
            readonly components: readonly [{
                readonly name: "resultType";
                readonly type: "uint8";
                readonly internalType: "enum IEntryPointSimulations.BinarySearchResultType";
            }, {
                readonly name: "successData";
                readonly type: "tuple";
                readonly internalType: "struct IEntryPointSimulations.BinarySearchSuccess";
                readonly components: readonly [{
                    readonly name: "gasUsed";
                    readonly type: "uint256";
                    readonly internalType: "uint256";
                }, {
                    readonly name: "success";
                    readonly type: "bool";
                    readonly internalType: "bool";
                }, {
                    readonly name: "returnData";
                    readonly type: "bytes";
                    readonly internalType: "bytes";
                }];
            }, {
                readonly name: "outOfGasData";
                readonly type: "tuple";
                readonly internalType: "struct IEntryPointSimulations.BinarySearchOutOfGas";
                readonly components: readonly [{
                    readonly name: "optimalGas";
                    readonly type: "uint256";
                    readonly internalType: "uint256";
                }, {
                    readonly name: "minGas";
                    readonly type: "uint256";
                    readonly internalType: "uint256";
                }, {
                    readonly name: "maxGas";
                    readonly type: "uint256";
                    readonly internalType: "uint256";
                }];
            }];
        }, {
            readonly name: "paymasterVerificationGasLimit";
            readonly type: "tuple";
            readonly internalType: "struct IEntryPointSimulations.BinarySearchResult";
            readonly components: readonly [{
                readonly name: "resultType";
                readonly type: "uint8";
                readonly internalType: "enum IEntryPointSimulations.BinarySearchResultType";
            }, {
                readonly name: "successData";
                readonly type: "tuple";
                readonly internalType: "struct IEntryPointSimulations.BinarySearchSuccess";
                readonly components: readonly [{
                    readonly name: "gasUsed";
                    readonly type: "uint256";
                    readonly internalType: "uint256";
                }, {
                    readonly name: "success";
                    readonly type: "bool";
                    readonly internalType: "bool";
                }, {
                    readonly name: "returnData";
                    readonly type: "bytes";
                    readonly internalType: "bytes";
                }];
            }, {
                readonly name: "outOfGasData";
                readonly type: "tuple";
                readonly internalType: "struct IEntryPointSimulations.BinarySearchOutOfGas";
                readonly components: readonly [{
                    readonly name: "optimalGas";
                    readonly type: "uint256";
                    readonly internalType: "uint256";
                }, {
                    readonly name: "minGas";
                    readonly type: "uint256";
                    readonly internalType: "uint256";
                }, {
                    readonly name: "maxGas";
                    readonly type: "uint256";
                    readonly internalType: "uint256";
                }];
            }];
        }];
    }];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "simulateEntryPointBulk";
    readonly inputs: readonly [{
        readonly name: "entryPointSimulation";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "entryPoint";
        readonly type: "address";
        readonly internalType: "address payable";
    }, {
        readonly name: "data";
        readonly type: "bytes[]";
        readonly internalType: "bytes[]";
    }];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "bytes[]";
        readonly internalType: "bytes[]";
    }];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "simulateHandleOp";
    readonly inputs: readonly [{
        readonly name: "entryPointSimulation";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "entryPoint";
        readonly type: "address";
        readonly internalType: "address payable";
    }, {
        readonly name: "queuedUserOps";
        readonly type: "tuple[]";
        readonly internalType: "struct PackedUserOperation[]";
        readonly components: readonly [{
            readonly name: "sender";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "nonce";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "initCode";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "callData";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "accountGasLimits";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "preVerificationGas";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "gasFees";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "paymasterAndData";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "signature";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }];
    }, {
        readonly name: "targetUserOp";
        readonly type: "tuple";
        readonly internalType: "struct PackedUserOperation";
        readonly components: readonly [{
            readonly name: "sender";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "nonce";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "initCode";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "callData";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "accountGasLimits";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "preVerificationGas";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "gasFees";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "paymasterAndData";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "signature";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }];
    }];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "tuple";
        readonly internalType: "struct IEntryPointSimulations.ExecutionResult";
        readonly components: readonly [{
            readonly name: "preOpGas";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "paid";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "accountValidationData";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "paymasterValidationData";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "paymasterVerificationGasLimit";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "paymasterPostOpGasLimit";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "targetSuccess";
            readonly type: "bool";
            readonly internalType: "bool";
        }, {
            readonly name: "targetResult";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }];
    }];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "simulateValidation";
    readonly inputs: readonly [{
        readonly name: "entryPointSimulation";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "entryPoint";
        readonly type: "address";
        readonly internalType: "address payable";
    }, {
        readonly name: "queuedUserOps";
        readonly type: "tuple[]";
        readonly internalType: "struct PackedUserOperation[]";
        readonly components: readonly [{
            readonly name: "sender";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "nonce";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "initCode";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "callData";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "accountGasLimits";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "preVerificationGas";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "gasFees";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "paymasterAndData";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "signature";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }];
    }, {
        readonly name: "targetUserOp";
        readonly type: "tuple";
        readonly internalType: "struct PackedUserOperation";
        readonly components: readonly [{
            readonly name: "sender";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "nonce";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "initCode";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "callData";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "accountGasLimits";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "preVerificationGas";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "gasFees";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "paymasterAndData";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "signature";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }];
    }];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "tuple";
        readonly internalType: "struct IEntryPointSimulations.ValidationResult";
        readonly components: readonly [{
            readonly name: "returnInfo";
            readonly type: "tuple";
            readonly internalType: "struct IEntryPoint.ReturnInfo";
            readonly components: readonly [{
                readonly name: "preOpGas";
                readonly type: "uint256";
                readonly internalType: "uint256";
            }, {
                readonly name: "prefund";
                readonly type: "uint256";
                readonly internalType: "uint256";
            }, {
                readonly name: "accountValidationData";
                readonly type: "uint256";
                readonly internalType: "uint256";
            }, {
                readonly name: "paymasterValidationData";
                readonly type: "uint256";
                readonly internalType: "uint256";
            }, {
                readonly name: "paymasterContext";
                readonly type: "bytes";
                readonly internalType: "bytes";
            }];
        }, {
            readonly name: "senderInfo";
            readonly type: "tuple";
            readonly internalType: "struct IStakeManager.StakeInfo";
            readonly components: readonly [{
                readonly name: "stake";
                readonly type: "uint256";
                readonly internalType: "uint256";
            }, {
                readonly name: "unstakeDelaySec";
                readonly type: "uint256";
                readonly internalType: "uint256";
            }];
        }, {
            readonly name: "factoryInfo";
            readonly type: "tuple";
            readonly internalType: "struct IStakeManager.StakeInfo";
            readonly components: readonly [{
                readonly name: "stake";
                readonly type: "uint256";
                readonly internalType: "uint256";
            }, {
                readonly name: "unstakeDelaySec";
                readonly type: "uint256";
                readonly internalType: "uint256";
            }];
        }, {
            readonly name: "paymasterInfo";
            readonly type: "tuple";
            readonly internalType: "struct IStakeManager.StakeInfo";
            readonly components: readonly [{
                readonly name: "stake";
                readonly type: "uint256";
                readonly internalType: "uint256";
            }, {
                readonly name: "unstakeDelaySec";
                readonly type: "uint256";
                readonly internalType: "uint256";
            }];
        }, {
            readonly name: "aggregatorInfo";
            readonly type: "tuple";
            readonly internalType: "struct IEntryPoint.AggregatorStakeInfo";
            readonly components: readonly [{
                readonly name: "aggregator";
                readonly type: "address";
                readonly internalType: "address";
            }, {
                readonly name: "stakeInfo";
                readonly type: "tuple";
                readonly internalType: "struct IStakeManager.StakeInfo";
                readonly components: readonly [{
                    readonly name: "stake";
                    readonly type: "uint256";
                    readonly internalType: "uint256";
                }, {
                    readonly name: "unstakeDelaySec";
                    readonly type: "uint256";
                    readonly internalType: "uint256";
                }];
            }];
        }];
    }];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "event";
    readonly name: "PimlicoSimulationDeployed";
    readonly inputs: readonly [];
    readonly anonymous: false;
}];
//# sourceMappingURL=PimlicoSimulations.d.ts.map