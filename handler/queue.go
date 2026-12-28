package handler

// Only first item of the Heap is guranteed to be the smallest
// so not everything is ordered.
type Command struct {
	// For heap
	Priority uint16
	index    int
	// Command fields
	CmdName string
	CmdId   string
	Prefix  bool
	// See if command brought
	Done chan bool
}

type PriorityQueue []*Command

func (pq PriorityQueue) Len() int {
	return len(pq)
}

func (pq PriorityQueue) Less(i, j int) bool {
	return pq[i].Priority < pq[j].Priority
}

func (pq PriorityQueue) Swap(i, j int) {
	pq[i], pq[j] = pq[j], pq[i]
	pq[i].index = i
	pq[j].index = j
}

func (pq *PriorityQueue) Push(x any) {
	item := x.(*Command)
	item.index = len(*pq)
	*pq = append(*pq, item)
}

func (pq *PriorityQueue) Pop() any {
	old := *pq
	n := len(old)

	item := old[n-1]
	// avoid memory leaks
	old[n-1] = nil
	item.index = -1

	*pq = old[:n-1]
	return item
}
