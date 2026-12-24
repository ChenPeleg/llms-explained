import type { ReactNode } from 'react';

interface FrameProps {
    title: string;
    hint?: string;
    /** Set for demos whose content is English or numeric in every language. */
    ltr?: boolean;
    children: ReactNode;
}

/** Card every book demo sits in. */
export const Frame = ({ title, hint, ltr, children }: FrameProps) => (
    <section className="rounded-xl border border-gray-200 bg-white p-5 text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200">
        <h3 className="mb-1 text-lg font-semibold text-gray-900 dark:text-gray-100">
            {title}
        </h3>
        {hint && (
            <p className="mb-4 text-sm text-gray-600 dark:text-gray-400">
                {hint}
            </p>
        )}
        <div dir={ltr ? 'ltr' : undefined}>{children}</div>
    </section>
);

interface SliderProps {
    label: string;
    value: number;
    min: number;
    max: number;
    step?: number;
    format?: (value: number) => string;
    onChange: (value: number) => void;
}

export const Slider = ({
    label,
    value,
    min,
    max,
    step = 1,
    format = String,
    onChange,
}: SliderProps) => (
    <label className="block text-sm">
        <span className="mb-1 flex justify-between gap-2 font-medium">
            {label}
            <span dir="ltr" className="font-mono">
                {format(value)}
            </span>
        </span>
        <input
            type="range"
            dir="ltr"
            className="w-full accent-blue-600"
            min={min}
            max={max}
            step={step}
            value={value}
            aria-valuetext={format(value)}
            onChange={(event) => onChange(Number(event.target.value))}
        />
    </label>
);

interface ButtonProps {
    onClick: () => void;
    children: ReactNode;
    disabled?: boolean;
    primary?: boolean;
}

export const Button = ({
    onClick,
    children,
    disabled,
    primary,
}: ButtonProps) => (
    <button
        type="button"
        onClick={onClick}
        disabled={disabled}
        className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors disabled:opacity-40 ${
            primary
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'border border-gray-300 hover:bg-gray-100 dark:border-gray-600 dark:hover:bg-gray-700'
        }`}
    >
        {children}
    </button>
);

interface ChoiceProps<T extends string | number> {
    label: string;
    options: { value: T; label: string }[];
    value: T;
    onChange: (value: T) => void;
}

/** Row of mutually exclusive buttons. */
export const Choice = <T extends string | number>({
    label,
    options,
    value,
    onChange,
}: ChoiceProps<T>) => (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
        {options.map((option) => (
            <button
                key={option.value}
                type="button"
                aria-pressed={option.value === value}
                onClick={() => onChange(option.value)}
                className={`rounded-full px-3 py-1 text-sm transition-colors ${
                    option.value === value
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600'
                }`}
            >
                {/* bdi keeps labels such as "16-bit" readable in RTL. */}
                <bdi>{option.label}</bdi>
            </button>
        ))}
    </div>
);

interface BarProps {
    label: string;
    /** Filled part, 0 to 1. */
    fraction: number;
    value: string;
    muted?: boolean;
}

/** One labelled row of a horizontal bar chart. */
export const Bar = ({ label, fraction, value, muted }: BarProps) => (
    <div
        className={`flex items-center gap-3 text-sm ${muted ? 'opacity-40' : ''}`}
    >
        <span className="w-28 shrink-0 truncate" title={label}>
            {label}
        </span>
        <div className="h-4 flex-1 overflow-hidden rounded bg-gray-100 dark:bg-gray-700">
            <div
                className="h-full rounded bg-blue-500 transition-all"
                style={{
                    width: `${Math.min(1, Math.max(0, fraction)) * 100}%`,
                }}
            />
        </div>
        <span dir="ltr" className="w-20 shrink-0 text-end font-mono text-xs">
            {value}
        </span>
    </div>
);

export const Stat = ({ label, value }: { label: string; value: string }) => (
    <div className="rounded-lg bg-gray-50 p-3 dark:bg-gray-900/40">
        <p className="text-xs text-gray-600 dark:text-gray-400">{label}</p>
        <p className="font-mono text-lg font-semibold">
            <span dir="ltr">{value}</span>
        </p>
    </div>
);

interface SelectProps {
    label: string;
    value: string;
    options: string[];
    onChange: (value: string) => void;
}

/** Drop-down for long lists of English words. */
export const Select = ({ label, value, options, onChange }: SelectProps) => (
    <label className="block text-sm font-medium">
        <span className="mb-1 block">{label}</span>
        <select
            dir="ltr"
            className="w-full rounded-lg border border-gray-300 bg-white p-2 dark:border-gray-600 dark:bg-gray-900"
            value={value}
            onChange={(event) => onChange(event.target.value)}
        >
            {options.map((option) => (
                <option key={option}>{option}</option>
            ))}
        </select>
    </label>
);
