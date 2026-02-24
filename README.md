# CharacterCounter

A simple React component to track **characters**, **words**, and **reading time** in real-time, with minimum and maximum word validations.

---


## Components Overview

### 1. CharacterCounter
- Main component that tracks user input and calculates statistics.  
- Props:
  - `minWords` 
  - `maxWords`  
  - `targetReadingTime` 

### 2.TextInput
- Controlled textarea input component.
- Props:
  - `onTextChange`
  -  `placeholder` 
  -  `initialValue`
 

 ### 3.Displays character count, word count, and optionally reading time.

 - Props:

    -`stats` 
    - `showReadingTime` 









                                              REFLECTIONS
#### 1. How did you handle state updates when the text changed?

- You create a state variable that holds the current value of the text input:

  - const [text, setText] = useState("");

   - text → the current value of the input.

   - setText → a function to update that value.

- You attach an onChange handler to the input.

  - <input
    type="text"
    value={text}
    onChange={(e) => setText(e.target.value)}
/>

       - e.target.value is the new text typed by the user.

       - setText(e.target.value) updates the state with the new value.

       - React re-renders the component whenever text changes.

#### 2. What considerations did you make when calculating reading time?

 - I counted words using trim() and \s+ to handle multiple spaces and empty input, estimated reading time with a simple, fast calculation 180 words per minute.

### 3.How did you ensure the UI remained responsive during rapid text input?

 - The UI remains responsive during rapid text input because all calculations—word count, character count, and reading time—are performed synchronously. The code uses simple operations like text.trim().split(/\s+/).length and text.length without any loops or heavy computations. This ensures that state updates and rendering happen instantly, even when the user types quickly.

### 4.What challenges did you face when implementing the statistics calculations?

- The main challenges were accurately counting words while handling multiple spaces and empty input, as well as estimating reading time simply. These were addressed by using text.trim().split(/\s+/) for word counting and a lsimple and instant calculation for reading time.
