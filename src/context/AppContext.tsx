import React, { createContext, useContext, useState, useEffect } from 'react';
import { Course, Comment, Reply, Message } from '../types';
import { ALL_COURSES } from '../lib/courseData';

interface AppContextType {
  courses: Course[];
  comments: Comment[];
  messages: Message[];
  addCourse: (course: Omit<Course, 'id'>) => void;
  updateCourse: (id: string, data: Partial<Course>) => void;
  deleteCourse: (id: string) => void;
  addRatingToCourse: (courseId: string, stars: number, prevStars?: number) => void;
  addComment: (comment: Omit<Comment, 'id' | 'replies' | 'createdAt'>) => void;
  addReply: (commentId: string, reply: Omit<Reply, 'id' | 'createdAt'>) => void;
  deleteComment: (id: string) => void;
  sendMessage: (content: string) => void;
  clearMessages: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const COURSES_KEY = 'learnhub_courses';
const COMMENTS_KEY = 'learnhub_comments';
const MESSAGES_KEY = 'learnhub_messages';

const AI_RESPONSES: [RegExp, string][] = [
  [/\bhello\b|\bhi\b|\bhey\b/i, "Hello! 👋 I'm EASY WEB AI Tutor. Ask me anything about programming, data structures, algorithms, or any tech topic!"],
  [/\bpython\b/i, "Python is a high-level, interpreted language known for its clean syntax. Key concepts: variables, lists, dicts, loops, functions, OOP. Libraries like NumPy, Pandas, and TensorFlow make it powerful for data science and AI."],
  [/\bjavascript\b|\bjs\b/i, "JavaScript is the language of the web! It runs in browsers and on servers (Node.js). Key topics: DOM manipulation, async/await, closures, ES6+, and frameworks like React, Vue, Angular."],
  [/\bjava\b/i, "Java is a statically-typed, OOP language that runs on the JVM. Key concepts: classes, inheritance, interfaces, generics, collections, and multi-threading. Used widely in enterprise and Android development."],
  [/\bc\+\+\b|cpp/i, "C++ is a powerful systems language built on C, adding OOP, templates, and the STL. It's used in game engines, OS kernels, and performance-critical systems."],
  [/\bc language\b|\bc programming\b/i, "C is a structured programming language that gives you low-level memory control via pointers. It's the foundation of OS like Linux and Windows. Great for learning how computers really work!"],
  [/\bpointer/i, "A pointer is a variable that stores the memory address of another variable. In C/C++: `int *p = &x;` — p holds the address of x, *p dereferences it. Pointers enable dynamic memory, arrays, and data structures."],
  [/\brecursion\b/i, "Recursion is when a function calls itself! It needs a base case to stop. Example: Fibonacci — fib(n) = fib(n-1) + fib(n-2). It's great for tree traversal, DFS, and divide-and-conquer algorithms."],
  [/\bdata structure\b|\bdsa\b/i, "Key data structures: Array (O(1) access), Linked List (O(1) insert at head), Stack (LIFO), Queue (FIFO), Hash Table (O(1) avg search), Tree, Graph. Choose based on your operation needs!"],
  [/\bsorting\b|\bsort algorithm\b/i, "Common sorting algorithms: Bubble O(n²), Selection O(n²), Insertion O(n²), Merge Sort O(n log n), Quick Sort O(n log n) avg, Heap Sort O(n log n). For most use cases, use Quick Sort or Merge Sort."],
  [/\bbig.?o\b|time complexity|space complexity/i, "Big-O notation describes algorithm efficiency. Common: O(1) constant, O(log n) binary search, O(n) linear, O(n log n) merge sort, O(n²) nested loops, O(2^n) exponential. Always aim for the lowest complexity!"],
  [/\blinked list\b/i, "A linked list is a chain of nodes, each holding data + pointer to next. Types: Singly, Doubly, Circular. Insert/delete at head is O(1) but search is O(n). No random access like arrays."],
  [/\btree\b|\bbst\b|\bbinary tree\b/i, "A tree has nodes with parent-child relationships. Binary Tree: each node has ≤ 2 children. BST: left < root < right, so search is O(log n). Traversal: inorder, preorder, postorder."],
  [/\bgraph\b/i, "Graphs are nodes connected by edges. Can be directed/undirected, weighted/unweighted. Algorithms: BFS (shortest path in unweighted), DFS (traversal, cycle detection), Dijkstra (weighted shortest path)."],
  [/\bdynamic programming\b|\bdp\b/i, "Dynamic Programming solves problems by breaking them into subproblems and storing results (memoization/tabulation). Classic examples: Fibonacci, Knapsack, Longest Common Subsequence, Coin Change."],
  [/\bsql\b|\bdatabase\b|\bdbms\b/i, "SQL is the language for relational databases. Key commands: SELECT, INSERT, UPDATE, DELETE. Joins: INNER, LEFT, RIGHT, FULL. Normalization reduces redundancy. Indexes speed up queries."],
  [/\bos\b|\boperating system\b/i, "An OS manages hardware and software resources. Key concepts: processes, threads, scheduling (FCFS, SJF, Round Robin), memory management (paging, segmentation), file systems, and deadlocks."],
  [/\bnetwork\b|\btcp\b|\bhttp\b/i, "Computer networks use protocols to communicate. TCP/IP is the internet stack. HTTP is for web (HTTPS adds TLS encryption). DNS resolves domain names. The OSI model has 7 layers."],
  [/\bmachine learning\b|\bml\b/i, "Machine Learning is AI that learns from data. Types: Supervised (classification, regression), Unsupervised (clustering), Reinforcement. Key algorithms: Linear Regression, Decision Trees, Neural Networks."],
  [/\bcloud\b|\baws\b|\bazure\b/i, "Cloud computing delivers IT resources over the internet. AWS offers 200+ services: EC2 (VMs), S3 (storage), Lambda (serverless), RDS (database). Key concepts: IaaS, PaaS, SaaS, and scalability."],
  [/\bcyber\b|\bhacking\b|\bsecurity\b/i, "Cyber security protects systems from attacks. Key areas: network security, cryptography, web app security (XSS, SQL injection), penetration testing, and incident response. Always practice ethically!"],
  [/\breact\b/i, "React is a JavaScript library for building UIs. Key concepts: components, JSX, props, state, hooks (useState, useEffect, useContext), and the virtual DOM. Used with React Router, Redux for full apps."],
  [/\bnode\b|\bnodejs\b/i, "Node.js runs JavaScript on the server using V8 engine. Great for REST APIs, real-time apps. Key: event loop, async I/O, npm ecosystem, Express framework, and streams."],
  [/\boop\b|\bobject.oriented\b/i, "OOP organizes code into objects. Four pillars: Encapsulation (hide internals), Inheritance (reuse via parent-child), Polymorphism (same interface, different behavior), Abstraction (expose essentials only)."],
  [/\bapi\b|\brest\b/i, "A REST API uses HTTP methods: GET (read), POST (create), PUT (update), DELETE (remove). Returns JSON. Status codes: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Server Error."],
  [/\bgit\b|\bversion control\b/i, "Git is a distributed version control system. Key commands: git init, git clone, git add, git commit, git push, git pull, git branch, git merge. GitHub/GitLab host remote repos."],
];

function generateAIResponse(userMessage: string): string {
  for (const [pattern, response] of AI_RESPONSES) {
    if (pattern.test(userMessage)) return response;
  }
  return `Great question about "${userMessage}"! As your AI tutor, I recommend: 1) Break the problem into smaller parts, 2) Search for documentation or tutorials, 3) Practice with small examples. Feel free to ask me more specific programming questions — I'm here to help you learn! 🎓`;
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [courses, setCourses] = useState<Course[]>(ALL_COURSES);
  const [comments, setComments] = useState<Comment[]>([]);
  const [messages, setMessages] = useState<Message[]>([
    { id: 'm0', sender: 'ai', content: "Hello! 👋 I'm EASY WEB AI Tutor. Ask me any programming question and I'll help you learn!", timestamp: new Date().toISOString() }
  ]);

  useEffect(() => {
    const storedCourses = localStorage.getItem(COURSES_KEY);
    const storedComments = localStorage.getItem(COMMENTS_KEY);
    const storedMessages = localStorage.getItem(MESSAGES_KEY);
    if (storedCourses) setCourses(JSON.parse(storedCourses));
    if (storedComments) setComments(JSON.parse(storedComments));
    if (storedMessages) setMessages(JSON.parse(storedMessages));
  }, []);

  const persistCourses = (c: Course[]) => { setCourses(c); localStorage.setItem(COURSES_KEY, JSON.stringify(c)); };
  const persistComments = (c: Comment[]) => { setComments(c); localStorage.setItem(COMMENTS_KEY, JSON.stringify(c)); };
  const persistMessages = (m: Message[]) => { setMessages(m); localStorage.setItem(MESSAGES_KEY, JSON.stringify(m)); };

  const addCourse = (course: Omit<Course, 'id'>) => {
    const newCourse: Course = { ...course, id: `course-${Date.now()}` };
    persistCourses([...courses, newCourse]);
  };

  const updateCourse = (id: string, data: Partial<Course>) =>
    persistCourses(courses.map(c => c.id === id ? { ...c, ...data } : c));

  const deleteCourse = (id: string) => persistCourses(courses.filter(c => c.id !== id));

  const addRatingToCourse = (courseId: string, stars: number, prevStars?: number) => {
    setCourses(prev => {
      const updated = prev.map(c => {
        if (c.id !== courseId) return c;
        const count = prevStars !== undefined ? c.ratingCount : c.ratingCount + 1;
        const totalOld = prevStars !== undefined
          ? c.rating * c.ratingCount - prevStars
          : c.rating * c.ratingCount;
        const newAvg = (totalOld + stars) / count;
        return { ...c, rating: Math.round(newAvg * 10) / 10, ratingCount: count };
      });
      localStorage.setItem(COURSES_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  const addComment = (comment: Omit<Comment, 'id' | 'replies' | 'createdAt'>) => {
    const newComment: Comment = { ...comment, id: `c${Date.now()}`, replies: [], createdAt: new Date().toISOString() };
    persistComments([newComment, ...comments]);
  };

  const addReply = (commentId: string, reply: Omit<Reply, 'id' | 'createdAt'>) => {
    const newReply: Reply = { ...reply, id: `r${Date.now()}`, createdAt: new Date().toISOString() };
    persistComments(comments.map(c => c.id === commentId ? { ...c, replies: [...c.replies, newReply] } : c));
  };

  const deleteComment = (id: string) => persistComments(comments.filter(c => c.id !== id));

  const sendMessage = (content: string) => {
    const userMsg: Message = { id: `m${Date.now()}`, sender: 'user', content, timestamp: new Date().toISOString() };
    const aiResponse = generateAIResponse(content);
    setTimeout(() => {
      const aiMsg: Message = { id: `m${Date.now() + 1}`, sender: 'ai', content: aiResponse, timestamp: new Date().toISOString() };
      persistMessages([...messages, userMsg, aiMsg]);
    }, 800);
    persistMessages([...messages, userMsg]);
  };

  const clearMessages = () => {
    const welcome: Message = { id: 'm0', sender: 'ai', content: "Hello! 👋 I'm EASY WEB AI Tutor. Ask me any programming question!", timestamp: new Date().toISOString() };
    persistMessages([welcome]);
  };

  return (
    <AppContext.Provider value={{
      courses, comments, messages,
      addCourse, updateCourse, deleteCourse, addRatingToCourse,
      addComment, addReply, deleteComment,
      sendMessage, clearMessages,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
