import { createSignal } from "solid-js";

import Button from "#ui/Button";
import Textarea from "#ui/Textarea";

export default function () {
  const [text, setText] = createSignal("");
  const [isEncoding, setIsEncoding] = createSignal(true);

  const encode = (str: string) =>
    btoa(String.fromCharCode(...new TextEncoder().encode(str)));
  const decode = (str: string) => {
    try {
      return new TextDecoder().decode(
        Uint8Array.from(atob(str), (c) => c.charCodeAt(0)),
      );
    } catch {
      return "";
    }
  };

  const result = () => (isEncoding() ? encode(text()) : decode(text()));

  return (
    <div class="flex flex-col gap-4">
      <label class="flex flex-col gap-2" for="base64-input">
        <span class="text-sm font-medium text-neutral-700 dark:text-neutral-300">
          {isEncoding() ? "Text" : "Base64"}
        </span>
        <Textarea
          id="base64-input"
          value={text()}
          onInput={(e) => setText(e.target.value)}
          placeholder={
            isEncoding() ? "Enter text to encode" : "Enter base64 to decode"
          }
          rows={8}
        />
      </label>
      <label class="flex flex-col gap-2" for="base64-output">
        <span class="text-sm font-medium text-neutral-700 dark:text-neutral-300">
          {isEncoding() ? "Base64 output" : "Decoded text"}
        </span>
        <Textarea
          id="base64-output"
          value={result()}
          readOnly
          placeholder="Output"
          rows={8}
        />
      </label>
      <div class="flex justify-start">
        <Button
          onClick={() => {
            const output = result();
            if (output) {
              setText(output);
            }
            setIsEncoding(!isEncoding());
          }}
        >
          Switch to {isEncoding() ? "Decoding" : "Encoding"}
        </Button>
      </div>
    </div>
  );
}
