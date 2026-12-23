export const CS_CORE_SECTIONS = [
  { id: 'all', label: 'All Sections', range: 'Q1–Q100', minutes: 90 },
  { id: 1, label: 'DBMS & SQL', range: 'Q1–Q25', minutes: 25 },
  { id: 2, label: 'Operating Systems', range: 'Q26–Q50', minutes: 25 },
  { id: 3, label: 'Computer Networks', range: 'Q51–Q75', minutes: 25 },
  { id: 4, label: 'OOP & System Design', range: 'Q76–Q100', minutes: 25 },
];

const SECTION_NAMES = {
  1: '1. DBMS & SQL',
  2: '2. Operating Systems',
  3: '3. Computer Networks',
  4: '4. OOP & System Design Basics',
};

// Format: [id, section, question, [optA, optB, optC, optD], answerIndex, explanation]
// Answer distribution balanced strictly: A=25, B=25, C=25, D=25.
const RAW_CS_CORE = [
  // =========================================================
  // Section 1: DBMS & SQL (Q1–Q25)
  // =========================================================
  [1, 1, 'Which normal form strictly eliminates transitive dependencies of non-prime attributes on any candidate key?', [
    'Second Normal Form (2NF)',
    'Third Normal Form (3NF)',
    'First Normal Form (1NF)',
    'Fourth Normal Form (4NF)',
  ], 1, '3NF requires 2NF plus no non-prime attribute depending transitively on a candidate key.'],
  [2, 1, 'A relation R is in 3NF and has overlapping composite candidate keys where a non-key attribute determines part of a candidate key. Which higher normal form does R violate?', [
    '1NF',
    '2NF',
    'BCNF',
    '5NF',
  ], 2, 'BCNF requires the determinant of every non-trivial functional dependency to be a superkey.'],
  [3, 1, 'Which SQL clause filters groups created by `GROUP BY` after aggregate functions have been computed?', [
    '`WHERE`',
    '`FILTER`',
    '`DISTINCT`',
    '`HAVING`',
  ], 3, '`WHERE` filters individual rows before grouping; `HAVING` filters grouped rows after aggregation.'],
  [4, 1, 'A table `Orders(amount)` has rows `{100, NULL, 200, NULL}`. What does `SELECT COUNT(amount), COUNT(*) FROM Orders;` return?', [
    '`2, 4`',
    '`4, 4`',
    '`2, 2`',
    '`0, 4`',
  ], 0, '`COUNT(col)` skips `NULL` values (2), while `COUNT(*)` counts every row including `NULL`s (4).'],
  [5, 1, 'Which ACID property guarantees that a committed transaction persists even if the database server immediately loses power?', [
    'Atomicity',
    'Durability',
    'Isolation',
    'Consistency',
  ], 1, 'Durability ensures committed writes survive crashes, typically via write-ahead logging (WAL).'],
  [6, 1, 'Transaction T2 reads an uncommitted row written by T1, which later rolls back. What anomaly occurred?', [
    'Phantom read',
    'Lost update',
    'Dirty read',
    'Write skew',
  ], 2, 'A dirty read occurs when a transaction reads uncommitted changes that may later be rolled back.'],
  [7, 1, 'Which SQL isolation level is the lowest standard level that prevents dirty reads AND non-repeatable reads, while still allowing phantom reads in standard SQL?', [
    'Read Uncommitted',
    'Read Committed',
    'Serializable',
    'Repeatable Read',
  ], 3, 'Standard SQL Repeatable Read prevents dirty and non-repeatable reads; Serializable also prevents phantom reads.'],
  [8, 1, 'What is the result of a `LEFT OUTER JOIN` between table `A` (4 rows) and table `B` when 2 rows of `A` match 1 row each in `B` and 2 rows have no match?', [
    '4 rows, with `NULL`s for `B` columns on the 2 unmatched rows',
    '2 rows containing only matched pairs',
    '6 rows combining matched and unmatched rows',
    '4 rows, dropping unmatched rows from `A`',
  ], 0, '`LEFT JOIN` preserves all rows from the left table and fills unmatched right-table columns with `NULL`.'],
  [9, 1, 'Which data structure do most relational databases (such as PostgreSQL and MySQL InnoDB) use by default for range-friendly secondary indexes?', [
    'Hash table',
    'B+ tree',
    'Binary heap',
    'Bloom filter',
  ], 1, 'B+ trees keep keys sorted in linked leaf nodes, making both point lookups and range scans fast (`O(log n)`).'],
  [10, 1, 'Why does a composite B+ tree index on `(last_name, first_name)` usually NOT accelerate a query filtering solely on `WHERE first_name = \'Asha\'`?', [
    'Indexes only support numeric columns',
    'String comparisons bypass all indexes',
    'It violates the leftmost prefix rule of B+ tree ordering',
    'Composite indexes are only used by `ORDER BY`',
  ], 2, 'A B+ tree composite index sorts primarily by the leftmost column (`last_name`).'],
  [11, 1, 'What is the key difference between `DELETE FROM Emp` and `TRUNCATE TABLE Emp` in most RDBMS engines?', [
    '`TRUNCATE` runs row-level `ON DELETE` triggers; `DELETE` skips them',
    '`DELETE` can only remove one row per statement',
    '`TRUNCATE` supports a `WHERE` clause to filter rows',
    '`DELETE` is DML (logs rows and allows `WHERE`); `TRUNCATE` is DDL that deallocates pages',
  ], 3, '`DELETE` removes rows selectively via DML, whereas `TRUNCATE` quickly resets the entire table as DDL.'],
  [12, 1, 'Which SQL statement returns the **second highest distinct salary** from `Employee(salary)` reliably even when multiple employees share the top salary?', [
    '`SELECT MAX(salary) FROM Employee WHERE salary < (SELECT MAX(salary) FROM Employee);`',
    '`SELECT salary FROM Employee ORDER BY salary DESC LIMIT 1 OFFSET 1;`',
    '`SELECT MIN(salary) FROM Employee LIMIT 2;`',
    '`SELECT TOP 2 salary FROM Employee;`',
  ], 0, 'Filtering strictly below `MAX(salary)` handles duplicate top salaries, unlike `OFFSET 1` without `DISTINCT`.'],
  [13, 1, 'A candidate key is best defined as which of the following?', [
    'Any foreign key referencing another table',
    'A minimal superkey that uniquely identifies each tuple',
    'Any non-null column in a relation',
    'A combination of all columns in a table',
  ], 1, 'Removing any attribute from a candidate key breaks its uniqueness property.'],
  [14, 1, 'What is the difference between `UNION` and `UNION ALL` in SQL?', [
    '`UNION ALL` sorts the output alphabetically; `UNION` does not',
    '`UNION` combines columns side by side; `UNION ALL` stacks rows',
    '`UNION` removes duplicate rows; `UNION ALL` keeps all duplicates and is faster',
    '`UNION ALL` requires matching table names',
  ], 2, '`UNION` pays an extra sort/deduplication cost; `UNION ALL` simply concatenates result sets.'],
  [15, 1, 'What is a correlated subquery?', [
    'A query that joins a table to itself without aliases',
    'A query containing two `GROUP BY` clauses',
    'A view materialized on disk automatically',
    'An inner query that references a column from the outer query and is evaluated per outer row',
  ], 3, 'Because it depends on outer row values, a correlated subquery conceptually executes once per candidate outer row.'],
  [16, 1, 'Which SQL constraint ensures that every non-null value in a child column exists in the referenced parent key column?', [
    '`FOREIGN KEY`',
    '`CHECK`',
    '`UNIQUE`',
    '`DEFAULT`',
  ], 0, '`FOREIGN KEY` enforces referential integrity between child and parent tables.'],
  [17, 1, 'In an ER diagram, how do you typically implement a many-to-many (`M:N`) relationship in a relational schema?', [
    'Store a comma-separated list of IDs in one table',
    'Create a junction (associative) table containing both foreign keys',
    'Duplicate the entire parent row for each match',
    'Merge both entities into a single unnormalized table',
  ], 1, 'A bridge/junction table cleanly models `M:N` links in 1NF and avoids repeating groups.'],
  [18, 1, 'In PostgreSQL/MySQL MVCC (Multi-Version Concurrency Control), what is the primary benefit?', [
    'Eliminates the need for primary keys',
    'Replaces all disk storage with RAM',
    'Readers do not block writers and writers do not block readers',
    'Prevents schema migrations automatically',
  ], 2, 'MVCC keeps row snapshots so concurrent readers see a consistent version without taking read locks against writers.'],
  [19, 1, 'Which SQL command reverses uncommitted changes made during the current transaction back to its starting state (or a savepoint)?', [
    '`COMMIT`',
    '`DROP`',
    '`REVOKE`',
    '`ROLLBACK`',
  ], 3, '`ROLLBACK` undoes uncommitted DML changes; `COMMIT` makes them permanent.'],
  [20, 1, 'What is the main difference between a `clustered index` and a `non-clustered index`?', [
    'A clustered index determines the physical storage order of table rows, so a table can have only one',
    'A table can have multiple clustered indexes but only one non-clustered index',
    'Non-clustered indexes cannot be placed on integer columns',
    'Clustered indexes never store leaf-level keys',
  ], 0, 'Rows can only be physically ordered one way (clustered), while secondary non-clustered indexes store pointers/keys separately.'],
  [21, 1, 'When you evaluate `SELECT NULL = NULL;` in standard SQL three-valued logic, what is the result?', [
    '`TRUE`',
    '`UNKNOWN` (behaves as falsy in `WHERE`)',
    '`FALSE`',
    'Syntax error',
  ], 1, 'In SQL, `NULL` represents an unknown value; always test with `IS NULL` / `IS NOT NULL`.'],
  [22, 1, 'Which statement best describes `denormalization`?', [
    'Splitting a table further to reach 5NF',
    'Removing all indexes to speed up joins',
    'Intentionally adding controlled redundancy to reduce expensive joins and speed up reads',
    'Encrypting every column at rest',
  ], 2, 'Denormalization trades write complexity and storage for faster read-heavy analytical queries.'],
  [23, 1, 'Which window function assigns consecutive ranks `1, 2, 2, 3` when two rows tie for second place?', [
    '`ROW_NUMBER()`',
    '`RANK()`',
    '`NTILE(4)`',
    '`DENSE_RANK()`',
  ], 3, '`RANK()` skips to `4` after a tie (`1, 2, 2, 4`); `DENSE_RANK()` leaves no gaps (`1, 2, 2, 3`).'],
  [24, 1, 'What does **CAP Theorem** state for a distributed data store during a network partition (`P`)?', [
    'It must choose between Consistency (`C`) and Availability (`A`)',
    'It guarantees `C`, `A`, and `P` simultaneously',
    'It automatically switches to SQL mode',
    'It drops all durability guarantees permanently',
  ], 0, 'When nodes cannot communicate across a partition, the system must either reject requests (CP) or serve potentially stale data (AP).'],
  [25, 1, 'What is the main advantage of using **prepared statements (parameterized queries)** over string concatenation?', [
    'They bypass database permissions',
    'They prevent SQL injection by separating code structure from user-supplied data',
    'They convert `LEFT JOIN` into `INNER JOIN`',
    'They remove the need for transactions',
  ], 1, 'Bound parameters are treated strictly as literal data, neutralizing malicious SQL syntax in inputs.'],

  // =========================================================
  // Section 2: Operating Systems (Q26–Q50)
  // =========================================================
  [26, 2, 'Which resource is **shared** across threads belonging to the same process (rather than kept private per thread)?', [
    'Stack',
    'Program counter',
    'Heap and global variables',
    'CPU register set',
  ], 2, 'Each thread has its own stack, PC, and registers, while sharing the process address space (heap, code, open files).'],
  [27, 2, 'Which of the following is NOT one of the four necessary **Coffman conditions** for deadlock?', [
    'Mutual exclusion',
    'Hold and wait',
    'Circular wait',
    'Preemptive scheduling',
  ], 3, 'Deadlock requires mutual exclusion, hold and wait, **no preemption**, and circular wait.'],
  [28, 2, 'Which CPU scheduling algorithm minimizes average waiting time for a fixed set of processes with known burst times?', [
    'Shortest Job First (SJF) / SRTF',
    'First-Come, First-Served (FCFS)',
    'Round Robin (large quantum)',
    'Priority with random ties',
  ], 0, 'Running the shortest remaining job first clears short tasks quickly and provably minimizes average wait time.'],
  [29, 2, 'What is the **convoy effect** in OS scheduling?', [
    'Too many interrupts crashing the kernel',
    'Short CPU-bound jobs waiting behind one long CPU-bound job in FCFS',
    'Threads starving on a semaphore inside RAM',
    'Disk heads oscillating across outer tracks',
  ], 1, 'In FCFS, one lengthy process ahead of many brief processes severely inflates average waiting time.'],
  [30, 2, 'In **Round Robin** scheduling, what happens as the time quantum `q` becomes very large (larger than the longest burst)?', [
    'Context-switching overhead rises exponentially',
    'It behaves like Shortest Job First',
    'It degenerates into FCFS',
    'Every process starves indefinitely',
  ], 2, 'If every job finishes within a single quantum, Round Robin executes purely in arrival order (FCFS).'],
  [31, 2, 'A system has 32-bit virtual addresses and a page size of `4 KB` (`2^12` bytes). How many bits are used for the **page offset** and **virtual page number (VPN)** respectively?', [
    '20 offset, 12 VPN',
    '16 offset, 16 VPN',
    '10 offset, 22 VPN',
    '12 offset, 20 VPN',
  ], 3, '`4 KB = 2^12` requires 12 offset bits, leaving `32 - 12 = 20` bits for the virtual page number.'],
  [32, 2, 'What is the primary purpose of the **TLB (Translation Lookaside Buffer)**?', [
    'Cache recent virtual-to-physical page translations to speed up address lookup',
    'Store dirty disk sectors before shutdown',
    'Track blocked processes in the ready queue',
    'Encrypt kernel stack frames',
  ], 0, 'Without the TLB, every memory access would require extra page-table lookups in main memory.'],
  [33, 2, 'What is **thrashing** in a virtual memory system?', [
    'CPU overheating due to high clock speed',
    'Excessive page swapping where the OS spends more time paging than executing instructions',
    'Heap corruption caused by double-free bugs',
    'Interrupt storms from a failing NIC',
  ], 1, 'When working sets exceed available RAM frames, constant page faults collapse CPU utilization.'],
  [34, 2, 'Which page replacement algorithm can suffer from **Belady\'s anomaly** (more frames causing *more* page faults)?', [
    'LRU (Least Recently Used)',
    'Optimal (Belady\'s MIN)',
    'FIFO (First-In, First-Out)',
    'Clock/Second-Chance is never affected; only LRU is',
  ], 2, 'FIFO is not a stack algorithm, so increasing physical frames can counter-intuitively raise page faults.'],
  [35, 2, 'What is the main difference between **internal** and **external fragmentation**?', [
    'Internal happens only on SSDs; external only on CPUs',
    'External occurs inside fixed-size pages; internal between segments',
    'Both mean disk sectors are physically damaged',
    'Internal is wasted space inside an allocated block; external is enough total free space split into unusable non-contiguous holes',
  ], 3, 'Paging eliminates external fragmentation but may leave unused bytes inside the last allocated page (internal).'],
  [36, 2, 'Which synchronization primitive enforces **ownership**, meaning only the thread that locked it should unlock it?', [
    'Mutex',
    'Counting semaphore',
    'Condition variable',
    'Barrier',
  ], 0, 'Unlike a general semaphore (any thread can signal), a mutex is owned by the locking thread.'],
  [37, 2, 'What happens during a **context switch** between two different processes (compared to two threads of the same process)?', [
    'Only the instruction pointer changes',
    'The OS must also switch the virtual address space (page table pointer), often flushing/invalidating TLB entries',
    'All open network sockets are permanently closed',
    'The disk cache is wiped clean',
  ], 1, 'Process switches swap address spaces (`CR3` on x86), making them heavier than intra-process thread switches.'],
  [38, 2, 'What does **Banker\'s Algorithm** verify before granting a resource request?', [
    'Whether the process has root privileges',
    'Whether CPU cache locality is optimal',
    'Whether the system remains in a safe state (at least one completion sequence exists)',
    'Whether page fault rate is under 5%',
  ], 2, 'Banker\'s Algorithm is a deadlock-avoidance algorithm that refuses requests that would create an unsafe state.'],
  [39, 2, 'On POSIX/Linux systems, how many times does `printf("hi")` execute after three consecutive `fork()` calls (assuming all succeed and output is unbuffered)?', [
    '3 times',
    '4 times',
    '6 times',
    '8 times',
  ], 3, 'Each `fork()` doubles the number of processes: `2^3 = 8` processes print `"hi"`.'],
  [40, 2, 'What is a **zombie process** in Unix/Linux?', [
    'A terminated child process whose exit status has not yet been reaped by its parent via `wait()`',
    'A running process consuming 100% CPU in an infinite loop',
    'A child process whose parent died and was adopted by PID 1',
    'A process waiting indefinitely on disk I/O',
  ], 0, 'A zombie holds only a process-table entry until the parent reads its exit status; an orphan is adopted by `init`/PID 1.'],
  [41, 2, 'How does **copy-on-write (`COW`)** speed up `fork()` on modern operating systems?', [
    'It compresses the child\'s RAM using gzip',
    'Parent and child initially share read-only memory pages and copy a page only when one writes to it',
    'It skips creating a new process ID',
    'It executes the child inside the parent\'s thread stack',
  ], 1, 'When followed immediately by `exec()`, `COW` avoids copying the entire parent address space unnecessarily.'],
  [42, 2, 'What is **priority inversion**?', [
    'Low-priority jobs always running faster than high-priority jobs',
    'Kernel code running in user mode',
    'A high-priority task blocked waiting on a resource held by a low-priority task that is preempted by a medium-priority task',
    'Round Robin switching to an idle thread',
  ], 2, 'Priority inheritance temporarily boosts the lock-holding low-priority task so medium-priority tasks cannot stall the high-priority one.'],
  [43, 2, 'Which transition happens when a user-space program needs to read a file from disk?', [
    'Direct physical jump to disk firmware without kernel checks',
    'It raises a `SIGKILL` to the scheduler',
    'It disables virtual memory paging temporarily',
    'It issues a system call (software trap/interrupt) that switches the CPU from user mode to kernel mode',
  ], 3, 'Privileged I/O operations require crossing the user/kernel boundary through a controlled system call trap.'],
  [44, 2, 'In Unix file systems, what metadata is stored inside an **inode** (excluding the filename itself)?', [
    'Permissions, ownership, size, timestamps, and pointers to data blocks',
    'Only the directory path and file name',
    'Only the first 512 bytes of file text',
    'The user\'s login password hash',
  ], 0, 'Directory entries map filenames to inode numbers; the inode stores metadata and block locations.'],
  [45, 2, 'What distinguishes a **hard link** from a **symbolic (soft) link**?', [
    'Hard links work across different mounted file systems; symlinks do not',
    'A hard link points directly to the same inode number; a symlink stores a pathname reference and breaks if the target moves',
    'Deleting a hard link always deletes the file data immediately even with other hard links',
    'Symlinks cannot point to directories',
  ], 1, 'File data is freed only when the inode\'s hard-link count drops to 0 and no process holds it open.'],
  [46, 2, 'In **segmentation + paging**, what problem does combining them solve?', [
    'Allows infinite RAM without swap space',
    'Eliminates all context switches',
    'Gives logical modular protection via segments while eliminating external fragmentation via fixed-size pages',
    'Replaces the CPU scheduler entirely',
  ], 2, 'Segments map cleanly to code/data/stack permissions; paging each segment avoids contiguous hole fragmentation.'],
  [47, 2, 'What is **starvation (indefinite blocking)** in scheduling or locking?', [
    'A circular wait across two threads',
    'A syntax error in the dispatcher',
    'Too much free RAM left unused',
    'A low-priority process continually bypassed by higher-priority arrivals and never making progress',
  ], 3, '**Aging** solves starvation by gradually increasing the priority of waiting processes over time.'],
  [48, 2, 'Which memory-access pattern triggers **spatial locality** and maximizes CPU cache hit rate?', [
    'Iterating sequentially across a contiguous array row-by-row',
    'Following random heap pointers in a linked list',
    'Jumping to random hash buckets on every loop step',
    'Allocating and freeing tiny structs inside a loop',
  ], 0, 'Sequential access uses the entire cache line prefetched on a single miss.'],
  [49, 2, 'What is a **race condition**?', [
    'Two CPUs having different clock speeds',
    'Program correctness depending on the unpredictable interleaving/timing of concurrent accesses to shared mutable state',
    'Two disks competing for SATA bandwidth',
    'A deadlock with three or more processes',
  ], 1, 'Missing synchronization around read-modify-write critical sections causes silent, non-deterministic bugs.'],
  [50, 2, 'In disk scheduling, how does the **SCAN (elevator) algorithm** work?', [
    'Serves requests strictly in FIFO arrival order',
    'Always jumps to track 0 after each request',
    'Sweeps the disk head in one direction servicing requests until the end, then reverses direction',
    'Selects only even-numbered tracks first',
  ], 2, 'SCAN avoids the extreme starvation of SSTF while sharply cutting back-and-forth seek distance compared to FCFS.'],

  // =========================================================
  // Section 3: Computer Networks (Q51–Q75)
  // =========================================================
  [51, 3, 'Which OSI layer is responsible for **logical addressing (IP) and routing packets across networks**?', [
    'Data Link Layer (Layer 2)',
    'Transport Layer (Layer 4)',
    'Session Layer (Layer 5)',
    'Network Layer (Layer 3)',
  ], 3, 'Routers operate at Layer 3 using IP addresses; switches primarily forward frames at Layer 2 using MAC addresses.'],
  [52, 3, 'What is the exact sequence of flags in the **TCP three-way handshake**?', [
    '`SYN` → `SYN-ACK` → `ACK`',
    '`ACK` → `SYN` → `FIN`',
    '`SYN` → `ACK` → `RST`',
    '`HELLO` → `SYN` → `ACK`',
  ], 0, 'Client sends `SYN`, server replies `SYN-ACK`, client confirms with `ACK` to synchronize initial sequence numbers.'],
  [53, 3, 'Which transport protocol is preferred for live VoIP calls or real-time multiplayer gaming where **low latency** matters more than retransmitting lost packets?', [
    'TCP',
    'UDP',
    'SMTP',
    'FTP',
  ], 1, 'UDP is connectionless with minimal header overhead and no retransmission stalls (no head-of-line blocking).'],
  [54, 3, 'How many **usable host IPv4 addresses** exist in a `/26` subnet (`255.255.255.192`)?', [
    '30',
    '126',
    '62',
    '64',
  ], 2, '6 host bits yield `2^6 = 64` total addresses; subtracting network and broadcast leaves `62` usable hosts.'],
  [55, 3, 'Which HTTP status code specifically indicates that a client has exceeded the allowed **rate limit**?', [
    '`401 Unauthorized`',
    '`403 Forbidden`',
    '`409 Conflict`',
    '`429 Too Many Requests`',
  ], 3, '`429` signals rate limiting (often paired with a `Retry-After` header).'],
  [56, 3, 'Which HTTP status code means the request failed because the user is **authenticated**, yet lacks permission to access the resource?', [
    '`403 Forbidden`',
    '`401 Unauthorized`',
    '`404 Not Found`',
    '`502 Bad Gateway`',
  ], 0, '`401` means missing/invalid authentication; `403` means identity is known but authorization is denied.'],
  [57, 3, 'What is the difference between **DNS** recursive and iterative queries?', [
    'DNS only uses TCP port 443',
    'In recursive resolution the resolver obtains the final IP on the client\'s behalf; in iterative resolution each server returns the best referral it knows',
    'Iterative queries bypass root servers entirely',
    'Recursive queries are only used for reverse IPv6 lookups',
  ], 1, 'Clients typically send a recursive query to their ISP/public resolver, which performs iterative queries to root → TLD → authoritative servers.'],
  [58, 3, 'What is the primary role of **ARP (Address Resolution Protocol)** on a local IPv4 LAN?', [
    'Assign IP addresses dynamically to new hosts',
    'Encrypt Ethernet frames with TLS',
    'Resolve a known local IPv4 address to its Layer 2 MAC address',
    'Route packets between autonomous systems',
  ], 2, 'Hosts broadcast an ARP request to learn the destination MAC address before encapsulating an Ethernet frame.'],
  [59, 3, 'Which mechanism in **TCP** prevents a fast sender from overwhelming a **slow receiver\'s buffer**?', [
    'Congestion control (`cwnd`)',
    'Checksum validation',
    'NAT translation',
    'Flow control (receiver advertised window `rwnd`)',
  ], 3, 'Flow control protects the receiver (`rwnd`); congestion control (`cwnd`) protects intermediate network links.'],
  [60, 3, 'During **TCP slow start**, how does the congestion window (`cwnd`) grow per RTT before hitting `ssthresh` or packet loss?', [
    'Roughly doubles each RTT (exponential growth)',
    'Increases by 1 MSS per RTT (linear growth)',
    'Drops immediately to 0 after every ACK',
    'Stays fixed at 4 MSS permanently',
  ], 0, 'Each received ACK adds 1 MSS, effectively doubling `cwnd` every round-trip time until `ssthresh`.'],
  [61, 3, 'What is the core difference between **HTTP/1.1**, **HTTP/2**, and **HTTP/3**?', [
    'HTTP/2 drops encryption completely',
    'HTTP/2 multiplexes streams over one TCP connection; HTTP/3 runs over QUIC (UDP) to eliminate TCP head-of-line blocking',
    'HTTP/3 removes status codes',
    'HTTP/1.1 uses UDP exclusively',
  ], 1, 'HTTP/3 replaces TCP with QUIC over UDP so a lost packet only stalls its own stream, not every multiplexed stream.'],
  [62, 3, 'In a **REST API**, which HTTP method is strictly both **safe** (no server-side state change) and **idempotent**?', [
    '`POST`',
    '`DELETE`',
    '`GET`',
    '`PATCH`',
  ], 2, '`GET` only reads resources (safe + idempotent); `PUT` and `DELETE` are idempotent but not safe; `POST` is neither.'],
  [63, 3, 'Why does HTTPS/TLS use **asymmetric encryption** during the handshake and **symmetric encryption** for actual data transfer?', [
    'Symmetric keys cannot be generated randomly',
    'Asymmetric encryption is faster than symmetric encryption',
    'Browsers do not support AES',
    'Asymmetric cryptography securely establishes a shared key without prior secret exchange; symmetric encryption (e.g., AES) is orders of magnitude faster for bulk traffic',
  ], 3, 'Hybrid encryption combines the key-exchange advantage of asymmetric crypto with the speed of symmetric ciphers.'],
  [64, 3, 'What is **NAT (Network Address Translation)** primarily used for on home and office routers?', [
    'Allowing multiple private-IP devices to share a public IPv4 address when reaching the internet',
    'Increasing Ethernet cable bandwidth',
    'Compressing JPEG images inside HTTP responses',
    'Replacing DNS caching completely',
  ], 0, 'NAT/PAT rewrites private source IP:port pairs to the router\'s public IP:unique port, conserving IPv4 addresses.'],
  [65, 3, 'Which statement correctly distinguishes **DHCP** from **DNS**?', [
    'DHCP encrypts web traffic; DNS assigns ports',
    'DHCP assigns IP configuration (IP, mask, gateway, DNS) to hosts; DNS maps domain names to IP addresses',
    'DNS runs on Layer 2; DHCP runs on Layer 7 only for email',
    'DHCP converts MAC addresses to URLs',
  ], 1, 'DHCP bootstraps a host\'s IP parameters (`DORA`: Discover, Offer, Request, Acknowledge); DNS translates names to IPs.'],
  [66, 3, 'What does **WebSocket** provide that plain HTTP request/response does not?', [
    'Automatic SQL schema generation',
    'Guaranteed offline storage in RAM',
    'A persistent, full-duplex TCP connection where both client and server can push messages at any time',
    'Built-in video codec transcoding',
  ], 2, 'WebSocket starts with an HTTP `101 Switching Protocols` upgrade and then supports bidirectional low-latency messaging.'],
  [67, 3, 'Which header allows a browser to safely send cross-origin API requests only from approved domains (**CORS**)?', [
    '`Content-Length`',
    '`Cache-Control`',
    '`User-Agent`',
    '`Access-Control-Allow-Origin`',
  ], 3, 'The server returns `Access-Control-Allow-Origin` to tell the browser which origins may read the response.'],
  [68, 3, 'A browser receives a `504 Gateway Timeout` response from a reverse proxy (like Nginx). What does it mean?', [
    'The proxy did not receive a timely response from the upstream backend server',
    'The client\'s JSON payload had a syntax error',
    'The requested file was permanently moved',
    'TLS certificate validation succeeded',
  ], 0, '`502` means invalid upstream response; `504` means the upstream server timed out waiting to respond.'],
  [69, 3, 'What is the purpose of the **TTL (Time To Live)** field in an IPv4 packet header?', [
    'Measure server CPU load',
    'Prevent packets from looping endlessly by decrementing at each router hop and dropping at 0',
    'Encrypt the destination IP address',
    'Specify TCP window scaling',
  ], 1, '`traceroute` exploits TTL expiration (`ICMP Time Exceeded`) to discover each router along a path.'],
  [70, 3, 'Which command-line tool verifies whether a remote host answers ICMP echo requests to test basic reachability?', [
    '`chmod`',
    '`grep`',
    '`ping`',
    '`tar`',
  ], 2, '`ping` sends ICMP Echo Requests and measures round-trip time and packet loss.'],
  [71, 3, 'What is the primary difference between **stateful** and **stateless** firewalls?', [
    'Stateless firewalls inspect application SQL queries',
    'Stateful firewalls block all outbound HTTPS traffic',
    'Stateless firewalls automatically encrypt packets',
    'Stateful firewalls track active connection state (e.g., established TCP sessions); stateless firewalls evaluate each packet independently',
  ], 3, 'Stateful inspection allows return packets belonging to an already-approved outbound connection automatically.'],
  [72, 3, 'What does **CDN (Content Delivery Network)** caching primarily reduce for geographically distributed users?', [
    'Network latency and origin-server load by serving static/cached content from nearby edge servers',
    'Database normalization level',
    'Client browser JavaScript syntax errors',
    'Number of columns in an API JSON response',
  ], 0, 'Serving assets from edge PoPs close to users shrinks round-trip time and offloads origin bandwidth.'],
  [73, 3, 'What is the key difference between a **forward proxy** and a **reverse proxy**?', [
    'Forward proxies only support FTP; reverse proxies only support UDP',
    'A forward proxy acts on behalf of clients reaching servers; a reverse proxy sits in front of backend servers on behalf of those servers',
    'Reverse proxies run only inside the browser',
    'They are identical terms for DNS servers',
  ], 1, 'Reverse proxies handle TLS termination, load balancing, caching, and hiding backend IP topology.'],
  [74, 3, 'In a **CIDR** address `192.168.10.130/25`, which subnet does it belong to?', [
    '`192.168.10.0/25`',
    '`192.168.10.64/25`',
    '`192.168.10.128/25`',
    '`192.168.10.192/25`',
  ], 2, '`/25` splits the last octet into `0–127` and `128–255`; `.130` falls in `192.168.10.128/25`.'],
  [75, 3, 'Which pair lists **well-known default ports** correctly?', [
    'HTTP `443`, HTTPS `80`, SSH `21`',
    'DNS `80`, SSH `25`, SMTP `53`',
    'PostgreSQL `3306`, MySQL `5432`, Redis `80`',
    'HTTP `80`, HTTPS `443`, SSH `22`, DNS `53`',
  ], 3, 'Standard ports: HTTP 80, HTTPS 443, SSH 22, DNS 53 (MySQL 3306, PostgreSQL 5432, SMTP 25).'],

  // =========================================================
  // Section 4: OOP & System Design Basics (Q76–Q100)
  // =========================================================
  [76, 4, 'Which SOLID principle states that classes should be **open for extension, yet closed for modification**?', [
    'Open/Closed Principle (OCP)',
    'Single Responsibility Principle (SRP)',
    'Interface Segregation Principle (ISP)',
    'Liskov Substitution Principle (LSP)',
  ], 0, 'OCP encourages adding new behavior via abstractions/polymorphism rather than editing tested existing code.'],
  [77, 4, 'A subclass `Square extends Rectangle` breaks callers that expect setting width independently leaves height unchanged. Which principle does this violate?', [
    'Single Responsibility Principle',
    'Liskov Substitution Principle (LSP)',
    'Encapsulation',
    'Singleton pattern',
  ], 1, 'LSP requires every subtype to honor the behavioral contract expected of its base type.'],
  [78, 4, 'What is the core difference between **composition** ("has-a") and **inheritance** ("is-a")?', [
    'Inheritance cannot share methods',
    'Composition makes code impossible to unit-test',
    'Composition favors flexible runtime assembly and looser coupling, avoiding brittle deep inheritance hierarchies',
    'Java and TypeScript prohibit composition',
  ], 2, '"Favor composition over inheritance" keeps responsibilities modular and easily swappable.'],
  [79, 4, 'In **OOP**, how do **compile-time (static)** and **run-time (dynamic) polymorphism** differ?', [
    'Dynamic polymorphism uses only global functions',
    'Static polymorphism requires network calls',
    'They behave identically in all languages',
    'Static resolves overloaded methods at compile time; dynamic dispatches overridden methods at runtime based on the actual object type',
  ], 3, 'Method overloading is resolved statically; method overriding uses dynamic dispatch (e.g., vtables).'],
  [80, 4, 'Which **design pattern** lets a system swap algorithms (e.g., UPI, Card, Wallet checkout) cleanly at runtime without large `if/else` chains?', [
    'Strategy',
    'Singleton',
    'Prototype',
    'Flyweight',
  ], 0, 'Strategy encapsulates interchangeable algorithms behind a common interface injected into the context.'],
  [81, 4, 'Which **design pattern** maintains a one-to-many dependency so that when a subject\'s state changes, all registered listeners are automatically notified?', [
    'Adapter',
    'Observer',
    'Builder',
    'Facade',
  ], 1, 'Observer powers event buses, reactive state updates, and pub/sub notifications inside an app.'],
  [82, 4, 'What problem does the **Adapter** structural pattern solve?', [
    'Restricts a class to exactly one global instance',
    'Prevents subclasses from overriding methods',
    'Converts an incompatible interface of an existing class into the interface a client expects',
    'Creates deep clones without calling constructors',
  ], 2, 'Adapters wrap legacy or third-party APIs so callers interact through a unified interface.'],
  [83, 4, 'What does **Dependency Inversion Principle (DIP)** advise?', [
    'High-level modules should instantiate concrete database drivers directly',
    'Avoid all interfaces in production code',
    'Store all configuration in global mutable variables',
    'Both high-level and low-level modules should depend on abstractions (interfaces), not concrete implementations',
  ], 3, 'Inverting dependencies enables dependency injection, mocking in unit tests, and easy provider swaps.'],
  [84, 4, 'What is the main difference between **abstract classes** and **interfaces** in typical statically typed OOP languages (e.g., Java/C#)?', [
    'Abstract classes can hold shared instance state and constructors (single inheritance); interfaces define contracts and allow multiple implementation',
    'Interfaces can hold constructors; abstract classes cannot',
    'Abstract classes can never have concrete methods',
    'Interfaces cannot be used as parameter types',
  ], 0, 'Use interfaces for cross-cutting capabilities and abstract classes for closely related types sharing base state.'],
  [85, 4, 'In **horizontal scaling (scale-out)** vs **vertical scaling (scale-up)**, which is true?', [
    'Vertical scaling adds more servers behind a load balancer',
    'Horizontal scaling adds more machines behind a load balancer for fault tolerance and higher ceiling; vertical adds CPU/RAM to one machine',
    'Horizontal scaling requires no stateless design',
    'Vertical scaling has no hardware limit',
  ], 1, 'Scale-up hits physical limits and leaves a single point of failure; scale-out spreads load and survives single-node loss.'],
  [86, 4, 'Which **load balancing** strategy sends each new request to the backend server that currently has the fewest open connections?', [
    'Round Robin',
    'IP Hash',
    'Least Connections',
    'Random',
  ], 2, 'Least Connections adapts well when request durations vary widely (unlike simple Round Robin).'],
  [87, 4, 'Why do distributed caches use **consistent hashing** instead of `hash(key) % N` when nodes are added or removed?', [
    'Modulo hashing refuses string keys',
    'Consistent hashing stores zero keys in memory',
    'Modulo hashing encrypts keys automatically',
    'Consistent hashing remaps only roughly `1/N` of keys when a node changes, avoiding a massive cache stampede',
  ], 3, 'Plain `% N` invalidates nearly every key whenever `N` changes; a hash ring minimizes key movement.'],
  [88, 4, 'In **cache-aside (lazy loading)** caching, what happens on a **cache miss**?', [
    'The app reads from the database, stores the result in cache, and returns it to the caller',
    'The request immediately returns `404`',
    'The database pushes every row to the cache on boot',
    'The cache writes directly to disk without informing the app',
  ], 0, 'Only requested data enters cache (reducing waste), at the cost of a slightly slower first read and TTL/invalidation care.'],
  [89, 4, 'What is a **cache stampede (thundering herd)**?', [
    'A cache running out of CPU cores only on writes',
    'A popular key expires and thousands of concurrent requests miss simultaneously, hammering the primary database',
    'Two load balancers dropping TLS headers',
    'An index tree becoming unbalanced',
  ], 1, 'Mitigations include request coalescing (single-flight locks), jittered TTLs, and background refresh-ahead.'],
  [90, 4, 'What does **idempotency** guarantee for a payment API endpoint using an `Idempotency-Key` header?', [
    'The payment runs 10× faster',
    'No database tables are modified',
    'Retrying the same request due to network timeouts charges the customer at most once',
    'The server never returns HTTP 200',
  ], 2, 'Safe retries are essential in distributed systems with uncertain network timeouts.'],
  [91, 4, 'What is the primary purpose of introducing a **message queue** (e.g., Kafka, RabbitMQ, SQS) between services?', [
    'Replace relational ACID transactions everywhere',
    'Make all API calls strictly synchronous',
    'Eliminate the need for logging',
    'Decouple producers and consumers asynchronously, buffer traffic spikes, and support retries/backpressure',
  ], 3, 'Queues absorb bursts and keep user-facing requests fast by deferring heavy work to background workers.'],
  [92, 4, 'What is **database sharding**?', [
    'Horizontally partitioning rows across multiple database servers so each shard stores a subset of the data',
    'Backing up one database once a week',
    'Creating three read-only views on the same table',
    'Adding a foreign key constraint',
  ], 0, 'Unlike replication (which copies the full dataset), sharding splits data to scale write throughput and storage.'],
  [93, 4, 'Which statement best describes the **Circuit Breaker** pattern in microservices?', [
    'Encrypts passwords with bcrypt',
    'Temporarily stops calling a failing downstream dependency so resources are not exhausted while it recovers',
    'Always retries failed requests in a tight infinite loop',
    'Reboots the client browser automatically',
  ], 1, 'Open circuits fail fast (or return fallbacks) and periodically probe (`half-open`) to check recovery.'],
  [94, 4, 'Why is **token bucket** a popular **rate-limiting** algorithm?', [
    'It blocks all traffic permanently after one burst',
    'It requires a SQL join per request',
    'It enforces a steady average rate while still permitting controlled short bursts up to bucket capacity',
    'It works only on static HTML files',
  ], 2, 'Tokens refill at a fixed rate; requests consume one token, smoothing traffic while allowing legitimate spikes.'],
  [95, 4, 'Which **authentication** mechanism stores session state on the server and sends only an opaque cookie ID to the client?', [
    'Stateless self-contained JWT',
    'DNS record lookup',
    'Basic Base64 URL query parameter',
    'Server-side session with opaque session ID cookie',
  ], 3, 'Opaque sessions are easy to revoke immediately on the server; JWTs reduce session lookups but need short TTLs/revocation strategy.'],
  [96, 4, 'What is **encapsulation** in object-oriented design?', [
    'Bundling data and the methods operating on it while restricting direct external mutation of internal invariants',
    'Copying code across multiple files for speed',
    'Inheriting from five parent classes simultaneously',
    'Making every field `public static`',
  ], 0, 'Hiding representation details behind controlled methods protects invariants and lets internals evolve safely.'],
  [97, 4, 'When choosing a **read replica** for scaling a database, what subtle trade-off must applications handle?', [
    'Read replicas cannot run `SELECT` queries',
    'Replication lag: a user may briefly read stale data immediately after writing to the primary',
    'Write queries speed up automatically on replicas',
    'Primary nodes stop accepting connections',
  ], 1, 'Read-your-own-writes flows should route briefly to the primary (or stick to primary for critical fresh reads).'],
  [98, 4, 'In **observability**, what are the three classic pillars?', [
    'HTML, CSS, and JavaScript',
    'DNS, DHCP, and ARP',
    'Logs, metrics, and distributed traces',
    'Unit, smoke, and manual tests',
  ], 2, 'Metrics spot anomalies, traces pinpoint which service/span was slow, and logs reveal the exact error context.'],
  [99, 4, 'Why does **Interface Segregation Principle (ISP)** recommend smaller, role-specific interfaces instead of one "fat" interface?', [
    'Larger interfaces consume gigabytes of RAM',
    'Dynamic typing forbids interfaces',
    'Small interfaces disable polymorphism',
    'So implementing classes are not forced to stub out or depend on methods they do not actually use',
  ], 3, 'Lean interfaces keep coupling minimal and prevent unexpected `NotImplementedError` stubs.'],
  [100, 4, 'In **eventual consistency** (e.g., DNS propagation or AP distributed stores), what guarantee is made?', [
    'If no new updates are written to a key, all replicas will eventually converge to the same latest value',
    'Every reader sees every write instantaneously at the exact microsecond',
    'Replicas never communicate after a partition heals',
    'Writes are silently discarded forever',
  ], 0, 'Eventual consistency trades immediate read freshness for high availability and lower cross-region latency.'],
];

export const CS_CORE_QUESTIONS = RAW_CS_CORE.map(
  ([id, section, question, options, answer, explanation]) => ({
    id,
    section,
    sectionName: SECTION_NAMES[section],
    question,
    options,
    answer,
    explanation,
  }),
);
