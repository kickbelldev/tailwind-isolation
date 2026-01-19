interface PricingCardProps {
  planName: string;
  price: string;
  period?: string;
  description: string;
  ctaText: string;
  onCtaClick?: () => void;
  isPopular?: boolean;
  children?: React.ReactNode;
}

export function PricingCard({
  planName,
  price,
  period = "/mo",
  description,
  ctaText,
  onCtaClick,
  isPopular = false,
  children,
}: PricingCardProps) {
  return (
    <div
      className={`pr:relative pr:rounded-2xl pr:border pr:p-6 pr:shadow-sm ${
        isPopular
          ? "pr:border-popular-badge pr:ring-2 pr:ring-popular-badge"
          : "pr:border-gray-200"
      }`}
    >
      {isPopular && (
        <span className="pr:absolute pr:-top-3 pr:left-1/2 pr:-translate-x-1/2 pr:rounded-full pr:bg-popular-badge pr:px-3 pr:py-1 pr:text-xs pr:font-semibold pr:text-white">
          Popular
        </span>
      )}

      <div id="ui" className="pr:text-center">
        {/* ui: 디자인시스템 토큰 사용 */}
        <h3 className="ui:text-lg ui:font-semibold ui:text-neutral-900">
          {planName}
        </h3>
        <p className="pr:mt-2 ui:text-sm ui:text-neutral-500">{description}</p>
        <p className="pr:mt-4">
          {/* ui: 파란색 vs pr: 녹색 - 같은 primary-500이지만 다른 색상 */}
          <span className="ui:text-4xl ui:font-semibold ui:text-primary-500">
            {price}
          </span>
          <span className="ui:text-neutral-500">{period}</span>
        </p>
      </div>

      {children && <div className="pr:mt-6">{children}</div>}

      <button
        type="button"
        onClick={onCtaClick}
        className={`pr:mt-6 pr:w-full pr:rounded-lg pr:px-4 pr:py-2.5 pr:text-sm pr:font-semibold pr:transition-colors ${
          isPopular
            ? "pr:bg-primary-500 pr:text-white pr:hover:bg-primary-600"
            : "pr:bg-gray-100 pr:text-gray-900 pr:hover:bg-gray-200"
        }`}
      >
        {ctaText}
      </button>
    </div>
  );
}
