# Arrays and Hashing — Practice Notes

## Main ideas

- Use a hash map when a value needs to be found quickly by key.
- Use a hash set when only existence/duplicate checking matters.
- A single pass is often enough for counting, lookup, or tracking a best value.
- Prefix and suffix products can avoid division in the product-except-self problem.

## Related solutions

- Two Sum
- Contains Duplicate
- Valid Anagram
- Best Time to Buy and Sell Stock
- Product of Array Except Self
- Move Zeroes
- Maximum Subarray

## Complexity reminder

A typical hash-map or hash-set solution takes O(n) expected time and O(n) extra space. Always state the assumptions behind the complexity.

## Complexity cheat-sheet

| Problem                         | Approach                      | Time | Space      |
| ------------------------------- | ----------------------------- | ---- | ---------- |
| Two Sum                         | Hash map of seen values       | O(n) | O(n)       |
| Valid Anagram                   | Character counts              | O(n) | O(k)       |
| Contains Duplicate              | Hash set                      | O(n) | O(n)       |
| Best Time to Buy and Sell Stock | Track minimum price, one pass | O(n) | O(1)       |
| Product of Array Except Self    | Prefix and suffix products    | O(n) | O(1) extra |
| Maximum Subarray                | Kadane's algorithm            | O(n) | O(1)       |
| Rotate Array                    | In-place reversal             | O(n) | O(1)       |
