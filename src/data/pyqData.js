const Q = (id,q,d,cat,opts,ans,explanation) => ({id,question:q,difficulty:d,category:cat,options:opts,answer:ans,explanation});
const C = (id,q,d,solution) => ({id,question:q,difficulty:d,category:'Coding Round (Hands-on)',options:null,answer:null,explanation:null,solution});

const PYQ_DATA = [
  // Numerical Ability
  Q(1,'A vendor purchases lemons at ₹5 for 3 lemons and sells at ₹3 for 1 lemon. If he started with 36 lemons, what is his profit?','Easy','Numerical Ability',['₹36','₹48','₹60','₹72'],1,'CP = 36 × 5/3 = ₹60. SP = 36 × 3 = ₹108. Profit = 108 - 60 = ₹48.'),
  Q(2,'The product of two numbers is 6930 and their GCD is 14. Find the other integer if one is 630.','Easy','Numerical Ability',['126','154','210','308'],1,'Product = GCD × LCM. 630 × x = 14 × 6930, so x = (14 × 6930) / 630 = 154.'),
  Q(3,'A 300-meter long bullet train passes a stationary signal post in 10 seconds. How long will it take for this same train to completely traverse a 1.2-kilometer long tunnel?','Easy','Numerical Ability',['30 s','40 s','50 s','60 s'],2,'Speed = 300/10 = 30 m/s. Total distance = 1200 + 300 = 1500m. Time = 1500/30 = 50 s.'),
  Q(4,'Determine the last digit of the numeric value of 3¹²³.','Easy','Numerical Ability',['1','3','7','9'],2,'Powers of 3 end in cycle: 3,9,7,1. 123 mod 4 = 3. The 3rd value in cycle is 7.'),
  Q(5,'Alice and Bob can complete a software module in 8 days. Bob and Charlie can do it in 12 days, while Alice and Charlie need 24 days. How many days would it take if all three worked together?','Medium','Numerical Ability',['6','8','10','12'],1,'A+B=1/8, B+C=1/12, A+C=1/24. Adding: 2(A+B+C)=1/8+1/12+1/24=6/24=1/4. A+B+C=1/8. Days=8.'),
  Q(6,'A shopkeeper marks goods 30% above cost price and then allows a 15% discount. Find the profit percentage.','Medium','Numerical Ability',['10.5%','12%','15%','17.5%'],0,'MP = 1.3×CP. SP = 1.3×0.85×CP = 1.105×CP. Profit = 10.5%.'),
  Q(7,'In how many ways can 5 people be seated around a circular table?','Easy','Numerical Ability',['120','60','24','20'],2,'Circular permutation = (5-1)! = 4! = 24.'),
  Q(8,'If a sum of money doubles itself in 5 years at simple interest, what is the rate of interest?','Easy','Numerical Ability',['10%','15%','20%','25%'],2,'SI = P (doubles means SI = P). R = P×100/(P×5) = 20%.'),
  Q(9,'The average of 5 consecutive odd numbers is 27. Find the largest number.','Easy','Numerical Ability',['29','31','33','35'],1,'Let numbers be x, x+2, x+4, x+6, x+8. Avg = x+4 = 27. x=23. Largest = 31.'),
  Q(10,'A mixture contains milk and water in the ratio 4:1. If 5 liters of water is added, the ratio becomes 4:3. Find the quantity of milk.','Medium','Numerical Ability',['10 L','12 L','15 L','20 L'],0,'4x/(x+5) = 4/3. 12x = 4x+20. x=2.5. Milk = 4×2.5 = 10L.'),
  Q(11,'What is the sum of the first 20 terms of the AP: 3, 7, 11, 15,...?','Easy','Numerical Ability',['780','820','860','900'],1,'a=3, d=4. S = 20/2 × (6 + 19×4) = 10 × 82 = 820.'),
  Q(12,'The CI on ₹8000 at 10% p.a. for 2 years is:','Easy','Numerical Ability',['₹1600','₹1680','₹1760','₹1800'],1,'A = 8000×1.1² = 9680. CI = 1680.'),
  // Verbal Ability
  Q(13,'Choose the correctly spelled word:','Easy','Verbal Ability',['Accomodate','Accommodate','Acommodate','Acomodate'],1,'The correct spelling is "Accommodate" with double c and double m.'),
  Q(14,'Select the synonym of "Ephemeral":','Easy','Verbal Ability',['Permanent','Fleeting','Eternal','Robust'],1,'Ephemeral means short-lived or fleeting.'),
  Q(15,'The sentence "Each of the students have submitted their assignment" has an error in:','Medium','Verbal Ability',['Each of','have submitted','their assignment','No error'],1,'"Each" is singular, so the verb should be "has submitted" not "have submitted".'),
  Q(16,'Fill in the blank: "Had I known about the delay, I ___ earlier."','Medium','Verbal Ability',['would leave','would have left','will leave','had left'],1,'Third conditional: Had + past participle... would have + past participle.'),
  Q(17,'Arrange the sentences: (P) However, the results were inconclusive. (Q) A study was conducted on climate change. (R) Further research was recommended.','Easy','Verbal Ability',['Q, P, R','P, Q, R','R, Q, P','Q, R, P'],0,'Q introduces the study, P gives the result, R follows up. Order: Q, P, R.'),
  Q(18,'Choose the antonym of "Benevolent":','Easy','Verbal Ability',['Kind','Generous','Malevolent','Charitable'],2,'Benevolent means kind/generous. Antonym is malevolent (wishing harm).'),
  // Reasoning Ability
  Q(19,'If COMPUTER is coded as DPNQVUFS, how is INTERNET coded?','Easy','Reasoning Ability',['JOUFSOFU','JOUFSOF','JOUFSOFV','HMSDMDS'],0,'Each letter shifted by +1. I→J, N→O, T→U, E→F, R→S, N→O, E→F, T→U = JOUFSOFU.'),
  Q(20,'A man walks 5km North, then turns right and walks 3km, then turns right and walks 5km. How far is he from the starting point?','Easy','Reasoning Ability',['3 km','5 km','8 km','0 km'],0,'He forms a U-shape. He is 3 km East of the starting point.'),
  Q(21,'In a family, A is the mother of B. B is the sister of C. D is the father of C. How is A related to D?','Medium','Reasoning Ability',['Mother','Sister','Wife','Daughter'],2,'A is mother of B. B is sister of C, so A is also mother of C. D is father of C. A and D are parents of C, so A is wife of D.'),
  Q(22,'Find the next number in the series: 2, 6, 12, 20, 30, ?','Easy','Reasoning Ability',['40','42','44','48'],1,'Differences: 4,6,8,10. Next diff=12. Answer=30+12=42.'),
  Q(23,'If all roses are flowers and some flowers are red, which conclusion is valid?','Medium','Reasoning Ability',['All roses are red','Some roses are red','No conclusion about roses and red','All red things are flowers'],2,'Roses ⊂ Flowers, Red ∩ Flowers ≠ ∅. But we cannot conclude anything about roses and red.'),
  Q(24,'What is the angle between the hands of a clock at 3:20?','Medium','Reasoning Ability',['10°','15°','20°','25°'],2,'Angle = |30×3 - 5.5×20| = |90-110| = 20°.'),
  // Programming Logic MCQs
  Q(25,'What is the output of: printf("%d", 5 + 3 * 2);','Easy','Programming Logic MCQs',['16','11','13','10'],1,'Operator precedence: 3*2=6, then 5+6=11.'),
  Q(26,'Which data structure uses FIFO principle?','Easy','Programming Logic MCQs',['Stack','Queue','Tree','Graph'],1,'Queue follows First In First Out (FIFO) principle.'),
  Q(27,'What is the time complexity of binary search?','Easy','Programming Logic MCQs',['O(n)','O(log n)','O(n²)','O(1)'],1,'Binary search halves the search space each time: O(log n).'),
  Q(28,'What will be the output of: int x = 5; printf("%d", x++);','Easy','Programming Logic MCQs',['5','6','4','Error'],0,'Post-increment: prints current value 5 first, then increments.'),
  Q(29,'Which sorting algorithm has the best average time complexity?','Medium','Programming Logic MCQs',['Bubble Sort','Selection Sort','Merge Sort','Insertion Sort'],2,'Merge Sort has O(n log n) average time complexity, best among the options.'),
  Q(30,'What is the output of: print(type([]) == list) in Python?','Easy','Programming Logic MCQs',['True','False','Error','None'],0,'type([]) returns <class "list">, which equals list. Output: True.'),
  // Coding Round (Hands-on)
  C(31,'Write a program to reverse a number and check if it is a palindrome.','Easy','function isPalindrome(n) {\n  const str = String(n);\n  return str === str.split("").reverse().join("");\n}\n// Example: isPalindrome(121) → true'),
  C(32,'Given a string, find the first non-repeating character.','Medium','function firstNonRepeating(s) {\n  const freq = {};\n  for (const c of s) freq[c] = (freq[c]||0) + 1;\n  for (const c of s) if (freq[c] === 1) return c;\n  return null;\n}\n// Example: firstNonRepeating("aabcbd") → "c"'),
  C(33,'Write a program to find the missing number in an array of 1 to N.','Easy','function findMissing(arr, n) {\n  const expectedSum = n * (n + 1) / 2;\n  const actualSum = arr.reduce((a, b) => a + b, 0);\n  return expectedSum - actualSum;\n}\n// Example: findMissing([1,2,4,5], 5) → 3'),
  C(34,'Implement a function to check if brackets are balanced in a string.','Medium','function isBalanced(s) {\n  const stack = [];\n  const map = { ")":"(", "]":"[", "}":"{" };\n  for (const c of s) {\n    if ("([{".includes(c)) stack.push(c);\n    else if (")]}".includes(c)) {\n      if (stack.pop() !== map[c]) return false;\n    }\n  }\n  return stack.length === 0;\n}'),
  C(35,'Write a program to sort an array of 0s, 1s, and 2s (Dutch National Flag).','Hard','function sortColors(arr) {\n  let low=0, mid=0, high=arr.length-1;\n  while (mid <= high) {\n    if (arr[mid]===0) { [arr[low],arr[mid]]=[arr[mid],arr[low]]; low++; mid++; }\n    else if (arr[mid]===1) mid++;\n    else { [arr[mid],arr[high]]=[arr[high],arr[mid]]; high--; }\n  }\n  return arr;\n}'),
];

export { PYQ_DATA };
