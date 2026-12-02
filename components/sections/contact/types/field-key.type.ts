import { DataProps } from "./data.type";

/** * Represents the keys of the DataProps interface.
 * This type is used to ensure that only valid keys of the DataProps interface are used in certain contexts.
 */
export type FieldKey = keyof DataProps
