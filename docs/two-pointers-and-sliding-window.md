# Two Pointers and Sliding Window — Practice Notes

## Main ideas

- Two pointers can move inward from opposite ends or forward through an array.
- A sliding window maintains a valid range while expanding and shrinking its boundaries.
- For a string without repeated characters, store the last seen position and move the left boundary forward when needed.
- For palindrome checking, compare characters from both ends while skipping characters that are not relevant to the problem.

## Related solutions

- Valid Palindrome
- Rotate Array
- Move Zeroes
- Longest Substring Without Repeating Characters

## Complexity cheat-sheet

| Problem                             | Approach                            | Time | Space               |
| ----------------------------------- | ----------------------------------- | ---- | ------------------- |
| Valid Palindrome                    | Converging pointers                 | O(n) | O(1)                |
| Move Zeroes                         | Write pointer, in place             | O(n) | O(1)                |
| Longest Substring Without Repeating | Sliding window with last-seen index | O(n) | O(min(n, alphabet)) |
