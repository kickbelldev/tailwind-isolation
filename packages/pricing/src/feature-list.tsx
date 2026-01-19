interface Feature {
  text: string;
  included: boolean;
}

interface FeatureListProps {
  features: Feature[];
}

function CheckIcon() {
  return (
    <svg
      className="pr:h-5 pr:w-5 pr:text-primary-500"
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function CrossIcon() {
  return (
    <svg
      className="pr:h-5 pr:w-5 pr:text-gray-400"
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export function FeatureList({ features }: FeatureListProps) {
  return (
    <ul className="pr:space-y-3">
      {features.map((feature, index) => (
        <li key={index} className="pr:flex pr:items-center pr:gap-3">
          {feature.included ? <CheckIcon /> : <CrossIcon />}
          <span
            className={
              feature.included ? "pr:text-gray-700" : "pr:text-gray-400"
            }
          >
            {feature.text}
          </span>
        </li>
      ))}
    </ul>
  );
}
