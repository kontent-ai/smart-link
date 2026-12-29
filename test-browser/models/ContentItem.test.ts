import { ElementType as DeliverySdkElementType } from "@kontent-ai/delivery-sdk";
import { describe, expect, it } from "vitest";
import { ElementType } from "../../src/models/ContentItem";

describe("ElementType", () => {
  it("has the same values as delivery-sdk v16, which the live preview message contract is based on", () => {
    expect(ElementType).toEqual({ ...DeliverySdkElementType });
  });
});
