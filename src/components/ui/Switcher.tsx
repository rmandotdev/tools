import type { Accessor, JSX } from "solid-js";
import { For } from "solid-js";

interface SwitcherOption<T> {
  value: T;
  label: string | JSX.Element;
}

interface SwitcherProps<T> {
  options: SwitcherOption<T>[];
  value: Accessor<T>;
  onChange(value: T): void;
  class?: string;
  optionClass?: string;
  activeClass?: string;
  inactiveClass?: string;
}

export default function Switcher<T>(props: SwitcherProps<T>): JSX.Element {
  return (
    <div
      class={`
        inline-flex
        divide-x divide-gray-300 dark:divide-neutral-700
        border border-gray-300 dark:border-neutral-700
        rounded-md
        overflow-hidden
        ${props.class ?? ""}
      `}
      role="radiogroup"
    >
      <For each={props.options}>
        {(option) => {
          const isActive = () => option.value === props.value();

          return (
            // biome-ignore lint/a11y/useSemanticElements: using <input type="radio"> does not work here
            <button
              type="button"
              role="radio"
              aria-checked={isActive()}
              onClick={() => props.onChange(option.value)}
              class={`
                px-4 py-2
                text-sm font-medium
                whitespace-nowrap
                focus:outline-none
                ${
                  isActive()
                    ? (props.activeClass ??
                      "bg-gray-200 text-gray-900 font-semibold dark:bg-neutral-700 dark:text-neutral-100")
                    : (props.inactiveClass ??
                      "bg-white text-gray-700 cursor-pointer dark:bg-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800")
                }
                ${props.optionClass ?? ""}
              `}
            >
              {option.label}
            </button>
          );
        }}
      </For>
    </div>
  );
}
