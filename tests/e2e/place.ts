import { expect, type Locator } from "@playwright/test";

/** Opens a place menu and chooses the option whose name starts with `name`. */
export async function choose(picker: Locator, name: string) {
  await picker.click();
  await expect(picker).toHaveAttribute("aria-expanded", "true");
  await picker.page().getByRole("option", { name: new RegExp(`^${name}`) }).click();
}
