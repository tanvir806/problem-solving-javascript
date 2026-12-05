# Stacks and Queues — Practice Notes

## Main ideas

- A stack follows LIFO: last in, first out.
- A queue follows FIFO: first in, first out.
- Parentheses validation uses a stack to match the most recent opening bracket.
- A min stack stores enough extra information to return the minimum efficiently.
- Two stacks can simulate a queue by transferring items when the output stack is empty.
- A monotonic stack is useful when searching for the next greater or smaller element.

## Related solutions

- Valid Parentheses
- Min Stack
- Queue Using Stacks
- Daily Temperatures

## Complexity cheat-sheet

| Problem            | Approach                   | Time                               | Space |
| ------------------ | -------------------------- | ---------------------------------- | ----- |
| Valid Parentheses  | Stack of open brackets     | O(n)                               | O(n)  |
| Min Stack          | Parallel stack of minimums | O(1) per operation                 | O(n)  |
| Queue Using Stacks | In/out stacks              | push O(1), pop/peek amortized O(1) | O(n)  |
| Daily Temperatures | Monotonic stack            | O(n)                               | O(n)  |
