import { registerDecorator } from "class-validator";
import { isAddress } from "viem";
export function IsValidFactory(options = {}) {
    return (object, propertyName) => {
        registerDecorator({
            propertyName,
            options: {
                message: `${propertyName} must be a valid factory address or 0x7702`,
                ...options,
            },
            name: "isValidFactory",
            target: object.constructor,
            constraints: [],
            validator: {
                validate(value) {
                    try {
                        return value === "0x7702" || isAddress(value);
                    }
                    catch (_) {
                        return false;
                    }
                },
            },
        });
    };
}
//# sourceMappingURL=isValidFactory.js.map