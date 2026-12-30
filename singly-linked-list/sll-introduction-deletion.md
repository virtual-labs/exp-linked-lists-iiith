### Check

We can check whether the list is empty or not using something like this:

```c
int isUnderflow() {
    return head == NULL ? 1 : 0;
}
```

This function returns 1 if the list is empty, or returns 0 if the list is not empty.

### Deletion of elements from Singly Linked List
Three cases may arise when we want to delete data:

**Case – 1** : When the list is empty i.e. head = NULL

Here, we don’t have to do anything because there is nothing that is to be deleted.

**Case – 2** : When list contains single entry i.e. head != NULL and head = tail.

**Case – 3** : When list contains two or more entries i.e. head != tail

   a. Deletion at Front
   b. Deletion of a Node (not at front)
   c. Deletion of the tail Node

### Deletion of node from Linked List (Case 2)
<img src="images/deletion-2.png"/>

- The list has a single node *a*, so both head and tail point to it.
- Store its address in a temporary pointer (`ptr = head`), set `head = tail = NULL` and free `ptr`. The list is now empty.

### Deletion of node from Linked List (Case 3a)
<img src="images/deletion-2a.png"/>

- Store the address of the first node (`ptr = head`), move head to the next node (`head = head->next`) and free `ptr`.
- Deleting the first node takes O(1) time, because head already points to it.

### Deletion of node from Linked List (Case 3b)
<img src="images/deletion-2b.png"/>

- To delete a node that is not the first one, traverse to the node just before it (`ptr`). Here the 4th node (address *e*) is deleted, so `ptr` is the 3rd node (address *c*).
- Store the node to be deleted (`temp = ptr->next`), link around it (`ptr->next = temp->next`) and free `temp`.

### Deletion of node from Linked List (Case 3c: tail node)
<img src="images/deletion-2c.png"/>

- Traverse to the node just before the tail (here *a*), set its `next` to NULL, free the old tail (*b*) and make tail point to *a*.
- Finding the node before the tail needs a traversal from head, so deleting the tail of a singly linked list takes O(n) time.

### Time Complexity of Singly Linked List Operations

| Operation | Time complexity |
|---|---|
| Insert at head | O(1) |
| Insert at tail | O(1) with a tail pointer, O(n) without one |
| Insert after a given node | O(1); O(n) if the node must first be found by position or value |
| Delete the head node | O(1) |
| Delete the tail node | O(n), because the node before the tail must be found |
| Delete a node with a given value | O(n) |
| Search for a value | O(n) |

Each node stores one extra pointer (`next`), so a list of n nodes needs O(n) extra space for pointers.
