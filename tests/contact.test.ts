import assert from "node:assert/strict";
import { test } from "node:test";
import { validateContact } from "../src/lib/contact";

const ok = { nome: "Maria", email: "maria@exemplo.com", telefone: "(11) 99999-0000", mensagem: "Preciso de ajuda com um inventário.", aceite: true };

test("valid message passes", () => assert.deepEqual(validateContact(ok, "pt"), {}));

test("errors come in the page language", () => {
  const errors = validateContact({ ...ok, email: "x", aceite: false }, "es");
  assert.ok(errors.email && errors.aceite);
  assert.notEqual(errors.email, validateContact({ ...ok, email: "x" }, "pt").email);
});

test("international phone accepted, too short refused", () => {
  assert.equal(validateContact({ ...ok, telefone: "+1 415 555 0100" }, "en").telefone, undefined);
  assert.ok(validateContact({ ...ok, telefone: "123" }, "en").telefone);
});
