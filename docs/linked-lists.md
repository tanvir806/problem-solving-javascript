# Linked Lists — Practice Notes

## Main ideas

- A node stores a value and a reference to the next node.
- Keep track of the current node and its previous node when reversing links.
- A dummy/sentinel node can simplify merging lists by removing special handling for the head.
- Draw the pointers before changing `next` references; this helps avoid losing the rest of the list.

## Related solutions

- Reverse Linked List
- Merge Two Sorted Lists

## Complexity reminder

A traversal generally takes O(n) time. Reversing a list iteratively uses O(1) auxiliary space.

## Complexity cheat-sheet

| Problem                | Approach                   | Time     | Space |
| ---------------------- | -------------------------- | -------- | ----- |
| Reverse Linked List    | Iterative pointer reversal | O(n)     | O(1)  |
| Merge Two Sorted Lists | Dummy head, splice nodes   | O(n + m) | O(1)  |
