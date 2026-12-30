### Pictorial Representation of Singly Linked List vs Circular Linked List
<img src="images/circularly_linked_lists.png"/>

In a circular linked list, the `next` pointer of the last node points back to the first node (head) instead of NULL. Because there is no NULL at the end, a traversal must stop when it comes back to the starting node:

```c
// Visit every node once, starting from head
struct Node *ptr = head;
if (head != NULL) {
    do {
        printf("%d ", ptr->data);
        ptr = ptr->next;
    } while (ptr != head);
}
```

### Insertion of elements into Circular Linked List

Insertion is similar to insertion in a singly linked list, but the last node must always point back to the head.

- **Empty list:** the new node points to itself (`newNode->next = newNode`) and becomes the head.
- **At the head:** set `newNode->next = head`, make the last node point to the new node (`last->next = newNode`), then set `head = newNode`.
- **At the tail:** set `newNode->next = head` and `last->next = newNode`. The new node becomes the last node.
- **After a given node `ptr`:** as in a singly linked list, set `newNode->next = ptr->next` and `ptr->next = newNode`. If `ptr` was the last node, the new node becomes the last node.

### Deletion of elements from Circular Linked List

Deletion is similar to deletion in a singly linked list, except when the first or the last node is removed:

- **Only one node:** the node points to itself. Free it and set `head = NULL`.
- **The head node:** make the last node point to the second node (`last->next = head->next`), move head to the second node and free the old head.
- **The last node:** find the node before it, set that node's `next` to `head` and free the old last node.
- **Any other node:** as in a singly linked list, link the previous node to the following node (`ptr->next = temp->next`) and free the node.

### Time Complexity of Circular Linked List Operations

If only a head pointer is kept, the last node has to be found by traversal (O(n)) for every insertion or deletion at the head or tail. Keeping a pointer to the last node avoids this, because `last->next` is the head.

| Operation | With a pointer to the last node | With only a head pointer |
|---|---|---|
| Insert at head | O(1) | O(n) |
| Insert at tail | O(1) | O(n) |
| Insert after a given node | O(1) | O(1) |
| Delete the head node | O(1) | O(n) |
| Delete the last node | O(n) | O(n) |
| Search for a value | O(n) | O(n) |
