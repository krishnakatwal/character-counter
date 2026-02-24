import React, { useState } from "react";
import type { CharacterCounterProps } from "../../types";
import TextInput from "../TextInput/TextInput";

/**export interface CharacterCounterProps {
  minWords?: number;
  maxWords?: number;
  targetReadingTime?: number; // in minutes */

function CharacterCounter({
  minWords = 25,
  maxWords = 100,
  targetReadingTime = 0,
}: CharacterCounterProps) {
  const [text, setText] = useState("");

  const wordCount = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
  const readingTime = wordCount / 200;

  let readingTimeDisplay = "";
  if (readingTime < 1) {
    readingTimeDisplay = `${Math.ceil(readingTime * 60)} sec`;
  } else {
    readingTimeDisplay = `${Math.ceil(readingTime)} min`;
  }

  // Handle textarea change
  function handleChange(input: string) {
    setText(input);

    // setWordCount(words);
    //  setReadingTime(words / 3);
    // Reading time
    // const readingTime = wordCount / 3;

    // character count logic
    // const characterCount = input.length;
  }

  //calculate the count
  // let wordsArray = text.trim().split("");
  // let wordsCount = wordsArray.length;
  // let charCount = text.length;
  // let readingTime = wordsCount/3;

  // const handleChange = (event: string) => {
  //   setText(event);

  // };
  // let count = text.length;
  // let words = text.split(" ").length
  // let stats = {
  //     characterCount:count,
  //      wordCount:words,
  //      readingTime:words/3

  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded-xl space-y-4">
      <h2 className="text-2xl font-bold text-center">
        Character & Word Counter
      </h2>

      <TextInput onTextChange={handleChange} />

      <div className="grid grid-cols-2 gap-4 text-sm font-medium">
        <p>
          Characters: <span className="text-black-600">{text.length}</span>
        </p>

        <p>
          Words: <span className="text-red-600">{wordCount}</span>
        </p>
      </div>

      <div className="space-y-1">
        {wordCount < minWords && wordCount > 0 && (
          <p className="text-orange-500 text-sm">
            Minimum words required: {minWords}
          </p>
        )}

        {wordCount > maxWords && (
          <p className="text-red-500 text-sm">
            Maximum words exceeded: {maxWords}
          </p>
        )}
      </div>

      {/* {targetReadingTime > 0 && (
        <div className="pt-2 border-t">
          <p className="text-gray-600">
            Estimated Reading Time:
            <span className="font-bold">
              
              {readingTime.toFixed(2)} minutes
            </span>
          </p>
          <p className="text-xs text-gray-400">
            Target: {targetReadingTime} min
          </p>
        </div>
      )} */}
      {/* Estimated Reading Time */}
      {readingTime > 0 && (
        <div className="pt-2 border-t">
          <p className="text-gray-600">
            Estimated Reading Time:{" "}
            <span className="font-bold">{readingTimeDisplay}</span>
          </p>
          {targetReadingTime > 0 && (
            <p className="text-xs text-gray-400">
              Target: {targetReadingTime} min
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default CharacterCounter;
