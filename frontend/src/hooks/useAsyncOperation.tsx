
import { useState } from "react";
import { AxiosError } from "axios";

export function useAsyncOperation<TInput, TResult>(
    operation: (input: TInput) => Promise<TResult>
) {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const execute = async (input: TInput): Promise<TResult | undefined> => {
        try {
            setLoading(true);
            setError("");

            return await operation(input);
        } catch (error) {
            if (error instanceof AxiosError) {
                setError(error.message);
            } else if (error instanceof Error) {
                setError(error.message);
            } else {
                setError("An unexpected error occurred");
            }

            return undefined;
        } finally {
            setLoading(false);
        }
    };

    return { execute, loading, error };
}
