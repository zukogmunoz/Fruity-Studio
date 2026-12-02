import { DataProps } from "./data.type";

/** * Represents the errors associated with the DataProps interface.
 * This type is used to ensure that only valid keys of the DataProps interface are used for error messages.
 */
export type Errors = Partial<Record<keyof DataProps, string>>
