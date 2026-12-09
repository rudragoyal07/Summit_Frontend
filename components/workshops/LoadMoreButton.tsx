// "Load more workshops" outline button (Figma 385:691); rendered by WorkshopGrid while hidden cards remain.
export interface LoadMoreButtonProps {
  onClick: () => void;
  /** Cards still hidden, announced to screen readers. */
  remaining: number;
  /** id of the grid this button extends (aria-controls). */
  controls: string;
}

export default function LoadMoreButton({ onClick, remaining, controls }: LoadMoreButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-controls={controls}
      aria-label={`Load more workshops (${remaining} more)`}
      className="inline-flex items-center overflow-clip whitespace-nowrap rounded-[4px] border border-solid border-[rgba(255,255,255,0.3)] bg-[rgba(255,255,255,0.04)] px-[24px] py-[12px] font-rubik text-[15px] font-medium leading-[normal] text-white transition-colors duration-200 hover:border-[rgba(255,255,255,0.5)] hover:bg-[rgba(255,255,255,0.1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#000718] active:scale-[0.98]"
    >
      Load more workshops
    </button>
  );
}
