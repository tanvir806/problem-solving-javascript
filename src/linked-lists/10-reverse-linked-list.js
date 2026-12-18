/**
 * LeetCode 206 - Reverse Linked List (Easy)
 *
 * Problem:
 * Given the head of a singly linked list, reverse it and return the new head.
 *
 * Example: 1->2->3->4->5  ->  5->4->3->2->1
 *
 * Approach: Walk the list, pointing each node's `next` to the previous one.
 *
 * Time Complexity:  O(n)
 * Space Complexity: O(1)
 */
class ListNode {
  constructor(val, next = null) {
    this.val = val;
    this.next = next;
  }
}

/**
 * @param {ListNode | null} head
 * @returns {ListNode | null}
 */
function reverseList(head) {
  let prev = null;
  let cur = head;
  while (cur) {
    const next = cur.next;
    cur.next = prev;
    prev = cur;
    cur = next;
  }
  return prev;
}

if (require.main === module) {
  const list = new ListNode(1, new ListNode(2, new ListNode(3)));
  let r = reverseList(list);
  const out = [];
  while (r) {
    out.push(r.val);
    r = r.next;
  }
  console.log(out); // [3, 2, 1]
}

module.exports = { ListNode, reverseList };
