import { NextResponse } from "next/server";
import { StoreUnavailableError } from "@/lib/record-store";

/**
 * Wraps a route handler so a missing database is reported, not swallowed. Forms show the
 * message; Stripe treats the 503 as a failed delivery and retries the webhook later.
 */
export function withStore<A extends unknown[]>(handler: (...args: A) => Promise<Response>) {
  return async (...args: A): Promise<Response> => {
    try {
      return await handler(...args);
    } catch (e) {
      if (e instanceof StoreUnavailableError) {
        console.error(e.message);
        return NextResponse.json(
          { error: "We cannot receive requests just now. Please try again shortly." },
          { status: 503 },
        );
      }
      throw e;
    }
  };
}
