import type { TextStats, StatsDisplayProps } from "../../types";

function StatsDisplay({ stats, showReadingTime }: StatsDisplayProps) {
  return (
    <div className="flex justify-between p-4 bg-gray-100 rounded-lg text-center">
      <div className="flex-1">
        <p className="text-sm text-gray-500">Characters</p>
        <p className="text-lg font-semibold">{stats.characterCount}</p>
      </div>

      <div className="flex-1">
        <p className="text-sm text-gray-500">Words</p>
        <p className="text-lg font-semibold">{stats.wordCount}</p>
      </div>

      {showReadingTime && (
        <div>
          <p className="text-sm text-gray-500">Reading Time</p>
          <p className="text-lg font-semibold">
            {stats.readingTime.toFixed(2)}
          </p>
        </div>
      )}
    </div>
  );
}
export default StatsDisplay;
